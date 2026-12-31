const socialDropdown = document.getElementById("socialDropdown");
const socialBtn = document.getElementById("socialDropdownBtn");
const socialMenu = document.getElementById("socialDropdownMenu");
const socialArrow = document.getElementById("socialDropdownArrow");
const socialLabel = document.getElementById("socialDropdownLabel");
const socialIcon = document.getElementById("socialDropdownIcon");
const socialOptions = socialMenu.querySelectorAll(".social-option");
const socialCards = document.querySelectorAll("[data-platform]");

function toggleSocialMenu(open) {
  socialMenu.classList.toggle("hidden", !open);
  socialArrow.classList.toggle("rotate-180", open);
  socialBtn.setAttribute("aria-expanded", open);
}

function setPlatform(platform) {
  socialOptions.forEach((o) => {
    const active = o.dataset.filter === platform;
    o.classList.toggle("is-active", active);
    if (active) {
      socialLabel.textContent = o.dataset.label;
      socialIcon.innerHTML = o.querySelector("svg").outerHTML;
    }
  });

  socialCards.forEach((card) => {
    const show = platform === "all" || card.dataset.platform === platform;
    card.classList.toggle("platform-hidden", !show);
  });
}

socialBtn.addEventListener("click", () =>
  toggleSocialMenu(socialMenu.classList.contains("hidden")),
);

socialOptions.forEach((o) =>
  o.addEventListener("click", () => {
    setPlatform(o.dataset.filter);
    toggleSocialMenu(false);
  }),
);

document.addEventListener("click", (e) => {
  if (!socialDropdown.contains(e.target)) toggleSocialMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleSocialMenu(false);
});

setPlatform("all");
