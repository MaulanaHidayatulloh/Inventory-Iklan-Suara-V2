const floatingMenuBtn = document.getElementById("floatingMenuBtn");
const menuText = document.getElementById("menuText");
const menuIcon = document.getElementById("menuIcon");
const floatingMenuDropdown = document.getElementById("floatingMenuDropdown");

// Warna berubah saat halaman mulai di-scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    // Sudah scroll
    floatingMenuBtn.classList.remove("bg-white/20");
    floatingMenuBtn.classList.add("bg-white/70");

    menuText.classList.remove("text-white");
    menuText.classList.add("text-black");

    menuIcon.classList.remove("text-white");
    menuIcon.classList.add("text-black");
  } else {
    // Kembali ke posisi paling atas
    floatingMenuBtn.classList.remove("bg-white/70");
    floatingMenuBtn.classList.add("bg-white/20");

    menuText.classList.remove("text-black");
    menuText.classList.add("text-white");

    menuIcon.classList.remove("text-black");
    menuIcon.classList.add("text-white");
  }
});

floatingMenuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  floatingMenuDropdown.classList.toggle("hidden");
});

document.addEventListener("click", (e) => {
  if (
    !floatingMenuDropdown.classList.contains("hidden") &&
    !floatingMenuDropdown.contains(e.target) &&
    !floatingMenuBtn.contains(e.target)
  ) {
    floatingMenuDropdown.classList.add("hidden");
  }
});

// Dropdown auto ketutup begitu salah satu menu-nya diklik
mobileNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    floatingMenuDropdown.classList.add("hidden");
  });
});
