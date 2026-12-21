/* Project pages: the big slide screen and the reels.
   Each part only runs if the page has it. */

// 1. Click a small slide to show it on the big screen
const screenPicture = document.querySelector(".screen img");
const slideButtons = document.querySelectorAll(".slides button");
slideButtons.forEach((button) => button.addEventListener("click", () => {
  const picture = button.querySelector("img");
  screenPicture.src = picture.src;
  screenPicture.alt = picture.alt;
  slideButtons.forEach((b) => b.setAttribute("aria-pressed", b === button));
}));

// 2. Only one reel plays at a time
const reels = document.querySelectorAll(".reels video");
reels.forEach((reel) => reel.addEventListener("play", () => reels.forEach((other) => { if (other !== reel) other.pause(); })));

// 3. Two pictures in one (.flip): hovering is done in CSS. On a phone, tap to swap
document.querySelectorAll(".flip").forEach((flip) => flip.addEventListener("click", () => {
  if (matchMedia("(hover: none)").matches) flip.classList.toggle("on");
}));

// 4. Port City: the pints fill up the first time you scroll to them
const pints = document.querySelector(".pints");
if (pints) new IntersectionObserver(([entry], watcher) => {
  if (entry.isIntersecting) { pints.classList.add("poured"); watcher.disconnect(); }
}, { threshold: 0.35 }).observe(pints);

// 5. Port City: click Hopwell or Tidings in the heading to switch photos
const switchButtons = document.querySelectorAll(".switch button");
const showProduct = (name) => {
  switchButtons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.show === name));
  document.querySelectorAll("[data-product]").forEach((part) => { part.hidden = part.dataset.product !== name; });
};
switchButtons.forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll("[data-product]").forEach((part) => part.classList.add("showing"));
  showProduct(button.dataset.show);
}));
if (switchButtons.length) showProduct(switchButtons[0].dataset.show);

// 6. Port City: the big numbers count up from 0 the first time you scroll to them
const counters = document.querySelector(".tap-numbers");
if (counters && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const numbers = [...counters.querySelectorAll("strong")].map((spot) => {
    const [, amount, ending] = spot.textContent.match(/^(\d+)(.*)$/);   // "135K+" becomes 135 and "K+"
    spot.textContent = 0 + ending;
    return { spot, amount: Number(amount), ending };
  });
  new IntersectionObserver(([entry], watcher) => {
    if (!entry.isIntersecting) return;
    watcher.disconnect();
    const start = performance.now();
    const count = (now) => {
      const time = Math.min(Math.max(now - start, 0) / 1800, 1);
      const progress = 1 - (1 - time) ** 3;   // fast at first, then slows down
      numbers.forEach(({ spot, amount, ending }) => { spot.textContent = Math.round(amount * progress) + ending; });
      if (time < 1) requestAnimationFrame(count);
    };
    requestAnimationFrame(count);
  }, { threshold: 0.35 }).observe(counters);
}
