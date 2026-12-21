/* Everything that moves or changes on the home page.
   Each numbered part works on its own. js/site.js loads first. */

const hero = document.querySelector(".hero");


/* 1. Projects, built from the list in projects.js */
const list = document.querySelector(".projects");

function add(parent, tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  parent.append(el);
  return el;
}

projects.forEach((project) => {
  const item = add(list, "li", "project");

  // Until a project has its own page, it opens the "coming soon" page
  const page = project.page || "coming-soon.html";

  const picture = add(item, "a", "project-picture");
  picture.href = page;
  picture.tabIndex = -1; // the small link below goes to the same place
  const img = add(picture, "img", "");
  img.src = project.image;
  img.alt = project.alt;
  img.draggable = false;

  // The name turns the project's own colors on hover (see .project-name in style.css)
  const name = add(add(item, "h3", "project-name"), "a", "");
  name.href = page;
  name.tabIndex = -1;
  const [main, pop] = project.colors || [];
  if (main) item.style.setProperty("--main", main);
  if (pop) item.style.setProperty("--pop", pop);
  name.textContent = project.pop ? project.title.replace(project.pop, "") : project.title;
  if (project.pop) add(name, "span", "", project.pop);
  add(item, "p", "project-line", project.line);
  const foot = add(item, "div", "project-foot");
  add(foot, "p", "project-type", project.type);
  const look = add(foot, "a", "project-look", `${project.look} →`);
  look.href = page;
  look.setAttribute("aria-label", `${project.look}: ${project.title}`);
});


/* 2. The row of projects rises into place the first time you scroll to it */
new IntersectionObserver((entries, watcher) => {
  if (!entries.some((entry) => entry.isIntersecting)) return;
  list.classList.add("seen");
  watcher.disconnect();
}, { rootMargin: "0px 0px -8% 0px" }).observe(list);


/* 3. The changing word in the intro. It runs through this list once and
      stops on the last one. Change the words or colors here.
      The circle behind your photo uses these colors too (part 6). */
const jobs = [
  { word: "graphic",    color: "var(--clay)" },
  { word: "brand",      color: "var(--denim)" },
  { word: "web",        color: "var(--moss)" },
  { word: "print",      color: "var(--violet)" },
  { word: "multimedia", color: "var(--rose-deep)" }
];
const swap = document.querySelector(".swap");
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

let introPlaying = !calm;
let newest = 0;

// Changes the word, and the color the circle takes while you hover your photo
async function showJob(job) {
  const mine = ++newest;
  if (!calm) {
    swap.animate({ opacity: 0, transform: "translateY(-.35em)" }, { duration: 260, easing: "ease-in", fill: "forwards" });
    await wait(260);
    if (mine !== newest) return; // a newer word took over
    swap.getAnimations().forEach((a) => a.cancel());
    swap.animate([{ opacity: 0, transform: "translateY(.35em)" }, { opacity: 1, transform: "none" }], { duration: 480, easing: "cubic-bezier(.2,.8,.2,1)" });
  }
  swap.textContent = job.word;
  swap.style.color = job.color;
  hero.style.setProperty("--job", job.color);
}

async function playJobs() {
  for (const job of jobs) {
    await showJob(job);
    await wait(1250);
  }
  introPlaying = false;
}
if (!calm) setTimeout(playJobs, 1500);


/* 4. Things that follow the scroll */
const serviceRows = document.querySelectorAll(".services li");

whileScrolling(() => {
  const screen = window.innerHeight;

  // Rose fades to cream while the work section slides up
  hero.style.setProperty("--fade", clamp(window.scrollY / (screen * 0.75), 0, 1).toFixed(3));

  // Big words slide in from the sides
  serviceRows.forEach((row) => {
    const top = row.getBoundingClientRect().top;
    row.style.setProperty("--slide", clamp((top - screen * 0.5) / (screen * 0.5), 0, 1).toFixed(3));
  });
});


/* 5. Company logos: repeat the row so it loops, and ease to a stop on hover */
const marquee = document.querySelector(".marquee");
const row = marquee.querySelector("ul");
const logos = [...row.children];

if (!calm) {
  // Add copies until the row is long enough to loop on wide screens
  for (let i = 0; i < 2; i++) {
    logos.forEach((logo) => {
      const copyOf = logo.cloneNode(true);
      copyOf.setAttribute("aria-hidden", "true");
      row.append(copyOf);
    });
  }

  const fullSpeed = 55; // pixels per second
  let speed = fullSpeed, target = fullSpeed, x = 0, last = null, frame = 0;

  const stop = () => { target = 0; };
  const go = () => { target = fullSpeed; };
  marquee.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") stop(); });
  marquee.addEventListener("pointerleave", go);
  marquee.addEventListener("focus", stop);
  marquee.addEventListener("blur", go);

  const slide = (now) => {
    const seconds = last === null ? 0 : Math.min((now - last) / 1000, 0.05);
    last = now;
    speed += (target - speed) * Math.min(seconds * 5, 1);
    const oneSet = row.children[logos.length].offsetLeft - row.children[0].offsetLeft;
    x = (x + speed * seconds) % oneSet;
    row.style.transform = `translateX(${-x}px)`;
    frame = requestAnimationFrame(slide);
  };

  // Only move while the logos are on screen, so the rest of the page stays quick
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    last = null;
    if (entry.isIntersecting) frame = requestAnimationFrame(slide);
  }).observe(marquee);
}

// Phones can't hover, so logos turn color as they cross the middle
if (window.matchMedia("(hover: none)").matches) {
  const middle = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("lit", entry.isIntersecting));
  }, { rootMargin: "0px -48% 0px -48%" });
  [...row.children].forEach((logo) => middle.observe(logo));
}


/* 6. Your photo says hello: on hover, or with a tap on a phone.
      The circle and the word in the intro change color together, using
      the list in part 3, and go back to "multimedia" when you leave. */
const portrait = document.querySelector(".portrait");
const disc = portrait.querySelector(".disc");

let turn = 0;

function hello() {
  portrait.classList.add("hello");
  // While the intro is still playing, the circle just follows along with it
  if (!introPlaying) showJob(jobs[turn++ % (jobs.length - 1)]);
}
function goodbye() {
  portrait.classList.remove("hello");
  disc.style.translate = "";
  if (!introPlaying) showJob(jobs[jobs.length - 1]);
}

portrait.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hello(); });
portrait.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") goodbye(); });
portrait.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse" || calm) return;
  // The circle leans away from the cursor, up to 22 pixels
  const box = portrait.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width - 0.5;
  const y = (e.clientY - box.top) / box.height - 0.5;
  disc.style.translate = `${-x * 44}px ${-y * 44}px`;
});
portrait.addEventListener("click", () => {
  if (window.matchMedia("(hover: none)").matches) portrait.classList.contains("hello") ? goodbye() : hello();
});
