let specs = {};

const RATECARD_URL = "/api/performance/ratecard";
const SOCIAL_URL = "/api/performance/social";

const numberFields = [
  "avg_daily_impressions",
  "avg_daily_clicks",
  "total_impressions_7d",
  "total_clicks_7d",
  "viewability_pct",
];

const socialIdMap = {
  "instagram:suaradotcom": "instagram-suaradotcom",
  "instagram:matamatadotcom": "instagram-matamatadotcom",
  "instagram:yoursay_id": "instagram-yoursay-id",
  "instagram:suarahijau_": "instagram-suarahijau",
  "instagram:dewikudotcom": "instagram-dewikudotcom",
  "instagram:suaraoto": "instagram-suaraoto",
  "instagram:suaratekno": "instagram-suaratekno",
  "instagram:kicaumedia_": "instagram-kicaumedia",
  "instagram:bizzfeed__": "instagram-bizzfeed",
  "instagram:suarajawatengah_id": "instagram-suarajawatengah-id",
  "instagram:suara_jakarta_id": "instagram-suara-jakarta-id",
  "instagram:suarajogja_id": "instagram-suarajogja-id",
  "instagram:suara_sumut_id": "instagram-suara-sumut-id",
  "instagram:suara_riau_id": "instagram-suara-riau-id",
  "instagram:suarajabar_id": "instagram-suarajabar-id",
  "instagram:suara_sumbar_id": "instagram-suara-sumbar-id",
  "instagram:suarajatim_id": "instagram-suarajatim-id",
  "instagram:suarasulsel_id": "instagram-suarasulsel-id",
  "instagram:suarasumsel.id": "instagram-suarasumsel-id",
  "instagram:suara_kalbar_id": "instagram-suara-kalbar-id",
  "instagram:suara_banten_id": "instagram-suara-banten-id",
  "instagram:suarakaltim_id": "instagram-suarakaltim-id",
  "tiktok:SUARADOTCOM": "tiktok-suaradotcom",
  "tiktok:matamatadotcom": "tiktok-matamatadotcom",
  "tiktok:beritahitsdotid": "tiktok-beritahitsdotid",
  "tiktok:hiteknodotcom": "tiktok-hiteknodotcom",
  "tiktok:suarajogjadotid": "tiktok-suarajogjadotid",
  "tiktok:suaraoto": "tiktok-suaraoto",
  "tiktok:suara.tekno": "tiktok-suara-tekno",
  "tiktok:yoursay_id": "tiktok-yoursay-id",
};

function toPositionSlug(position) {
  return String(position || "")
    .toLowerCase()
    .replace(/_/g, "-")
    .replace(/^mediumrectangle-/, "medium-rectangle-");
}

function titleCase(value) {
  return String(value || "")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .trim();
}

function getAdSpecId(item) {
  const page = String(item.page || "").toLowerCase();
  const device = String(item.device || "").toLowerCase();
  const position = toPositionSlug(item.position);

  if (!page || !device || !position) return null;
  if (page === "homepage") return `${device}-${position}`;
  if (page === "article") return `article-${position}-${device}`;
  return null;
}

function buildRatecardSpecs(data) {
  const result = {};

  for (const item of data?.adslots || []) {
    const id = getAdSpecId(item);
    if (!id) continue;

    // Pertahankan hanya slot yang memang mempunyai tombol/card di halaman.
    const items = {};
    for (const key of numberFields) {
      if (item[key] !== undefined && item[key] !== null) items[key] = item[key];
    }

    result[id] = {
      title: `${titleCase(item.position)} - ${titleCase(item.device)}`,
      items,
      source: "ratecard",
    };
  }

  return result;
}

function buildSocialSpecs(data) {
  const result = {};

  for (const account of data?.accounts || []) {
    const platform = String(account.platform || "").toLowerCase();
    const username = String(account.username || "");
    const id = socialIdMap[`${platform}:${username}`];
    if (!id) continue;

    const metrics = account.metrics || {};
    result[id] = {
      title: `@${username}`,
      profile_url: account.profile_url || "",
      cluster: account.cluster || "",
      items: {
        followers_count: metrics.followers_count,
        followers_prev_week: metrics.followers_prev_week,
        follower_growth_abs: metrics.follower_growth_abs,
        follower_growth_pct: metrics.follower_growth_pct,
        total_posts_week: metrics.total_posts_week,
        total_views_week: metrics.total_views_week,
        avg_views_per_post: metrics.avg_views_per_post,
      },
      source: "social",
    };
  }

  return result;
}

async function fetchJson(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok)
    throw new Error(`HTTP ${response.status} saat mengambil ${url}`);
  return response.json();
}

async function loadPerformanceData() {
  const updatedEl = document.getElementById("updated");
  if (updatedEl) updatedEl.textContent = "Memuat data performance...";

  const [ratecardResult, socialResult] = await Promise.allSettled([
    fetchJson(RATECARD_URL),
    fetchJson(SOCIAL_URL),
  ]);

  const nextSpecs = {};
  if (ratecardResult.status === "fulfilled") {
    Object.assign(nextSpecs, buildRatecardSpecs(ratecardResult.value));
    renderHeader(ratecardResult.value);
    window.ratecardData = ratecardResult.value;
  } else {
    console.error("Gagal mengambil data ratecard:", ratecardResult.reason);
  }

  if (socialResult.status === "fulfilled") {
    Object.assign(nextSpecs, buildSocialSpecs(socialResult.value));
    window.socialData = socialResult.value;
  } else {
    console.error("Gagal mengambil data social media:", socialResult.reason);
  }

  specs = nextSpecs;
  window.performanceDataLoaded = true;

  if (
    ratecardResult.status === "rejected" &&
    socialResult.status === "rejected"
  ) {
    if (updatedEl) updatedEl.textContent = "Data performance gagal dimuat";
  } else if (ratecardResult.status === "rejected" && updatedEl) {
    updatedEl.textContent = "Data iklan gagal dimuat; data sosmed tersedia";
  }
}

loadPerformanceData().catch((error) => {
  console.error("Kesalahan saat memuat performance:", error);
  const updatedEl = document.getElementById("updated");
  if (updatedEl) updatedEl.textContent = "Data performance gagal dimuat";
});
