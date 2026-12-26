// SPDX-License-Identifier: AGPL-3.0-only
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panel = document.querySelector("#panel");
const image = document.querySelector("#shot");
const original = document.querySelector(".screen");
const caption = document.querySelector("#caption");
const hero = document.querySelector(".hero");
const header = document.querySelector("header");

if ("IntersectionObserver" in window) {
  const headerObserver = new IntersectionObserver(
    ([entry]) => {
      header.classList.toggle("is-visible", entry.intersectionRatio < 0.985);
    },
    { threshold: [0, 0.985, 1] },
  );
  headerObserver.observe(hero);

  const revealTargets = document.querySelectorAll(
    "main > section:not(.hero), footer, .features article, .providers li, .answers details",
  );
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -7% 0px", threshold: 0.12 },
  );
  for (const target of revealTargets) {
    target.dataset.reveal = "";
    revealObserver.observe(target);
  }
  document.documentElement.classList.add("reveal-ready");
} else {
  header.classList.toggle("is-visible", window.scrollY > 24);
  window.addEventListener(
    "scroll",
    () => header.classList.toggle("is-visible", window.scrollY > 24),
    { passive: true },
  );
}

function selectTab(tab) {
  for (const item of tabs) {
    const active = item === tab;
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  }
  panel.setAttribute("aria-labelledby", tab.id);
  image.src = tab.dataset.image;
  image.alt = tab.dataset.alt;
  original.href = tab.dataset.image;
  caption.textContent = tab.dataset.caption;
}

for (const [index, tab] of tabs.entries()) {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (event) => {
    const targets = {
      Home: 0,
      End: tabs.length - 1,
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    const next = tabs[targets[event.key]];
    selectTab(next);
    next.focus();
  });
}
for (const link of document.querySelectorAll("[data-preview]")) {
  link.addEventListener("click", () => {
    selectTab(document.getElementById("tab-" + link.dataset.preview));
  });
}
