// Urutan di sini = urutan tampil di pop up
const fieldConfig = {
  // AD SLOTS
  avg_daily_impressions: {
    label: "Rata-rata Impresi Harian",
    format: "number",
  },
  avg_daily_clicks: {
    label: "Rata-rata Klik Harian",
    format: "number",
  },
  total_impressions_7d: {
    label: "Total Impresi (7 Hari)",
    format: "number",
  },
  total_clicks_7d: {
    label: "Total Klik (7 Hari)",
    format: "number",
  },
  viewability_pct: {
    label: "Viewability",
    format: "percent",
  },

  // SOCIAL MEDIA
  followers_count: {
    label: "Jumlah Followers",
    format: "number",
  },
  total_posts_week: {
    label: "Total Postingan (Mingguan)",
    format: "number",
  },
  total_views_week: {
    label: "Total Views (Mingguan)",
    format: "number",
  },
  avg_views_per_post: {
    label: "Rata-rata Views per Post",
    format: "number",
  },
};

const formatters = {
  number: (v) => new Intl.NumberFormat("id-ID").format(Number(v)),
  percent: (v) =>
    new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 }).format(
      Number(v),
    ) + "%",
  text: (v) => v,
};
