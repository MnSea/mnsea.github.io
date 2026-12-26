// SPDX-License-Identifier: AGPL-3.0-only
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panel = document.querySelector("#panel");
const image = document.querySelector("#shot");
const original = document.querySelector(".screen");
const caption = document.querySelector("#caption");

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
