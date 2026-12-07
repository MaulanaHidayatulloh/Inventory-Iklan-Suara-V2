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

  const creativeCount = window.creativeSearch
    ? window.creativeSearch.filter(keyword)
    : 0;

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

  const isEmptyResult =
    keyword !== "" && matchCount === 0 && creativeCount === 0;
  productSections.forEach((section) => {
    if (section.id.startsWith("creative-")) return; // diatur creativeSearch
    section.classList.toggle("hidden", isEmptyResult);
  });
  noResultsMessage.classList.toggle("hidden", !isEmptyResult);

  if (keyword && !isEmptyResult) {
    productSections.forEach((section) => {
      if (section.id.startsWith("creative-")) return;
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
  } else if (keyword && creativeCount > 0) {
    // hanya creative yang cocok: scroll ke section creative pertama yang tampil
    document
      .querySelector('section[id^="creative-"]:not(.hidden)')
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
function showAllCards() {
  window.creativeSearch?.filter("");

  cards.forEach((card) => {
    card.classList.remove("hidden");
    card.classList.remove("highlight-animate");
  });
  productSections.forEach((section) => {
    if (section.id.startsWith("creative-")) return;
    section.classList.remove("hidden");
  });
  noResultsMessage.classList.add("hidden");
}

function resetSearch() {
  if (!searchInputEl.value && !searchScrollInput.value) return false;
  searchInputEl.value = "";
  searchScrollInput.value = "";
  showAllCards();
  return true; // true = tadi memang sedang mencari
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
