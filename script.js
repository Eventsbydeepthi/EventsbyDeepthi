/* ============================================
   Events by Deepthi — interactions
   ============================================ */

// ✦ EDIT YOUR CONTACT DETAILS HERE ✦
const CONFIG = {
  whatsapp: "910000000000",            // country code + number, digits only
  phoneDisplay: "+91 00000 00000",
  email: "hello@eventsbydeepthi.com",
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Apply config ---------- */
$$('[data-config="phone"]').forEach(a => { a.textContent = CONFIG.phoneDisplay; a.href = `tel:+${CONFIG.whatsapp}`; });
$$('[data-config="email"]').forEach(a => { a.textContent = CONFIG.email; a.href = `mailto:${CONFIG.email}`; });
$("#waFloat").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hi Deepthi! I'd love to plan an event with you ✨")}`;
$("#year").textContent = new Date().getFullYear();

/* ---------- Loader ---------- */
document.body.classList.add("is-loading");
const finishLoad = () => {
  $("#loader").classList.add("is-done");
  document.body.classList.remove("is-loading");
  document.body.classList.add("is-ready");
};
window.addEventListener("load", () => setTimeout(finishLoad, 1500));
setTimeout(finishLoad, 4000); // safety net for slow images

/* ---------- Custom cursor ---------- */
if (finePointer) {
  const cur = $("#cursor"), dot = $("#cursorDot");
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`; });
  (function loop() {
    cx += (mx - cx) * 0.16; cy += (my - cy) * 0.16;
    cur.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();
  $$("a, button, .card, .gallery__track figure, input, select, textarea").forEach(el => {
    el.addEventListener("mouseenter", () => cur.classList.add("is-hover"));
    el.addEventListener("mouseleave", () => cur.classList.remove("is-hover"));
  });

  /* magnetic buttons */
  $$(".magnetic").forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
  });

  /* 3D tilt cards */
  $$(".tilt").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  });
}

/* ---------- Nav ---------- */
const nav = $("#nav");
let lastY = 0;
addEventListener("scroll", () => {
  const y = scrollY;
  nav.classList.toggle("is-scrolled", y > 40);
  nav.classList.toggle("is-hidden", y > lastY && y > 400 && !nav.classList.contains("is-open"));
  lastY = y;
}, { passive: true });
$("#burger").addEventListener("click", () => nav.classList.toggle("is-open"));
$$("#navLinks a").forEach(a => a.addEventListener("click", () => nav.classList.remove("is-open")));

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
}, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
$$(".reveal").forEach(el => io.observe(el));

/* ---------- Counters ---------- */
const countIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, to = +el.dataset.to, start = performance.now(), dur = 2000;
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countIO.unobserve(el);
  });
}, { threshold: 0.6 });
$$(".count").forEach(el => countIO.observe(el));

/* ---------- Parallax + horizontal gallery ---------- */
const parallaxEls = $$(".parallax");
const gallery = $("#gallery"), track = $("#galleryTrack");
const heroImg = $(".hero__media img");
const galleryIntro = $(".gallery__intro");

function onScroll() {
  const vh = innerHeight;
  parallaxEls.forEach(el => {
    const r = el.getBoundingClientRect();
    const offset = (r.top + r.height / 2 - vh / 2) * +el.dataset.speed;
    el.style.transform = `translateY(${offset}px)`;
  });

  if (scrollY < vh) heroImg.style.translate = `0 ${scrollY * 0.25}px`;

  if (innerWidth > 860) {
    const r = gallery.getBoundingClientRect();
    const total = gallery.offsetHeight - vh;
    const p = Math.min(Math.max(-r.top / total, 0), 1);
    const shift = (track.scrollWidth + galleryIntro.offsetWidth - innerWidth) * p;
    track.style.transform = galleryIntro.style.transform = `translateX(${-shift}px)`;
  }
}
addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
addEventListener("resize", onScroll);
onScroll();

/* ---------- Testimonials ---------- */
const slides = $$(".love__slide"), dots = $$("#loveDots button");
let current = 0, timer;
function show(i) {
  slides[current].classList.remove("is-active"); dots[current].classList.remove("is-active");
  current = i;
  slides[current].classList.add("is-active"); dots[current].classList.add("is-active");
}
const auto = () => { clearInterval(timer); timer = setInterval(() => show((current + 1) % slides.length), 6000); };
dots.forEach((d, i) => d.addEventListener("click", () => { show(i); auto(); }));
auto();

/* ---------- Enquiry form → WhatsApp ---------- */
$("#enquiryForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const msg = [
    "Hi Deepthi! ✨ I'd love to plan an event with you.",
    "",
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    `Event: ${f.type}`,
    f.date && `Date: ${f.date}`,
    f.guests && `Guests: ~${f.guests}`,
    f.message && `Vision: ${f.message}`,
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});
