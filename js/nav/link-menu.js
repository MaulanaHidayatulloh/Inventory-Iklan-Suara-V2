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
