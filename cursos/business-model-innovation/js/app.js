/* Web app Business Model Innovation (LV v24) con andamiaje paso a paso.
   4 pasos guiados por módulo: 1. Principio, 2. Practica, 3. Trabaja con IA, 4. Aplica a tu caso.
   Sin dependencias externas. Estado local en localStorage. */

(function () {
  "use strict";

  const DATA = window.BMI_DATA;
  const STORAGE_KEY = "bmi_course_state_v1";
  const SESSION_KEY = "bmi_optional_ai_v1";

  const STEP_LABELS = [
    { num: "Paso 1 de 4", title: "Principio" },
    { num: "Paso 2 de 4", title: "Practica" },
    { num: "Paso 3 de 4", title: "Trabaja con IA" },
    { num: "Paso 4 de 4", title: "Aplica a tu caso" }
  ];

  const DEFAULT_SIM = {
    mode: "assumed", // "assumed" | "proved"
    demandMin: 10,
    demandMax: 80,
    ticketMin: 900,
    ticketMax: 2400,
    cacMin: 400,
    cacMax: 2200,
    retentionMin: 45,
    retentionMax: 92,
    fixedCost: 22000
  };

  function emptyState() {
    return {
      startedAt: null,
      diagStep: 0,
      moduleSteps: { "modulo-0": 0, "modulo-1": 0, "modulo-2": 0, "modulo-3": 0, "modulo-4": 0 },
      videoIndex: { "modulo-1": 0 },
      selectedBmc: "vp",
      interview: {
        projectName: "",
        objective: "",
        sponsor: "",
        decisionDate: "",
        constraint: "",
        q1: "",
        q2: "",
        q3: "",
        quadrant: ""
      },
      evidence: {
        "modulo-1": { colleagues: "", tensions: "", externalForce: "" },
        "modulo-2": { interviewsCount: "", quotes: "", topPain: "" },
        "modulo-3": { hypothesis: "", killCriteria: "", experimentResult: "" },
        "modulo-4": { decision: "", rationale: "" }
      },
      audits: {},
      checklists: {},
      completedModules: {},
      sim: Object.assign({}, DEFAULT_SIM),
      accounting: [
        { id: "r1", hypothesis: "", evidence: "", cost: "", risk: "Alto", decision: "Probar siguiente" }
      ],
      lastRoute: "inicio"
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyState();
      const parsed = JSON.parse(raw);
      const base = emptyState();
      const loadedSim = Object.assign(base.sim, parsed.sim || {});
      if (loadedSim.mode === "office") loadedSim.mode = "assumed";
      if (loadedSim.mode === "territory") loadedSim.mode = "proved";
      return {
        startedAt: parsed.startedAt || null,
        diagStep: typeof parsed.diagStep === "number" ? parsed.diagStep : 0,
        moduleSteps: Object.assign(base.moduleSteps, parsed.moduleSteps || {}),
        videoIndex: Object.assign(base.videoIndex, parsed.videoIndex || {}),
        selectedBmc: parsed.selectedBmc || "vp",
        interview: Object.assign(base.interview, parsed.interview || {}),
        evidence: {
          "modulo-1": Object.assign(base.evidence["modulo-1"], (parsed.evidence && parsed.evidence["modulo-1"]) || {}),
          "modulo-2": Object.assign(base.evidence["modulo-2"], (parsed.evidence && parsed.evidence["modulo-2"]) || {}),
          "modulo-3": Object.assign(base.evidence["modulo-3"], (parsed.evidence && parsed.evidence["modulo-3"]) || {}),
          "modulo-4": Object.assign(base.evidence["modulo-4"], (parsed.evidence && parsed.evidence["modulo-4"]) || {})
        },
        audits: parsed.audits || {},
        checklists: parsed.checklists || {},
        completedModules: parsed.completedModules || {},
        sim: loadedSim,
        accounting: Array.isArray(parsed.accounting) && parsed.accounting.length ? parsed.accounting : base.accounting,
        lastRoute: parsed.lastRoute || "inicio"
      };
    } catch (_e) {
      return emptyState();
    }
  }

  let state = loadState();
  let resetConfirmArmed = false;

  let audioRuntime = {
    moduleId: null,
    speaking: false,
    paused: false,
    rate: 1,
    paraIndex: 0,
    fileChecked: {},
    fileAvailable: {}
  };

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_e) {}
  }

  function announce(msg) {
    const el = document.getElementById("live-announcer");
    if (!el) return;
    el.textContent = "";
    setTimeout(() => { el.textContent = msg; }, 30);
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatMXN(n) {
    const val = Math.round(Number(n) || 0);
    const sign = val < 0 ? "-" : "";
    return sign + "$" + Math.abs(val).toLocaleString("es-MX") + " MXN";
  }

  function computeQuadrant(iv) {
    if (!iv.q1 && !iv.q2 && !iv.q3) return "Explorar (alta incertidumbre)";
    let score = 0;
    if (iv.q1 === "si") score += 1;
    if (iv.q2 === "si") score += 1;
    if (iv.q3 === "no") score += 1;
    if (score >= 3) return "Ejecutar (negocio probado)";
    if (score === 2) return "Explorar con cautela (incertidumbre media)";
    return "Explorar (alta incertidumbre)";
  }

  function getPromptContext() {
    return {
      projectName: state.interview.projectName.trim(),
      objective: state.interview.objective.trim(),
      sponsor: state.interview.sponsor.trim(),
      decisionDate: state.interview.decisionDate.trim(),
      constraint: state.interview.constraint.trim(),
      quadrant: state.interview.quadrant || computeQuadrant(state.interview),
      m1Tensions: state.evidence["modulo-1"].tensions.trim(),
      m1Force: state.evidence["modulo-1"].externalForce.trim(),
      m2Profile: state.evidence["modulo-2"].interviewsCount.trim(),
      m2Quotes: state.evidence["modulo-2"].quotes.trim(),
      m2Pain: state.evidence["modulo-2"].topPain.trim(),
      m3Hypothesis: state.evidence["modulo-3"].hypothesis.trim(),
      m3Result: state.evidence["modulo-3"].experimentResult.trim(),
      m4Unknowns: state.accounting.filter(r => r.risk === "Alto" && r.hypothesis.trim()).map(r => r.hypothesis.trim()).join("; "),
      m4Decision: state.evidence["modulo-4"].decision.trim()
    };
  }

  function isEvidenceReady(modId) {
    if (modId === "modulo-0") {
      const iv = state.interview;
      return Boolean(iv.projectName.trim() && iv.objective.trim() && iv.sponsor.trim() && iv.q1 && iv.q2 && iv.q3);
    }
    const ev = state.evidence[modId];
    if (!ev) return false;
    if (modId === "modulo-1") return Boolean(ev.colleagues.trim() && ev.tensions.trim() && ev.externalForce.trim());
    if (modId === "modulo-2") return Boolean(ev.interviewsCount.trim() && ev.quotes.trim() && ev.topPain.trim());
    if (modId === "modulo-3") return Boolean(ev.hypothesis.trim() && ev.killCriteria.trim() && ev.experimentResult.trim());
    if (modId === "modulo-4") return Boolean(ev.decision.trim() && ev.rationale.trim());
    return false;
  }

  function completedCount() {
    return DATA.modules.filter(m => state.completedModules[m.id]).length;
  }

  function getNextRoute() {
    for (const m of DATA.modules) {
      if (!state.completedModules[m.id]) return m.id;
    }
    return "caso";
  }

  function stopAudio() {
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_e) {}
    }
    const el = document.getElementById("native-audio-player");
    if (el) {
      try { el.pause(); el.currentTime = 0; } catch (_e) {}
    }
    audioRuntime.speaking = false;
    audioRuntime.paused = false;
    audioRuntime.paraIndex = 0;
  }

  function getRoute() {
    const raw = (window.location.hash || "#inicio").replace(/^#/, "");
    const allowed = ["inicio", "modulo-0", "modulo-1", "modulo-2", "modulo-3", "modulo-4", "caso", "sponsor"];
    return allowed.includes(raw) ? raw : "inicio";
  }

  function updateNavAndProgress(route) {
    document.querySelectorAll("[data-nav]").forEach(link => {
      const target = link.getAttribute("data-nav");
      const active = target === route || (target === "modulo-0" && route.startsWith("modulo-") && link.closest(".nav-desktop"));
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const cta = document.getElementById("header-cta");
    if (cta) {
      const count = completedCount();
      if (count === 0 && !state.interview.projectName.trim()) {
        cta.textContent = "Empezar curso";
        cta.setAttribute("href", "#modulo-0");
      } else if (count < DATA.modules.length) {
        const next = getNextRoute();
        cta.textContent = "Continuar M" + next.replace("modulo-", "");
        cta.setAttribute("href", "#" + next);
      } else {
        cta.textContent = "Ver mi caso";
        cta.setAttribute("href", "#caso");
      }
    }

    const strip = document.getElementById("progress-strip");
    if (!strip) return;
    const count = completedCount();
    const pct = Math.round((count / DATA.modules.length) * 100);
    const pills = DATA.modules.map(m => {
      const done = Boolean(state.completedModules[m.id]);
      const isCur = route === m.id;
      return `<a class="status-tag ${done ? "status-tag-ink" : ""} ${isCur ? "status-tag-current" : ""}" href="#${m.id}">${m.num} ${esc(m.shortTitle)}${done ? " (listo)" : ""}</a>`;
    }).join("");
    strip.innerHTML = `
      <div class="progress-inner">
        <div class="flex-row">
          <span class="label">Avance: ${count} de ${DATA.modules.length} (${pct}%)</span>
          <div class="progress-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progreso del curso">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
        <div class="status-pills">${pills}</div>
      </div>
    `;
  }

  // Simulación Monte Carlo (1,000 corridas reproducibles con distribución triangular)
  function seededRandom(seed) {
    let s = seed >>> 0;
    return function () {
      s = (1664525 * s + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function runMonteCarlo(sim) {
    const rng = seededRandom(
      Math.round(sim.demandMin * 13 + sim.demandMax * 17 + sim.ticketMin + sim.ticketMax + sim.cacMin + sim.cacMax + sim.retentionMin * 19 + sim.retentionMax * 23 + sim.fixedCost)
    );
    const tri = (min, max) => {
      const lo = Math.min(min, max);
      const hi = Math.max(min, max);
      if (lo === hi) return lo;
      const u = rng();
      if (u < 0.5) return lo + Math.sqrt(u * 0.5) * (hi - lo);
      return hi - Math.sqrt((1 - u) * 0.5) * (hi - lo);
    };

    const runs = 1000;
    const results = [];
    for (let i = 0; i < runs; i++) {
      const demand = tri(sim.demandMin, sim.demandMax);
      const ticket = tri(sim.ticketMin, sim.ticketMax);
      const cac = tri(sim.cacMin, sim.cacMax);
      const retention = tri(sim.retentionMin, sim.retentionMax) / 100;
      const effectiveClients = demand * (1 / Math.max(0.15, 1 - retention * 0.72));
      const profit = (effectiveClients * ticket * 0.65) - (demand * cac) - sim.fixedCost;
      results.push(profit);
    }
    results.sort((a, b) => a - b);
    const p10 = results[Math.floor(runs * 0.1)];
    const p50 = results[Math.floor(runs * 0.5)];
    const p90 = results[Math.floor(runs * 0.9)];
    const positive = results.filter(x => x >= 0).length;
    const probSuccess = Math.round((positive / runs) * 100);

    const binsCount = 16;
    const minV = results[0];
    const maxV = results[results.length - 1];
    const span = Math.max(1, maxV - minV);
    const bins = new Array(binsCount).fill(0);
    for (const v of results) {
      const idx = Math.min(binsCount - 1, Math.floor(((v - minV) / span) * binsCount));
      bins[idx] += 1;
    }
    const maxBin = Math.max(1, ...bins);

    const demandSpread = (sim.demandMax - sim.demandMin) / Math.max(1, (sim.demandMax + sim.demandMin) / 2);
    const ticketSpread = (sim.ticketMax - sim.ticketMin) / Math.max(1, (sim.ticketMax + sim.ticketMin) / 2);
    const retSpread = (sim.retentionMax - sim.retentionMin) / Math.max(1, (sim.retentionMax + sim.retentionMin) / 2);
    const avgSpread = (demandSpread + ticketSpread + retSpread) / 3;
    const highUncertainty = avgSpread > 0.45 || sim.mode === "assumed";

    return { p10, p50, p90, probSuccess, bins, maxBin, minV, maxV, highUncertainty, avgSpread };
  }

  function renderHistogramSVG(mc) {
    const W = 720;
    const H = 220;
    const padL = 12;
    const padR = 12;
    const padT = 18;
    const padB = 34;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const gap = 4;
    const barW = (chartW - gap * (mc.bins.length - 1)) / mc.bins.length;
    const span = Math.max(1, mc.maxV - mc.minV);

    const bars = mc.bins.map((count, idx) => {
      const bh = Math.max(3, Math.round((count / mc.maxBin) * chartH));
      const x = padL + idx * (barW + gap);
      const y = padT + chartH - bh;
      const binMid = mc.minV + ((idx + 0.5) / mc.bins.length) * span;
      const fill = binMid >= 0 ? "#121212" : "#d4d4d4";
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" fill="${fill}" />`;
    }).join("");

    const zeroFrac = Math.max(0, Math.min(1, (0 - mc.minV) / span));
    const zeroX = (padL + zeroFrac * chartW).toFixed(1);
    const zeroLine = (mc.minV < 0 && mc.maxV > 0)
      ? `<line x1="${zeroX}" y1="${padT - 8}" x2="${zeroX}" y2="${padT + chartH}" stroke="#121212" stroke-width="2" stroke-dasharray="6,4" />`
      : "";

    return `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Histograma de 1,000 escenarios simulados. Escenarios mayores o iguales a cero: ${mc.probSuccess} por ciento.">
        ${bars}
        ${zeroLine}
        <line x1="${padL}" y1="${padT + chartH}" x2="${W - padR}" y2="${padT + chartH}" stroke="#121212" stroke-width="2" />
        <text x="${padL}" y="${H - 10}" font-family="Inter, Helvetica Neue, Arial, sans-serif" font-size="13" fill="#525252">Peor escenario: ${esc(formatMXN(mc.minV))}</text>
        <text x="${W - padR}" y="${H - 10}" font-family="Inter, Helvetica Neue, Arial, sans-serif" font-size="13" fill="#121212" text-anchor="end">Mejor escenario: ${esc(formatMXN(mc.maxV))}</text>
      </svg>
    `;
  }

  // Vista 1: Inicio
  function renderHome() {
    const count = completedCount();
    const nextRoute = count > 0 ? getNextRoute() : "modulo-0";
    const cards = DATA.modules.map(m => {
      const done = Boolean(state.completedModules[m.id]);
      return `
        <article class="module-card">
          <div>
            <div class="module-card-top">
              <span class="label">Módulo ${m.num} · ${esc(m.timeEstimate)}</span>
              <span class="status-tag ${done ? "status-tag-ink" : ""}">${done ? "Listo" : "Pendiente"}</span>
            </div>
            <h3>${esc(m.title)}</h3>
            <p class="small mt-8">${esc(m.summary)}</p>
          </div>
          <div class="module-card-meta">
            <span><strong>Qué construyes:</strong> ${esc(m.deliverable)}</span>
            <a class="btn mt-8" href="#${m.id}">${done ? "Revisar módulo" : "Abrir módulo"}</a>
          </div>
        </article>
      `;
    }).join("");

    const ov = DATA.courseOverview;
    const compRows = DATA.modules.map(m => `
      <div class="row-item">
        <div class="row-title"><span class="label">Módulo ${m.num} · ${esc(m.shortTitle)}</span></div>
        <div class="row-body">${esc(m.competency)}</div>
      </div>
    `).join("");

    return `
      <section class="hero">
        <div class="wrap">
          <div class="grid-12 align-end">
            <div class="col-7">
              <span class="label label-slash">Curso práctico: Business Model Innovation</span>
              <h1 class="mt-12">Convierte una idea o proyecto en un modelo de negocio viable y defendible.</h1>
            </div>
            <div class="col-5">
              <p class="lead">${esc(ov.audience)}</p>
              <div class="hero-actions">
                <a class="btn btn-primary" href="#${nextRoute}">${count > 0 ? "Continuar mi caso" : "Empezar curso"}</a>
                <button type="button" class="btn" id="btn-load-demo">Cargar caso demo</button>
              </div>
              <p class="hero-note">Pensado para avanzar en tu trabajo diario, sin clases largas ni tiempo extra.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="band band-alt">
        <div class="wrap">
          <div class="grid-12">
            <div class="col-4">
              <span class="label label-slash">Propósito del curso</span>
              <h2 class="mt-8">Por qué existe y qué vas a lograr</h2>
            </div>
            <div class="col-8">
              <div class="rows">
                <div class="row-item">
                  <div class="row-title"><span class="label row-slash">Para quién es</span></div>
                  <div class="row-body">${esc(ov.audience)}</div>
                </div>
                <div class="row-item">
                  <div class="row-title"><span class="label row-slash">Por qué existe</span></div>
                  <div class="row-body">${esc(ov.reasonWhy)}</div>
                </div>
                <div class="row-item">
                  <div class="row-title"><span class="label row-slash">El método</span></div>
                  <div class="row-body">${esc(ov.method)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="band">
        <div class="wrap">
          <div class="grid-12">
            <div class="col-4">
              <span class="label label-slash">Objetivos de aprendizaje</span>
              <h2 class="mt-8">Competencias que desarrollas</h2>
              <p class="small mt-12">Al terminar el curso podrás demostrar estas cinco capacidades sobre tu propio proyecto.</p>
            </div>
            <div class="col-8">
              <div class="rows">${compRows}</div>
            </div>
          </div>
        </div>
      </section>

      <section class="band band-alt">
        <div class="wrap">
          <div class="grid-12">
            <div class="col-4">
              <span class="label label-slash">Cómo funciona</span>
              <h2 class="mt-8">Tres hábitos para trabajar con criterio</h2>
            </div>
            <div class="col-8">
              <div class="rows">
                <div class="row-item">
                  <div class="row-title"><span class="label">1. Entiende el principio</span></div>
                  <div class="row-body">No necesitas memorizar libros ni fórmulas técnicas. Ves un diagrama claro y un ejemplo resuelto para saber qué importa y qué preguntar.</div>
                </div>
                <div class="row-item">
                  <div class="row-title"><span class="label">2. Delega lo técnico a la IA</span></div>
                  <div class="row-body">Copias un prompt ya armado con tu proyecto para investigar mejores prácticas vigentes, redactar materiales y correr simulaciones.</div>
                </div>
                <div class="row-item">
                  <div class="row-title"><span class="label">3. Valida con personas reales</span></div>
                  <div class="row-body">Conversas con colegas o clientes, traes evidencia real y cierras el módulo. Al final tienes tu caso de negocio listo para presentar.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="band">
        <div class="wrap">
          <div class="flex-row between">
            <div>
              <span class="label label-slash">Ruta en cinco módulos</span>
              <h2 class="mt-8">Qué construyes en cada paso</h2>
            </div>
            <a class="btn" href="#caso">Ver mi caso vivo</a>
          </div>
          <div class="cards-3 mt-32">${cards}</div>
        </div>
      </section>

      <section class="section-ink band-tight">
        <div class="wrap">
          <div class="grid-12 align-end">
            <div class="col-8">
              <span class="label">Para quien aprueba los proyectos</span>
              <h2 class="mt-8">Comparte la guía de una página con tu comité.</h2>
              <p class="lead mt-12">Cinco preguntas concretas para evaluar apuestas nuevas sin exigir proyecciones inventadas.</p>
            </div>
            <div class="col-4">
              <a class="btn btn-primary btn-block" href="#sponsor">Abrir guía del comité</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // Diagramas conceptuales del Paso 1 (Andamiaje visual)
  function renderConceptDiagram(mod) {
    if (mod.id === "modulo-0") {
      return `
        <div class="table-wrap mt-24">
          <table class="lv-table">
            <thead>
              <tr><th>Criterio</th><th>Explorar (negocio nuevo)</th><th>Ejecutar (negocio probado)</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Qué sabes hoy</td>
                <td data-label="Explorar">Hipótesis sin clientes pagando todavía.</td>
                <td data-label="Ejecutar">Clientes, precios y costos ya conocidos.</td>
              </tr>
              <tr>
                <td>Qué se mide</td>
                <td data-label="Explorar">Evidencia reunida y riesgo reducido por peso invertido.</td>
                <td data-label="Ejecutar">Ventas, margen, eficiencia y cumplimiento anual.</td>
              </tr>
              <tr>
                <td>Cómo se financia</td>
                <td data-label="Explorar">Tramos pequeños sujetos a aprendizaje real.</td>
                <td data-label="Ejecutar">Presupuesto anual y metas predecibles.</td>
              </tr>
              <tr>
                <td>Error más común</td>
                <td data-label="Explorar">Inventar una TIR exacta a 5 años para aprobar todo.</td>
                <td data-label="Ejecutar">Hacer cambios bruscos sin cuidar el margen actual.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    }

    if (mod.id === "modulo-1") {
      const selId = state.selectedBmc || "vp";
      const activeBlock = mod.bmcBlocks.find(b => b.area === selId) || mod.bmcBlocks[1];
      const cells = mod.bmcBlocks.map(b => `
        <button type="button" class="bmc-cell" data-area="${b.area}" data-bmc="${b.area}" aria-pressed="${b.area === activeBlock.area}">
          <span class="bmc-name">${esc(b.name)}</span>
          <span class="bmc-q">${esc(b.q)}</span>
        </button>
      `).join("");
      const forces = mod.bmeForces.map(f => `
        <div class="force-card">
          <span class="label">${esc(f.title)}</span>
          <p class="small mt-8">${esc(f.desc)}</p>
        </div>
      `).join("");
      return `
        <div class="mt-24">
          <span class="label">Explora los 9 bloques del Business Model Canvas (haz clic en cualquiera)</span>
          <div class="bmc-grid mt-12">${cells}</div>
          <div class="bmc-detail" id="bmc-detail" role="region" aria-live="polite">
            <span class="label">${esc(activeBlock.group)} · ${esc(activeBlock.name)}</span>
            <p class="mt-8">${esc(activeBlock.desc)}</p>
            <p class="small mt-8"><strong>Ejemplo:</strong> ${esc(activeBlock.example)}</p>
          </div>
          <span class="label mt-24">Las 4 fuerzas del entorno que pueden cambiar tu modelo</span>
          <div class="bmc-forces mt-12">${forces}</div>
        </div>
      `;
    }

    if (mod.id === "modulo-2") {
      const vp = mod.vpcParts;
      const list = (arr) => arr.map(item => `
        <div class="vpc-part">
          <span class="label">${esc(item.name)}</span>
          <p class="small mt-8">${esc(item.desc)}</p>
        </div>
      `).join("");
      return `
        <div class="vpc-grid mt-24">
          <div class="vpc-col">
            <span class="label">Lado izquierdo</span>
            <h3 class="mt-8">${esc(vp.leftTitle)}</h3>
            ${list(vp.left)}
          </div>
          <div class="vpc-col">
            <span class="label">Lado derecho (empieza siempre aquí)</span>
            <h3 class="mt-8">${esc(vp.rightTitle)}</h3>
            ${list(vp.right)}
          </div>
        </div>
      `;
    }

    if (mod.id === "modulo-3") {
      const risks = mod.riskTypes.map(r => `
        <div class="force-card">
          <span class="label">${esc(r.name)}</span>
          <p class="small mt-8">${esc(r.desc)}</p>
        </div>
      `).join("");
      const steps = mod.evidenceScale.map(s => `
        <div class="ev-step ${s.strong ? "ev-step-strong" : ""}">
          <div>
            <span class="label">${esc(s.level)}</span>
            <h3 class="mt-8">${esc(s.title)}</h3>
            <p class="small mt-8">${esc(s.desc)}</p>
          </div>
          <div class="ev-bar" aria-hidden="true"><div class="ev-bar-fill" style="width:${s.strength}%"></div></div>
        </div>
      `).join("");
      return `
        <div class="mt-24">
          <span class="label">Cuatro preguntas que pueden tumbar cualquier idea</span>
          <div class="bmc-forces mt-12">${risks}</div>
          <span class="label mt-24">Cuánto pesa cada tipo de evidencia</span>
          <div class="evidence-scale mt-12">${steps}</div>
        </div>
      `;
    }

    if (mod.id === "modulo-4") {
      const guide = mod.simGuide.map(g => `
        <div class="force-card">
          <span class="label">${esc(g.num)}</span>
          <p class="small mt-8">${esc(g.desc)}</p>
        </div>
      `).join("");
      return `
        <div class="mt-24">
          <span class="label">Cómo leer una simulación de escenarios sin ser estadístico</span>
          <div class="steps-inline mt-12">${mod.simGuide.map(g => `<div class="step-inline-item"><span class="label">${esc(g.num)}</span><p class="small mt-8">${esc(g.desc)}</p></div>`).join("")}</div>
          <div class="callout mt-16">
            <span class="label">Regla de oro antes de simular</span>
            <p class="small mt-8">Una simulación calcula miles de combinaciones dentro del rango que tú le das. Si tus rangos vienen de opiniones internas, la gráfica solo repite tu suposición. Primero acota tus rangos con pruebas reales; después simula.</p>
          </div>
        </div>
      `;
    }
    return "";
  }

  function renderAudioBlock(mod) {
    const a = mod.audio;
    const paras = a.paragraphs.map((p, i) => `
      <p class="transcript-para ${audioRuntime.moduleId === mod.id && audioRuntime.paraIndex === i && audioRuntime.speaking ? "is-speaking" : ""}" data-para-idx="${i}">${esc(p)}</p>
    `).join("");

    return `
      <div class="audio-box mt-24" id="audio-box-${mod.id}">
        <span class="label">Apoyo opcional en audio · ${esc(a.duration)}</span>
        <h3 class="mt-8">${esc(a.title)}</h3>
        <p class="small mt-8" id="audio-source-note">Si prefieres escucharlo en lugar de leerlo, usa la voz en español de tu navegador o coloca tu grabación en <code>app/media/audio/${mod.id}.m4a</code>.</p>
        <audio id="native-audio-player" preload="none" src="${esc(a.file)}" hidden></audio>
        <div class="audio-controls">
          <button type="button" class="btn btn-primary" id="btn-audio-play" data-mod="${mod.id}">Escuchar cápsula</button>
          <button type="button" class="btn" id="btn-audio-stop">Detener</button>
          <span class="label" style="margin-left:8px;">Velocidad</span>
          <button type="button" class="btn btn-rate" data-rate="1" aria-pressed="${audioRuntime.rate === 1}">1x</button>
          <button type="button" class="btn btn-rate" data-rate="1.25" aria-pressed="${audioRuntime.rate === 1.25}">1.25x</button>
          <button type="button" class="btn btn-rate" data-rate="1.5" aria-pressed="${audioRuntime.rate === 1.5}">1.5x</button>
        </div>
        <div class="audio-progress" aria-hidden="true">
          <div class="audio-progress-fill" id="audio-progress-fill"></div>
        </div>
        <details class="disclosure mt-16">
          <summary>Leer transcripción completa</summary>
          <div class="disclosure-body" id="audio-transcript">${paras}</div>
        </details>
      </div>
    `;
  }

  // Paso 1: Entiende el principio
  function renderStep1(mod) {
    const we = mod.workedExample;
    return `
      <span class="label">Paso 1 de 4 · Entiende el principio</span>
      <h2 class="mt-8">Qué competencia desarrollas aquí</h2>
      <p class="mt-12"><strong>${esc(mod.competency)}</strong></p>
      <p class="small mt-8">${esc(mod.whyNow)}</p>
      <div class="callout mt-16">
        <span class="label">Idea central</span>
        <p class="mt-8"><strong>${esc(mod.principle)}</strong></p>
      </div>

      ${renderConceptDiagram(mod)}

      <div class="mt-32">
        <span class="label">Ejemplo resuelto</span>
        <p class="small mt-8">${esc(we.context)}</p>
        <div class="compare-pair mt-12">
          <div class="compare-col">
            <span class="label">${esc(we.badTitle)}</span>
            <p class="mt-8">${esc(we.bad)}</p>
          </div>
          <div class="compare-col">
            <span class="label">${esc(we.goodTitle)}</span>
            <p class="mt-8"><strong>${esc(we.good)}</strong></p>
          </div>
        </div>
      </div>

      ${renderAudioBlock(mod)}
    `;
  }

  // Paso 2: Practica (1 video a la vez + pista en Audita a la IA)
  function renderStep2(mod) {
    const vIdx = Math.min(mod.videos.length - 1, state.videoIndex[mod.id] || 0);
    const v = mod.videos[vIdx];
    const videoTabs = mod.videos.length > 1
      ? `<div class="video-tabs" role="tablist" aria-label="Videos del módulo">
           ${mod.videos.map((item, i) => `
             <button type="button" class="btn ${i === vIdx ? "btn-active" : ""}" data-video-idx="${i}" aria-pressed="${i === vIdx}">${esc(item.shortTab || item.title)}</button>
           `).join("")}
         </div>`
      : "";

    const saved = state.audits[mod.id] || { choiceId: "", note: "", submitted: false };
    const options = mod.audit.options.map(opt => {
      const sel = saved.choiceId === opt.id;
      return `
        <label class="option-item ${sel ? "is-selected" : ""}">
          <input type="radio" name="audit-${mod.id}" value="${opt.id}" ${sel ? "checked" : ""}>
          <span>${esc(opt.label)}</span>
        </label>
      `;
    }).join("");

    let feedbackHtml = "";
    if (saved.submitted && saved.choiceId) {
      const chosen = mod.audit.options.find(o => o.id === saved.choiceId);
      if (chosen) {
        feedbackHtml = `
          <div class="form-feedback" role="status">
            <strong>${chosen.correct ? "Criterio afinado." : "Revisa el supuesto oculto."}</strong>
            <p>${esc(chosen.feedback)}</p>
          </div>
        `;
      }
    }

    return `
      <span class="label">Paso 2 de 4 · Entrena tu ojo</span>
      <h2 class="mt-8">Detecta el error antes de aplicarlo a tu caso</h2>
      <p class="small mt-8">Mira los primeros 14 segundos del video e intenta descubrir qué falla antes de la pausa de 5 segundos.</p>

      <div class="mt-24">
        ${videoTabs}
        <article class="video-layout">
          <div class="video-frame">
            <video controls preload="metadata" playsinline src="${esc(v.file)}" aria-label="${esc(v.title)}"></video>
          </div>
          <div>
            <span class="label">Video ${vIdx + 1} de ${mod.videos.length} · ${esc(v.duration)}</span>
            <h3 class="mt-8">${esc(v.title)}</h3>
            <div class="callout mt-16">
              <span class="label">Regla de criterio</span>
              <p class="mt-8"><strong>${esc(v.rule)}</strong></p>
              <p class="small mt-8">Para tu caso: ${esc(v.question)}</p>
            </div>
            <p class="small mt-16">Formato vertical con música original y texto en pantalla. Si lo ves en silencio, no pierdes información.</p>
            <details class="disclosure mt-16">
              <summary>Transcripción del video</summary>
              <div class="disclosure-body"><p class="small">${esc(v.transcript)}</p></div>
            </details>
          </div>
        </article>
      </div>

      <div class="mt-40" style="border-top:var(--border);padding-top:32px;">
        <span class="label">Ejercicio rápido · Audita a la IA</span>
        <h3 class="mt-8">${esc(mod.audit.question)}</h3>
        <p class="mt-12">${esc(mod.audit.prompt)}</p>
        <div class="callout mt-16">
          <span class="label">Salida entregada por la IA</span>
          <p class="mt-8">${esc(mod.audit.artifact)}</p>
        </div>

        <details class="disclosure mt-16">
          <summary>Ver pista antes de responder</summary>
          <div class="disclosure-body"><p class="small">${esc(mod.audit.hint)}</p></div>
        </details>

        <form id="audit-form" class="mt-24">
          <fieldset style="border:none;">
            <legend class="sr-only">${esc(mod.audit.question)}</legend>
            <div class="option-group">${options}</div>
          </fieldset>
          <div class="field mt-24">
            <label for="audit-note">¿Qué cambiarías en tu propio caso? (opcional)</label>
            <textarea id="audit-note" placeholder="Anota una corrección concreta para tu proyecto.">${esc(saved.note || "")}</textarea>
          </div>
          <button type="submit" class="btn btn-primary">Revisar mi respuesta</button>
          <div id="audit-feedback">${feedbackHtml}</div>
        </form>
      </div>
    `;
  }

  function renderMonteCarloLab() {
    const s = state.sim;
    const mc = runMonteCarlo(s);
    const alertHtml = mc.highUncertainty
      ? `<div class="callout mt-24">
           <span class="label">Alerta de incertidumbre (falsa precisión)</span>
           <p class="mt-8">Tus rangos siguen demasiado abiertos (variación promedio: <strong>${Math.round(mc.avgSpread * 100)}%</strong>) o estás usando datos supuestos. No presentes este ${mc.probSuccess}% como promesa: úsalo para detectar qué variable debes probar primero.</p>
         </div>`
      : `<div class="callout mt-24">
           <span class="label">Rangos acotados</span>
           <p class="mt-8">La dispersión es moderada (${Math.round(mc.avgSpread * 100)}%). Documenta de qué prueba real salió cada mínimo y máximo antes de llevar esta curva al comité.</p>
         </div>`;

    const rows = state.accounting.map((r, i) => `
      <tr>
        <td data-label="Hipótesis"><input type="text" data-acc-idx="${i}" data-acc-field="hypothesis" value="${esc(r.hypothesis)}" placeholder="Ej. 4 de 15 aceptan pagar piloto"></td>
        <td data-label="Evidencia"><input type="text" data-acc-idx="${i}" data-acc-field="evidence" value="${esc(r.evidence)}" placeholder="Ej. 4 pilotos firmados"></td>
        <td data-label="Inversión"><input type="text" data-acc-idx="${i}" data-acc-field="cost" value="${esc(r.cost)}" placeholder="Ej. $6,000 MXN"></td>
        <td data-label="Riesgo"><select data-acc-idx="${i}" data-acc-field="risk">${["Alto", "Medio", "Bajo"].map(v => `<option ${r.risk === v ? "selected" : ""}>${v}</option>`).join("")}</select></td>
        <td data-label="Estado">
          <select data-acc-idx="${i}" data-acc-field="decision">${["Probar siguiente", "Validado en piloto", "Validado", "Descartado"].map(v => `<option ${r.decision === v ? "selected" : ""}>${v}</option>`).join("")}</select>
          <button type="button" class="btn mt-8" data-acc-del="${i}" aria-label="Eliminar fila ${i + 1}">Quitar</button>
        </td>
      </tr>
    `).join("");

    return `
      <div class="mt-40" style="border-top:var(--border);padding-top:32px;" id="lab-montecarlo">
        <span class="label">Simulador interactivo (1,000 escenarios)</span>
        <h3 class="mt-8">Compara qué cambia cuando reemplazas supuestos por pruebas</h3>

        <div class="steps-inline mt-16">
          <div class="step-inline-item"><strong>1.</strong> Observa primero el rango ancho con datos supuestos.</div>
          <div class="step-inline-item"><strong>2.</strong> Pulsa <strong>Con datos probados</strong> para acotar variables.</div>
          <div class="step-inline-item"><strong>3.</strong> Nota cómo cambia el piso pesimista (P10) y la alerta.</div>
        </div>

        <div class="flex-row">
          <button type="button" class="btn ${s.mode === "assumed" ? "btn-active" : ""}" id="sim-preset-assumed">Con datos supuestos</button>
          <button type="button" class="btn ${s.mode === "proved" ? "btn-active" : ""}" id="sim-preset-proved">Con datos probados</button>
        </div>

        <div class="metrics-grid mt-16" id="sim-metrics">
          <div class="metric-cell"><span class="label">P10 (pesimista)</span><div class="metric-val">${esc(formatMXN(mc.p10))}</div></div>
          <div class="metric-cell"><span class="label">P50 (mediana)</span><div class="metric-val">${esc(formatMXN(mc.p50))}</div></div>
          <div class="metric-cell"><span class="label">P90 (optimista)</span><div class="metric-val">${esc(formatMXN(mc.p90))}</div></div>
          <div class="metric-cell"><span class="label">Escenarios &gt;= $0</span><div class="metric-val">${mc.probSuccess}%</div></div>
        </div>

        <div class="hist-box" id="sim-hist">${renderHistogramSVG(mc)}</div>
        <div id="sim-alert">${alertHtml}</div>

        <details class="disclosure mt-24">
          <summary>Ajustar rangos manualmente</summary>
          <div class="disclosure-body" style="max-width:none;">
            <div class="slider-row">
              <div class="slider-head"><span class="label">Demanda mensual (nuevos clientes)</span><span class="small">${s.demandMin} a ${s.demandMax}</span></div>
              <div class="slider-pair">
                <div class="range-wrap"><label for="sim-demandMin">Mínimo <span>${s.demandMin}</span></label><input type="range" id="sim-demandMin" data-sim="demandMin" min="1" max="100" value="${s.demandMin}"></div>
                <div class="range-wrap"><label for="sim-demandMax">Máximo <span>${s.demandMax}</span></label><input type="range" id="sim-demandMax" data-sim="demandMax" min="2" max="150" value="${s.demandMax}"></div>
              </div>
            </div>
            <div class="slider-row">
              <div class="slider-head"><span class="label">Ticket promedio mensual</span><span class="small">${formatMXN(s.ticketMin)} a ${formatMXN(s.ticketMax)}</span></div>
              <div class="slider-pair">
                <div class="range-wrap"><label for="sim-ticketMin">Mínimo <span>${formatMXN(s.ticketMin)}</span></label><input type="range" id="sim-ticketMin" data-sim="ticketMin" min="200" max="5000" step="100" value="${s.ticketMin}"></div>
                <div class="range-wrap"><label for="sim-ticketMax">Máximo <span>${formatMXN(s.ticketMax)}</span></label><input type="range" id="sim-ticketMax" data-sim="ticketMax" min="300" max="8000" step="100" value="${s.ticketMax}"></div>
              </div>
            </div>
            <div class="slider-row">
              <div class="slider-head"><span class="label">Costo por conseguir cliente</span><span class="small">${formatMXN(s.cacMin)} a ${formatMXN(s.cacMax)}</span></div>
              <div class="slider-pair">
                <div class="range-wrap"><label for="sim-cacMin">Mínimo <span>${formatMXN(s.cacMin)}</span></label><input type="range" id="sim-cacMin" data-sim="cacMin" min="100" max="4000" step="100" value="${s.cacMin}"></div>
                <div class="range-wrap"><label for="sim-cacMax">Máximo <span>${formatMXN(s.cacMax)}</span></label><input type="range" id="sim-cacMax" data-sim="cacMax" min="200" max="6000" step="100" value="${s.cacMax}"></div>
              </div>
            </div>
            <div class="slider-row">
              <div class="slider-head"><span class="label">Retención mensual (%)</span><span class="small">${s.retentionMin}% a ${s.retentionMax}%</span></div>
              <div class="slider-pair">
                <div class="range-wrap"><label for="sim-retentionMin">Mínimo <span>${s.retentionMin}%</span></label><input type="range" id="sim-retentionMin" data-sim="retentionMin" min="10" max="95" value="${s.retentionMin}"></div>
                <div class="range-wrap"><label for="sim-retentionMax">Máximo <span>${s.retentionMax}%</span></label><input type="range" id="sim-retentionMax" data-sim="retentionMax" min="20" max="99" value="${s.retentionMax}"></div>
              </div>
            </div>
            <div class="slider-row">
              <div class="slider-head"><span class="label">Costos fijos mensuales</span><span class="small">${formatMXN(s.fixedCost)}</span></div>
              <div class="range-wrap"><label for="sim-fixedCost">Monto mensual <span>${formatMXN(s.fixedCost)}</span></label><input type="range" id="sim-fixedCost" data-sim="fixedCost" min="5000" max="120000" step="1000" value="${s.fixedCost}"></div>
            </div>
          </div>
        </details>

        <div class="mt-32">
          <div class="flex-row between">
            <div>
              <span class="label">Contabilidad de innovación</span>
              <h3 class="mt-8">Cuánto invertiste en aprender vs. riesgo reducido</h3>
            </div>
            <button type="button" class="btn" id="btn-add-acc">Agregar hipótesis</button>
          </div>
          <div class="table-wrap mt-16">
            <table class="lv-table">
              <thead>
                <tr><th>Hipótesis</th><th>Evidencia</th><th>Inversión</th><th>Riesgo</th><th>Estado</th></tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  // Paso 3: Trabaja con IA (Prompt + guía de corrección + simulador en M4)
  function renderStep3(mod) {
    const promptText = mod.promptTemplate(getPromptContext());
    const checks = (state.checklists[mod.id] || {});
    const checkItems = mod.checklist.map((c, idx) => `
      <li>
        <input type="checkbox" id="chk-${mod.id}-${idx}" data-chk-idx="${idx}" ${checks[idx] ? "checked" : ""}>
        <label for="chk-${mod.id}-${idx}" style="cursor:pointer;">${esc(c)}</label>
      </li>
    `).join("");

    const corrRows = mod.aiCorrections.map(c => `
      <tr>
        <td data-label="Si pasa esto">${esc(c.ifText)}</td>
        <td data-label="Qué pedir">${esc(c.thenText)}</td>
      </tr>
    `).join("");

    let aiConfig = { endpoint: "https://api.openai.com/v1/chat/completions", model: "gpt-4o-mini", key: "" };
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) aiConfig = Object.assign(aiConfig, JSON.parse(raw));
    } catch (_e) {}

    return `
      <span class="label">Paso 3 de 4 · Delega lo técnico a la IA</span>
      <h2 class="mt-8">${esc(mod.promptTitle)}</h2>
      <p class="mt-12">${esc(mod.aiSummary)}</p>

      <pre class="prompt-pre mt-16" id="prompt-text">${esc(promptText)}</pre>
      <div class="flex-row mt-12">
        <button type="button" class="btn btn-primary" id="btn-copy-prompt">Copiar prompt</button>
        <span class="small" id="copy-status" role="status"></span>
      </div>

      <div class="mt-32">
        <span class="label">Cómo corregir a la IA si te entrega algo genérico</span>
        <div class="table-wrap mt-12">
          <table class="lv-table">
            <thead><tr><th>Señal de alarma</th><th>Cómo corregirlo</th></tr></thead>
            <tbody>${corrRows}</tbody>
          </table>
        </div>
      </div>

      <div class="mt-24">
        <span class="label">Lista rápida antes de usar su respuesta</span>
        <ul class="check-list">${checkItems}</ul>
      </div>

      <details class="disclosure mt-24">
        <summary>Opcional: ejecutar este prompt aquí con tu propia llave de API</summary>
        <div class="disclosure-body">
          <p class="small">Solo se guarda en esta pestaña (<code>sessionStorage</code>) y se borra al cerrarla. No es obligatorio para completar el curso.</p>
          <div class="field mt-12">
            <label for="ai-endpoint">Endpoint compatible con Chat Completions</label>
            <input type="text" id="ai-endpoint" value="${esc(aiConfig.endpoint)}">
          </div>
          <div class="field">
            <label for="ai-model">Modelo</label>
            <input type="text" id="ai-model" value="${esc(aiConfig.model)}">
          </div>
          <div class="field">
            <label for="ai-key">Llave temporal</label>
            <input type="password" id="ai-key" value="${esc(aiConfig.key)}" placeholder="sk-...">
          </div>
          <button type="button" class="btn" id="btn-run-ai">Ejecutar prompt aquí</button>
          <div id="ai-output"></div>
        </div>
      </details>

      ${mod.id === "modulo-4" ? renderMonteCarloLab() : ""}
    `;
  }

  function renderDiagnosticWizard() {
    const iv = state.interview;
    const step = Math.max(0, Math.min(4, state.diagStep || 0));
    const labels = ["1. Proyecto", "2. Objetivo", "3. Incertidumbre", "4. Comité", "5. Restricción"];
    const stepBtns = labels.map((lbl, i) => `
      <button type="button" class="step-btn" data-step="${i}" ${i === step ? 'aria-current="step"' : ""}>${lbl}</button>
    `).join("");

    let body = "";
    if (step === 0) {
      body = `
        <div class="field">
          <label for="iv-projectName">¿Cuál es el nombre del proyecto o caso real que vas a trabajar?</label>
          <input id="iv-projectName" type="text" value="${esc(iv.projectName)}" placeholder="Ej. Confirmación rápida de citas para clínicas dentales">
          <p class="field-help">Usa un caso real que tengas que presentar o resolver en los próximos 60 días.</p>
        </div>
      `;
    } else if (step === 1) {
      body = `
        <div class="field">
          <label for="iv-objective">¿Qué cambio de negocio buscas lograr?</label>
          <textarea id="iv-objective" placeholder="Ej. Reducir cancelaciones sin aviso y recuperar ingresos perdidos cada semana.">${esc(iv.objective)}</textarea>
        </div>
      `;
    } else if (step === 2) {
      const q = (id, title, val) => `
        <div class="field">
          <label>${title}</label>
          <div class="option-group">
            <label class="option-item ${val === "si" ? "is-selected" : ""}">
              <input type="radio" name="${id}" value="si" ${val === "si" ? "checked" : ""}>
              <span>Sí, ya tenemos evidencia verificable con clientes reales.</span>
            </label>
            <label class="option-item ${val === "no" ? "is-selected" : ""}">
              <input type="radio" name="${id}" value="no" ${val === "no" ? "checked" : ""}>
              <span>No todavía, o solo tenemos opiniones internas.</span>
            </label>
          </div>
        </div>
      `;
      body = `
        ${q("iv-q1", "¿Ya tienes clientes reales pagando por esta oferta exacta?", iv.q1)}
        ${q("iv-q2", "¿Sabes con datos reales cuánto cuesta conseguir y atender a cada cliente?", iv.q2)}
        ${q("iv-q3", "¿Cambiaría radicalmente tu plan si un supuesto clave resultara falso?", iv.q3)}
        <div class="callout mt-16">
          <span class="label">Clasificación calculada</span>
          <p class="mt-8"><strong>${esc(computeQuadrant(iv))}</strong></p>
        </div>
      `;
    } else if (step === 3) {
      body = `
        <div class="field">
          <label for="iv-sponsor">¿Quién aprueba o evalúa este caso de negocio?</label>
          <input id="iv-sponsor" type="text" value="${esc(iv.sponsor)}" placeholder="Ej. Dirección Comercial o Comité de Proyectos">
        </div>
        <div class="field">
          <label for="iv-decisionDate">Fecha aproximada en la que debes presentarlo</label>
          <input id="iv-decisionDate" type="date" value="${esc(iv.decisionDate)}">
        </div>
      `;
    } else {
      body = `
        <div class="field">
          <label for="iv-constraint">¿Cuál es tu restricción principal hoy?</label>
          <textarea id="iv-constraint" placeholder="Ej. Tengo 4 semanas y un presupuesto mínimo para aprender antes de pedir desarrollo.">${esc(iv.constraint)}</textarea>
        </div>
      `;
    }

    const done = Boolean(state.completedModules["modulo-0"]);
    return `
      <div class="stepper" role="group" aria-label="Pasos del diagnóstico de contexto">${stepBtns}</div>
      <div>${body}</div>
      <div class="flex-row between mt-24">
        <button type="button" class="btn" id="diag-prev" ${step === 0 ? "disabled" : ""}>Pregunta anterior</button>
        ${step < 4
          ? `<button type="button" class="btn btn-primary" id="diag-next">Siguiente pregunta</button>`
          : `<button type="button" class="btn btn-primary" id="btn-complete-mod" data-mod="modulo-0">Guardar diagnóstico y cerrar módulo</button>`
        }
      </div>
      <div id="lock-feedback">${done ? `<div class="form-feedback" role="status"><strong>Módulo 0 completado.</strong>Ya quedó guardado el encuadre de <em>${esc(iv.projectName)}</em> en <a href="#caso">Mi caso</a>.</div>` : ""}</div>
    `;
  }

  // Paso 4: Aplica a tu trabajo real y guarda en Mi caso
  function renderStep4(mod, nextMod) {
    const fg = mod.fieldGuide;
    const guideItems = fg.questions.map((q, i) => `
      <li><strong>${i + 1}.</strong> <span>${esc(q)}</span></li>
    `).join("");

    const formContent = mod.id === "modulo-0"
      ? renderDiagnosticWizard()
      : (() => {
          const saved = state.evidence[mod.id] || {};
          const fields = mod.territoryFields.map(f => {
            const val = saved[f.key] || "";
            if (f.type === "select") {
              const opts = f.options.map(o => `<option value="${esc(o)}" ${val === o ? "selected" : ""}>${esc(o || "Selecciona una opción")}</option>`).join("");
              return `<div class="field"><label for="ev-${mod.id}-${f.key}">${esc(f.label)}</label><select id="ev-${mod.id}-${f.key}" data-ev-key="${f.key}">${opts}</select></div>`;
            }
            if (f.type === "textarea") {
              return `<div class="field"><label for="ev-${mod.id}-${f.key}">${esc(f.label)}</label><textarea id="ev-${mod.id}-${f.key}" data-ev-key="${f.key}" placeholder="${esc(f.placeholder)}">${esc(val)}</textarea></div>`;
            }
            return `<div class="field"><label for="ev-${mod.id}-${f.key}">${esc(f.label)}</label><input type="text" id="ev-${mod.id}-${f.key}" data-ev-key="${f.key}" value="${esc(val)}" placeholder="${esc(f.placeholder)}"></div>`;
          }).join("");
          const done = Boolean(state.completedModules[mod.id]);
          return `
            <div class="flex-row between">
              <span class="label">Registra tu evidencia real</span>
              ${mod.sampleEvidence ? `<button type="button" class="btn" id="btn-fill-sample">Ver ejemplo lleno (editable)</button>` : ""}
            </div>
            <div class="mt-16">${fields}</div>
            <button type="button" class="btn btn-primary btn-block" id="btn-complete-mod" data-mod="${mod.id}">Guardar evidencia y cerrar módulo ${mod.num}</button>
            <div id="lock-feedback">${done ? `<div class="form-feedback" role="status"><strong>Módulo ${mod.num} completado.</strong>Esta evidencia ya aparece integrada en <a href="#caso">Mi caso</a>. ${nextMod ? `<a href="#${nextMod.id}">Ir al módulo ${nextMod.num}.</a>` : `<a href="#caso">Revisar documento final.</a>`}</div>` : ""}</div>
          `;
        })();

    return `
      <span class="label">Paso 4 de 4 · Aplícalo en tu trabajo real</span>
      <h2 class="mt-8">${esc(fg.title)}</h2>
      <p class="mt-12">${esc(fg.intro)}</p>
      <ul class="clean-list mt-12">${guideItems}</ul>

      <div class="compare-pair mt-24">
        <div class="compare-col">
          <span class="label">Respuesta floja (evita esto)</span>
          <p class="small mt-8">${esc(fg.weakAnswer)}</p>
        </div>
        <div class="compare-col">
          <span class="label">Respuesta útil (apunta aquí)</span>
          <p class="small mt-8"><strong>${esc(fg.strongAnswer)}</strong></p>
        </div>
      </div>

      <div class="mt-32" style="border-top:var(--border);padding-top:24px;">
        <p class="small"><strong>Qué se guarda en Mi caso:</strong> ${esc(mod.deliverable)}</p>
        <div class="mt-16">${formContent}</div>
      </div>
    `;
  }

  // Vista 2: Módulo individual con Stepper de 4 pasos (1 paso visible a la vez)
  function renderModule(modId) {
    const idx = DATA.modules.findIndex(m => m.id === modId);
    const mod = DATA.modules[idx];
    const prevMod = idx > 0 ? DATA.modules[idx - 1] : null;
    const nextMod = idx < DATA.modules.length - 1 ? DATA.modules[idx + 1] : null;
    const step = Math.max(0, Math.min(3, state.moduleSteps[mod.id] || 0));

    const stepperBtns = STEP_LABELS.map((s, i) => `
      <button type="button" class="mstep-btn" data-mstep="${i}" ${i === step ? 'aria-current="step"' : ""}>
        <span class="mstep-num">${s.num}</span>
        <span class="mstep-title">${s.title}</span>
      </button>
    `).join("");

    let bodyHtml = "";
    if (step === 0) bodyHtml = renderStep1(mod);
    else if (step === 1) bodyHtml = renderStep2(mod);
    else if (step === 2) bodyHtml = renderStep3(mod);
    else bodyHtml = renderStep4(mod, nextMod);

    const prevAction = step > 0
      ? `<button type="button" class="btn" id="mstep-prev">Anterior: ${STEP_LABELS[step - 1].title}</button>`
      : (prevMod ? `<a class="btn" href="#${prevMod.id}">Ir al módulo ${prevMod.num}</a>` : `<a class="btn" href="#inicio">Volver al inicio</a>`);

    const nextAction = step < 3
      ? `<button type="button" class="btn btn-primary" id="mstep-next">Continuar: ${STEP_LABELS[step + 1].title}</button>`
      : (nextMod ? `<a class="btn btn-primary" href="#${nextMod.id}">Ir al módulo ${nextMod.num}: ${esc(nextMod.shortTitle)}</a>` : `<a class="btn btn-primary" href="#caso">Ver mi caso completo</a>`);

    return `
      <section class="hero">
        <div class="wrap">
          <span class="label label-slash">Módulo ${mod.num} de 04 · ${esc(mod.book)} · ${esc(mod.timeEstimate)}</span>
          <h1 class="mt-12">${esc(mod.title)}</h1>
          <p class="lead mt-12"><strong>Objetivo:</strong> ${esc(mod.competency)}</p>
        </div>
      </section>

      <div class="module-stepper-wrap">
        <div class="wrap" style="padding-top:0;padding-bottom:0;">
          <div class="module-stepper" role="group" aria-label="Pasos del módulo ${mod.num}">${stepperBtns}</div>
        </div>
      </div>

      <section class="band">
        <div class="wrap">
          ${bodyHtml}
          <div class="step-footer-nav no-print">
            ${prevAction}
            <span class="label">${STEP_LABELS[step].num}</span>
            ${nextAction}
          </div>
        </div>
      </section>
    `;
  }

  // Vista 3: Mi caso vivo
  function buildMarkdownExport() {
    const iv = state.interview;
    const mc = runMonteCarlo(state.sim);
    const lines = [
      `# Caso de negocio: ${iv.projectName || "Sin título"}`,
      "",
      `- Clasificación: ${iv.quadrant || computeQuadrant(iv)}`,
      `- Objetivo: ${iv.objective || "Pendiente"}`,
      `- Comité / sponsor: ${iv.sponsor || "Pendiente"}`,
      `- Fecha objetivo: ${iv.decisionDate || "Pendiente"}`,
      `- Restricción principal: ${iv.constraint || "Pendiente"}`,
      "",
      "## 1. Modelo de negocio y entorno (Módulo 1)",
      `- Colegas consultados: ${state.evidence["modulo-1"].colleagues || "Pendiente"}`,
      `- Tensiones y restricciones reales: ${state.evidence["modulo-1"].tensions || "Pendiente"}`,
      `- Fuerza externa crítica: ${state.evidence["modulo-1"].externalForce || "Pendiente"}`,
      "",
      "## 2. Propuesta de valor y entrevistas (Módulo 2)",
      `- Personas entrevistadas: ${state.evidence["modulo-2"].interviewsCount || "Pendiente"}`,
      `- Citas textuales: ${state.evidence["modulo-2"].quotes || "Pendiente"}`,
      `- Dolor principal: ${state.evidence["modulo-2"].topPain || "Pendiente"}`,
      "",
      "## 3. Experimento y supuesto más riesgoso (Módulo 3)",
      `- Supuesto: ${state.evidence["modulo-3"].hypothesis || "Pendiente"}`,
      `- Criterio de descarte previo: ${state.evidence["modulo-3"].killCriteria || "Pendiente"}`,
      `- Resultado real: ${state.evidence["modulo-3"].experimentResult || "Pendiente"}`,
      "",
      "## 4. Escenarios y decisión (Módulo 4)",
      `- Modo actual: ${state.sim.mode === "assumed" ? "Datos supuestos" : "Datos probados"}`,
      `- P10: ${formatMXN(mc.p10)} | P50: ${formatMXN(mc.p50)} | P90: ${formatMXN(mc.p90)} | Escenarios >= $0: ${mc.probSuccess}%`,
      `- Decisión recomendada: ${state.evidence["modulo-4"].decision || "Pendiente"}`,
      `- Justificación: ${state.evidence["modulo-4"].rationale || "Pendiente"}`,
      "",
      "## 5. Contabilidad de innovación",
      "| Hipótesis | Evidencia | Inversión | Riesgo | Estado |",
      "|---|---|---|---|---|"
    ];
    for (const r of state.accounting) {
      lines.push(`| ${r.hypothesis || "-"} | ${r.evidence || "-"} | ${r.cost || "-"} | ${r.risk} | ${r.decision} |`);
    }
    lines.push("", "---", "Business Model Canvas y Value Proposition Canvas: Strategyzer.com.");
    return lines.join("\n");
  }

  function renderCaseView() {
    const iv = state.interview;
    const mc = runMonteCarlo(state.sim);
    const val = (s) => s && s.trim() ? esc(s) : `<span class="small">Pendiente de capturar</span>`;
    const accRows = state.accounting.map(r => `
      <tr>
        <td data-label="Hipótesis">${val(r.hypothesis)}</td>
        <td data-label="Evidencia">${val(r.evidence)}</td>
        <td data-label="Inversión">${val(r.cost)}</td>
        <td data-label="Riesgo">${esc(r.risk)}</td>
        <td data-label="Estado">${esc(r.decision)}</td>
      </tr>
    `).join("");

    return `
      <section class="hero no-print">
        <div class="wrap">
          <div class="grid-12 align-end">
            <div class="col-7">
              <span class="label">Documento vivo</span>
              <h1 class="mt-12">Mi caso de negocio</h1>
            </div>
            <div class="col-5">
              <p class="lead">Todo lo que guardas en el paso 4 de cada módulo se reúne aquí automáticamente, listo para presentar o exportar.</p>
              <div class="hero-actions">
                <button type="button" class="btn btn-primary" id="btn-print-case">Imprimir o guardar PDF</button>
                <button type="button" class="btn" id="btn-export-md">Descargar Markdown</button>
              </div>
            </div>
          </div>
          <div class="flex-row mt-24">
            <button type="button" class="btn" id="btn-export-json">Guardar respaldo (.json)</button>
            <label class="btn" for="input-import-json">Cargar respaldo (.json)</label>
            <input type="file" id="input-import-json" accept="application/json" class="sr-only">
            <button type="button" class="btn" id="btn-load-demo-case">Cargar caso demo</button>
            <button type="button" class="btn" id="btn-reset-all">${resetConfirmArmed ? "Confirmar borrado total" : "Reiniciar progreso"}</button>
          </div>
          <div id="case-status"></div>
        </div>
      </section>

      <section class="band">
        <div class="wrap">
          <article class="case-doc">
            <div class="case-section">
              <span class="label">Resumen ejecutivo</span>
              <h2 class="mt-8">${iv.projectName.trim() ? esc(iv.projectName) : "Proyecto sin nombrar todavía"}</h2>
              <div class="rows mt-16">
                <div class="row-item"><div class="row-title"><span class="label">Clasificación</span></div><div class="row-body"><strong>${esc(iv.quadrant || computeQuadrant(iv))}</strong></div></div>
                <div class="row-item"><div class="row-title"><span class="label">Objetivo</span></div><div class="row-body">${val(iv.objective)}</div></div>
                <div class="row-item"><div class="row-title"><span class="label">Comité y fecha</span></div><div class="row-body">${val(iv.sponsor)} · ${val(iv.decisionDate)}</div></div>
                <div class="row-item"><div class="row-title"><span class="label">Restricción</span></div><div class="row-body">${val(iv.constraint)}</div></div>
              </div>
            </div>

            <div class="case-section">
              <span class="label">Módulo 01</span>
              <h3 class="mt-8">Modelo de negocio y entorno</h3>
              <div class="rows mt-12">
                <div class="row-item"><div class="row-title"><span class="label">Colegas consultados</span></div><div class="row-body">${val(state.evidence["modulo-1"].colleagues)}</div></div>
                <div class="row-item"><div class="row-title"><span class="label">Restricciones reales</span></div><div class="row-body">${val(state.evidence["modulo-1"].tensions)}</div></div>
                <div class="row-item"><div class="row-title"><span class="label">Fuerza externa crítica</span></div><div class="row-body">${val(state.evidence["modulo-1"].externalForce)}</div></div>
              </div>
            </div>

            <div class="case-section">
              <span class="label">Módulo 02</span>
              <h3 class="mt-8">Propuesta de valor y entrevistas</h3>
              <div class="rows mt-12">
                <div class="row-item"><div class="row-title"><span class="label">Personas entrevistadas</span></div><div class="row-body">${val(state.evidence["modulo-2"].interviewsCount)}</div></div>
                <div class="row-item"><div class="row-title"><span class="label">Citas textuales</span></div><div class="row-body">${val(state.evidence["modulo-2"].quotes)}</div></div>
                <div class="row-item"><div class="row-title"><span class="label">Dolor principal</span></div><div class="row-body">${val(state.evidence["modulo-2"].topPain)}</div></div>
              </div>
            </div>

            <div class="case-section">
              <span class="label">Módulo 03</span>
              <h3 class="mt-8">Prueba del supuesto más riesgoso</h3>
              <div class="rows mt-12">
                <div class="row-item"><div class="row-title"><span class="label">Supuesto</span></div><div class="row-body">${val(state.evidence["modulo-3"].hypothesis)}</div></div>
                <div class="row-item"><div class="row-title"><span class="label">Criterio de descarte</span></div><div class="row-body">${val(state.evidence["modulo-3"].killCriteria)}</div></div>
                <div class="row-item"><div class="row-title"><span class="label">Resultado real</span></div><div class="row-body">${val(state.evidence["modulo-3"].experimentResult)}</div></div>
              </div>
            </div>

            <div class="case-section">
              <span class="label">Módulo 04</span>
              <h3 class="mt-8">Escenarios y decisión ejecutiva</h3>
              <div class="metrics-grid mt-12">
                <div class="metric-cell"><span class="label">P10</span><div class="metric-val">${esc(formatMXN(mc.p10))}</div></div>
                <div class="metric-cell"><span class="label">P50</span><div class="metric-val">${esc(formatMXN(mc.p50))}</div></div>
                <div class="metric-cell"><span class="label">P90</span><div class="metric-val">${esc(formatMXN(mc.p90))}</div></div>
                <div class="metric-cell"><span class="label">&gt;= $0</span><div class="metric-val">${mc.probSuccess}%</div></div>
              </div>
              <p class="small mt-12">Modo de simulación: <strong>${state.sim.mode === "assumed" ? "Con datos supuestos" : "Con datos probados"}</strong>.</p>
              <div class="rows mt-12">
                <div class="row-item"><div class="row-title"><span class="label">Decisión</span></div><div class="row-body"><strong>${val(state.evidence["modulo-4"].decision)}</strong></div></div>
                <div class="row-item"><div class="row-title"><span class="label">Justificación</span></div><div class="row-body">${val(state.evidence["modulo-4"].rationale)}</div></div>
              </div>
            </div>

            <div class="case-section">
              <span class="label">Contabilidad de innovación</span>
              <h3 class="mt-8">Tablero de evidencia</h3>
              <div class="table-wrap mt-12">
                <table class="lv-table">
                  <thead><tr><th>Hipótesis</th><th>Evidencia</th><th>Inversión</th><th>Riesgo</th><th>Estado</th></tr></thead>
                  <tbody>${accRows}</tbody>
                </table>
              </div>
            </div>
          </article>
        </div>
      </section>
    `;
  }

  // Vista 4: Guía del comité (1 página)
  function renderSponsorView() {
    const rows = DATA.sponsorQuestions.map(q => `
      <div class="row-item">
        <div class="row-title"><span class="label">Pregunta ${q.num}</span><h3 class="mt-8">${esc(q.title)}</h3></div>
        <div class="row-body"><p>${esc(q.detail)}</p></div>
      </div>
    `).join("");

    return `
      <section class="hero no-print">
        <div class="wrap">
          <div class="grid-12 align-end">
            <div class="col-7">
              <span class="label">Guía de una página</span>
              <h1 class="mt-12">Cinco preguntas para evaluar un caso de innovación</h1>
            </div>
            <div class="col-5">
              <p class="lead">Si quien aprueba los proyectos sigue premiando proyecciones inventadas, ningún curso cambia la cultura de decisión.</p>
              <div class="hero-actions">
                <button type="button" class="btn btn-primary" id="btn-print-sponsor">Imprimir guía en PDF</button>
                <a class="btn" href="#caso">Ver caso del equipo</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="band">
        <div class="wrap">
          <article class="case-doc">
            <span class="label">Para comités, directores y sponsors</span>
            <h2 class="mt-8">Cómo revisar apuestas nuevas sin castigar la honestidad</h2>
            <p class="mt-12">Un documento creado con IA siempre se ve limpio. Tu trabajo en la revisión no es juzgar el diseño de la presentación, sino separar evidencia real de suposiciones elegantes.</p>
            <div class="rows mt-24">${rows}</div>
            <div class="callout mt-24">
              <span class="label">Regla de oro</span>
              <p class="mt-8">Si todos los casos que llegan a tu mesa se aprueban sin cambios, la revisión está produciendo justificaciones, no criterio.</p>
            </div>
          </article>
        </div>
      </section>
    `;
  }

  function downloadFile(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function loadDemoCase() {
    state.interview = Object.assign({}, DATA.demoCase.interview);
    state.evidence = JSON.parse(JSON.stringify(DATA.demoCase.evidence));
    state.accounting = JSON.parse(JSON.stringify(DATA.demoCase.accounting));
    state.sim = {
      mode: "proved",
      demandMin: 14,
      demandMax: 24,
      ticketMin: 1400,
      ticketMax: 1700,
      cacMin: 600,
      cacMax: 1100,
      retentionMin: 76,
      retentionMax: 88,
      fixedCost: 18000
    };
    state.completedModules = { "modulo-0": true, "modulo-1": true, "modulo-2": true, "modulo-3": true, "modulo-4": true };
    state.audits = {
      "modulo-0": { choiceId: "b", note: "Pedir presupuesto por tramos de aprendizaje.", submitted: true },
      "modulo-1": { choiceId: "a", note: "Incluir ambos lados antes de llenar el canvas.", submitted: true },
      "modulo-2": { choiceId: "b", note: "Mantener citas textuales de las clínicas.", submitted: true },
      "modulo-3": { choiceId: "b", note: "Cambiar encuesta por piloto pagado de 30 días.", submitted: true },
      "modulo-4": { choiceId: "b", note: "Separar rangos probados de retención pendiente.", submitted: true }
    };
    saveState();
    announce("Caso demo cargado en los 5 módulos.");
    window.location.hash = "#caso";
    render();
  }

  function bindAudioEvents(mod) {
    const playBtn = document.getElementById("btn-audio-play");
    const stopBtn = document.getElementById("btn-audio-stop");
    const nativeAudio = document.getElementById("native-audio-player");
    const noteEl = document.getElementById("audio-source-note");
    const fill = document.getElementById("audio-progress-fill");
    if (!playBtn || !stopBtn) return;

    function updateProgress(pct) {
      if (fill) fill.style.width = Math.max(0, Math.min(100, pct)) + "%";
    }
    function highlightPara(idx) {
      document.querySelectorAll("#audio-transcript .transcript-para").forEach((el, i) => {
        el.classList.toggle("is-speaking", i === idx);
      });
    }
    function pickSpanishVoice() {
      if (!window.speechSynthesis) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      return voices.find(v => v.lang === "es-MX")
        || voices.find(v => v.lang.toLowerCase().startsWith("es-mx"))
        || voices.find(v => v.lang.toLowerCase().startsWith("es"))
        || null;
    }
    function speakFrom(idx) {
      if (!window.speechSynthesis) return;
      const paras = mod.audio.paragraphs;
      if (idx >= paras.length) {
        stopAudio();
        playBtn.textContent = "Escuchar de nuevo";
        updateProgress(100);
        highlightPara(-1);
        return;
      }
      audioRuntime.moduleId = mod.id;
      audioRuntime.speaking = true;
      audioRuntime.paused = false;
      audioRuntime.paraIndex = idx;
      highlightPara(idx);
      updateProgress((idx / paras.length) * 100);
      playBtn.textContent = "Pausar cápsula";
      const utter = new SpeechSynthesisUtterance(paras[idx]);
      utter.lang = "es-MX";
      utter.rate = audioRuntime.rate;
      const voice = pickSpanishVoice();
      if (voice) utter.voice = voice;
      utter.onend = () => { if (audioRuntime.speaking && !audioRuntime.paused) speakFrom(idx + 1); };
      utter.onerror = () => { stopAudio(); playBtn.textContent = "Escuchar cápsula"; };
      window.speechSynthesis.speak(utter);
    }

    if (nativeAudio && !audioRuntime.fileChecked[mod.id]) {
      audioRuntime.fileChecked[mod.id] = true;
      fetch(mod.audio.file, { method: "HEAD" })
        .then(res => {
          audioRuntime.fileAvailable[mod.id] = res.ok;
          if (res.ok && noteEl) noteEl.textContent = "Reproduciendo audio grabado.";
        })
        .catch(() => { audioRuntime.fileAvailable[mod.id] = false; });
    } else if (audioRuntime.fileAvailable[mod.id] && noteEl) {
      noteEl.textContent = "Reproduciendo audio grabado.";
    }

    playBtn.addEventListener("click", () => {
      if (audioRuntime.fileAvailable[mod.id] && nativeAudio) {
        if (nativeAudio.paused) { nativeAudio.playbackRate = audioRuntime.rate; nativeAudio.play(); playBtn.textContent = "Pausar cápsula"; }
        else { nativeAudio.pause(); playBtn.textContent = "Continuar cápsula"; }
        return;
      }
      if (!window.speechSynthesis) { announce("Usa la transcripción completa."); return; }
      if (audioRuntime.speaking && !audioRuntime.paused) {
        window.speechSynthesis.pause(); audioRuntime.paused = true; playBtn.textContent = "Continuar cápsula";
      } else if (audioRuntime.speaking && audioRuntime.paused) {
        window.speechSynthesis.resume(); audioRuntime.paused = false; playBtn.textContent = "Pausar cápsula";
      } else {
        window.speechSynthesis.cancel(); speakFrom(0);
      }
    });
    if (nativeAudio) {
      nativeAudio.addEventListener("timeupdate", () => { if (nativeAudio.duration) updateProgress((nativeAudio.currentTime / nativeAudio.duration) * 100); });
      nativeAudio.addEventListener("ended", () => { playBtn.textContent = "Escuchar de nuevo"; updateProgress(100); });
    }
    stopBtn.addEventListener("click", () => { stopAudio(); playBtn.textContent = "Escuchar cápsula"; updateProgress(0); highlightPara(-1); });
    document.querySelectorAll(".btn-rate").forEach(btn => {
      btn.addEventListener("click", () => {
        const rate = parseFloat(btn.getAttribute("data-rate"));
        audioRuntime.rate = rate;
        document.querySelectorAll(".btn-rate").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        if (nativeAudio && !nativeAudio.paused) nativeAudio.playbackRate = rate;
      });
    });
  }

  function refreshPromptText(mod) {
    const pre = document.getElementById("prompt-text");
    if (pre) pre.textContent = mod.promptTemplate(getPromptContext());
  }

  function bindModuleEvents(mod) {
    // Stepper de 4 pasos
    const goStep = (n) => {
      state.moduleSteps[mod.id] = Math.max(0, Math.min(3, n));
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: "instant" });
      announce(`Paso ${state.moduleSteps[mod.id] + 1} de 4: ${STEP_LABELS[state.moduleSteps[mod.id]].title}.`);
    };
    document.querySelectorAll("[data-mstep]").forEach(btn => {
      btn.addEventListener("click", () => goStep(Number(btn.getAttribute("data-mstep"))));
    });
    const mPrev = document.getElementById("mstep-prev");
    const mNext = document.getElementById("mstep-next");
    if (mPrev) mPrev.addEventListener("click", () => goStep((state.moduleSteps[mod.id] || 0) - 1));
    if (mNext) mNext.addEventListener("click", () => goStep((state.moduleSteps[mod.id] || 0) + 1));

    // Paso 1: Audio y BMC interactivo
    bindAudioEvents(mod);
    document.querySelectorAll("[data-bmc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const area = btn.getAttribute("data-bmc");
        state.selectedBmc = area;
        saveState();
        document.querySelectorAll("[data-bmc]").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        const block = mod.bmcBlocks.find(x => x.area === area);
        const detail = document.getElementById("bmc-detail");
        if (block && detail) {
          detail.innerHTML = `<span class="label">${esc(block.group)} · ${esc(block.name)}</span><p class="mt-8">${esc(block.desc)}</p><p class="small mt-8"><strong>Ejemplo:</strong> ${esc(block.example)}</p>`;
        }
      });
    });

    // Paso 2: Tabs de video y ejercicio Audita a la IA
    document.querySelectorAll("[data-video-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.videoIndex[mod.id] = Number(btn.getAttribute("data-video-idx"));
        saveState();
        render();
      });
    });

    const auditForm = document.getElementById("audit-form");
    if (auditForm) {
      auditForm.querySelectorAll('input[type="radio"]').forEach(r => {
        r.addEventListener("change", () => {
          auditForm.querySelectorAll(".option-item").forEach(lbl => lbl.classList.remove("is-selected"));
          const parent = r.closest(".option-item");
          if (parent) parent.classList.add("is-selected");
          const cur = state.audits[mod.id] || { choiceId: "", note: "", submitted: false };
          cur.choiceId = r.value;
          state.audits[mod.id] = cur;
          saveState();
        });
      });
      const note = document.getElementById("audit-note");
      if (note) {
        note.addEventListener("input", () => {
          const cur = state.audits[mod.id] || { choiceId: "", note: "", submitted: false };
          cur.note = note.value;
          state.audits[mod.id] = cur;
          saveState();
        });
      }
      auditForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const cur = state.audits[mod.id] || { choiceId: "", note: "", submitted: false };
        const fb = document.getElementById("audit-feedback");
        if (!cur.choiceId) {
          if (fb) fb.innerHTML = `<div class="form-feedback" role="status"><strong>Elige una opción.</strong>Selecciona tu diagnóstico antes de revisar la respuesta.</div>`;
          return;
        }
        cur.submitted = true;
        state.audits[mod.id] = cur;
        saveState();
        const chosen = mod.audit.options.find(o => o.id === cur.choiceId);
        if (fb && chosen) {
          fb.innerHTML = `<div class="form-feedback" role="status"><strong>${chosen.correct ? "Criterio afinado." : "Revisa el supuesto oculto."}</strong><p>${esc(chosen.feedback)}</p></div>`;
          announce(chosen.correct ? "Criterio afinado." : "Revisa el supuesto oculto.");
        }
      });
    }

    // Paso 3: Prompt, checklists, copiloto opcional y simulador M4
    document.querySelectorAll("[data-chk-idx]").forEach(cb => {
      cb.addEventListener("change", () => {
        const i = cb.getAttribute("data-chk-idx");
        if (!state.checklists[mod.id]) state.checklists[mod.id] = {};
        state.checklists[mod.id][i] = cb.checked;
        saveState();
      });
    });

    const copyBtn = document.getElementById("btn-copy-prompt");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const text = mod.promptTemplate(getPromptContext());
        const status = document.getElementById("copy-status");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            if (status) status.textContent = "Prompt copiado.";
            announce("Prompt copiado al portapapeles.");
          }).catch(() => {
            if (status) status.textContent = "Selecciona el texto y copia manualmente.";
          });
        } else if (status) {
          status.textContent = "Selecciona el texto y copia manualmente.";
        }
      });
    }

    const runAiBtn = document.getElementById("btn-run-ai");
    if (runAiBtn) {
      runAiBtn.addEventListener("click", async () => {
        const endpoint = document.getElementById("ai-endpoint").value.trim();
        const model = document.getElementById("ai-model").value.trim();
        const key = document.getElementById("ai-key").value.trim();
        const out = document.getElementById("ai-output");
        if (!key) {
          out.innerHTML = `<div class="form-feedback" role="status"><strong>Sin llave ingresada.</strong>Copia el prompt y úsalo en tu herramienta de IA habitual.</div>`;
          return;
        }
        try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ endpoint, model, key })); } catch (_e) {}
        out.innerHTML = `<div class="form-feedback" role="status">Consultando modelo...</div>`;
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
            body: JSON.stringify({ model, messages: [{ role: "user", content: mod.promptTemplate(getPromptContext()) }], temperature: 0.4 })
          });
          if (!res.ok) throw new Error("HTTP " + res.status);
          const data = await res.json();
          const reply = data && data.choices && data.choices[0] && data.choices[0].message ? data.choices[0].message.content : "Sin texto de respuesta.";
          out.innerHTML = `<pre class="prompt-pre mt-12">${esc(reply)}</pre>`;
        } catch (err) {
          out.innerHTML = `<div class="form-feedback" role="status"><strong>No se pudo conectar.</strong>Revisa endpoint, llave o permisos (${esc(err.message)}).</div>`;
        }
      });
    }

    if (mod.id === "modulo-4") {
      const updateSimUI = () => {
        const mc = runMonteCarlo(state.sim);
        const metrics = document.getElementById("sim-metrics");
        const hist = document.getElementById("sim-hist");
        const alert = document.getElementById("sim-alert");
        if (metrics) {
          metrics.innerHTML = `
            <div class="metric-cell"><span class="label">P10 (pesimista)</span><div class="metric-val">${esc(formatMXN(mc.p10))}</div></div>
            <div class="metric-cell"><span class="label">P50 (mediana)</span><div class="metric-val">${esc(formatMXN(mc.p50))}</div></div>
            <div class="metric-cell"><span class="label">P90 (optimista)</span><div class="metric-val">${esc(formatMXN(mc.p90))}</div></div>
            <div class="metric-cell"><span class="label">Escenarios &gt;= $0</span><div class="metric-val">${mc.probSuccess}%</div></div>
          `;
        }
        if (hist) hist.innerHTML = renderHistogramSVG(mc);
        if (alert) {
          alert.innerHTML = mc.highUncertainty
            ? `<div class="callout mt-24"><span class="label">Alerta de incertidumbre (falsa precisión)</span><p class="mt-8">Tus rangos siguen demasiado abiertos (variación promedio: <strong>${Math.round(mc.avgSpread * 100)}%</strong>) o estás usando datos supuestos. No presentes este ${mc.probSuccess}% como promesa: úsalo para detectar qué variable debes probar primero.</p></div>`
            : `<div class="callout mt-24"><span class="label">Rangos acotados</span><p class="mt-8">La dispersión es moderada (${Math.round(mc.avgSpread * 100)}%). Documenta de qué prueba real salió cada mínimo y máximo antes de llevar esta curva al comité.</p></div>`;
        }
      };

      const pAssumed = document.getElementById("sim-preset-assumed");
      const pProved = document.getElementById("sim-preset-proved");
      if (pAssumed) pAssumed.addEventListener("click", () => {
        state.sim = Object.assign({}, DEFAULT_SIM, { mode: "assumed" });
        saveState();
        render();
      });
      if (pProved) pProved.addEventListener("click", () => {
        state.sim = {
          mode: "proved",
          demandMin: 18,
          demandMax: 26,
          ticketMin: 1400,
          ticketMax: 1700,
          cacMin: 600,
          cacMax: 1000,
          retentionMin: 78,
          retentionMax: 88,
          fixedCost: 18000
        };
        saveState();
        render();
      });

      document.querySelectorAll("[data-sim]").forEach(inp => {
        inp.addEventListener("input", () => {
          const k = inp.getAttribute("data-sim");
          state.sim[k] = Number(inp.value);
          if (state.sim.demandMin > state.sim.demandMax) state.sim.demandMax = state.sim.demandMin;
          if (state.sim.ticketMin > state.sim.ticketMax) state.sim.ticketMax = state.sim.ticketMin;
          if (state.sim.cacMin > state.sim.cacMax) state.sim.cacMax = state.sim.cacMin;
          if (state.sim.retentionMin > state.sim.retentionMax) state.sim.retentionMax = state.sim.retentionMin;
          saveState();
          const rowLabel = inp.previousElementSibling && inp.previousElementSibling.querySelector("span");
          if (rowLabel) {
            rowLabel.textContent = (k.startsWith("ticket") || k.startsWith("cac") || k === "fixedCost")
              ? formatMXN(state.sim[k])
              : k.startsWith("retention") ? state.sim[k] + "%" : String(state.sim[k]);
          }
          updateSimUI();
        });
      });

      const addAcc = document.getElementById("btn-add-acc");
      if (addAcc) {
        addAcc.addEventListener("click", () => {
          state.accounting.push({ id: "r" + Date.now(), hypothesis: "", evidence: "", cost: "", risk: "Alto", decision: "Probar siguiente" });
          saveState();
          render();
        });
      }
      document.querySelectorAll("[data-acc-idx]").forEach(el => {
        const handler = () => {
          const i = Number(el.getAttribute("data-acc-idx"));
          const f = el.getAttribute("data-acc-field");
          if (state.accounting[i]) { state.accounting[i][f] = el.value; saveState(); refreshPromptText(mod); }
        };
        el.addEventListener("input", handler);
        el.addEventListener("change", handler);
      });
      document.querySelectorAll("[data-acc-del]").forEach(btn => {
        btn.addEventListener("click", () => {
          const i = Number(btn.getAttribute("data-acc-del"));
          state.accounting.splice(i, 1);
          if (!state.accounting.length) state.accounting.push({ id: "r1", hypothesis: "", evidence: "", cost: "", risk: "Alto", decision: "Probar siguiente" });
          saveState();
          render();
        });
      });
    }

    // Paso 4: Diagnóstico M0 o evidencia M1..M4 + ejemplo guía
    if (mod.id === "modulo-0") {
      const bindStepInput = (id, key) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener("input", () => { state.interview[key] = el.value; saveState(); });
      };
      bindStepInput("iv-projectName", "projectName");
      bindStepInput("iv-objective", "objective");
      bindStepInput("iv-sponsor", "sponsor");
      bindStepInput("iv-decisionDate", "decisionDate");
      bindStepInput("iv-constraint", "constraint");
      ["q1", "q2", "q3"].forEach(qk => {
        document.querySelectorAll(`input[name="iv-${qk}"]`).forEach(radio => {
          radio.addEventListener("change", () => {
            state.interview[qk] = radio.value;
            state.interview.quadrant = computeQuadrant(state.interview);
            saveState();
            render();
          });
        });
      });
      document.querySelectorAll(".step-btn").forEach(btn => {
        btn.addEventListener("click", () => { state.diagStep = Number(btn.getAttribute("data-step")); saveState(); render(); });
      });
      const prev = document.getElementById("diag-prev");
      const next = document.getElementById("diag-next");
      if (prev) prev.addEventListener("click", () => { state.diagStep = Math.max(0, state.diagStep - 1); saveState(); render(); });
      if (next) next.addEventListener("click", () => { state.diagStep = Math.min(4, state.diagStep + 1); saveState(); render(); });
    } else {
      document.querySelectorAll("[data-ev-key]").forEach(el => {
        const handler = () => { state.evidence[mod.id][el.getAttribute("data-ev-key")] = el.value; saveState(); };
        el.addEventListener("input", handler);
        el.addEventListener("change", handler);
      });
      const fillBtn = document.getElementById("btn-fill-sample");
      if (fillBtn && mod.sampleEvidence) {
        fillBtn.addEventListener("click", () => {
          state.evidence[mod.id] = Object.assign({}, mod.sampleEvidence);
          saveState();
          render();
          announce("Ejemplo cargado en los campos. Edítalo con tus datos reales.");
        });
      }
    }

    const completeBtn = document.getElementById("btn-complete-mod");
    if (completeBtn) {
      completeBtn.addEventListener("click", () => {
        const fb = document.getElementById("lock-feedback");
        if (!isEvidenceReady(mod.id)) {
          if (fb) fb.innerHTML = `<div class="form-feedback" role="status"><strong>Faltan datos por completar.</strong> ${esc(mod.evidenceLockLabel)}</div>`;
          announce(mod.evidenceLockLabel);
          return;
        }
        state.completedModules[mod.id] = true;
        if (!state.startedAt) state.startedAt = new Date().toISOString();
        if (mod.id === "modulo-0") state.interview.quadrant = computeQuadrant(state.interview);
        saveState();
        updateNavAndProgress(mod.id);
        const modIdx = DATA.modules.findIndex(m => m.id === mod.id);
        const nextM = modIdx < DATA.modules.length - 1 ? DATA.modules[modIdx + 1] : null;
        if (fb) {
          fb.innerHTML = `<div class="form-feedback" role="status"><strong>Módulo ${mod.num} completado.</strong> Tu evidencia ya quedó guardada en <a href="#caso">Mi caso</a>. ${nextM ? `<a href="#${nextM.id}">Continuar al módulo ${nextM.num}.</a>` : `<a href="#caso">Revisar documento final.</a>`}</div>`;
        }
        announce(`Módulo ${mod.num} completado.`);
      });
    }
  }

  function bindGlobalViewEvents() {
    const demo1 = document.getElementById("btn-load-demo");
    const demo2 = document.getElementById("btn-load-demo-case");
    if (demo1) demo1.addEventListener("click", loadDemoCase);
    if (demo2) demo2.addEventListener("click", loadDemoCase);

    const printCase = document.getElementById("btn-print-case");
    if (printCase) printCase.addEventListener("click", () => window.print());
    const printSponsor = document.getElementById("btn-print-sponsor");
    if (printSponsor) printSponsor.addEventListener("click", () => window.print());

    const expMd = document.getElementById("btn-export-md");
    if (expMd) {
      expMd.addEventListener("click", () => {
        downloadFile("caso-business-model-innovation.md", buildMarkdownExport(), "text/markdown;charset=utf-8");
        const st = document.getElementById("case-status");
        if (st) st.innerHTML = `<div class="form-feedback" role="status"><strong>Archivo descargado.</strong> Se guardó <code>caso-business-model-innovation.md</code>.</div>`;
      });
    }
    const expJson = document.getElementById("btn-export-json");
    if (expJson) {
      expJson.addEventListener("click", () => {
        downloadFile("respaldo-curso-bmi.json", JSON.stringify(state, null, 2), "application/json;charset=utf-8");
        const st = document.getElementById("case-status");
        if (st) st.innerHTML = `<div class="form-feedback" role="status"><strong>Respaldo guardado.</strong> Puedes recargarlo en cualquier navegador.</div>`;
      });
    }
    const impJson = document.getElementById("input-import-json");
    if (impJson) {
      impJson.addEventListener("change", () => {
        const file = impJson.files && impJson.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
            state = loadState();
            render();
            announce("Respaldo cargado correctamente.");
          } catch (_e) {
            const st = document.getElementById("case-status");
            if (st) st.innerHTML = `<div class="form-feedback" role="status"><strong>Archivo inválido.</strong> El archivo no es un respaldo JSON válido de este curso.</div>`;
          }
        };
        reader.readAsText(file);
      });
    }
    const resetBtn = document.getElementById("btn-reset-all");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (!resetConfirmArmed) {
          resetConfirmArmed = true;
          resetBtn.textContent = "Confirmar borrado total";
          announce("Pulsa de nuevo para confirmar el borrado total de tu avance.");
          return;
        }
        resetConfirmArmed = false;
        localStorage.removeItem(STORAGE_KEY);
        state = emptyState();
        render();
        announce("Progreso reiniciado.");
      });
    }
  }

  function render() {
    stopAudio();
    const route = getRoute();
    state.lastRoute = route;
    const main = document.getElementById("contenido");
    if (!main) return;

    if (route === "inicio") main.innerHTML = renderHome();
    else if (route === "caso") main.innerHTML = renderCaseView();
    else if (route === "sponsor") main.innerHTML = renderSponsorView();
    else {
      const mod = DATA.modules.find(m => m.id === route) || DATA.modules[0];
      main.innerHTML = renderModule(mod.id);
      bindModuleEvents(mod);
    }

    bindGlobalViewEvents();
    updateNavAndProgress(route);
  }

  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("nav-mobile");
  function closeMenu() {
    if (!menuBtn || !mobileNav) return;
    mobileNav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    mobileNav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileNav.classList.contains("is-open")) { closeMenu(); menuBtn.focus(); }
    });
  }

  window.addEventListener("hashchange", () => {
    resetConfirmArmed = false;
    render();
    const main = document.getElementById("contenido");
    if (main) main.focus({ preventScroll: false });
    window.scrollTo({ top: 0, behavior: "instant" });
  });

  render();
})();
