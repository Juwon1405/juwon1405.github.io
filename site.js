const root = document.documentElement;
const scheme = window.matchMedia("(prefers-color-scheme: dark)");
let preference;
try {
  preference = localStorage.getItem("theme");
} catch {
  // System preferences still work when browser storage is unavailable.
}

function applyTheme() {
  root.dataset.theme = preference || (scheme.matches ? "dark" : "light");
  document
    .getElementById("theme")
    ?.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
}
applyTheme();
scheme.addEventListener("change", applyTheme);

function openSection() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

function enableLens() {
  const field = document.querySelector(".field");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const reset = () => {
    field.style.removeProperty("--x");
    field.style.removeProperty("--y");
  };
  const follow = (event) => {
    if (motion.matches) return;
    const box = field.getBoundingClientRect();
    const position = (value) => Math.min(86, Math.max(14, 100 * value)) + "%";
    field.style.setProperty("--x", position((event.clientX - box.left) / box.width));
    field.style.setProperty("--y", position((event.clientY - box.top) / box.height));
  };
  const update = () => {
    field.classList.toggle("interactive", !motion.matches);
    reset();
  };
  update();
  motion.addEventListener("change", update);
  field.addEventListener("pointermove", follow);
  field.addEventListener("pointerdown", follow);
  field.addEventListener("pointerleave", reset);
  field.addEventListener("pointercancel", reset);
}

function enableResourceSearch() {
  const filter = document.querySelector(".filter");
  const lookup = document.getElementById("lookup");
  const clear = document.getElementById("clear");
  const status = document.querySelector(".matches");
  const groups = Array.from(document.querySelectorAll(".topic"), (group) => ({
    group,
    items: Array.from(group.querySelectorAll("li"), (item) => ({
      item,
      terms: [group.querySelector("h3").textContent, item.textContent, item.dataset.keywords]
        .join(" ").toLowerCase(),
    })),
  }));
  function update() {
    const words = lookup.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const { group, items } of groups) {
      let visible = 0;
      for (const { item, terms } of items) {
        item.hidden = !words.every((word) => terms.includes(word));
        if (!item.hidden) visible++;
      }
      group.hidden = visible === 0;
      count += visible;
    }
    clear.hidden = !lookup.value;
    status.textContent = !words.length ? "" : count
      ? count + (count === 1 ? " resource" : " resources")
      : "No matches. Try a platform or tool such as Windows, Linux or Sigma.";
  }
  function reset() {
    lookup.value = "";
    update();
  }
  filter.hidden = false;
  lookup.addEventListener("input", update);
  clear.addEventListener("click", () => {
    reset();
    lookup.focus();
  });
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches(".topic") && lookup.value) {
      reset();
      target.scrollIntoView();
    }
  });
  window.addEventListener("pageshow", update);
  update();
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("theme");
  button.hidden = false;
  applyTheme();
  button.addEventListener("click", () => {
    preference = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme();
    try {
      localStorage.setItem("theme", preference);
    } catch {
      // Keep the choice for this page even if it cannot be saved.
    }
  });
  const tokyo = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Tokyo",
  });
  const showTime = () => {
    document.getElementById("clock").textContent = tokyo.format(new Date()) + " JST";
  };
  showTime();
  setInterval(showTime, 10000);
  openSection();
  window.addEventListener("hashchange", openSection);
  enableResourceSearch();
  enableLens();
});
