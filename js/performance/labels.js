const fieldConfig = {
  // AD SLOTS
  avg_daily_impressions: {
    label: "Average Daily Impressions",
    format: "number",
  },
  avg_daily_clicks: {
    label: "Average Daily Clicks",
    format: "number",
  },
  total_impressions_7d: {
    label: "Total Impressions (7 Days)",
    format: "number",
  },
  total_clicks_7d: {
    label: "Total Clicks (7 Days)",
    format: "number",
  },
  viewability_pct: {
    label: "Viewability",
    format: "percent",
  },

  // SOCIAL MEDIA
  followers_count: {
    label: "Total Followers",
    format: "number",
  },
  total_posts_week: {
    label: "Total Posts (Weekly)",
    format: "number",
  },
  total_views_week: {
    label: "Total Views (Weekly)",
    format: "number",
  },
  avg_views_per_post: {
    label: "Average Views per Post",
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
