const navLinks = document.querySelectorAll(".nav-link");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
const sections = document.querySelectorAll("main section[id]");

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const targetId = link.getAttribute("data-target");
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

mobileNavLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const targetId = link.getAttribute("data-target");
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

function setActive(id) {
  // DESKTOP
  navLinks.forEach((link) => {
    if (link.getAttribute("data-target") === id) {
      link.classList.add("active-nav");
    } else {
      link.classList.remove("active-nav");
    }
  });

  // MOBILE
  mobileNavLinks.forEach((link) => {
    if (link.getAttribute("data-target") === id) {
      link.classList.add("mobile-active-nav");
    } else {
      link.classList.remove("mobile-active-nav");
    }
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActive(entry.target.id);
      }
    });
  },
  {
    threshold: 0,
    // Garis pemicu "aktif" ditaruh di sekitar tengah layar,
    // jadi gak kepengaruh setinggi apapun section-nya
    // (penting buat section panjang & buat layar mobile yg pendek).
    rootMargin: "-45% 0px -50% 0px",
  },
);

sections.forEach((section) => observer.observe(section));

const dropdown = document.getElementById("dropdown-creative");
const btn = document.getElementById("dropdown-btn");
const arrow = document.getElementById("dropdown-arrow");
const menu = document.getElementById("dropdown-menu");
document.body.appendChild(menu); // keluar dari navWrapper (transform) & navList (backdrop-blur)

function positionMenu() {
  const r = btn.getBoundingClientRect();
  menu.style.top = r.bottom + 12 + "px"; // 16 = jarak seperti mt-4
  menu.style.left = r.left + "px";
}

function trackMenu(duration = 400) {
  const start = performance.now();
  (function loop(now) {
    if (menu.classList.contains("hidden")) return;
    positionMenu();
    if (now - start < duration) requestAnimationFrame(loop);
  })(start);
}

function toggleDropdown(open) {
  menu.classList.toggle("hidden", !open);
  arrow.classList.toggle("rotate-180", open);
  btn.setAttribute("aria-expanded", open);
  if (open) {
    positionMenu();
    trackMenu();
  }
}

// jaga posisi saat scroll/resize
window.addEventListener(
  "scroll",
  () => !menu.classList.contains("hidden") && positionMenu(),
  { passive: true },
);
window.addEventListener(
  "resize",
  () => !menu.classList.contains("hidden") && positionMenu(),
);

btn.addEventListener("click", () => {
  toggleDropdown(menu.classList.contains("hidden"));
});

// tutup kalau klik di luar
document.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target) && !menu.contains(e.target))
    toggleDropdown(false);
});
// tutup kalau tekan Esc
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleDropdown(false);
});

// tutup setelah salah satu item diklik
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    document
      .getElementById(a.dataset.target)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    toggleDropdown(false);
  }),
);
// tutup dropdown saat search disentuh / dibuka
["click", "focusin"].forEach((evt) =>
  searchWrapper.addEventListener(evt, () => toggleDropdown(false), true),
);

document.getElementById("searchBtn").addEventListener("click", () => {
  toggleDropdown(false);
});

const dropdownIds = ["creative-quiz", "creative-polling", "creative-game"];
const sectionsDropdown = dropdownIds
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const visible = new Set();

function updateParentActive() {
  btn.classList.toggle("is-active", visible.size > 0);
  mobileCreativeBtn.classList.toggle("is-active", visible.size > 0); // <- tambah ini

  menu.querySelectorAll("a").forEach((a) => {
    const on = visible.has(a.dataset.target);
    a.classList.toggle("is-active-item", on);
  });
}

const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) visible.add(e.target.id);
      else visible.delete(e.target.id);
    });
    updateParentActive();
  },
  { rootMargin: "-40% 0px -50% 0px" }, // aktif saat section ada di sekitar tengah layar
);

sectionsDropdown.forEach((s) => spy.observe(s));

// dropdown mobile

const mobileCreativeBtn = document.getElementById("mobileCreativeBtn");
const mobileCreativeList = document.getElementById("mobileCreativeList");
const mobileCreativeArrow = document.getElementById("mobileCreativeArrow");

function toggleMobileCreative(open) {
  mobileCreativeList.classList.toggle("hidden", !open);
  mobileCreativeList.classList.toggle("flex", open);
  mobileCreativeArrow.classList.toggle("rotate-180", open);
  mobileCreativeBtn.setAttribute("aria-expanded", open);
}

mobileCreativeBtn.addEventListener("click", () => {
  toggleMobileCreative(mobileCreativeList.classList.contains("hidden"));
});
