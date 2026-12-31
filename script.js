const page = document.querySelector("#page");
const description = document.querySelector("meta[name=description]");
const spanish = document.querySelector("#es");
const english = {
  body: page.cloneNode(true),
  title: document.title,
  description: description.content,
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function language(lang) {
  const es = lang === "es";
  const meta = es ? spanish.dataset : english;
  document.documentElement.lang = lang;
  document.title = meta.title;
  description.content = meta.description;
  page.replaceChildren(
    ...(es ? spanish.content : english.body).cloneNode(true).childNodes,
  );
  try {
    localStorage.setItem("portfolio-lang", lang);
  } catch {}
  highlight();
}
function highlight() {
  const id =
    [...document.querySelectorAll("main section")]
      .filter((el) => el.getBoundingClientRect().top <= 190)
      .at(-1)?.id || "inicio";
  document
    .querySelectorAll(".nav-links a")
    .forEach((a) =>
      a.classList.toggle("active", a.getAttribute("href") === "#" + id),
    );
}
function menu(open) {
  const toggle = document.querySelector(".mobile-menu-btn");
  toggle.classList.toggle("active", open);
  toggle.setAttribute("aria-expanded", String(open));
  document.querySelector("#menu").classList.toggle("open", open);
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.querySelector("#menu.open")) {
    menu(false);
    document.querySelector(".mobile-menu-btn").focus();
  }
});
page.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  menu(!!b && b.matches(".mobile-menu-btn") && !document.querySelector("#menu.open"));
  if (!b) return;
  if (b.id === "lang-toggle") {
    window.ScrollTrigger?.getAll().forEach((s) => s.kill());
    language(document.documentElement.lang === "en" ? "es" : "en");
    document.querySelector("#lang-toggle").focus({ preventScroll: true });
    return;
  }
  if (!b.closest(".filters,.events")) return;
  b.parentElement
    .querySelectorAll("button")
    .forEach((el) => el.setAttribute("aria-pressed", String(el === b)));
  if (b.dataset.filter) {
    const list = b.parentElement.nextElementSibling;
    list
      .querySelectorAll(".project")
      .forEach(
        (card) =>
          (card.hidden =
            b.dataset.filter !== "0" &&
            !card.dataset.categories.split(" ").includes(b.dataset.filter)),
      );
    list.querySelector(".empty").hidden = !!list.querySelector(
      ".project:not([hidden])",
    );
  } else {
    document.querySelector(".flowhead span").textContent = b.textContent;
    document.querySelectorAll(".pulse").forEach((p) =>
      p.getAnimations().forEach((a) => {
        a.cancel();
        a.play();
      }),
    );
  }
});
try {
  if (localStorage.getItem("portfolio-lang") === "es") language("es");
} catch {}
highlight();
window.addEventListener("scroll", highlight, { passive: true });
if (window.gsap && window.ScrollTrigger && !reduced.matches && !location.hash) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".animate-fade-in,.animate-fade-in-delayed", {
    opacity: 0,
    y: 12,
    duration: 0.55,
    stagger: 0.1,
  });
  document.querySelectorAll(".animate-on-scroll").forEach((el) =>
    gsap.from(el, {
      opacity: 0,
      y: 15,
      duration: 0.45,
      scrollTrigger: { trigger: el, start: "top 95%", once: true },
    }),
  );
}
