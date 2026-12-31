import {
  translations,
  profile,
  companies,
  content,
  metrics,
  cases,
  casePath,
  projects,
  lab,
  insights,
} from "./data.mjs";
const paths = [
  "M3 19V5h18v14z M3 9h18 M7 7h1",
  "M3 3h18v7H3z M3 14h18v7H3z M6 6h2 M6 17h2",
  "M3 18l6-6 4 3 8-9 M15 6h6v6",
  "M3 4h6v6H3z M15 14h6v6h-6z M9 7h9v7",
  "M18 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M16 15l5 6",
  "M7 6l-5 6 5 6 M17 6l5 6-5 6 M14 3l-4 18",
  "M4 4h16v16H4z M8 16v-3 M12 16V8 M16 16v-6",
];
const icon = (i) =>
  `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[i]}"/></svg>`;
export function render(lang, tracking, study) {
  const en = lang === "en",
    t = (a, b) => (en ? a : b),
    local = (pair) => t(...pair),
    copy = translations[lang],
    data = content(t);
  const nav = tracking
    ? {
        expertise: t("Expertise", "Especialidades"),
        cases: t("Case Studies", "Casos"),
        process: t("Process", "Proceso"),
        tools: t("Tools", "Herramientas"),
        contacto: copy.nav.contact,
      }
    : {
        inicio: copy.nav.home,
        "sobre-mi": copy.nav.about,
        experiencia: copy.nav.experience,
        proyectos: copy.nav.projects,
        contacto: copy.nav.contact,
      };
  const back = t("Back to main portfolio", "Volver al portfolio");
  const links =
    Object.entries(nav)
      .map(
        ([id, label]) =>
          `<li><a href="${study ? "/tracking/" : ""}#${id}">${label}</a></li>`,
      )
      .join("") +
    (tracking
      ? `<li><a href="/" aria-label="${back}">← Portfolio</a></li>`
      : "");
  const brand = tracking ? "<small> / Tracking</small>" : "";
  const header = `<header class="main-header">
        <div class="header-container">
            <a href="#inicio" class="logo">SL<span class="logo-dot">.</span>${brand}</a>
            <div class="header-right">
                <nav class="desktop-nav" aria-label="${t("Main", "Principal")}">
                    <ul class="nav-links">
                        ${links}
                    </ul>
                </nav>
                <button id="lang-toggle" class="lang-toggle" type="button" aria-label="${copy.nav.langToggleAria}">
                    <span class="lang-option ${en ? "active" : ""}" data-lang="en">EN</span>
                    <span class="lang-option ${en ? "" : "active"}" data-lang="es">ES</span>
                </button>
                <button class="mobile-menu-btn" type="button" aria-label="${copy.nav.menuAria}" aria-expanded="false" aria-controls="menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </div>

        <!-- Menú Móvil -->
        <nav class="mobile-nav" id="menu" aria-label="${t("Mobile", "Móvil")}">
            <ul class="mobile-nav-links">
                ${links}
            </ul>
        </nav>
    </header>`;
  const about = `<div class="about-grid">
                    <div class="about-text animate-on-scroll">
                        <p class="about-bio">${copy.about.bio}</p>

                        <p class="about-bio">${t("My work spans web development and digital analytics. I’m interested in how browser interactions become measurable conversions.", "Trabajo con desarrollo web y analítica digital. Me interesa cómo las interacciones del navegador se convierten en conversiones medibles.")}</p><h3 class="subsection-title">${copy.about.education}</h3>
                        <ul class="education-list">
                            <li class="education-item">
                                <div class="edu-header">
                                    <strong>${copy.about.edu1Title}</strong>
                                    <span class="edu-date">2020 - 2025</span>
                                </div>
                                <span class="edu-place">Universidad Iberoamericana de Ciencia y Tecnología</span>
                            </li>
                            <li class="education-item">
                                <div class="edu-header">
                                    <strong>${copy.about.edu2Title}</strong>
                                    <span class="edu-date">2014 - 2019</span>
                                </div>
                                <span class="edu-place">Colegio Nacional Panamericano</span>
                            </li>
                        </ul>
                    </div>

                    <div class="skills-card animate-on-scroll">
${profile.location ? `<p class="about-bio">${t("Location", "Ubicación")} · ${local(profile.location)}</p>` : ""}
${profile.learning ? `<p class="about-bio">${t("Currently learning", "Aprendiendo actualmente")} · ${local(profile.learning)}</p>` : ""}
                        <div class="skills-group">
                            <h3 class="subsection-title">${copy.about.skillsTitle}</h3>
                            <div class="skills-tags">
                                <span class="skill-tag">Google Tag Manager (GTM)</span>
                                <span class="skill-tag">Google Analytics 4 (GA4)</span>
                                <span class="skill-tag">Google Ads - Conversion Tracking</span>
                                <span class="skill-tag">${copy.about.skillReact}</span>
                            </div>
                        </div>

                        <div class="skills-group mt-4">
                            <h3 class="subsection-title">${copy.about.languagesTitle}</h3>
                            <div class="skills-tags">
                                <span class="skill-tag lang-tag">${copy.about.langEs}</span>
                                <span class="skill-tag lang-tag">${copy.about.langEn}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
  const contact = `<div class="contact-links">
                    <a href="mailto:sandersleiva@gmail.com" class="contact-link">
                        <span class="contact-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                        </span>
                        <span>sandersleiva@gmail.com</span>
                    </a>
                    <a href="tel:+50586477691" class="contact-link">
                        <span class="contact-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                        </span>
                        <span>+505 8647-7691</span>
                    </a>
                    <a href="https://linkedin.com/in/sanders-leiva/" target="_blank" rel="noopener noreferrer" class="contact-link">
                        <span class="contact-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                        </span>
                        <span>LinkedIn</span>
                    </a>
                </div>
            `;
  const footer = `<footer class="main-footer">
        <div class="container footer-content">
            <p>${copy.footer.copyright}</p>
            <a href="#inicio" class="back-to-top">${copy.footer.backToTop}</a>
        </div>
    </footer>`;
  const section = (id, title, body, alt = false) =>
    `<section id="${id}" class="section ${alt ? "bg-alt" : ""}"><div class="container"><h2 class="section-title">${title}</h2>${body}</div></section>`;
  const tags = (items) =>
    `<div class="skills-tags">${items.map((x) => `<span class="skill-tag">${x}</span>`).join("")}</div>`;
  const button = (url, label, primary = false) =>
    `<a href="${url}" class="btn btn-${primary ? "primary" : "outline"}">${label}</a>`;
  const cv = `<a download href="/cv-${lang}.html" class="btn btn-outline">${t("Download CV", "Descargar CV")} ↓</a>`;
  const github = '<a href="https://github.com/Sanders-Leiva">GitHub ↗</a>';
  const actions = (body) => `<div class="hero-actions">${body}</div>`;
  const stack = (rows) =>
    section(
      "tools",
      tracking
        ? t("Technology Stack", "Tecnologías")
        : t("Tech Stack", "Tecnologías"),
      rows
        .map(
          ([name, ...tools], i) =>
            `<div class="toolrow"><h3>${icon(i)}${name}</h3>${tags(tools)}</div>`,
        )
        .join(""),
    );
  const results = (items) =>
    `<div class="metrics">${items.map(([value, a, b]) => `<div><strong>${value}</strong>${t(a, b)}</div>`).join("")}</div>`;
  const soon = t("Coming Soon", "Próximamente");
  function collection(items, filters) {
    return `<div class="filters">${filters.map((f, i) => `<button data-filter="${i}" aria-pressed="${!i}">${f}</button>`).join("")}</div><div class="cards" aria-live="polite">${items.map((c) => `<a class="tile project" data-categories="${c.categories.join(" ")}" href="${c.url || casePath(c)}"><div class="preview" aria-hidden="true">${c.metrics ? "<b>254</b> Shopify → <b>252</b> GA4" : "<b>SL.</b> Sanders Leiva"}</div><small>${c.categories.map((i) => filters[i]).join(" / ")}</small><h3>${local(c.title)} ↗</h3><p>${local(c.overview)}</p>${tags(c.tools)}</a>`).join("")}<p hidden class="empty">${t("No published work in this category yet.", "Aún no hay proyectos publicados en esta categoría.")}</p></div>`;
  }
  const jobs = companies
    .map((company, i) => ({ ...copy.exp["job" + (i + 1)], company }))
    .concat({
      role: copy.about.edu1Title,
      date: "2020 – 2025",
      company: "Universidad Iberoamericana de Ciencia y Tecnología",
    });
  const timeline = jobs
    .map(
      ({ date, role, company, ...points }, i) =>
        `<div class="timeline-item animate-on-scroll"><div class="timeline-dot ${i ? "" : "timeline-dot-current"}"></div><div class="timeline-content"><span class="timeline-date">${date}</span><h3 class="timeline-role">${role}</h3><h4 class="timeline-company">${company}</h4><ul class="timeline-list">${Object.values(
          points,
        )
          .map((p) => `<li>${p}</li>`)
          .join("")}</ul></div></div>`,
    )
    .join("");
  const role = t("Systems Engineer", "Ingeniero en Sistemas");
  const resume = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sanders Leiva • CV</title><style>body{font:15px/1.45 system-ui;margin:4% auto;padding:0 5%;max-width:760px}h3,h4{margin:0}.timeline-item{margin:22px 0;break-inside:avoid}.timeline-date{float:right} @media print{body{font-size:11pt;margin:0}}</style><h1>Sanders Leiva</h1><h2>${role}</h2>sandersleiva@gmail.com · +505 8647-7691 · www.sandersleiva.dev<hr>${timeline}<hr>${copy.about.skillReact} · ${copy.about.langEs} · ${copy.about.langEn}</html>`;
  function home() {
    const areas = [
      [
        "/tracking/",
        2,
        "Digital Analytics & Tracking",
        t(
          "Conversion tracking, data collection, marketing attribution and platform integrations.",
          "Medición de conversiones, recolección de datos, atribución e integración de plataformas.",
        ),
        t("Explore Tracking", "Explorar Tracking"),
      ],
      [
        "#proyectos",
        5,
        t("Web Development", "Desarrollo web"),
        t(
          "Building modern, responsive and functional web applications.",
          "Desarrollo de aplicaciones web modernas, funcionales y adaptables.",
        ),
        t("Explore Projects", "Explorar proyectos"),
      ],
    ];
    return (
      `<section id="inicio" class="hero"><div class="container hero-content"><div class="animate-fade-in"><h1 class="hero-title">Sanders Leiva</h1><p class="hero-subtitle">${role}</p><p class="hero-desc">${t("I build websites and work with digital analytics. I enjoy solving technical problems, from a broken form to a conversion that never reaches a report.", "Desarrollo sitios web y trabajo con analítica digital. Me gusta resolver problemas técnicos, desde un formulario que falla hasta una conversión que no llega al informe.")}</p>${actions(button("#proyectos", t("View Projects", "Ver proyectos") + " →", true) + cv)}<div class="social">${github}<a href="https://linkedin.com/in/sanders-leiva/">LinkedIn ↗</a><a href="mailto:sandersleiva@gmail.com">Email ↗</a></div></div><div class="hero-image-container animate-fade-in-delayed"><div class="profile-frame"><img class="profile-img" width="236" height="236" src="/pic/myprofile.jpg" alt="Sanders Leiva"></div></div></div></section>` +
      section("sobre-mi", copy.about.title, about, true) +
      section(
        "areas",
        t("Areas of Expertise", "Áreas de especialización"),
        `<div class="cards">${areas.map(([url, i, name, desc, label]) => `<a class="tile" href="${url}">${icon(i)}<h3>${name}</h3><p>${desc}</p><strong>${label} →</strong></a>`).join("")}</div>`,
      ) +
      section(
        "experiencia",
        copy.nav.experience,
        `<div class="timeline">${timeline}</div>`,
        true,
      ) +
      section(
        "proyectos",
        t("Selected Projects", "Proyectos seleccionados"),
        collection(projects, data.projectFilters),
      ) +
      stack(data.personal) +
      section(
        "beyond",
        t("Beyond Work", "Fuera del trabajo"),
        `<p class="section-subtitle">${t("I like motorcycles, traveling and exploring new technology. There’s always something else to learn.", "Me gustan las motos, viajar y explorar nuevas tecnologías. Siempre hay algo más que aprender.")}</p>`,
      )
    );
  }
  function diagram() {
    const nodes = [
      [115, 12, t("Website", "Sitio web"), 0],
      [305, 12, "GTM Web", 3],
      [210, 117, "Server GTM · Stape", 1],
      [70, 233, "GA4", 6],
      [210, 233, "Google Ads", 2],
      [350, 233, "Meta CAPI", 3],
    ];
    return `<div class="flow animate-fade-in-delayed"><div class="flowhead">${t("Event simulation", "Simulación de eventos")}<span aria-live="polite">purchase</span></div>
<svg role="img" aria-label="Website → GTM Web → Server GTM (Stape) → GA4 / Google Ads / Meta CAPI" viewBox="0 0 420 300">
${["M175 39H245", "M305 66V80Q305 92 293 92H222Q210 92 210 104V117", "M210 171V233", "M210 171V190Q210 202 198 202H82Q70 202 70 214V233", "M210 171V190Q210 202 222 202H338Q350 202 350 214V233"].map((d, i) => `<path d="${d}" stroke="#686e79" fill="none"/><circle r="3" class="pulse" style="offset-path:path('${d}');animation-delay:${Math.min(i, 2) * 0.85}s"/>`).join("")}
${nodes.map(([x, y, name, i]) => `<g transform="translate(${x} ${y})"><rect x="${y === 117 ? -97 : -60}" width="${y === 117 ? 194 : 120}" height="54" rx="10"/><g transform="translate(-10 5) scale(.8)">${icon(i)}</g><text text-anchor="middle" y="43">${name}</text></g>`).join("")}</svg>
<div class="events">${["page_view", "generate_lead", "purchase"].map((name, i) => `<button aria-pressed="${i === 2}">${name}</button>`).join("")}</div></div>`;
  }
  function landing() {
    return (
      `<section class="hero specialist" id="inicio"><div class="container hero-content"><div class="animate-fade-in"><span class="hero-greeting">Sanders Leiva / Tracking</span><h1 class="hero-title">${t("Digital Analytics &amp; Conversion Tracking <span>Specialist.</span>", "Especialista en analítica digital y <span>medición de conversiones.</span>")}</h1><p class="hero-desc">${t("I help businesses collect accurate data, measure conversions, and improve marketing attribution through reliable tracking implementations.", "Ayudo a las empresas a recopilar datos precisos, medir conversiones y mejorar la atribución de marketing con implementaciones de tracking confiables.")}</p>${actions(button("#cases", t("Explore Case Studies", "Explorar casos"), true) + button("#contacto", t("Get in Touch", "Contactar")))}</div>${diagram()}</div></section>` +
      section(
        "results",
        t("Results & Impact", "Resultados e impacto"),
        `<p class="caption">${t("One Shopify store · Server-side tracking case study", "Una tienda Shopify · Caso de tracking de servidor")}</p>${results(metrics)}`,
        true,
      ) +
      section(
        "expertise",
        nav.expertise,
        `<div class="cards three">${data.expertise.map(([name, desc, ...tools], i) => `<article class="tile">${icon(i)}<h3>${name}</h3><p>${desc}</p>${tags(tools)}</article>`).join("")}</div>`,
      ) +
      section(
        "cases",
        t("Featured Case Studies", "Casos destacados"),
        collection(
          cases.filter((c) => !c.draft),
          data.caseFilters,
        ),
        true,
      ) +
      section(
        "process",
        t("How I Work", "Cómo trabajo"),
        `<ol class="steps">${data.process.map((s, i) => `<li><span>0${i + 1}</span>${s}</li>`).join("")}</ol>`,
      ) +
      stack(data.stack) +
      section(
        "lab",
        "Tracking Lab",
        `<div class="lab">${lab.map(({ name, url }) => (url ? button(url, name) : `<div>${name}<small>${soon}</small></div>`)).join("")}</div>`,
        true,
      ) +
      section(
        "insights",
        t("Technical Insights", "Artículos técnicos"),
        insights.map((a) => button(a.url, local(a.title))).join("") ||
          `<p class="caption">Tracking / Analytics / Debugging · ${soon}</p>`,
      )
    );
  }
  function detail(c) {
    const fields = [
      ["overview", "Overview", "Resumen"],
      ["business", "Business Challenge", "Reto de negocio"],
      ["technical", "Technical Challenge", "Reto técnico"],
      ["strategy", "Measurement Strategy", "Estrategia de medición"],
      ["implementation", "Implementation", "Implementación"],
      ["architecture", "Architecture Diagram", "Arquitectura"],
      ["qa", "Validation & QA", "Validación y control de calidad"],
      ["metrics", "Results", "Resultados"],
      ["tools", "Technologies Used", "Tecnologías utilizadas"],
      ["learnings", "Key Learnings", "Aprendizajes"],
    ];
    return (
      `<div id="inicio" class="container study"><a href="/tracking/#cases">← ${nav.cases}</a><h1 class="hero-title">${c.draft ? soon : local(c.title)}</h1></div>` +
      (c.draft
        ? ""
        : fields
            .filter(([key]) => c[key])
            .map(([key, a, b]) =>
              section(
                key,
                t(a, b),
                key === "metrics"
                  ? results(c.metrics)
                  : key === "tools"
                    ? tags(c.tools)
                    : key === "architecture"
                      ? `<img width="100%" src="${c.architecture.src}" alt="${local(c.architecture.alt)}">`
                      : `<p class="section-subtitle">${local(c[key])}</p>`,
              ),
            )
            .join(""))
    );
  }
  const end = `<section class="section bg-alt" id="contacto"><div class="container text-center"><h2 class="section-title text-center">${tracking ? t("Need help with your tracking?", "¿Necesitas ayuda con tu tracking?") : t("Let’s connect", "Conectemos")}</h2>${tracking ? "" : `<p class="contact-desc">${copy.contact.desc}</p>${contact}`}${actions((tracking ? button("mailto:sandersleiva@gmail.com", t("Let’s Talk", "Hablemos"), true) : github) + cv + (tracking ? button("/", back) : ""))}</div></section>`;
  return {
    resume,
    body:
      header +
      "<main>" +
      (study ? detail(study) : tracking ? landing() : home()) +
      end +
      "</main>" +
      footer,
    title:
      (study
        ? study.draft
          ? soon
          : local(study.title)
        : tracking
          ? t(
              "Digital Analytics & Conversion Tracking",
              "Analítica digital y tracking",
            )
          : role) + " | Sanders Leiva",
    description: study?.overview
      ? local(study.overview)
      : tracking
        ? t(
            "Conversion tracking, server-side tagging and analytics case studies by Sanders Leiva.",
            "Medición de conversiones, etiquetado de servidor y casos de analítica de Sanders Leiva.",
          )
        : t(
            "Sanders Leiva, Systems Engineer. Web development, analytics, projects and professional experience.",
            "Sanders Leiva, ingeniero en Sistemas. Desarrollo web, analítica, proyectos y experiencia profesional.",
          ),
  };
}
