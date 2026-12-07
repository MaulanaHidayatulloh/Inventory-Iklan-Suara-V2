const inventoryDummy = {
  generated_at: "2026-12-07T06:00:38.066961+07:00",
  date_range: { start: "2026-11-30", end: "2026-12-06", days: 7 },
};

const fmtDate = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  timeZone: "Asia/Jakarta",
});
const fmtFull = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Jakarta",
});

function renderHeader(data) {
  const { start, end, days } = data.date_range;
  const year = new Date(end).getFullYear();

  document.getElementById("period-range").textContent =
    `${fmtDate.format(new Date(start))} – ${fmtDate.format(new Date(end))} ${year}`;
  document.getElementById("period-days").textContent = `${days} hari terakhir`;

  const updatedEl = document.getElementById("updated");
  updatedEl.textContent = `Diperbarui ${fmtFull.format(new Date(data.generated_at))} WIB`;
  updatedEl.title = data.generated_at;
}

function formatPeriod({ start, end }) {
  const year = new Date(`${end}T00:00:00`).getFullYear();
  return `${fmtDate.format(new Date(`${start}T00:00:00`))} – ${fmtDate.format(new Date(`${end}T00:00:00`))} ${year}`;
}

function formatUpdated(iso) {
  return `Diperbarui ${fmtFull.format(new Date(iso))} WIB`;
}

renderHeader(inventoryDummy);
