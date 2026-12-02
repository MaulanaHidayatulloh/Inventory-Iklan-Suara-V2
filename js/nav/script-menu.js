const navWrapper = document.getElementById("navWrapper");
const navPlaceholder = document.getElementById("navPlaceholder");
const navGroup = document.getElementById("navGroup");
const navList = document.getElementById("navList");
const searchBtn = document.getElementById("searchBtn");
const searchDropdown = document.getElementById("searchDropdown");
const logoPutih = document.getElementById("logoPutih");
const logoColor = document.getElementById("logoColor");
const desiredTop = 20;
const searchWrap = document.getElementById("searchWrap");
const fixedClasses = ["fixed", "top-21", "left-0", "right-0", "z-50"];
let isScrolled = false;

function getNavOffset() {
  // reset dulu ke kondisi normal sebelum ngukur, biar akurat
  const wasFixed = navWrapper.classList.contains("fixed");
  if (wasFixed) {
    navWrapper.classList.remove("fixed", "top-21", "left-0", "right-0", "z-50");
  }

  const offset =
    navWrapper.getBoundingClientRect().top + window.scrollY - desiredTop;

  if (wasFixed) {
    navWrapper.classList.add("fixed", "top-21", "left-0", "right-0", "z-50");
  }

  return offset;
}

let navOffset = getNavOffset();

function updateNavBarState() {
  const scrolled = window.scrollY > navOffset;
  if (scrolled === isScrolled) return; // cuma jalan pas state berubah
  isScrolled = scrolled;

  if (scrolled) {
    navPlaceholder.style.height = navWrapper.offsetHeight + "px";
    navWrapper.classList.add(...fixedClasses);
    navWrapper.style.height = "auto";
  } else {
    navWrapper.classList.remove(...fixedClasses);
    navPlaceholder.style.height = "0px";
    searchDropdown.classList.add("hidden");
  }

  // warna navList
  navList.classList.toggle("bg-white/20", !scrolled);
  navList.classList.toggle("text-white", !scrolled);
  navList.classList.toggle("bg-white/70", scrolled);
  navList.classList.toggle("text-black", scrolled);
  navList.classList.toggle("shadow-md", scrolled);
  navList.classList.toggle("shadow-xl", !scrolled);

  // logo crossfade
  logoPutih.classList.toggle("opacity-0", scrolled);
  logoColor.classList.toggle("opacity-0", !scrolled);

  // tombol search melebar pelan, navList ikut geser halus
  searchBtn.classList.toggle("w-0", !scrolled);
  searchBtn.classList.toggle("opacity-0", !scrolled);
  searchBtn.classList.toggle("pointer-events-none", !scrolled);
  searchBtn.classList.toggle("w-[54px]", scrolled);
  searchBtn.classList.toggle("opacity-100", scrolled);
  searchWrap.classList.toggle("ml-3", scrolled);
  searchWrap.classList.toggle("ml-0", !scrolled);
}
let resizeTimeoutnav;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimeoutnav);
  resizeTimeoutnav = setTimeout(() => {
    navOffset = getNavOffset();
    updateNavBarState();
  }, 100);
});

let navTicking = false;
window.addEventListener("scroll", () => {
  if (navTicking) return;
  navTicking = true;
  requestAnimationFrame(() => {
    navTicking = false;
    updateNavBarState();
  });
});

// jalankan sekali di awal
updateNavBarState();

searchBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  searchDropdown.classList.toggle("hidden");
});

document.addEventListener("click", (e) => {
  if (
    !searchDropdown.classList.contains("hidden") &&
    !searchDropdown.contains(e.target) &&
    !searchBtn.contains(e.target)
  ) {
    searchDropdown.classList.add("hidden");
  }
});
