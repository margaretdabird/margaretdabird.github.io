/* About page: the yellow placeholders, the note form at the bottom, and the pop-up photos */

// 1. The yellow counter in the corner. Click it to jump to the next one.
const counter = document.createElement("button");
counter.type = "button";
counter.className = "todo-count";
document.body.append(counter);
let next = 0;

function countTodos() {
  const left = document.querySelectorAll(".todo").length;
  counter.hidden = left === 0;
  counter.textContent = `${left} placeholder${left === 1 ? "" : "s"} left ↓`;
}
counter.addEventListener("click", () => {
  const all = document.querySelectorAll(".todo");
  all[next++ % all.length].scrollIntoView({ block: "center" });
});

// 2. Pictures: if the file isn't in assets/images/about/ yet, show a yellow box
document.querySelectorAll("img[data-todo]").forEach((img) => {
  const showBox = () => {
    const box = document.createElement("div");
    box.className = "todo todo-picture";
    [["todo-tag", "Placeholder"], ["todo-what", img.dataset.todo], ["todo-file", `${img.getAttribute("src").split("/").pop()} (${img.dataset.shape})`]].forEach(([name, text]) => {
      const line = document.createElement("span");
      line.className = name;
      line.textContent = text;
      box.append(line);
    });
    img.replaceWith(box);
    countTodos();
  };
  if (img.complete && !img.naturalWidth) showBox();
  else img.addEventListener("error", showBox);
});

countTodos();

// 3. The note form. It says what's missing while you type, then sends the note
//    through Formspree. Paste the form's link between the quotes below. While it's
//    empty, the button opens the visitor's own email app instead.
const FORM_LINK = "https://formspree.io/f/xdezwzqv";

const note = document.querySelector(".note");
const missing = document.querySelector(".note-missing");
const sendButton = note.querySelector("button");
const say = (text) => { if (missing.textContent !== text) missing.textContent = text; };

function checkNote() {
  const name = note.elements.name.value.trim();
  const email = note.elements.email.value.trim();
  const message = note.elements.message.value.trim();
  const emailWorks = email !== "" && note.elements.email.validity.valid;
  const needs = [];
  if (!name) needs.push("your name");
  if (!emailWorks) needs.push(email ? "the rest of your email" : "your email");
  if (!message) needs.push("your message");

  if (!needs.length) say("Missing: nothing. Look at you go.");
  else say(`${name ? `Hi, ${name}! ` : ""}Missing: ${needs.join(", ")}.`);
  return { name, email, message, emailWorks };
}

note.addEventListener("input", checkNote);
note.addEventListener("submit", async (e) => {
  e.preventDefault();
  const { name, message, emailWorks } = checkNote();
  if (!name) return note.elements.name.focus();
  if (!emailWorks) return note.elements.email.focus();
  if (!message) return note.elements.message.focus();

  if (!FORM_LINK) {
    const myEmail = document.querySelector(".copy").dataset.copy;
    window.location.href = `mailto:${myEmail}?subject=${encodeURIComponent(`Hi from ${name}`)}&body=${encodeURIComponent(message)}`;
    return;
  }

  sendButton.disabled = true;
  sendButton.textContent = "Sending...";
  try {
    const reply = await fetch(FORM_LINK, { method: "POST", body: new FormData(note), headers: { Accept: "application/json" } });
    if (!reply.ok) throw new Error("not sent");
    note.reset();
    say(`Got it, ${name}! I’ll write back soon.`);
  } catch {
    say("That didn’t send. My email’s right below, try me there.");
  }
  sendButton.disabled = false;
  sendButton.textContent = "Send it my way";
});
checkNote();

// 4. The photos that pop up from bold words: keep them on the screen
document.querySelectorAll(".peek").forEach((word) => {
  const card = word.querySelector(".peek-card");
  const place = () => {
    const box = word.getBoundingClientRect();
    const start = box.left + box.width / 2 - card.offsetWidth / 2;
    const fits = clamp(start, 12, document.documentElement.clientWidth - card.offsetWidth - 12);
    card.style.setProperty("--shift", `${fits - start}px`);
    word.classList.toggle("below", box.top < card.offsetHeight + 80);
  };
  word.addEventListener("pointerenter", place);
  word.addEventListener("focus", place);
  addEventListener("resize", place);
  place();
});
