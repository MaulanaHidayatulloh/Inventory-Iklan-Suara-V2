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

// Cache singkat agar dashboard tidak meminta data ke S3 berulang kali.
const CACHE_TTL_MS = 5 * 60 * 1000;
const cache = new Map();

app.disable("x-powered-by");

app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "Performance API aktif" });
});

app.get("/api/performance/:source", async (req, res) => {
  const sourceName = req.params.source;
  const sourceUrl = SOURCES[sourceName];

  if (!sourceUrl) {
    return res.status(404).json({
      success: false,
      message: "Sumber data tidak ditemukan.",
    });
  }

  const cached = cache.get(sourceName);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    res.set("Cache-Control", "no-store");
    return res.json(cached.data);
  }

  try {
    const upstream = await fetch(sourceUrl, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(20000),
    });

    if (!upstream.ok) {
      throw new Error(`S3 mengembalikan HTTP ${upstream.status}`);
    }

    const data = await upstream.json();
    cache.set(sourceName, { data, timestamp: Date.now() });

    res.set("Cache-Control", "no-store");
    return res.json(data);
  } catch (error) {
    console.error(`[Performance API] ${sourceName}:`, error.message);

    // Jika S3 sementara gagal, gunakan cache terakhir jika tersedia.
    if (cached) {
      res.set("X-Data-Source", "stale-cache");
      res.set("Cache-Control", "no-store");
      return res.json(cached.data);
    }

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
