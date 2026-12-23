require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = __dirname;

const SOURCES = {
  ratecard:
    "https://datalake-suara.s3.ap-southeast-1.amazonaws.com/raw_data/gam/ratecard/ratecard_metrics_weekly.json",
  social:
    "https://datalake-suara.s3.ap-southeast-1.amazonaws.com/social_monitoring/latest/summary.json",
};

// Server paling sering mengecek S3 sekali per interval ini, berapa pun jumlah user.
const CHECK_INTERVAL_MS = 30 * 60 * 1000;
const cache = new Map();
const pending = new Map();

async function refreshSource(sourceName) {
  const cached = cache.get(sourceName);
  const headers = { Accept: "application/json" };
  // S3 membalas 304 (tanpa isi file) jika datanya belum berubah.
  if (cached?.etag) headers["If-None-Match"] = cached.etag;

  try {
    const upstream = await fetch(SOURCES[sourceName], {
      headers,
      signal: AbortSignal.timeout(20000),
    });

    if (upstream.status === 304 && cached) {
      cached.checkedAt = Date.now();
      return cached;
    }

    if (!upstream.ok) {
      throw new Error(`S3 mengembalikan HTTP ${upstream.status}`);
    }

    const entry = {
      data: await upstream.json(),
      etag: upstream.headers.get("etag"),
      checkedAt: Date.now(),
    };
    cache.set(sourceName, entry);
    return entry;
  } catch (error) {
    console.error(`[Performance API] ${sourceName}:`, error.message);
    if (!cached) throw error;

    // S3 gagal: pakai data lama dan baru coba lagi pada interval berikutnya.
    cached.checkedAt = Date.now();
    return cached;
  }
}

function getSource(sourceName) {
  const cached = cache.get(sourceName);
  if (cached && Date.now() - cached.checkedAt < CHECK_INTERVAL_MS) {
    return Promise.resolve(cached);
  }

  if (!pending.has(sourceName)) {
    pending.set(
      sourceName,
      refreshSource(sourceName).finally(() => pending.delete(sourceName)),
    );
  }
  return pending.get(sourceName);
}

app.disable("x-powered-by");

app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "Performance API aktif" });
});

app.get("/api/performance/:source", async (req, res) => {
  const sourceName = req.params.source;

  if (!Object.hasOwn(SOURCES, sourceName)) {
    return res.status(404).json({
      success: false,
      message: "Sumber data tidak ditemukan.",
    });
  }

  try {
    const { data, etag } = await getSource(sourceName);

    res.set("Cache-Control", "no-cache");
    if (etag) res.set("ETag", etag);
    // Data belum berubah: balas 304 tanpa isi. Dicek manual karena Express
    // melewatkannya jika browser mengirim Cache-Control: no-cache.
    const clientEtag = req.get("If-None-Match")?.replace(/^W\//, "");
    if (etag && clientEtag === etag) return res.status(304).end();

    return res.json(data);
  } catch {
    return res.status(502).json({
      success: false,
      message: `Gagal mengambil data ${sourceName} dari Datalake.`,
    });
  }
});

// File HTML, CSS, JavaScript, gambar, dan aset dashboard.
app.use(express.static(ROOT_DIR));

app.listen(PORT, () => {
  console.log(`Inventory Iklan Suara berjalan di http://localhost:${PORT}`);
});
