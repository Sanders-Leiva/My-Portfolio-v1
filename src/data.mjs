// Traducciones ES / EN
export const translations = {
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre Mí",
      experience: "Experiencia",
      projects: "Proyectos",
      contact: "Contacto",
      menuAria: "Menú",
      langToggleAria: "Cambiar idioma a inglés",
    },

    about: {
      title: "Sobre Mí",
      bio: "Soy un profesional orientado a la resolución de problemas, con un fuerte pensamiento analítico y gran atención al detalle. Valoro profundamente el trabajo en equipo, la comunicación efectiva y el aprendizaje continuo para estar siempre actualizado.",
      education: "Educación",
      edu1Title: "Ingeniería en Sistemas",
      edu2Title: "Bachillerato en Ciencias y Letras",
      skillsTitle: "Habilidades Técnicas y Cursos",
      skillReact: "Fundamentos React (INATEC)",
      languagesTitle: "Idiomas",
      langEs: "Español - Nativo",
      langEn: "Inglés - B2",
    },
    exp: {
      title: "Experiencia Profesional",
      job1: {
        date: "Septiembre 2025 - Presente",
        role: "Especialista en Tracking",
        b1: "Implementación de soluciones de seguimiento mediante GTM y GA4.",
        b2: "Configuración de conversiones para Google Ads, Meta Ads y Microsoft Ads.",
        b3: "Auditoría de sitios web y resolución de discrepancias en plataformas publicitarias y CRM.",
        b4: "Configuración de seguimiento de formularios, llamadas y conversiones mejoradas.",
        b5: "Validación de datos utilizando Tag Assistant y DebugView de GA4.",
      },
      job2: {
        date: "Febrero 2025 - Julio 2025",
        role: "Atención al Cliente",
        b1: "Atención y soporte a clientes a través de llamadas telefónicas y correo electrónico.",
        b2: "Resolución de incidencias técnicas y relacionadas con cuentas de usuario.",
        b3: "Mantenimiento de altos niveles de satisfacción al cliente.",
      },
      job3: {
        date: "Septiembre 2024 - Enero 2025",
        role: "Pasantía en Soporte Técnico de TI",
        b1: "Asistencia y soporte técnico al personal interno.",
        b2: "Instalación y configuración de hardware y software.",
        b3: "Diagnóstico y solución de problemas en entornos Windows y redes.",
      },
    },

    contact: {
      title: "Contáctame",
      desc: "Si te interesa mi perfil para una oportunidad laboral o si necesitas ayuda configurando un entorno de tracking, no dudes en escribirme.",
    },
    footer: {
      copyright: "© 2026 Sanders Leiva. Todos los derechos reservados.",
      backToTop: "Volver arriba ↑",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      menuAria: "Menu",
      langToggleAria: "Switch language to Spanish",
    },

    about: {
      title: "About Me",
      bio: "I am a problem-solving oriented professional with strong analytical thinking and great attention to detail. I deeply value teamwork, effective communication, and continuous learning to stay up to date.",
      education: "Education",
      edu1Title: "Systems Engineering",
      edu2Title: "High School Diploma",
      skillsTitle: "Technical Skills & Courses",
      skillReact: "React Fundamentals (INATEC)",
      languagesTitle: "Languages",
      langEs: "Spanish - Native",
      langEn: "English - B2",
    },
    exp: {
      title: "Professional Experience",
      job1: {
        date: "September 2025 - Present",
        role: "Tracking Specialist",
        b1: "Implementation of tracking solutions using GTM and GA4.",
        b2: "Conversion setup for Google Ads, Meta Ads, and Microsoft Ads.",
        b3: "Website auditing and troubleshooting discrepancies across ad platforms and CRMs.",
        b4: "Setup of form tracking, call tracking, and enhanced conversions.",
        b5: "Data validation using Tag Assistant and GA4 DebugView.",
      },
      job2: {
        date: "February 2025 - July 2025",
        role: "Customer Support Representative",
        b1: "Customer service and support via phone calls and email.",
        b2: "Resolution of technical and user account-related issues.",
        b3: "Maintaining high levels of customer satisfaction.",
      },
      job3: {
        date: "September 2024 - January 2025",
        role: "IT Technical Support Intern",
        b1: "Technical assistance and support for internal staff.",
        b2: "Installation and configuration of hardware and software.",
        b3: "Diagnosis and troubleshooting in Windows environments and networks.",
      },
    },

    contact: {
      title: "Contact Me",
      desc: "If you're interested in my profile for a job opportunity or need help setting up a tracking environment, feel free to reach out.",
    },
    footer: {
      copyright: "© 2026 Sanders Leiva. All rights reserved.",
      backToTop: "Back to top ↑",
    },
  },
};

export const companies = [
  "White Shark Media",
  "IBEX Nicaragua",
  "Visión Mundial Nicaragua",
];
export const metrics = [
  ["254", "Shopify purchases", "Compras en Shopify"],
  ["252", "GA4 purchases", "Compras en GA4"],
  [
    "254",
    "Meta server purchase events",
    "Eventos de compra de servidor en Meta",
  ],
  ["9.3/10", "Meta Event Match Quality", "Calidad de coincidencia en Meta"],
  [
    "99.2%",
    "GA4 / Shopify purchase count",
    "Proporción de compras GA4 / Shopify",
  ],
];
export const cases = [
  {
    slug: "ecommerce-server-side-tracking",
    title: [
      "E-commerce Server-Side Tracking Implementation",
      "Tracking del lado del servidor para e-commerce",
    ],
    categories: [1, 3],
    tools: ["Shopify", "GA4", "Meta"],
    overview: [
      "Comparing Shopify orders with purchases recorded by GA4 and server events received by Meta.",
      "Comparación de compras en Shopify con las registradas en GA4 y los eventos de servidor recibidos por Meta.",
    ],
    metrics,
    learnings: [
      "GA4 recorded two fewer purchases than Shopify. Matching totals alone cannot confirm that individual orders match.",
      "GA4 registró dos compras menos que Shopify. Los totales por sí solos no confirman que coincidan los pedidos individuales.",
    ],
  },
  ...[
    "Google Ads Conversion Deduplication",
    "Cross-Domain Booking Tracking",
    "CRM Lead Attribution",
    "Custom Form Tracking",
    "Call Tracking Implementation",
  ].map((name) => ({
    slug: name.toLowerCase().replaceAll(" ", "-"),
    title: [name, name],
    draft: true,
  })),
];
export const casePath = (c) => "/tracking/case-studies/" + c.slug + "/";
export const projects = [
  {
    title: ["Personal portfolio", "Portfolio personal"],
    categories: [1],
    tools: ["HTML", "CSS", "JavaScript", "GSAP"],
    overview: [
      "A bilingual site for my engineering work and analytics case studies.",
      "Sitio bilingüe para mis proyectos de ingeniería y casos de analítica.",
    ],
    url: "https://github.com/Sanders-Leiva/My-Portfolio-v1",
  },
  { ...cases[0], categories: [2], url: casePath(cases[0]) },
];
export const lab = [
  "DataLayer Inspector",
  "UTM Builder",
  "GA4 Event Validator",
  "Tracking Request Debugger",
  "Regex Playground",
  "Event Simulator",
].map((name) => ({ name, url: null }));
export const insights = [];
export function content(t) {
  const stack = [
    [
      t("Analytics & Tag Management", "Analítica y gestión de etiquetas"),
      "Google Tag Manager",
      "Google Analytics 4",
    ],
    [
      t("Advertising", "Publicidad"),
      "Google Ads",
      "Meta Ads",
      "Microsoft Ads",
      "TikTok Ads",
    ],
    [
      t("Server-Side", "Servidor"),
      "Server Google Tag Manager",
      "Stape",
      "Meta Conversions API",
    ],
    [
      "CRM & " + t("Automation", "Automatización"),
      "HubSpot",
      "Salesforce",
      "GoHighLevel",
      "Zapier",
      "Make",
    ],
    ["CMS & E-commerce", "WordPress", "Shopify", "BigCommerce"],
    [
      t("Debugging & Development", "Depuración y desarrollo"),
      "JavaScript",
      "Chrome DevTools",
      "Tag Assistant",
    ],
    [
      t("Call Tracking", "Seguimiento de llamadas"),
      "CallTrackingMetrics",
      "CallRail",
      "Marchex",
    ],
  ];
  return {
    stack,
    personal: [
      [
        t("Web Development", "Desarrollo web"),
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "GSAP",
      ],
      stack[0],
      stack[1].slice(0, 4),
      [
        t("Validation", "Validación"),
        "Tag Assistant",
        "GA4 DebugView",
        "Chrome DevTools",
      ],
    ],
    expertise: [
      [
        t("Web Tracking", "Tracking web"),
        t(
          "Capture interactions across pages and forms.",
          "Registro de interacciones en páginas y formularios.",
        ),
        "GTM",
        "GA4",
      ],
      [
        t("Server-Side Tracking", "Tracking de servidor"),
        t(
          "Route events through a server container.",
          "Envío de eventos mediante un contenedor de servidor.",
        ),
        "sGTM",
        "Stape",
      ],
      [
        t("Conversion Tracking", "Medición de conversiones"),
        t(
          "Connect purchases and leads to ad campaigns.",
          "Vinculación de compras y leads con campañas.",
        ),
        "Google Ads",
        "Meta Ads",
      ],
      [
        t("CRM Integrations", "Integraciones CRM"),
        t(
          "Carry campaign details into lead records.",
          "Registro de datos de campaña en cada lead.",
        ),
        "HubSpot",
        "Salesforce",
      ],
      [
        t("Tracking Audits", "Auditorías de tracking"),
        t(
          "Trace missing events and duplicate conversions.",
          "Detección de eventos ausentes y conversiones duplicadas.",
        ),
        "Tag Assistant",
        "DebugView",
      ],
      [
        t("Custom JavaScript Solutions", "JavaScript a medida"),
        t(
          "Build listeners for custom interactions.",
          "Captura de interacciones personalizadas.",
        ),
        "JavaScript",
        "dataLayer",
      ],
    ],
    process: t(
      [
        "Discovery",
        "Audit",
        "Measurement Plan",
        "Implementation",
        "Validation",
        "Monitoring",
      ],
      [
        "Descubrimiento",
        "Auditoría",
        "Plan de medición",
        "Implementación",
        "Validación",
        "Monitoreo",
      ],
    ),
    caseFilters: [
      t("All", "Todos"),
      "E-commerce",
      t("Lead Generation", "Captación de leads"),
      "Server-Side",
      t("Audits", "Auditorías"),
      t("Integrations", "Integraciones"),
    ],
    projectFilters: t(
      ["All", "Web Development", "Analytics", "Automation"],
      ["Todos", "Desarrollo web", "Analítica", "Automatización"],
    ),
  };
}

// Optional pairs [English, Spanish]. Unconfirmed information stays off the page.
export const profile = { location: null, learning: null, availability: null };
