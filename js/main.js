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
function setupContact() {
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
      fields.intent +
      " inquiry — " +
      (fields.project || fields.position) +
      (company ? " · " + company : "");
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
}
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const start = $("#home");
function setupHome() {
  setupContact();
  const rail = $(".rail"),
    track = $(".track"),
    expand = $("#expand");
  for (const cell of [...track.children]) {
    const clone = cell.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.append(clone);
  }
  const original = expand.innerHTML;
  expand.onclick = () => {
    const open = rail.classList.toggle("expanded");
    expand.setAttribute("aria-expanded", open);
    expand.innerHTML = open ? "Show fewer skills" : original;
  };
  const links = [...nav.querySelectorAll("a")];
  const sections = links.map((a) => $(a.hash));
  const works = [...document.querySelectorAll(".work")];
  const selectors = [...document.querySelectorAll(".index a")];
  const sky = $(".sky");
  const goUp = $(".return");
  function showSection() {
    document.body.classList.toggle("start", scrollY < 40);
    goUp.classList.toggle("on", scrollY > innerHeight * 0.95);
    const y = innerHeight * 0.36;
    sections.forEach((s, i) => {
      const { top, bottom } = s.getBoundingClientRect();
      const active = top <= y && bottom > y;
      links[i].classList.toggle("active", active);
      if (active) links[i].setAttribute("aria-current", "location");
      else links[i].removeAttribute("aria-current");
    });
    let index = 0;
    works.forEach((el, i) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.48) index = i;
    });
    selectors.forEach((a, i) => a.classList.toggle("current", index === i));
    if (scrollY < start.offsetHeight + 200)
      sky.style.setProperty("--shift", reduceMotion.matches ? "0px" : scrollY * 0.24 + "px");
  }
  showSection();
  addEventListener("scroll", showSection, { passive: true });
  addEventListener("resize", showSection);
  if (!reduceMotion.matches) {
    const reveal = new IntersectionObserver(
      (records) => {
        for (const record of records)
          if (record.isIntersecting) {
            record.target.animate(
              [
                { opacity: 0.3, transform: "translateY(24px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              { duration: 640, easing: "cubic-bezier(.22,.61,.36,1)" },
            );
            reveal.unobserve(record.target);
          }
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    document
      .querySelectorAll(".heading,.work,.roles details,.pair article,.featured article,form")
      .forEach((el) => reveal.observe(el));
  }
}
function setupArchive() {
  const search = $("#search"),
    liveOnly = $("#live-only"),
    category = $("#filter"),
    clear = $("#clear");
  const cards = [...document.querySelectorAll(".repo")];
  function filter() {
    let count = 0;
    const words = search.value.toLowerCase().trim().split(/\s+/);
    for (const card of cards) {
      const match = words.every((word) =>
        (card.textContent + " " + card.dataset.tools).toLowerCase().includes(word),
      );
      card.hidden =
        (liveOnly.checked && !card.querySelector(".launch")) ||
        !match ||
        !!(category.value && category.value !== card.dataset.category);
      if (!card.hidden) count++;
    }
    $("#count").textContent = count
      ? count + " of " + cards.length + " projects"
      : "No matches. Try a different search or category.";
    clear.hidden = count !== 0;
  }
  search.oninput = filter;
  category.onchange = liveOnly.onchange = filter;
  clear.onclick = () => {
    liveOnly.checked = false;
    search.value = category.value = "";
    filter();
    search.focus();
  };
  addEventListener("pageshow", filter);
  filter();
}
if (start) setupHome();
else setupArchive();
function progress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $(".progress").style.setProperty("--progress", max > 0 ? scrollY / max : 0);
}
addEventListener("scroll", progress, { passive: true });
new ResizeObserver(progress).observe(document.body);

function setupWalkthroughs() {
  const modal = document.createElement("dialog");
  modal.className = "walkthrough";
  modal.setAttribute("aria-labelledby", "project-title");
  modal.innerHTML = `
 <div class="story-head"><h2 id="project-title"></h2><button autofocus type="button" class="dismiss" aria-label="Close project">×</button></div>
 <div class="story-content">
   <figure>
     <a class="full-image" target="_blank" rel="noopener" aria-label="Open full-size screenshot in a new tab"><img alt=""><span aria-hidden="true">↗</span></a>
     <figcaption>
      <span class="caption" aria-live="polite"></span>
      <div class="controls"><button type="button" aria-label="Previous screenshot">←</button><span class="counter"></span><button type="button" aria-label="Next screenshot">→</button></div>
     </figcaption>
   </figure>
   <div class="label">How it works</div>
   <p class="explain"></p>
   <div class="project-actions"></div>
   <small class="cold-start">The hosted demo may take a minute or two to start.</small>
 </div>`;
  document.body.append(modal);
  const find = (selector) => modal.querySelector(selector);
  let slides = [],
    current = 0;
  function showSlide(n) {
    if (!slides.length) return;
    current = (n + slides.length) % slides.length;
    const [src, caption] = slides[current];
    find("img").alt = caption;
    find("img").src = src;
    find(".full-image").href = src;
    find(".caption").textContent = caption;
    find(".counter").textContent = current + 1 + " / " + slides.length;
  }
  find(".dismiss").onclick = () => modal.close();
  modal.onclick = (e) => {
    if (e.target === modal) modal.close();
  };
  find(".controls button:first-child").onclick = () => showSlide(current - 1);
  find(".controls button:last-child").onclick = () => showSlide(current + 1);
  modal.onkeydown = (e) => {
    if (e.key === "ArrowRight") showSlide(current + 1);
    if (e.key === "ArrowLeft") showSlide(current - 1);
  };
  for (const card of document.querySelectorAll("[data-project]")) {
    const open = card.querySelector(".story");
    card.addEventListener("click", (e) => {
      if (e.target.closest("a") || window.getSelection()?.toString()) return;
      const tour = walkthroughs[card.dataset.project];
      slides = tour.slides;
      find("#project-title").textContent = card.querySelector("h3").textContent;
      find(".explain").textContent = tour.description;
      find("figure").hidden = !slides.length;
      find(".controls").hidden = slides.length < 2;
      showSlide(0);
      const links = [...card.querySelectorAll(".project-actions a")].map((link) => link.cloneNode(true));
      find(".project-actions").replaceChildren(...links);
      find(".cold-start").hidden = !links.some((link) => link.hostname.endsWith(".onrender.com"));
      open.focus({ preventScroll: true });
      modal.showModal();
      modal.scrollTop = 0;
    });
  }
}
setupWalkthroughs();
