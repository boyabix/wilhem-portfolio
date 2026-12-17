const navbar = document.querySelector(".navbar");
const navToggle = document.querySelector(".nav-toggle");
const navList = document.getElementById("main-nav");
function closeNav() {
    navToggle?.setAttribute("aria-expanded", "false");
    navbar?.classList.remove("nav-open");
}
navToggle?.addEventListener("click", () => {
    const opened = navbar.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(opened));
});
navList?.querySelectorAll("a").forEach(a => a.addEventListener("click", closeNav));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeNav(); });
const reveals = document.querySelectorAll(".reveal");
function reveal() {
    reveals.forEach(item => {
        if (item.getBoundingClientRect().top < window.innerHeight - 60) item.classList.add("active");
    });
}
const topBtn = document.getElementById("backToTop");
const progress = document.getElementById("progress-bar");
function onScroll() {
    if (navbar) {
        navbar.style.background = window.scrollY > 60 ? "rgba(10,15,30,.85)" : "rgba(255,255,255,.05)";
        navbar.style.boxShadow = window.scrollY > 60 ? "0 10px 35px rgba(0,0,0,.35)" : "none";
    }
    if (topBtn) topBtn.style.display = window.scrollY > 500 ? "flex" : "none";
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progress) progress.style.width = (height > 0 ? window.scrollY / height * 100 : 0) + "%";
    reveal();
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
window.addEventListener("load", onScroll);
topBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
onScroll();
