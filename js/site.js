/* Shared by every page: page color, menu background and the copy button.
   Load this before the page's own script. */

const root = document.documentElement;
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches; // person prefers less motion
const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

// Runs a function while the page scrolls, at most once per frame
function whileScrolling(update) {
  let waiting = false;
  window.addEventListener("scroll", () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => { update(); waiting = false; });
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
}


/* 1. Page color and menu background */
const sections = document.querySelectorAll("main [data-tone]");
const firstTone = root.dataset.tone;

whileScrolling(() => {
  // Menu gets its frosted background
  root.classList.toggle("scrolled", window.scrollY > 24);

  // Page color matches the section crossing the middle of the screen
  let tone = firstTone;
  sections.forEach((s) => { if (s.getBoundingClientRect().top < window.innerHeight * 0.55) tone = s.dataset.tone; });
  if (root.dataset.tone !== tone) root.dataset.tone = tone;
});


/* 2. Copy email button */
const copy = document.querySelector(".copy");

// Backup for browsers that block the normal clipboard
function copyOldWay(text) {
  const box = document.createElement("textarea");
  box.value = text;
  box.style.position = "fixed";
  box.style.opacity = 0;
  document.body.append(box);
  box.select();
  const worked = document.execCommand("copy");
  box.remove();
  copy.focus({ preventScroll: true });
  return worked;
}

copy.addEventListener("click", async () => {
  let worked = true;
  try { await navigator.clipboard.writeText(copy.dataset.copy); }
  catch { worked = copyOldWay(copy.dataset.copy); }
  const message = worked ? "Copied!" : "Couldn’t copy";
  copy.textContent = message;
  document.querySelector(".copy-status").textContent = message;
  setTimeout(() => { copy.textContent = "Copy email"; }, 1800);
});

/* Footer year: always shows the current year */
document.querySelectorAll(".year").forEach((el) => { el.textContent = new Date().getFullYear(); });
