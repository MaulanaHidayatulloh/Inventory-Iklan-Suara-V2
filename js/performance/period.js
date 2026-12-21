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

function dateAtJakarta(date) {
  return new Date(`${date}T00:00:00+07:00`);
}

function renderHeader(data) {
  if (!data?.date_range) return;

  const { start, end, days } = data.date_range;
  const year = dateAtJakarta(end).getFullYear();
  const rangeEl = document.getElementById("period-range");
  const daysEl = document.getElementById("period-days");
  const updatedEl = document.getElementById("updated");

  if (rangeEl) {
    rangeEl.textContent = `${fmtDate.format(dateAtJakarta(start))} – ${fmtDate.format(dateAtJakarta(end))} ${year}`;
  }
  if (daysEl) daysEl.textContent = `${days} hari terakhir`;

  if (updatedEl && data.generated_at) {
    updatedEl.textContent = `Diperbarui ${fmtFull.format(new Date(data.generated_at))} WIB`;
    updatedEl.title = data.generated_at;
  }
}

function formatPeriod({ start, end }) {
  const year = dateAtJakarta(end).getFullYear();
  return `${fmtDate.format(dateAtJakarta(start))} – ${fmtDate.format(dateAtJakarta(end))} ${year}`;
}

function formatUpdated(iso) {
  return `Diperbarui ${fmtFull.format(new Date(iso))} WIB`;
}
