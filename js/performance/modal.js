const modal = document.getElementById("modal-performance");
const titleEl = document.getElementById("modal-title");
const bodyEl = document.getElementById("modal-body");
// const periodEl = document.getElementById("modal-period");
// const updatedEl = document.getElementById("modal-updated");

function openModal(id) {
  const data = specs[id];
  if (!data) return;

  titleEl.textContent = `Performance ${data.title}`;
  // const { date_range, generated_at } = inventoryDummy;
  // periodEl.textContent = formatPeriod(date_range);
  // updatedEl.textContent = formatUpdated(generated_at);
  // updatedEl.title = generated_at;
  bodyEl.replaceChildren();

  for (const [key, cfg] of Object.entries(fieldConfig)) {
    if (!(key in data.items)) continue;

    const row = document.createElement("div");
    row.className = "flex justify-between py-2";

    const dt = document.createElement("dt");
    dt.className = "text-[#6c6c6c]";
    dt.textContent = cfg.label;

    const dd = document.createElement("dd");
    dd.className =
      "font-semibold bg-gradient-to-r from-merah to-biru bg-clip-text text-transparent";
    dd.textContent = formatters[cfg.format](data.items[key]);

    row.append(dt, dd);
    bodyEl.appendChild(row);
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
}

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
}

// Satu listener untuk semua tombol Performance
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-performance");
  if (btn) openModal(btn.dataset.specId);
});

document.getElementById("close-modal").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
