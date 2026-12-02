const searchInputEl = document.getElementById("searchWrapperbg");
const searchSubmitBtn = document.getElementById("searchSubmitBtn");
const searchScrollInput = document.getElementById("searchScrollInput");
const cards = document.querySelectorAll(".product-card");
const noResultsMessage = document.getElementById("noResultsMessage");

const productSections = Array.from(
  document.querySelectorAll("main section[id]"),
).filter((section) => section.querySelector(".product-card"));

function filterCards(keyword) {
  keyword = keyword.trim().toLowerCase();
  let firstMatch = null;
  let matchCount = 0;

  cards.forEach((card) => {
    const title = card.querySelector("h2")?.textContent.toLowerCase() || "";
    const isMatch = title.includes(keyword);

    if (isMatch) {
      card.classList.remove("hidden");
      if (!firstMatch) firstMatch = card;
      matchCount++;
    } else {
      card.classList.add("hidden");
    }

    card.classList.remove("highlight-animate");
  });

  const isEmptyResult = keyword !== "" && matchCount === 0;

  // sembunyiin SEMUA section produk + tampilin pesan kalau hasil kosong total
  productSections.forEach((section) => {
    section.classList.toggle("hidden", isEmptyResult);
  });
  noResultsMessage.classList.toggle("hidden", !isEmptyResult);

  // kalau nggak kosong total, cek per-section: sembunyiin section yang
  // nggak punya card match sama sekali (misal keyword cuma nyangkut di Desktop)
  if (keyword && !isEmptyResult) {
    productSections.forEach((section) => {
      const hasMatchInSection = Array.from(
        section.querySelectorAll(".product-card"),
      ).some((card) => !card.classList.contains("hidden"));

      section.classList.toggle("hidden", !hasMatchInSection);
    });
  }

  if (keyword && firstMatch) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            void firstMatch.offsetWidth;
            firstMatch.classList.add("highlight-animate");
            obs.disconnect();
          }
        });
      },
      { threshold: 0.6 },
    );

    observer.observe(firstMatch);
    firstMatch.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function showAllCards() {
  cards.forEach((card) => {
    card.classList.remove("hidden");
    card.classList.remove("highlight-animate");
  });
  productSections.forEach((section) => {
    section.classList.remove("hidden");
  });
  noResultsMessage.classList.add("hidden");
}

searchSubmitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  filterCards(searchInputEl.value);
});

searchInputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    filterCards(searchInputEl.value);
  }
});

searchInputEl.addEventListener("input", () => {
  searchScrollInput.value = searchInputEl.value;
  if (searchInputEl.value.trim() === "") {
    showAllCards();
  }
});

searchScrollInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    filterCards(searchScrollInput.value);
  }
});

searchScrollInput.addEventListener("input", () => {
  searchInputEl.value = searchScrollInput.value;
  if (searchScrollInput.value.trim() === "") {
    showAllCards();
  }
});
