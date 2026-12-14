const modal = document.getElementById("modal-performance");
const titleEl = document.getElementById("modal-title");
const bodyEl = document.getElementById("modal-body");

function openModal(id) {
  const data = specs[id];
  const button = document.querySelector(
    `.btn-performance[data-spec-id="${CSS.escape(id)}"]`,
  );

  titleEl.textContent = `Performance ${data?.title || id}`;
  bodyEl.replaceChildren();

  if (!data) {
    const message = document.createElement("p");
    message.className = "py-3 text-[#6c6c6c]";
    message.textContent = window.performanceDataLoaded
      ? "Data untuk posisi ini belum tersedia di sumber Datalake."
      : "Data masih dimuat. Silakan coba beberapa saat lagi.";
    bodyEl.appendChild(message);
  } else {
    let renderedRows = 0;

    for (const [key, cfg] of Object.entries(fieldConfig)) {
      const value = data.items?.[key];
      if (value === undefined || value === null || value === "") continue;

      const row = document.createElement("div");
      row.className = "flex justify-between gap-4 py-2";

      const dt = document.createElement("dt");
      dt.className = "text-[#6c6c6c]";
      dt.textContent = cfg.label;

      const dd = document.createElement("dd");
      dd.className =
        "text-right font-semibold bg-gradient-to-r from-merah to-biru bg-clip-text text-transparent";
      dd.textContent = formatters[cfg.format](value);

      row.append(dt, dd);
      bodyEl.appendChild(row);
      renderedRows++;
    }

    if (!renderedRows) {
      const message = document.createElement("p");
      message.className = "py-3 text-[#6c6c6c]";
      message.textContent = "Belum ada metrik yang tersedia untuk posisi ini.";
      bodyEl.appendChild(message);
    }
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

document.addEventListener("click", (event) => {
  const btn = event.target.closest(".btn-performance");
  if (btn) openModal(btn.dataset.specId);
});

document.getElementById("close-modal")?.addEventListener("click", closeModal);
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});
