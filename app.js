/* ==========================================================================
   LV Digital (leonvelazquez) : Interacciones progresivas
   Nota AEO: 100% del contenido principal ya existe en HTML estático.
   Este script añade ⌘K, selector ES/EN + MXN/USD, tema día/noche y formularios.
   ========================================================================== */

const SITE_CONFIG = {
  brand: "LV Digital (leonvelazquez)",
  email: "leonvelazquez@gmail.com",
  // Actualiza aquí tu número de WhatsApp en formato internacional sin + ni espacios (ej. "528112345678")
  whatsappNumber: "",
  slaText: "< 24 horas hábiles"
};

const PRICES = {
  MXN: {
    start_short: "MXN $1,999/m",
    start: "MXN $1,999",
    pro: "MXN $4,999",
    enterprise: "Desde MXN $60,000",
    enterprise_range: "hasta MXN $220,000 en portales complejos (50% / 50%)",
    retainer: "MXN $8,000 a $25,000 / mes",
    hourly: "MXN $600 a $1,400 / hora"
  },
  USD: {
    start_short: "USD $120/mo",
    start: "USD $120",
    pro: "USD $299",
    enterprise: "From USD $3,500",
    enterprise_range: "up to USD $25,000 for complex portals (50% / 50%)",
    retainer: "USD $500 to $2,500 / mo",
    hourly: "USD $50 to $120 / hr"
  }
};

const I18N = {
  es: {
    topbar_live: "EN VIVO",
    topbar_sla: "SLA DE RESPUESTA COMERCIAL < 24 HORAS HÁBILES",
    slogan: "Menos ruido, más señal.",
    nav_verticals: "Verticales",
    nav_cases: "Casos",
    nav_aeo: "Ingeniería AEO",
    nav_pricing: "Precios",
    nav_audit: "Auditoría IA",
    nav_contact: "Contacto",
    cmd_label: "Buscar",
    hero_chip: "INGENIERÍA WEB + ESTRATEGIA DIGITAL",
    hero_kicker: "PYMES Y VENTAS ORGÁNICAS",
    hero_title: 'Sitios web diseñados como <mark>motores de ventas orgánicas</mark>, no como folletos estáticos.',
    hero_lead: "Construimos plataformas de cotización B2B, reservas directas y suscripción WaaS para PyMEs en México y Norteamérica. Código estático de alta velocidad optimizado para ser citado por ChatGPT Search, Perplexity y Google Gemini (AEO), supervisado por ingeniería senior Human-in-the-Loop.",
    hero_cta_primary: "Cotizar en 30 segundos",
    hero_cta_secondary: "Auditoría AEO gratuita",
    hero_cta_dossier: "Dossier B2B",
    metric_sla: "SLA comercial garantizado por escrito",
    metric_aeo: "Arquitectura AEO + JSON-LD nativo",
    metric_waas: "Modelo WaaS sin desembolso inicial alto",
    routes_title: "ELIGE TU RUTA DE CONVERSIÓN",
    route_1_title: "Industria, Manufactura y B2B",
    route_1_desc: "Catálogos técnicos, reglas de compatibilidad, carga CSV, folios RFQ en PDF y cumplimiento NOM / ISO.",
    route_2_title: "Turismo, Venues y Servicios Luxury",
    route_2_desc: "Reservas directas sin comisiones de OTAs, embudos B2C/B2B, precios transparentes y WhatsApp inmediato.",
    route_3_title: "PyME en Crecimiento (Suscripción WaaS)",
    route_3_desc: "Pasa de redes sociales a plataforma propia en OpEx mensual con hosting, SSL, SEO local y AEO incluidos.",
    routes_footer_label: "¿EVALÚAS PARA COMPRAS O DIRECCIÓN?",
    routes_footer_btn: "VER DOSSIER",
    sec1_kicker: "HIPERESPECIALIZACIÓN VERTICAL",
    sec1_title: "Dos verticales replicables diseñadas para retorno de inversión auditable.",
    sec1_desc: "No vendemos páginas genéricas para cualquier industria. Empaquetamos lógica de negocio comprobada en producción para dos sectores donde la fricción operativa cuesta ventas cada semana.",
    pack1_desc: "Diseñado para fabricantes y distribuidores de equipo de protección personal (EPP), maquinaria, autopartes y suministros industriales que necesitan cotizar rápido y aprobar auditorías EHS.",
    pack1_li1: "Catálogo técnico con buscador rápido ⌘K y comparador simultáneo de hasta 3 modelos.",
    pack1_li2: "Motor de reglas de compatibilidad que bloquea configuraciones inválidas antes de cotizar.",
    pack1_li3: "Carga masiva vía CSV, persistencia de pedidos y generador automático de folios RFQ en PDF.",
    pack1_li4: "Cumplimiento normativo visible (NOM, ISO, dictámenes) y flujo para solicitar pruebas en planta.",
    pack2_desc: "Diseñado para hoteles boutique, venues, retiros, centros ceremoniales y clínicas de bienestar que buscan captar reservas directas y contratos B2B con event planners sin depender de intermediarios.",
    pack2_li1: "Separación explícita de rutas desde el primer clic: huéspedes B2C frente a planners y agencias B2B.",
    pack2_li2: "Dossier Operativo B2B interactivo y descargable en PDF para acelerar aprobaciones corporativas.",
    pack2_li3: "Tarifas transparentes, políticas sin letra pequeña y multimedia real sin filtros que genera confianza inmediata.",
    pack2_li4: "Formulario de consulta en 30 segundos, enrutamiento directo a WhatsApp y promesa SLA menor a 24 h.",
    pack_cta_quote: "Cotizar este pack",
    pack_cta_case: "Ver auditoría del caso",
    sec2_kicker: "PRUEBA OPERATIVA EN PRODUCCIÓN",
    sec2_title: "Casos de estudio auditados por lógica de negocio y conversión.",
    sec2_desc: "Cada proyecto documenta el cuello de botella operativo del cliente, la arquitectura implementada en código y las señales verificables que convierten visitas orgánicas en ventas.",
    sec3_kicker: "INGENIERÍA PARA MOTORES DE RESPUESTA",
    sec3_title: "Las 4 Puertas del AEO: código hecho para ser citado por la IA.",
    sec3_desc: "Los compradores B2B y PyMEs ya consultan ChatGPT Search, Perplexity y Google Gemini antes de pedir cotización. Si tu sitio depende de JavaScript pesado o bloquea rastreadores de IA, tu empresa no existe en esa respuesta.",
    sec5_kicker: "MODELOS COMERCIALES TRANSPARENTES",
    sec5_title: "Precios claros: elige liquidez mensual (WaaS) o propiedad total a medida.",
    sec5_desc: "Transforma un desembolso fuerte de capital (CapEx) en un gasto operativo predecible (OpEx) con Website-as-a-Service, o contrata un proyecto a precio fijo con entrega de código 100% tuyo.",
    per_month: "por mes (contrato 12 a 24 meses)"
  },
  en: {
    topbar_live: "LIVE",
    topbar_sla: "COMMERCIAL RESPONSE SLA < 24 BUSINESS HOURS",
    slogan: "Less noise, more signal.",
    nav_verticals: "Verticals",
    nav_cases: "Case Studies",
    nav_aeo: "AEO Engineering",
    nav_pricing: "Pricing",
    nav_audit: "AI Audit",
    nav_contact: "Contact",
    cmd_label: "Search",
    hero_chip: "WEB ENGINEERING + DIGITAL STRATEGY",
    hero_kicker: "SMBS & ORGANIC REVENUE",
    hero_title: 'Websites engineered as <mark>organic revenue engines</mark>, not static brochures.',
    hero_lead: "We build B2B quoting platforms, direct-booking engines, and WaaS subscriptions for SMBs across Mexico, LATAM, and North America. Static high-speed architecture built to be cited by ChatGPT Search, Perplexity, and Google Gemini (AEO), audited by senior Human-in-the-Loop engineering.",
    hero_cta_primary: "30-Second Quote",
    hero_cta_secondary: "Free AEO Audit",
    hero_cta_dossier: "B2B Dossier",
    metric_sla: "Written commercial response SLA",
    metric_aeo: "4-Gate AEO + native JSON-LD",
    metric_waas: "WaaS model with low upfront friction",
    routes_title: "CHOOSE YOUR CONVERSION PATH",
    route_1_title: "Industrial, Manufacturing & B2B",
    route_1_desc: "Technical catalogs, compatibility rule engines, CSV bulk upload, PDF RFQ quotes, and NOM / ISO compliance.",
    route_2_title: "Hospitality, Venues & Luxury Services",
    route_2_desc: "Commission-free direct booking, split B2C/B2B funnels, transparent pricing, and instant WhatsApp routing.",
    route_3_title: "Growing SMBs (WaaS Subscription)",
    route_3_desc: "Move from social media to your own platform on monthly OpEx with managed hosting, SSL, local SEO, and AEO.",
    routes_footer_label: "EVALUATING FOR PROCUREMENT OR LEADERSHIP?",
    routes_footer_btn: "OPEN DOSSIER",
    sec1_kicker: "VERTICAL HYPER-SPECIALIZATION",
    sec1_title: "Two repeatable vertical packs built for auditable ROI.",
    sec1_desc: "We do not sell generic websites for every industry. We package production-proven business logic for two sectors where operational friction costs deals every week.",
    pack1_desc: "Built for manufacturers and distributors of PPE, industrial machinery, auto parts, and B2B wholesale teams that need fast quoting and EHS audit readiness.",
    pack1_li1: "Technical catalog with ⌘K instant search and 3-way side-by-side model comparator.",
    pack1_li2: "Compatibility rule engine blocking invalid configurations before quoting.",
    pack1_li3: "Bulk CSV upload, order persistence, and automated PDF RFQ folio generation.",
    pack1_li4: "Visible regulatory compliance (NOM, ISO, certifications) and on-site trial flows.",
    pack2_desc: "Built for boutique hotels, venues, wellness retreats, and luxury service brands capturing direct bookings and B2B event planner contracts without OTA fees.",
    pack2_li1: "Explicit funnel split from the first click: B2C guests vs. B2B planners and agencies.",
    pack2_li2: "Interactive downloadable B2B Operational Dossier PDF for faster corporate sign-off.",
    pack2_li3: "Transparent rates, zero-penalty weather policies, and authentic unedited media.",
    pack2_li4: "30-second inquiry form, direct WhatsApp routing, and explicit < 24h SLA.",
    pack_cta_quote: "Quote this pack",
    pack_cta_case: "Read case audit",
    sec2_kicker: "PRODUCTION PROOF",
    sec2_title: "Case studies audited by business logic and conversion.",
    sec2_desc: "Each case documents the client's operational bottleneck, the business logic coded into the platform, and the verifiable signals that turn organic visits into sales.",
    sec3_kicker: "ANSWER ENGINE ENGINEERING",
    sec3_title: "The 4 Gates of AEO: code built to be cited by AI.",
    sec3_desc: "B2B buyers and SMB owners already ask ChatGPT Search, Perplexity, and Google Gemini before requesting quotes. Heavy client-side JavaScript or blocked AI bots make your business invisible.",
    sec5_kicker: "TRANSPARENT COMMERCIAL MODELS",
    sec5_title: "Clear pricing: monthly OpEx (WaaS) or 100% custom ownership.",
    sec5_desc: "Turn heavy upfront CapEx into predictable monthly OpEx with Website-as-a-Service, or commission a fixed-price custom build with 100% source-code ownership.",
    per_month: "per month (12 to 24 month term)"
  }
};

const CMD_ITEMS = [
  { title: "Industrial Commerce Pack", desc: "Catálogos B2B, reglas de compatibilidad, CSV y RFQ PDF", cat: "VERTICAL", href: "#pack-industrial" },
  { title: "Luxury Direct-Booking Pack", desc: "Reservas directas, embudos B2C/B2B y WhatsApp", cat: "VERTICAL", href: "#pack-luxury" },
  { title: "Caso: Supra Seguridad Industrial", desc: "43 SKUs, 18,000 V / ESD, ⌘K y folios RFQ-SUPRA", cat: "CASO", href: "#caso-supra" },
  { title: "Caso: La Santa Sofía®", desc: "Riviera Maya, rutas B2C/B2B, precios claros y SLA < 24 h", cat: "CASO", href: "#caso-santasofia" },
  { title: "Las 4 Puertas del AEO + HITL", desc: "robots.txt IA, HTML estático, JSON-LD y E-E-A-T", cat: "INGENIERÍA", href: "#aeo" },
  { title: "Precios: PyME Start / Pro / Enterprise", desc: "Comparador WaaS vs. Proyecto Fijo (MXN / USD)", cat: "PRECIOS", href: "#precios" },
  { title: "Auditoría Gratuita de Visibilidad IA", desc: "Evalúa si ChatGPT y Perplexity leen tu sitio actual", cat: "DIAGNÓSTICO", href: "#auditoria-ia" },
  { title: "Dossier Operativo B2B (PDF)", desc: "Especificaciones ejecutivas para compras y dirección", cat: "DOSSIER", action: "dossier" },
  { title: "Contacto en 30 segundos (SLA < 24 h)", desc: "Formulario breve y contacto directo", cat: "CONTACTO", href: "#contacto" }
];

function buildContactUrl(subject, body) {
  if (SITE_CONFIG.whatsappNumber) {
    const clean = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
    return `https://wa.me/${clean}?text=${encodeURIComponent(body)}`;
  }
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function setCurrency(curr) {
  const map = PRICES[curr] || PRICES.MXN;
  document.querySelectorAll("[data-price-key]").forEach((el) => {
    const key = el.getAttribute("data-price-key");
    if (map[key]) el.textContent = map[key];
  });
  const btnMxn = document.getElementById("curr-mxn");
  const btnUsd = document.getElementById("curr-usd");
  if (btnMxn && btnUsd) {
    btnMxn.classList.toggle("active", curr === "MXN");
    btnMxn.setAttribute("aria-pressed", String(curr === "MXN"));
    btnUsd.classList.toggle("active", curr === "USD");
    btnUsd.setAttribute("aria-pressed", String(curr === "USD"));
  }
}

function setLanguage(lang) {
  const dict = I18N[lang] || I18N.es;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });
  const btnEs = document.getElementById("lang-es");
  const btnEn = document.getElementById("lang-en");
  if (btnEs && btnEn) {
    btnEs.classList.toggle("active", lang === "es");
    btnEs.setAttribute("aria-pressed", String(lang === "es"));
    btnEn.classList.toggle("active", lang === "en");
    btnEn.setAttribute("aria-pressed", String(lang === "en"));
  }
  setCurrency(lang === "en" ? "USD" : "MXN");
}

document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu
  const menuBtn = document.getElementById("mobile-menu-btn");
  const nav = document.getElementById("primary-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Language & Currency
  document.getElementById("lang-es")?.addEventListener("click", () => setLanguage("es"));
  document.getElementById("lang-en")?.addEventListener("click", () => setLanguage("en"));
  document.getElementById("curr-mxn")?.addEventListener("click", () => setCurrency("MXN"));
  document.getElementById("curr-usd")?.addEventListener("click", () => setCurrency("USD"));

  // Theme Toggle (Sistema de Diseño LV Día / Noche)
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      themeBtn.textContent = next === "dark" ? "DÍA" : "NOCHE";
    });
  }

  // Pre-select plan/vertical in quick contact form
  const verticalSelect = document.getElementById("c-vertical");
  document.querySelectorAll("[data-select-vertical], [data-select-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-select-vertical") || btn.getAttribute("data-select-plan");
      if (verticalSelect && val) verticalSelect.value = val;
    });
  });

  // Direct WhatsApp button
  const waBtn = document.getElementById("whatsapp-direct-btn");
  if (waBtn) {
    waBtn.href = buildContactUrl(
      "Consulta directa : LV Digital",
      "Hola León, vi leonvelazquez.github.io y quiero evaluar un proyecto web / estrategia AEO para mi negocio."
    );
    if (SITE_CONFIG.whatsappNumber) {
      waBtn.target = "_blank";
      waBtn.rel = "noopener noreferrer";
    }
  }

  // B2B Dossier Modal
  const dossierModal = document.getElementById("dossier-modal");
  const openDossier = () => dossierModal?.classList.add("open");
  const closeDossier = () => dossierModal?.classList.remove("open");

  ["open-dossier-hero", "open-dossier-panel", "open-dossier-pricing"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", openDossier);
  });
  document.getElementById("close-dossier")?.addEventListener("click", closeDossier);
  document.getElementById("dossier-to-contact")?.addEventListener("click", closeDossier);
  dossierModal?.addEventListener("click", (e) => {
    if (e.target === dossierModal) closeDossier();
  });

  // ⌘K Command Palette
  const cmdModal = document.getElementById("cmd-modal");
  const cmdInput = document.getElementById("cmd-input");
  const cmdResults = document.getElementById("cmd-results");

  function renderCmd(query = "") {
    if (!cmdResults) return;
    const q = query.trim().toLowerCase();
    const matches = CMD_ITEMS.filter(
      (item) =>
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.cat.toLowerCase().includes(q)
    );
    cmdResults.innerHTML = matches.length
      ? matches
          .map(
            (item, idx) => `
          <button type="button" class="cmd-item ${idx === 0 ? "active" : ""}" data-href="${item.href || ""}" data-action="${item.action || ""}">
            <div>
              <strong>${item.title}</strong>
              <span>${item.desc}</span>
            </div>
            <span class="cmd-cat">${item.cat}</span>
          </button>`
          )
          .join("")
      : `<div style="padding:16px;font-size:13.5px;color:var(--ink-3);">Sin coincidencias para "${q}".</div>`;

    cmdResults.querySelectorAll(".cmd-item").forEach((el) => {
      el.addEventListener("click", () => {
        const action = el.getAttribute("data-action");
        const href = el.getAttribute("data-href");
        closeCmd();
        if (action === "dossier") {
          openDossier();
        } else if (href) {
          window.location.hash = href;
        }
      });
    });
  }

  function openCmd() {
    cmdModal?.classList.add("open");
    renderCmd("");
    if (cmdInput) {
      cmdInput.value = "";
      setTimeout(() => cmdInput.focus(), 30);
    }
  }

  function closeCmd() {
    cmdModal?.classList.remove("open");
  }

  document.getElementById("open-cmd")?.addEventListener("click", openCmd);
  document.getElementById("close-cmd")?.addEventListener("click", closeCmd);
  cmdInput?.addEventListener("input", (e) => renderCmd(e.target.value));
  cmdModal?.addEventListener("click", (e) => {
    if (e.target === cmdModal) closeCmd();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal?.classList.contains("open")) closeCmd();
      else openCmd();
    } else if (e.key === "Escape") {
      closeCmd();
      closeDossier();
    }
  });

  // Form 1: AI Visibility Audit Lead Magnet
  const auditForm = document.getElementById("aeo-audit-form");
  const auditFeedback = document.getElementById("audit-feedback");
  auditForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const url = document.getElementById("audit-url")?.value.trim();
    const contact = document.getElementById("audit-email")?.value.trim();
    const sector = document.getElementById("audit-sector")?.value;
    const msg = `Solicitud de Auditoría AEO Gratuita\nSitio: ${url}\nSector: ${sector}\nContacto: ${contact}`;
    const actionUrl = buildContactUrl(`Auditoría AEO : ${url}`, msg);
    if (auditFeedback) {
      auditFeedback.innerHTML = `Solicitud preparada para <strong>${url}</strong> (SLA &lt; 24 h). <a href="${actionUrl}" style="text-decoration:underline;font-weight:800;">Haz clic aquí para enviarla ahora →</a>`;
      auditFeedback.classList.add("visible");
    }
    window.location.href = actionUrl;
  });

  // Form 2: 30-Second Quick Contact
  const contactForm = document.getElementById("quick-contact-form");
  const contactFeedback = document.getElementById("contact-feedback");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("c-name")?.value.trim();
    const vertical = document.getElementById("c-vertical")?.value;
    const contact = document.getElementById("c-contact")?.value.trim();
    const goal = document.getElementById("c-goal")?.value.trim() || "Evaluar propuesta";
    const msg = `Nueva consulta LV Digital (30s)\nNombre/Empresa: ${name}\nInterés: ${vertical}\nContacto: ${contact}\nObjetivo: ${goal}`;
    const actionUrl = buildContactUrl(`Consulta LV Digital : ${vertical}`, msg);
    if (contactFeedback) {
      contactFeedback.innerHTML = `Consulta lista para <strong>${name}</strong> (SLA &lt; 24 h). <a href="${actionUrl}" style="text-decoration:underline;font-weight:800;">Enviar mensaje ahora →</a>`;
      contactFeedback.classList.add("visible");
    }
    window.location.href = actionUrl;
  });
});
