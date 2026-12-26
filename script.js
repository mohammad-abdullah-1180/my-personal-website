// 1. YOUR LINKS: type them between the quotes
const LINKS = {
  github: "https://github.com/mohammad-abdullah-1180",
  email: "mohammadabdullah30122001@gmail.com",
  linkedin: ""  // ADD LATER, e.g. "https://www.linkedin.com/in/your-id"
};
document.querySelectorAll("[data-link]").forEach(a => {
  const key = a.dataset.link, value = LINKS[key];
  if (value) a.href = key === "email" ? "mailto:" + value : value;
  else a.title = "Link not added yet";
});

// 2. Photo: try .webp, then .jpg, otherwise show the "N." placeholder
const photo = document.getElementById("photo");
function photoFailed() {
  if (photo.src.endsWith(".webp")) photo.src = "assets/profile.jpg";
  else photo.hidden = true;
}
photo.addEventListener("error", photoFailed);
if (photo.complete && !photo.naturalWidth) photoFailed();

// 3. Mobile menu
const menu = document.querySelector(".menu"), nav = document.getElementById("links");
function setMenu(open) { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); }
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = () => setMenu(false);
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

// 4. Progress bar and navigation background
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.querySelector(".progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
  document.querySelector(".nav").classList.toggle("scrolled", scrollY > 20);
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// 5. Reveal on scroll and highlight the current section
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove("hide"); reveal.unobserve(e.target); }
  }));
  if (!calm) document.querySelectorAll(".reveal").forEach(el => { el.classList.add("hide"); reveal.observe(el); });
  const spy = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) nav.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section").forEach(s => spy.observe(s));
}

// 6. Decorative hexagon "map" (not real data)
let hex = "";
for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
  const x = 30 + c * 40 + (r % 2) * 20, y = 35 + r * 36;
  const d = Math.min(Math.hypot(x - 100, y - 100), Math.hypot(x - 230, y - 210));
  if (Math.hypot(x - 165, y - 145) > 160) continue;
  const pts = [[0,-22],[19,-11],[19,11],[0,22],[-19,11],[-19,-11]].map(p => `${x+p[0]},${y+p[1]}`).join(" ");
  hex += `<polygon points="${pts}" fill="${d < 55 ? "#C8A96B" : "#A9B9A7"}" opacity="${Math.max(.15, .95 - d / 160)}"/>`;
}
document.getElementById("hexmap").innerHTML = hex;

// 7. Connected dots behind the hero
const canvas = document.getElementById("dots"), ctx = canvas.getContext("2d");
let dots = [], visible = true;
function size() {
  canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
  dots = Array.from({ length: Math.min(55, canvas.width / 22) }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 }));
  draw();
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach((a, i) => {
    ctx.fillStyle = "#28483d55"; ctx.fillRect(a.x, a.y, 3, 3);
    dots.slice(i + 1).forEach(b => {
      if (Math.hypot(a.x - b.x, a.y - b.y) < 110) {
        ctx.strokeStyle = "#28483d1c"; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    });
  });
}
function move() {
  if (visible) {
    dots.forEach(d => { d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
      if (d.y < 0 || d.y > canvas.height) d.vy *= -1; });
    draw();
  }
  requestAnimationFrame(move);
}
addEventListener("resize", size); size();
if (!calm) {
  if ("IntersectionObserver" in window) new IntersectionObserver(e => visible = e[0].isIntersecting).observe(canvas);
  move();
}
