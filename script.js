// Contact details: change these and they update everywhere on the page.
const CONFIG = {
  whatsapp: "918328471080", // country code + number, digits only
  phoneDisplay: "+91 83284 71080",
  email: "deepthi97b@gmail.com",
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lerp = (a, b, t) => a + (b - a) * t;

$$('[data-config="phone"]').forEach((a) => { a.textContent = CONFIG.phoneDisplay; a.href = `tel:+${CONFIG.whatsapp}`; });
$$('[data-config="email"]').forEach((a) => { a.textContent = CONFIG.email; a.href = `mailto:${CONFIG.email}`; });
$("#waFloat").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hi Deepthi, I'd like to know more about planning an event.")}`;
$("#year").textContent = new Date().getFullYear();

// Start the intro animation once the page has painted
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("is-ready")));

// ---------- Nav: solid after scrolling, tucks away when scrolling down ----------
const nav = $("#nav");
let lastY = scrollY;
function updateNav() {
  const y = scrollY;
  nav.classList.toggle("is-scrolled", y > 60);
  nav.classList.toggle("is-hidden", y > lastY + 4 && y > innerHeight * 0.8 && !nav.classList.contains("is-open"));
  if (y < lastY - 4) nav.classList.remove("is-hidden");
  lastY = y;
}
$("#burger").addEventListener("click", () => nav.classList.toggle("is-open"));
$$("#navLinks a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("is-open")));

// ---------- Page colour melts into each section's tone ----------
const themeIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) document.body.dataset.page = e.target.dataset.theme; });
}, { rootMargin: "-45% 0px -45% 0px" });
$$("[data-theme]").forEach((s) => themeIO.observe(s));

// ---------- Reveal on scroll, staggered within each group ----------
$$(".section__title").forEach((t) => t.classList.add("reveal"));
$$(".services__grid, .steps__grid, .reviews__grid, .reels__grid, .contact__info").forEach((group) => {
  [...group.children].forEach((child, i) => {
    if (!child.classList.contains("reveal-img")) child.classList.add("reveal");
    child.style.setProperty("--d", `${(i % 3) * 0.12 + Math.floor(i / 3) * 0.06}s`);
  });
});
$$(".card").forEach((card) => {
  const img = card.querySelector(".reveal-img");
  card.classList.add("reveal");
  if (img) img.style.setProperty("--d", getComputedStyle(card).getPropertyValue("--d"));
});
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    e.target.querySelectorAll(".reveal-img").forEach((el) => el.classList.add("is-in"));
    io.unobserve(e.target);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
$$(".reveal, .reveal-img").forEach((el) => io.observe(el));

// ---------- Smooth scroll-linked motion (hero drift + gliding gallery) ----------
const hero = $(".hero");
const heroMedia = $(".hero__img");
const heroContent = $(".hero__content");
const gallery = $("#gallery");
const track = $("#galleryTrack");
const intro = $(".gallery__intro");
let galleryX = 0;

function galleryTarget() {
  if (innerWidth <= 820) return 0;
  const total = gallery.offsetHeight - innerHeight;
  const progress = Math.min(Math.max(-gallery.getBoundingClientRect().top / total, 0), 1);
  return (track.scrollWidth + intro.offsetWidth - innerWidth) * progress;
}

function frame() {
  updateNav();
  const y = scrollY;
  const h = hero.offsetHeight;
  if (y < h && !reduceMotion) {
    const p = y / h;
    heroMedia.style.translate = `0 ${y * 0.25}px`;
    heroContent.style.transform = `translateY(${y * -0.12}px)`;
    heroContent.style.opacity = String(1 - p * 1.3);
  }
  const target = galleryTarget();
  galleryX = reduceMotion ? target : lerp(galleryX, target, 0.09);
  if (Math.abs(galleryX - target) < 0.3) galleryX = target;
  const t = `translate3d(${-galleryX.toFixed(1)}px,0,0)`;
  track.style.transform = t;
  intro.style.transform = t;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---------- Enquiry form opens WhatsApp with the details filled in ----------
$("#enquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const lines = [
    "Hi Deepthi, I'd like to enquire about an event.",
    "",
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    `Event: ${f.type}`,
    f.date && `Date: ${f.date}`,
    f.guests && `Guests: about ${f.guests}`,
    f.message && `Details: ${f.message}`,
  ].filter(Boolean);
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
});

// Some browsers skip autoplay; start the muted videos ourselves
$$("video[autoplay]").forEach((v) => { v.muted = true; v.play().catch(() => {}); });
