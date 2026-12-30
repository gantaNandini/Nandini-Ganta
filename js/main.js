const $ = (selector) => document.querySelector(selector);
const menu = $("#menu"),
  nav = $("#nav");
function openMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => openMenu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) openMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    openMenu(false);
    menu.focus();
  }
});
const links = [...nav.querySelectorAll("a")];
const sections = links.map((a) => $(a.hash));
function updateNav() {
  let index = -1;
  sections.forEach((s, i) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.34) index = i;
  });
  if ($("#contact").getBoundingClientRect().top < innerHeight * 0.4) index = -1;
  links.forEach((a, i) => {
    a.classList.toggle("active", i === index);
    if (i === index) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", updateNav, { passive: true });
updateNav();
const theme = $("#theme");
function setTheme(light) {
  document.body.classList.toggle("light", light);
  theme.setAttribute("aria-label", light ? "Use dark theme" : "Use light theme");
}
theme.onclick = () => {
  setTheme(!document.body.classList.contains("light"));
  try {
    localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
  } catch {}
};
try {
  setTheme(localStorage.getItem("theme") === "light");
} catch {}
// A folded line pattern behind the portrait
const ribbon = $(".wave g");
for (let n = 0; n < 48; n++) {
  const t = n / 47;
  const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
  line.setAttribute(
    "d",
    `M0 ${540 + t * 165} C 190 ${610 - 360 * t}, 220 ${220 + 420 * t}, 500 ${245 + 144 * t} S 795 ${625 - 535 * t}, 1100 ${55 + 172 * t}`,
  );
  line.setAttribute("opacity", 0.28 + Math.sin(t * Math.PI) * 0.42);
  ribbon.appendChild(line);
}
const form = $("form");
const statusLine = $("#status");
const address = $(".email a").textContent.trim();
const instruction = "Your email app will open for you to review and send the message.";
function updateFields() {
  const hiring = form.elements.intent.value === "Hiring";
  form.querySelectorAll("[data-mode]").forEach((label) => {
    label.hidden = label.dataset.mode !== form.elements.intent.value;
    label.querySelector("input,select").disabled = label.hidden;
  });
  $("#prompt").textContent = hiring ? "Role details" : "Project details";
  form.elements.message.placeholder = hiring
    ? "Role, location, responsibilities and next steps"
    : "What would you like to build?";
  statusLine.textContent = instruction;
}
form.onchange = (event) => {
  if (event.target.name === "intent") updateFields();
};
addEventListener("pageshow", updateFields);
updateFields();
function buildDraft() {
  const fields = Object.fromEntries(new FormData(form));
  const company = fields.company.trim();
  const subject =
    fields.intent + " inquiry — " + (fields.project || fields.position) + (company ? " · " + company : "");
  const lines = ["Hi Nandini,", "", fields.message.trim(), ""];
  if (fields.project) {
    lines.push("Project: " + fields.project, "Timeline: " + fields.timeline);
    if (fields.budget.trim()) lines.push("Budget: " + fields.budget.trim());
  } else lines.push("Opportunity: " + fields.position);
  lines.push("", fields.name.trim(), company || undefined, fields.email.trim());
  return { subject, body: lines.filter((line) => line !== undefined).join("\n") };
}
form.onsubmit = (event) => {
  event.preventDefault();
  const { subject, body } = buildDraft();
  statusLine.textContent =
    "Send the draft in your email app. If it didn’t open, copy your message and email me directly.";
  location.href =
    "mailto:" + address + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
};
async function copy(text, status, success) {
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = success;
  } catch {
    const box = document.createElement("textarea");
    box.readOnly = true;
    box.value = text;
    box.setAttribute("aria-label", "Text to copy");
    status.textContent = "Select and copy the text below.";
    status.appendChild(box);
    box.select();
  }
}
$("#copy").onclick = () => copy(address, $("#copied"), "Email address copied.");
$("#copybrief").onclick = () => {
  if (!form.reportValidity()) return;
  const { body } = buildDraft();
  copy(body, statusLine, "Message copied. Paste it into an email to " + address + ".");
};
