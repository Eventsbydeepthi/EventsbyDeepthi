// Contact details: change these and they update everywhere on the page.
const CONFIG = {
  whatsapp: "918328471080", // country code + number, digits only
  phoneDisplay: "+91 83284 71080",
  email: "deepthi97b@gmail.com",
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

$$('[data-config="phone"]').forEach((a) => { a.textContent = CONFIG.phoneDisplay; a.href = `tel:+${CONFIG.whatsapp}`; });
$$('[data-config="email"]').forEach((a) => { a.textContent = CONFIG.email; a.href = `mailto:${CONFIG.email}`; });
$("#waFloat").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hi Deepthi, I'd like to know more about planning an event.")}`;
$("#year").textContent = new Date().getFullYear();

// Nav background once you scroll, and mobile menu
const nav = $("#nav");
const updateNav = () => nav.classList.toggle("is-scrolled", scrollY > 60);
addEventListener("scroll", updateNav, { passive: true });
updateNav();
$("#burger").addEventListener("click", () => nav.classList.toggle("is-open"));
$$("#navLinks a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("is-open")));

// Fade sections in as they come into view
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
$$(".reveal").forEach((el) => io.observe(el));

// Gallery slides sideways while you scroll down (desktop only)
const gallery = $("#gallery");
const track = $("#galleryTrack");
const intro = $(".gallery__intro");
function moveGallery() {
  if (innerWidth <= 820) return;
  const total = gallery.offsetHeight - innerHeight;
  const progress = Math.min(Math.max(-gallery.getBoundingClientRect().top / total, 0), 1);
  const shift = (track.scrollWidth + intro.offsetWidth - innerWidth) * progress;
  track.style.transform = intro.style.transform = `translateX(${-shift}px)`;
}
addEventListener("scroll", () => requestAnimationFrame(moveGallery), { passive: true });
addEventListener("resize", moveGallery);
moveGallery();

// Enquiry form opens WhatsApp with the details filled in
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
