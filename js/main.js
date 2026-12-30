const $ = (selector) => document.querySelector(selector);
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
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
const topLink = $(".top");
function updateNav() {
  let index = 0;
  sections.forEach((s, i) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.34) index = i;
  });
  if (innerHeight + scrollY >= document.body.offsetHeight - 4) index = sections.length - 1;
  links.forEach((a, i) => {
    a.classList.toggle("active", i === index);
    if (i === index) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
  topLink.classList.toggle("visible", scrollY > 450);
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
const rail = $(".rail"),
  track = $(".track"),
  expand = $("#expand");
for (const item of [...track.children]) {
  const clone = item.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  track.append(clone);
}
expand.onclick = () => {
  const open = rail.classList.toggle("all");
  expand.setAttribute("aria-expanded", open);
  expand.textContent = open ? "Show Fewer Skills" : "View All Skills";
  if (rail.getBoundingClientRect().top < 62) $("#skills").scrollIntoView();
};
const collection = $(".collection");
collection.ontoggle = () => {
  $("summary span").textContent = collection.open ? "Show Fewer Credentials" : "View All Credentials";
};
const email = $(".email a").textContent;
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(email);
    $("#status").textContent = "Email copied";
  } catch {
    $("#status").textContent = "Select the email address above to copy it.";
  }
  setTimeout(() => ($("#status").textContent = ""), 3500);
};
$("form").onsubmit = (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const body = data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email");
  location.href =
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent(data.get("subject")) +
    "&body=" +
    encodeURIComponent(body);
};
const titles = ["AI & ML Developer", "Software Developer", "Python Developer"];
let titleIndex = 0;
setInterval(() => {
  if (reduce.matches || document.hidden || scrollY > innerHeight) return;
  const role = $(".role");
  role.style.opacity = ".35";
  setTimeout(() => {
    role.textContent = titles[++titleIndex % titles.length];
    role.style.opacity = "1";
  }, 250);
}, 3600);

// A static sky under reduced motion. Pause rendering offscreen.
const canvas = $("canvas"),
  ctx = canvas.getContext("2d");
let width,
  height,
  stars,
  nodes,
  frame,
  last = 0,
  time = 0;
const pointer = { x: -999, y: -999 };
$("#home").onpointermove = (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY - canvas.getBoundingClientRect().top;
};
$("#home").onpointerleave = () => (pointer.x = -999);
function resize() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  const ratio = Math.min(2, devicePixelRatio);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const point = () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() ** 3 * 1.24 + 0.35,
    a: Math.random() * 6.28,
  });
  stars = Array.from({ length: Math.round((width * height) / 3200) }, point);
  nodes = Array.from({ length: Math.round((width * height) / 13500) }, point);
  paint();
}
function paint() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#d5e3ff";
  for (const s of stars) {
    ctx.globalAlpha = 0.47 + 0.3 * Math.sin(time + s.a);
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  const points = nodes.map((n) => ({
    x: n.x + 21 * Math.cos(n.a + time * 0.16),
    y: n.y + 18 * Math.sin(n.a + time * 0.2),
  }));
  points.push(pointer);
  ctx.strokeStyle = "#a3beff";
  ctx.lineWidth = 0.8;
  for (let i = 0; i < points.length - 1; i++) {
    const p = points[i];
    ctx.globalAlpha = 0.53;
    ctx.fillRect(p.x, p.y, 1.7, 1.7);
    for (let j = i + 1; j < points.length; j++) {
      const q = points[j],
        d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d > 126) continue;
      ctx.globalAlpha = (1 - d / 126) * (q === pointer ? 0.85 : 0.29);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.stroke();
    }
  }
}
function loop(now) {
  if (now - last > 40) {
    time += 0.038;
    last = now;
    paint();
  }
  frame = requestAnimationFrame(loop);
}
function animate() {
  cancelAnimationFrame(frame);
  if (!reduce.matches && !document.hidden && scrollY < height) frame = requestAnimationFrame(loop);
}
resize();
animate();
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(animate).observe(canvas);
document.addEventListener("visibilitychange", animate);
reduce.addEventListener("change", animate);
