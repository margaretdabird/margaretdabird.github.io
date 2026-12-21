/* Only for the Doors page: the sound wave and the app you can tap through. */

/* 1. SOUND WAVE
   Draws the bars from the app icon and moves them to a steady beat.
   data-bars="5" draws just the icon. Without it, the five bars grow
   into a wave as wide as the page, and get louder near the mouse. */
const BEATS = 96;                                  // beats per minute
const ICON = [0.496, 0.327, 0.099];                // the icon's bar heights, from the middle out
const random = (n) => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); };

document.querySelectorAll(".wave").forEach((canvas) => {
  const pen = canvas.getContext("2d");
  const iconOnly = canvas.dataset.bars === "5";
  let width, height, size, step, side, levels, frame, started, mouse = null, loud = 0, spread = calm ? 1 : 0;

  function measure() {
    const sharp = Math.min(devicePixelRatio, 2);
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = width * sharp; canvas.height = height * sharp;
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    size = iconOnly ? width : height * 1.2;        // how big the icon would be here
    step = size * 0.124;                           // space from one bar to the next
    side = iconOnly ? 2 : Math.ceil(width / 2 / step);
    levels = Array(side * 2 + 1).fill(0);
    draw(0);
  }

  function draw(seconds) {
    const beat = seconds * BEATS / 60;
    const drum = calm ? 0.4 : Math.exp(-3.5 * (beat % 1)) * (beat % 4 < 1 ? 1 : 0.7);
    const barWidth = size * 0.047;
    loud += ((mouse === null ? 0 : 1) - loud) * 0.08;
    pen.clearRect(0, 0, width, height);
    pen.fillStyle = "#fff";
    for (let n = -side; n <= side; n++) {
      const away = Math.abs(n), x = width / 2 + n * step, i = n + side;
      // resting height: the icon in the middle, hills and valleys further out
      const rest = away < 3 ? ICON[away] : 0.1 + 0.24 * Math.abs(Math.sin(away * 0.55)) * (0.5 + random(away));
      const hat = Math.exp(-5 * ((beat * 2 + (away % 2) / 2) % 1));
      const sway = Math.sin(seconds * (1.5 + random(n + 50) * 2.5) + random(n) * 6);
      let level = calm ? rest : rest * (0.72 + 0.16 * sway + (away < 3 ? 0.42 * drum : 0.2 * drum + 0.35 * hat));
      if (mouse !== null) level += loud * (iconOnly ? 0.1 + 0.08 * sway : 0.34 * Math.exp(-(((x - mouse) / (step * 2.2)) ** 2)) * (0.8 + 0.2 * sway));
      if (!iconOnly) level *= Math.min(1, Math.max(0, 2.5 + spread * side - away)); // grow out from the middle
      levels[i] = calm ? level : levels[i] + (level - levels[i]) * 0.22;
      if (levels[i] < 0.004) continue;
      const tall = Math.max(barWidth, Math.min(levels[i], iconOnly ? 0.7 : 0.76) * size);
      pen.beginPath();
      pen.roundRect(x - barWidth / 2, height / 2 - tall / 2, barWidth, tall, barWidth / 2);
      pen.fill();
    }
  }

  function play(time) {
    started ??= time;
    spread = Math.min(1, Math.max(0, time - started - 900) / 2600);   // the icon holds for a moment, then grows
    draw(time / 1000);
    frame = requestAnimationFrame(play);
  }

  new ResizeObserver(measure).observe(canvas);
  if (calm) return;                                // still picture for people who prefer less motion
  // Only runs while it's on screen
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(play);
    else started = undefined;
  }, { threshold: 0.15 }).observe(canvas);
  canvas.addEventListener("pointermove", (e) => { mouse = e.offsetX; });
  canvas.addEventListener("pointerleave", () => { mouse = null; });
});


/* 2. THE APP
   Tapping a spot opens its screen and changes the words beside the phone. */
const say = {
  signin: "Start with Sign In. No password needed.",
  home: "The price is already there. Tap the Geese show, or Sam’s cat.",
  artist: "The date, the venue, the price, and where to park.",
  tickets: "From here, Doors would send you to the ticket seller. Tap the back arrow to keep looking.",
  profile: "Sam goes to a lot of shows. Tap the cat to go home."
};
const words = document.querySelector(".try-say");
const appScreens = document.querySelectorAll(".app-screen");

function go(place) {
  words.textContent = say[place];
  if (place === "tickets") return;                 // the prototype stops here
  appScreens.forEach((s) => s.classList.toggle("on", s.dataset.screen === place));
}
document.querySelectorAll(".spot").forEach((spot) => spot.addEventListener("click", () => go(spot.dataset.go)));
document.querySelector(".try-again").addEventListener("click", () => go("signin"));
