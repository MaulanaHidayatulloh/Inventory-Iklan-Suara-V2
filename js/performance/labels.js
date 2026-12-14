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
  followers_prev_week: {
    label: "Followers Previous Week",
    format: "number",
  },
  follower_growth_abs: {
    label: "Follower Growth",
    format: "signedNumber",
  },
  follower_growth_pct: {
    label: "Follower Growth (%)",
    format: "signedPercent",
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
  number: (value) =>
    new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 }).format(
      Number(value),
    ),
  percent: (value) =>
    new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 }).format(
      Number(value),
    ) + "%",
  signedNumber: (value) => {
    const number = Number(value);
    return `${number > 0 ? "+" : ""}${new Intl.NumberFormat("id-ID").format(number)}`;
  },
  signedPercent: (value) => {
    const number = Number(value);
    return `${number > 0 ? "+" : ""}${new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 }).format(number)}%`;
  },
  text: (value) => value,
};
