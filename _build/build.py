#!/usr/bin/env python3
"""Generador del sitio leonvelazquez (HTML estático, una URL por intención de compra).
Uso: python3 _build/build.py   (desde la raíz del repositorio)
Para migrar a dominio propio: cambia SITE y EMAIL y vuelve a ejecutar.
"""
import json, pathlib, datetime

ROOT = pathlib.Path(__file__).resolve().parent.parent

# ---------------- CONFIGURACIÓN (edita aquí) ----------------
SITE = "https://leonvelazquez.github.io"
EMAIL = "leonvelazquez@gmail.com"      # cambiar a hola@tudominio.com cuando exista
WHATSAPP = ""                          # formato internacional sin + ni espacios, ej. 5214771234567
BRAND = "leonvelazquez"
SLOGAN = "Menos ruido, más señal."
UPDATED = "10 de diciembre de 2026"
UPDATED_ISO = "2026-12-10"
SUPRA = "https://leonvelazquez.github.io/supra-seguridad-industrial/"
SANTA = "https://lasantasofia.com/"
W3F_KEY = ""        # Access key gratis de web3forms.com. Si está vacío, el formulario abre correo/WhatsApp.
TESTIMONIALS = {}    # {"sofia": ("Texto", "Nombre, rol, ciudad"), "supra": ("Texto", "Nombre, rol, ciudad")}
BUYOUT_Y1 = 3        # mensualidades para comprar el sitio entre el mes 12 y el 23 (PROPUESTA: confirmar)
BUYOUT_Y2 = 1        # mensualidades para comprar el sitio desde el mes 24 (PROPUESTA: confirmar)
START_BUY1, PRO_BUY1 = f"MXN ${1999*BUYOUT_Y1:,}", f"MXN ${4999*BUYOUT_Y1:,}"
START_BUY2, PRO_BUY2 = f"MXN ${1999*BUYOUT_Y2:,}", f"MXN ${4999*BUYOUT_Y2:,}"
if W3F_KEY:
    FORM_NOTE = "Tu mensaje llega directo a mi correo, sin salir de esta página. Solo uso tus datos para responderte, en menos de 24 horas hábiles."
    FORM_NOTE_AUDIT = "Recibes un reporte por correo, hecho por mí (no es automático), en menos de 24 horas hábiles. Solo uso tus datos para eso."
    SEND_LABEL = SEND_LABEL_AUDIT = "Enviar mensaje"
else:
    FORM_NOTE = "Este formulario no guarda tus datos en ningún servidor. Al enviarlo se abre tu correo con el mensaje ya escrito; tú das el último clic. Respondo en menos de 24 horas hábiles."
    FORM_NOTE_AUDIT = "Recibes un reporte por correo, hecho por mí (no es automático), en menos de 24 horas hábiles. Al enviar se abre tu correo con el mensaje ya escrito."
    SEND_LABEL, SEND_LABEL_AUDIT = "Preparar mi mensaje", "Preparar mi solicitud"


def testimonial(key):
    t = TESTIMONIALS.get(key)
    if not t:
        return ""
    return f'<blockquote class="testimonial"><p>“{t[0]}”</p><cite>{t[1]}</cite></blockquote>'
# ------------------------------------------------------------

PAGES = []  # (path, priority)


def wa_button(cls="btn btn-accent"):
    if not WHATSAPP:
        return ""
    return f'<a class="{cls}" href="https://wa.me/{WHATSAPP}?text=Hola%20Le%C3%B3n%2C%20quiero%20cotizar%20un%20sitio%20web" target="_blank" rel="noopener">Escribir por WhatsApp</a>'


def breadcrumb_ld(crumbs):
    items = [{"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + p} for i, (n, p) in enumerate(crumbs)]
    return {"@type": "BreadcrumbList", "itemListElement": items}


def faq_ld(faqs):
    return {"@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faqs]}


def faq_html(faqs, open_first=True):
    out = ['<div class="faq-list">']
    for i, (q, a) in enumerate(faqs):
        o = " open" if (i == 0 and open_first) else ""
        out.append(f'<details class="faq-item"{o}><summary>{q}</summary><div class="faq-answer">{a}</div></details>')
    out.append("</div>")
    return "\n".join(out)


def business_ld():
    return [
        {"@type": "Person", "@id": SITE + "/#founder", "name": "León Velázquez",
         "jobTitle": "Desarrollador web y estratega digital", "image": SITE + "/assets/leon-velazquez.jpg", "url": SITE + "/"},
        {"@type": "ProfessionalService", "@id": SITE + "/#business", "name": BRAND,
         "description": "Sitios web para PyMEs y negocios independientes que reciben cotizaciones y reservas directas desde Google y ChatGPT, con precios publicados.",
         "url": SITE + "/", "email": EMAIL, "image": SITE + "/assets/leon-velazquez.jpg", "slogan": SLOGAN,
         "founder": {"@id": SITE + "/#founder"}, "areaServed": ["México", "Latinoamérica", "Estados Unidos"],
         "priceRange": "MXN 1,999 al mes a MXN 220,000",
         "serviceType": ["Desarrollo web", "Estrategia digital", "SEO", "Optimización para buscadores con IA"]},
        {"@type": "WebSite", "@id": SITE + "/#website", "url": SITE + "/", "name": BRAND, "inLanguage": "es-MX",
         "publisher": {"@id": SITE + "/#business"}},
    ]


def layout(path, title, desc, body, crumbs=None, extra_ld=None, page_class="", priority="0.8"):
    PAGES.append((path, priority))
    graph = []
    if path == "/":
        graph += business_ld()
    if crumbs:
        graph.append(breadcrumb_ld([("Inicio", "/")] + crumbs))
    graph += (extra_ld or [])
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
    url = SITE + path
    nav = [("/industrial/", "Industria"), ("/hospitalidad/", "Hospitalidad"),
           ("/freelancers-y-solopreneurs/", "Freelancers y PyMEs"), ("/casos/", "Casos"), ("/precios/", "Precios")]
    nav_html = "".join(f'<a href="{h}">{t}</a>' for h, t in nav)
    html = f"""<!DOCTYPE html>
<html lang="es" data-theme="light">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{title}</title>
<meta name="description" content="{desc}" />
<meta name="author" content="León Velázquez" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<link rel="canonical" href="{url}" />
<link rel="icon" href="/favicon.ico" sizes="32x32" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<meta property="og:type" content="website" />
<meta property="og:url" content="{url}" />
<meta property="og:title" content="{title}" />
<meta property="og:description" content="{desc}" />
<meta property="og:image" content="{SITE}/assets/leon-velazquez.jpg" />
<meta property="og:locale" content="es_MX" />
<link rel="stylesheet" href="/tokens.css" />
<link rel="stylesheet" href="/styles.css" />
<script type="application/ld+json">{ld}</script>
<script>window.SITE_CFG={json.dumps({"email": EMAIL, "wa": WHATSAPP, "w3f": W3F_KEY})};</script>
</head>
<body class="{page_class}">
<div class="topbar"><div class="container topbar-inner">
<span>Respondo en menos de 24 horas hábiles</span>
<span class="topbar-meta">Precios publicados / México y Latinoamérica</span>
</div></div>
<header class="site-header"><div class="container header-inner">
<a href="/" class="brand-logo" aria-label="{BRAND}, inicio"><span class="brand-wordmark">{BRAND}</span><span class="brand-slogan">{SLOGAN}</span></a>
<nav class="nav-links" id="primary-nav" aria-label="Navegación principal">{nav_html}<a href="/contacto/" class="btn btn-accent btn-sm nav-cta">Cotizar en 30 segundos</a></nav>
<button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Abrir menú" aria-expanded="false"><span aria-hidden="true">///</span></button>
</div></header>
<main>
{body}
</main>
<footer class="site-footer"><div class="container">
<div class="footer-grid">
<div class="footer-col"><div class="brand-logo" style="margin-bottom:12px"><span class="brand-wordmark" style="color:#fff">{BRAND}</span><span class="brand-slogan" style="color:#c9c9c9">{SLOGAN}</span></div>
<p style="font-size:13.5px;color:#c9c9c9;margin:0;max-width:320px">Web y estrategia digital para PyMEs y negocios independientes que quieren cotizaciones y reservas directas desde Google y ChatGPT.</p></div>
<div class="footer-col"><h4>Para quién</h4><ul>
<li><a href="/freelancers-y-solopreneurs/">Freelancers y solopreneurs</a></li>
<li><a href="/industrial/">Industria y manufactura</a></li>
<li><a href="/hospitalidad/">Hospitalidad y bienestar</a></li></ul></div>
<div class="footer-col"><h4>Explora</h4><ul>
<li><a href="/precios/">Precios</a></li><li><a href="/casos/">Casos reales</a></li>
<li><a href="/auditoria-ia/">¿Te encuentra ChatGPT?</a></li><li><a href="/dossier/">Resumen para compras</a></li></ul></div>
<div class="footer-col"><h4>Transparencia</h4><ul>
<li><a href="/ingenieria/">Cómo lo construyo</a></li><li><a href="/precios/#salida">Reglas de salida</a></li>
<li><a href="mailto:{EMAIL}">{EMAIL}</a></li></ul></div>
</div>
<div class="footer-bottom"><span>© 2026 León Velázquez. Todos los derechos reservados.</span><span>Actualizado: {UPDATED}</span></div>
</div></footer>
<div class="modal-backdrop" id="cmd-modal" role="dialog" aria-modal="true" aria-label="Buscador rápido"><div class="modal-panel">
<div class="cmd-header"><span class="kbd">⌘K</span><input type="text" id="cmd-input" placeholder="Buscar: precios, casos, industria, WhatsApp..." autocomplete="off" /><button type="button" class="kbd" id="close-cmd">ESC</button></div>
<div class="cmd-results" id="cmd-results"></div></div></div>
<script src="/app.js" defer></script>
</body>
</html>
"""
    out = ROOT / path.strip("/") / "index.html" if path != "/" else ROOT / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html.replace("@@EMAIL@@", EMAIL).replace("@@SUPRA@@", SUPRA).replace("@@SANTA@@", SANTA).replace("@@UPDATED@@", UPDATED), encoding="utf-8")


def crumbs_html(items):
    parts = ['<a href="/">Inicio</a>'] + [f'<a href="{p}">{n}</a>' for n, p in items[:-1]] + [f"<span>{items[-1][0]}</span>"]
    return '<nav class="breadcrumbs container" aria-label="Ruta">' + " / ".join(parts) + "</nav>"


def page_hero(kicker, h1, lead, ctas=""):
    return f"""<section class="page-hero"><div class="container">
<div class="kicker">{kicker}</div><h1>{h1}</h1><p class="hero-lead">{lead}</p><div class="hero-ctas">{ctas}</div></div></section>"""


def contact_form(fid="contact-form", compact=False):
    wa = wa_button("btn btn-paper")
    return f"""<form class="contact-card" id="{fid}" data-form="contact">
<div class="kicker" style="margin-bottom:14px">Escríbeme en 30 segundos</div>
<div class="field"><label for="{fid}-name">Tu nombre y negocio</label><input type="text" id="{fid}-name" name="name" placeholder="Ej. Ana Torres, Estudio Ana" required /></div>
<div class="field"><label for="{fid}-type">¿Qué tipo de negocio tienes?</label><select id="{fid}-type" name="type">
<option>Soy freelancer o solopreneur</option><option>PyME de servicios o comercio</option>
<option>Industria o manufactura</option><option>Hotel, venue o bienestar</option></select></div>
<div class="field"><label for="{fid}-contact">Tu WhatsApp o correo</label><input type="text" id="{fid}-contact" name="contact" placeholder="+52 ... o correo@ejemplo.com" required /></div>
<div class="field"><label for="{fid}-goal">¿Qué quieres lograr? (una línea)</label><textarea id="{fid}-goal" name="goal" rows="2" placeholder="Ej. Que me encuentren en Google y me escriban por WhatsApp."></textarea></div>
<input type="checkbox" name="botcheck" class="sr-only" tabindex="-1" autocomplete="off" /><button type="submit" class="btn btn-ink btn-lg" style="width:100%">{SEND_LABEL}</button>
<p class="form-note">{FORM_NOTE}</p>
<div class="form-feedback" role="status" aria-live="polite"></div>
{('<div style="margin-top:12px">' + wa + '</div>') if wa else ''}
</form>"""


def cta_band(text="¿Quieres que te diga en 24 horas qué te conviene?"):
    return f"""<section class="section section-ink"><div class="container" style="display:flex;gap:20px;align-items:center;justify-content:space-between;flex-wrap:wrap">
<h2 style="font-family:var(--font-display);margin:0;font-size:clamp(22px,3vw,30px);max-width:640px">{text}</h2>
<div class="hero-ctas" style="margin:0"><a class="btn btn-accent btn-lg" href="/contacto/">Cotizar en 30 segundos</a><a class="btn btn-paper btn-lg" href="/auditoria-ia/">Revisar si ChatGPT me encuentra</a></div></div></section>"""


# ---------- Precios (compartido) ----------
EXIT_TERMS = f"""<div class="exit-box" id="salida"><h3>Reglas de salida: nadie queda atrapado</h3><ul class="check-list">
<li><strong>Tu dominio siempre es tuyo.</strong> Se registra a tu nombre desde el primer día.</li>
<li><strong>Tus textos, fotos y datos son tuyos.</strong> Si cancelas, te los entrego en un archivo.</li>
<li><strong>¿Por qué 12 meses al inicio?</strong> El diseño y la programación inicial van incluidos sin un pago fuerte de entrada; el primer año los recupera. Después cancelas cuando quieras con 30 días de aviso, mes a mes.</li>
<li><strong>Puedes comprar tu sitio.</strong> Entre el mes 12 y el 23 cuesta {BUYOUT_Y1} mensualidades (Start: {START_BUY1}; Pro: {PRO_BUY1}). Desde el mes 24 cuesta {BUYOUT_Y2} mensualidad (Start: {START_BUY2}; Pro: {PRO_BUY2}). Te lo llevas completo y lo alojas donde quieras.</li></ul></div>"""

FAQ_PRICING = [
    ("¿Cuánto cuesta un sitio web para un negocio pequeño en México?",
     "Desde MXN $1,999 al mes (USD $120) con el plan Start, que incluye sitio, hosting, certificado de seguridad y soporte. Si prefieres pagar una sola vez y ser dueño del código, un proyecto a la medida va de MXN $60,000 a MXN $220,000 (USD $3,500 a $25,000) según la complejidad."),
    ("¿Me conviene pagar mensualidad o un proyecto único?",
     "Mensualidad si quieres empezar sin un pago grande y que alguien se encargue de todo. Proyecto único si ya sabes lo que necesitas y quieres ser dueño del código desde el día uno. Ejemplo: el plan Pro por 12 meses suma MXN $59,988 e incluye hosting, mantenimiento y mejoras. En un proyecto único el hosting y el mantenimiento se pagan aparte."),
    ("¿Por qué el contrato mensual empieza con 12 meses?",
     "Porque el diseño y la programación inicial van incluidos sin un pago fuerte de entrada, y el primer año los recupera. Es la forma de que puedas empezar con MXN $1,999 al mes en lugar de pagar el proyecto completo al inicio. Después del mes 12 pagas mes a mes."),
    ("¿Qué pasa si quiero cancelar la mensualidad o comprar el sitio?",
     f"Tu dominio, tus textos, tus fotos y tus datos son tuyos. Después del mes 12 cancelas con 30 días de aviso y te entrego tu contenido en un archivo. También puedes comprar el sitio completo: entre el mes 12 y el 23 cuesta {BUYOUT_Y1} mensualidades de tu plan (Start {START_BUY1}, Pro {PRO_BUY1}) y desde el mes 24 cuesta {BUYOUT_Y2} (Start {START_BUY2}, Pro {PRO_BUY2})."),
    ("¿El precio incluye dominio, hosting y soporte?",
     "En los planes mensuales sí: hosting, certificado de seguridad, soporte y cambios menores. El dominio se registra a tu nombre y su costo anual es el de cualquier registrador. En el proyecto a la medida, hosting y mantenimiento se cotizan por separado."),
]


def pricing_cards():
    return """<div class="pricing-grid">
<article class="price-card"><div><div class="price-model">Mensualidad</div><h3>Start</h3>
<div class="price-amount">MXN $1,999</div><div class="price-period">al mes (USD $120). Contrato de 12 meses.</div>
<div class="price-target"><strong>Ideal para:</strong> freelancers, solopreneurs y negocios locales que quieren pasar de solo redes sociales a un sitio propio.</div>
<ul class="check-list"><li>Sitio de hasta 5 secciones que se ve bien en celular.</li><li>Hosting, certificado de seguridad y soporte incluidos.</li><li>Configurado para que Google y ChatGPT puedan leerlo.</li><li>Botón de WhatsApp y formulario corto.</li></ul></div>
<div><p class="ownership-note">Dominio, textos y datos son tuyos. Puedes comprar el sitio completo desde el mes 12.</p><a class="btn btn-paper" style="width:100%" href="/contacto/">Elegir Start</a></div></article>
<article class="price-card featured"><span class="popular-badge">Más elegido</span><div><div class="price-model">Mensualidad</div><h3>Pro</h3>
<div class="price-amount">MXN $4,999</div><div class="price-period">al mes (USD $299). Contrato de 12 meses.</div>
<div class="price-target"><strong>Ideal para:</strong> PyMEs que necesitan catálogo, cotizador o reservas y medir cuántos clientes llegan.</div>
<ul class="check-list"><li>Todo lo de Start.</li><li>Catálogo, cotizador o reservas directas.</li><li>Reporte mensual de visitas y solicitudes.</li><li>Mejoras continuas incluidas.</li></ul></div>
<div><p class="ownership-note">Mismas reglas de salida. Sin costos sorpresa de soporte.</p><a class="btn btn-accent" style="width:100%" href="/contacto/">Elegir Pro</a></div></article>
<article class="price-card"><div><div class="price-model">Proyecto único / cupo limitado</div><h3>A la medida</h3>
<div class="price-amount">Desde MXN $60,000</div><div class="price-period">hasta MXN $220,000 (USD $3,500 a $25,000). Pagas 50% al inicio y 50% al entregar.</div>
<div class="price-target"><strong>Ideal para:</strong> empresas con procesos propios: cotizaciones técnicas, carga de pedidos, conexión con sus sistemas.</div>
<ul class="check-list"><li>Diseñado según tus reglas de negocio.</li><li>Conexión con sistemas que ya usas.</li><li>Capacitación a tu equipo.</li><li>El código es 100% tuyo desde el lanzamiento.</li></ul></div>
<div><p class="ownership-note">Hosting y mantenimiento se cotizan aparte.</p><a class="btn btn-ink" style="width:100%" href="/contacto/">Pedir alcance</a></div></article>
</div>"""


# ====================== PÁGINAS ======================
def home():
    faqs = [
        ("¿Para quién son tus sitios web?", "Para PyMEs de industria, servicios y hospitalidad, y para freelancers y solopreneurs que ya tienen bastante con operar su negocio y quieren que su sitio les traiga clientes sin aprender de tecnología."),
        ("¿Qué significa que me encuentren en ChatGPT?", "Cada vez más personas le preguntan a ChatGPT, Perplexity o Gemini quién ofrece un servicio. Preparo tu sitio para que esas herramientas puedan leerlo y mencionarte, igual que Google."),
        ("¿Cuánto cuesta y qué incluye?", "Desde MXN $1,999 al mes con sitio, hosting, seguridad y soporte. Los precios están publicados en la página de precios, sin letra pequeña."),
        ("¿Y si quiero cancelar?", f"Tu dominio, tus textos y tus datos son tuyos. El primer año existe porque el diseño inicial va incluido sin pago fuerte de entrada. Después cancelas con 30 días de aviso, o compras el sitio completo: {BUYOUT_Y1} mensualidades entre el mes 12 y el 23, {BUYOUT_Y2} desde el mes 24."),
        ("¿Cuánto tardas en responder?", "Menos de 24 horas hábiles, por escrito. Es un compromiso, no una promesa vaga."),
    ]
    body = f"""
<section class="hero"><div class="container hero-grid"><div>
<div class="kicker"><span class="chip chip-accent">Web y estrategia digital para PyMEs</span></div>
<h1>Más cotizaciones y reservas directas, <mark>sin dejar de operar tu negocio</mark>.</h1>
<p class="hero-lead">Diseño y programo el sitio web de PyMEs de industria, servicios y hospitalidad, y de profesionales independientes. Aparece en Google y en ChatGPT, y los clientes te escriben directo. Tú atiendes tu negocio; yo me encargo de lo técnico.</p>
<div class="hero-ctas"><a class="btn btn-accent btn-lg" href="/contacto/">Cotizar en 30 segundos</a><a class="btn btn-ink btn-lg" href="/auditoria-ia/">¿Te encuentra ChatGPT? Reporte gratis en 24 h</a></div>
<div class="hero-trust-strip">
<div class="trust-metric"><strong>Menos de 24 h</strong><span>Te respondo por escrito en menos de un día hábil</span></div>
<div class="trust-metric"><strong>Precios a la vista</strong><span>Desde MXN $1,999 al mes, sin letra pequeña</span></div>
<div class="trust-metric"><strong>2 casos reales</strong><span>Una fábrica en León y una guía de bienestar en Akumal</span></div></div>
</div>
<aside class="route-panel" aria-label="Elige tu caso"><div class="route-panel-header"><h2 class="route-panel-title">¿Cuál es tu caso?</h2></div>
<div class="route-list">
<a class="route-card" href="/industrial/"><div class="route-card-top"><strong>Tengo una industria o distribuidora</strong><span class="arrow">→</span></div><p>Cotizaciones más rápidas, catálogo claro y menos errores de especificación.</p></a>
<a class="route-card" href="/hospitalidad/"><div class="route-card-top"><strong>Tengo hotel, venue o bienestar</strong><span class="arrow">→</span></div><p>Reservas directas, sin pagar comisiones a plataformas.</p></a>
<a class="route-card" href="/freelancers-y-solopreneurs/"><div class="route-card-top"><strong>Soy freelancer o solopreneur</strong><span class="arrow">→</span></div><p>Trabajas por tu cuenta y necesitas que tu sitio venda por ti, sin complicarte.</p></a>
</div></aside></div></section>

<section class="section section-paper"><div class="container">
<div class="section-header"><div class="kicker">01 / El problema</div><h2>Tener un sitio no es lo mismo que tener clientes.</h2>
<p>Muchos negocios pequeños tienen una página que nadie encuentra, que tarda en cargar en el celular o que no dice con claridad qué vendes y cuánto cuesta. El resultado: los clientes se van o te escriben a medias. Mi trabajo es que tu sitio haga tres cosas bien.</p></div>
<div class="packs-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">
<article class="pack-card"><div><h3>Que te encuentren</h3><p class="pack-desc">Preparo tu sitio para Google y también para ChatGPT, Perplexity y Gemini, que ya responden preguntas como "¿quién me recomienda un servicio de esto en mi ciudad?".</p></div></article>
<article class="pack-card"><div><h3>Que te entiendan en segundos</h3><p class="pack-desc">Qué haces, para quién y cuánto cuesta, claro desde la primera pantalla y sin palabras técnicas.</p></div></article>
<article class="pack-card"><div><h3>Que te escriban fácil</h3><p class="pack-desc">Un formulario de 30 segundos, botón de WhatsApp y un compromiso de respuesta en menos de 24 horas.</p></div></article>
</div></div></section>

<section class="section section-subtle"><div class="container">
<div class="section-header"><div class="kicker">02 / Cómo trabajamos</div><h2>Tres pasos, sin que dejes de atender tu negocio.</h2></div>
<div class="steps-grid">
<div class="step"><span class="gate-num">PASO 01</span><h3>Me cuentas qué vendes</h3><p>Un formulario de 30 segundos o un mensaje por WhatsApp. Sin juntas largas.</p></div>
<div class="step"><span class="gate-num">PASO 02</span><h3>Te propongo y cotizo en 24 horas</h3><p>Recibes qué haría, cuánto cuesta y cuánto tarda, por escrito.</p></div>
<div class="step"><span class="gate-num">PASO 03</span><h3>Publico y te acompaño</h3><p>Lanzo tu sitio, reviso que funcione bien y te mando un reporte de qué clientes llegan.</p></div>
</div></div></section>

<section class="section section-paper"><div class="container">
<div class="section-header"><div class="kicker">03 / Casos reales</div><h2>Dos negocios distintos, la misma idea: que el sitio trabaje por ellos.</h2></div>
<div class="packs-grid">
<article class="pack-card"><div><span class="chip chip-accent">Solopreneur / Bienestar</span><h3>La Santa Sofía®</h3>
<p class="pack-desc">Sofía guía ceremonias y yoga privado en Akumal, y lo hace sola. Su sitio separa a las parejas que quieren una sesión de los organizadores de eventos, y todos le escriben directo por WhatsApp.</p></div>
<div class="pack-actions"><a class="btn btn-accent btn-sm" href="/casos/la-santa-sofia/">Ver el caso</a><a class="btn btn-paper btn-sm" href="@@SANTA@@" target="_blank" rel="noopener">Visitar sitio</a></div></article>
<article class="pack-card"><div><span class="chip chip-ink">PyME / Industria</span><h3>Supra Seguridad Industrial</h3>
<p class="pack-desc">Fabricante de calzado de seguridad en León, Guanajuato. Su catálogo pasó de ser una lista a una herramienta que arma cotizaciones técnicas sin errores.</p></div>
<div class="pack-actions"><a class="btn btn-accent btn-sm" href="/casos/supra-seguridad-industrial/">Ver el caso</a><a class="btn btn-paper btn-sm" href="@@SUPRA@@" target="_blank" rel="noopener">Visitar sitio</a></div></article>
</div></div></section>

<section class="section section-ink"><div class="container">
<div class="section-header"><div class="kicker">04 / Precios</div><h2>Precios publicados. Tú eliges cómo pagar.</h2>
<p>Mensualidad desde MXN $1,999 si quieres empezar sin un pago grande, o proyecto único si prefieres ser dueño del código desde el día uno.</p></div>
<div class="hero-ctas"><a class="btn btn-accent btn-lg" href="/precios/">Ver precios y reglas de salida</a></div></div></section>

<section class="section section-paper"><div class="container founder-grid">
<figure class="founder-photo-frame" style="margin:0"><img src="/assets/leon-velazquez.jpg" alt="León Velázquez, desarrollador web y estratega digital" width="960" height="640" loading="lazy" /><figcaption class="founder-caption"><span>León Velázquez</span><span>Web y estrategia digital</span></figcaption></figure>
<div class="founder-content"><div class="kicker">05 / Quién está detrás</div><h2>Hablas directo con quien hace tu sitio.</h2>
<p>Soy León Velázquez. Combino estrategia digital y desarrollo web para que las PyMEs tengan un sitio que cumpla lo que promete. Me apoyo en inteligencia artificial para avanzar rápido, pero reviso personalmente cada cosa antes de publicarla.</p>
<p>Mi filtro es simple: si algo del sitio no ayuda a que te encuentren, te entiendan o te escriban, se quita. Trabajo como estudio de una sola persona y tomo pocos proyectos a la vez, para entregar a tiempo y responder rápido.</p></div></div></section>

<section class="section section-subtle"><div class="container"><div class="section-header"><div class="kicker">06 / Preguntas frecuentes</div><h2>Respuestas directas.</h2></div>
{faq_html(faqs)}</div></section>

<section class="section section-paper"><div class="container contact-grid"><div>
<div class="kicker">07 / Empecemos</div><h2 style="font-family:var(--font-display);font-size:clamp(28px,3.2vw,38px);line-height:1.15;margin:0 0 12px">Cuéntame qué vendes y te digo qué te conviene.</h2>
<p style="color:var(--ink-2)">Sin formularios largos ni llamadas de venta vacías. Recibes una propuesta por escrito en menos de 24 horas hábiles.</p>
<div class="sla-box"><strong>Compromiso de respuesta: menos de 24 horas hábiles</strong><span>Con una recomendación concreta y un rango de inversión.</span></div></div>
{contact_form("home-form")}</div></section>
"""
    layout("/", "leonvelazquez: sitios web que generan cotizaciones y reservas para PyMEs y negocios independientes",
           "Web y estrategia digital para PyMEs de industria, servicios y hospitalidad, y para freelancers y solopreneurs. Aparece en Google y ChatGPT. Desde MXN $1,999 al mes, con precios publicados.",
           body, extra_ld=[faq_ld(faqs)], priority="1.0")


def solo():
    faqs = [
        ("¿Un freelancer o solopreneur necesita un sitio web si ya tiene Instagram?", "Sí, porque Instagram no aparece cuando alguien pregunta en Google o en ChatGPT quién ofrece tu servicio. Un sitio propio es el lugar donde tú pones las reglas: qué haces, cuánto cuesta y cómo contactarte."),
        ("¿Cuánto cuesta un sitio para un solopreneur?", "El plan Start cuesta MXN $1,999 al mes (USD $120) e incluye sitio de hasta 5 secciones, hosting, seguridad y soporte. Sin pago inicial grande."),
        ("¿Tengo que escribir yo todo el contenido?", "No. Me cuentas qué haces en una conversación corta y yo propongo los textos; tú los apruebas."),
        ("¿Puedo cambiar cosas después?", "Sí. Los cambios menores están incluidos en la mensualidad."),
    ]
    start_card = pricing_cards().split('<article class="price-card featured">')[0]
    start_card = start_card.replace('<div class="pricing-grid">', '<div class="pricing-grid" style="grid-template-columns:minmax(0,520px)">')
    body = crumbs_html([("Freelancers y solopreneurs", "/freelancers-y-solopreneurs/")]) + page_hero(
        "Para freelancers y solopreneurs", "Sitio web para freelancers y solopreneurs: que trabaje por ti mientras tú atiendes clientes.",
        "Si trabajas tú solo, no tienes tiempo de aprender de tecnología ni de perseguir clientes. Un sitio bien armado responde por ti las preguntas de siempre (qué haces, cuánto cuesta, cómo contactarte) y te trae mensajes de personas que ya te encontraron y ya te entendieron.",
        '<a class="btn btn-accent btn-lg" href="/contacto/">Cotizar en 30 segundos</a><a class="btn btn-paper btn-lg" href="/precios/">Ver precios</a>') + f"""
<section class="section section-paper"><div class="container">
<div class="section-header"><div class="kicker">01 / Lo que resuelve</div><h2>¿Qué problema tiene un solopreneur con su presencia en línea?</h2>
<p>Casi siempre es el mismo: dependes de redes sociales, repites las mismas respuestas por mensaje, y cuando alguien busca tu servicio no te encuentra. Un sitio propio corrige las tres cosas.</p></div>
<div class="packs-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">
<article class="pack-card"><div><h3>Menos mensajes repetidos</h3><p class="pack-desc">Precios, qué incluye y cómo funciona, escritos una vez y a la vista.</p></div></article>
<article class="pack-card"><div><h3>Que te encuentren sin pagar anuncios</h3><p class="pack-desc">Tu sitio queda preparado para Google, ChatGPT, Perplexity y Gemini.</p></div></article>
<article class="pack-card"><div><h3>Un solo lugar que es tuyo</h3><p class="pack-desc">Tu dominio, tus textos y tus datos. No dependes de que una red social cambie sus reglas.</p></div></article>
</div></div></section>

<section class="section section-subtle"><div class="container">
<div class="section-header"><div class="kicker">02 / Ejemplo real</div><h2>La Santa Sofía®: una persona, un sitio que vende por ella.</h2>
<p>Sofía guía ceremonias y yoga privado en Akumal y en la Riviera Maya. Su sitio separa a quienes buscan una sesión para pareja o villa de quienes organizan eventos o retiros, muestra precios claros desde $20 USD y le lleva los mensajes directo a WhatsApp.</p></div>
<div class="hero-ctas"><a class="btn btn-accent" href="/casos/la-santa-sofia/">Leer el caso completo</a><a class="btn btn-paper" href="@@SANTA@@" target="_blank" rel="noopener">Visitar su sitio</a></div></div></section>

<section class="section section-paper"><div class="container">
<div class="section-header"><div class="kicker">03 / Qué incluye el plan Start</div><h2>Todo lo necesario para empezar, por MXN $1,999 al mes.</h2></div>
{start_card}</div>
{EXIT_TERMS}
<p style="margin-top:18px"><a class="btn btn-ink" href="/precios/">Ver todos los planes</a></p></div></section>

<section class="section section-subtle"><div class="container"><div class="section-header"><div class="kicker">04 / Preguntas</div><h2>Lo que suelen preguntar los solopreneurs.</h2></div>{faq_html(faqs)}</div></section>
{cta_band()}
"""
    layout("/freelancers-y-solopreneurs/", "Sitio web para freelancers y solopreneurs desde MXN $1,999 al mes | leonvelazquez",
           "Sitio web sencillo para freelancers y solopreneurs: te encuentran en Google y ChatGPT y te escriben por WhatsApp. Desde MXN $1,999 al mes, con dominio y datos tuyos.",
           body, crumbs=[("Freelancers y solopreneurs", "/freelancers-y-solopreneurs/")], extra_ld=[faq_ld(faqs)])


def industrial():
    faqs = [
        ("¿Para qué sirve un catálogo con reglas de compatibilidad?", "Evita cotizar combinaciones que no existen o que no cumplen la norma. El sistema bloquea la configuración inválida antes de que llegue al cliente, y eso reduce errores y devoluciones."),
        ("¿Puedo cargar pedidos grandes de una sola vez?", "Sí. Se puede subir una hoja de Excel o CSV con modelo, talla y cantidad, y el sistema genera la cotización en PDF con folio."),
        ("¿Se puede conectar con mi sistema actual (ERP o CRM)?", "Sí, en el plan a la medida. Se define en la cotización qué sistemas conectar."),
    ]
    body = crumbs_html([("Industria", "/industrial/")]) + page_hero(
        "Para industria, manufactura y distribución", "Sitio web para industria y manufactura: cotizaciones más rápidas y sin errores de especificación.",
        "Si vendes equipo de protección, maquinaria, autopartes o suministros a otras empresas, tu sitio puede ser tu mejor vendedor técnico: muestra el catálogo, valida lo que el cliente pide y entrega una cotización en PDF con folio. Los compradores y gerentes de seguridad (EHS) llegan con la duda resuelta.",
        '<a class="btn btn-accent btn-lg" href="/contacto/">Cotizar en 30 segundos</a><a class="btn btn-paper btn-lg" href="/casos/supra-seguridad-industrial/">Ver caso Supra</a>') + f"""
<section class="section section-paper"><div class="container">
<div class="section-header"><div class="kicker">01 / Qué incluye</div><h2>¿Qué puede hacer un sitio web para una empresa industrial?</h2></div>
<div class="packs-grid"><article class="pack-card"><div><h3>Catálogo claro y rápido</h3><ul class="check-list">
<li>Buscador instantáneo (se abre con ⌘K o Ctrl+K).</li><li>Comparador de hasta 3 modelos lado a lado.</li><li>Fichas técnicas en PDF descargables.</li></ul></div></article>
<article class="pack-card"><div><h3>Cotizaciones sin errores</h3><ul class="check-list">
<li>Reglas que bloquean combinaciones inválidas.</li><li>Carga masiva desde CSV o Excel.</li><li>Cotización en PDF con folio automático.</li><li>Cumplimiento de normas visible (NOM, ISO).</li></ul></div></article></div>
<div class="callout"><strong>Ejemplo real:</strong> Supra Seguridad Industrial, en León, Guanajuato. <a href="/casos/supra-seguridad-industrial/" style="text-decoration:underline">Lee el caso completo</a>.</div>
</div></section>
<section class="section section-subtle"><div class="container"><div class="section-header"><div class="kicker">02 / Inversión</div><h2>¿Cuánto cuesta?</h2>
<p>Un sitio industrial con reglas y cotizador es un proyecto a la medida: desde MXN $60,000 hasta MXN $220,000 (USD $3,500 a $25,000), pagando 50% al inicio y 50% al entregar, con el código 100% tuyo. Si solo necesitas catálogo y contacto, el plan Pro (MXN $4,999 al mes) puede bastar. <a href="/precios/" style="text-decoration:underline">Ver precios completos</a>.</p></div></div></section>
<section class="section section-paper"><div class="container"><div class="section-header"><div class="kicker">03 / Preguntas</div><h2>Dudas frecuentes de industria.</h2></div>{faq_html(faqs)}</div></section>
{cta_band("Cuéntame qué vendes y cómo cotizas hoy.")}
"""
    layout("/industrial/", "Sitio web para industria y manufactura con cotizador B2B | leonvelazquez",
           "Sitio web para fabricantes y distribuidores: catálogo técnico, reglas de compatibilidad, carga CSV y cotización en PDF con folio. Proyecto a la medida desde MXN $60,000.",
           body, crumbs=[("Industria", "/industrial/")], extra_ld=[faq_ld(faqs)])


def hospitalidad():
    faqs = [
        ("¿Cómo consigo reservas directas sin pagar comisión a plataformas?", "Con un sitio propio que explique claro qué ofreces, cuánto cuesta y cómo reservar, y que lleve la consulta directo a tu WhatsApp o correo. Así la reserva no pasa por intermediarios."),
        ("¿Por qué separar a huéspedes y organizadores de eventos?", "Porque buscan cosas distintas. Una pareja quiere ver la experiencia y el precio; un organizador quiere logística, capacidad y condiciones. Dos caminos separados convierten mejor que uno mezclado."),
        ("¿Sirve para un negocio de una sola persona?", "Sí. La Santa Sofía® es un ejemplo: una guía que atiende parejas, villas y retiros desde un solo sitio."),
    ]
    body = crumbs_html([("Hospitalidad y bienestar", "/hospitalidad/")]) + page_hero(
        "Para hoteles boutique, venues, retiros y bienestar", "Sitio web para hospitalidad y bienestar: más reservas directas, sin comisiones.",
        "Si ofreces estancias, ceremonias, retiros o experiencias, tu sitio puede recibir reservas y consultas directas de dos tipos de cliente: personas que quieren la experiencia y organizadores que arman eventos. Cada uno ve su camino, sus precios y un botón para escribirte.",
        '<a class="btn btn-accent btn-lg" href="/contacto/">Cotizar en 30 segundos</a><a class="btn btn-paper btn-lg" href="/casos/la-santa-sofia/">Ver caso La Santa Sofía®</a>') + f"""
<section class="section section-paper"><div class="container">
<div class="section-header"><div class="kicker">01 / Qué incluye</div><h2>¿Qué debe tener el sitio de un negocio de hospitalidad?</h2></div>
<div class="packs-grid"><article class="pack-card"><div><h3>Dos caminos claros</h3><ul class="check-list"><li>Una ruta para huéspedes y parejas.</li><li>Otra para organizadores, retiros y villas.</li><li>Resumen descargable para quien decide en equipo.</li></ul></div></article>
<article class="pack-card"><div><h3>Confianza desde la primera pantalla</h3><ul class="check-list"><li>Precios visibles y política clara (por ejemplo, cambios por clima sin penalización).</li><li>Fotos, audio y video reales, sin sobreedición.</li><li>Formulario de 30 segundos y WhatsApp directo.</li></ul></div></article></div>
<div class="callout"><strong>Ejemplo real:</strong> La Santa Sofía®, en Akumal, Quintana Roo. <a href="/casos/la-santa-sofia/" style="text-decoration:underline">Lee el caso completo</a>.</div>
</div></section>
<section class="section section-subtle"><div class="container"><div class="section-header"><div class="kicker">02 / Inversión</div><h2>¿Cuánto cuesta?</h2>
<p>Para un negocio de una persona o un venue pequeño, el plan Start (MXN $1,999 al mes) o Pro (MXN $4,999 al mes) suele alcanzar. <a href="/precios/" style="text-decoration:underline">Ver precios</a>.</p></div></div></section>
<section class="section section-paper"><div class="container"><div class="section-header"><div class="kicker">03 / Preguntas</div><h2>Dudas frecuentes de hospitalidad.</h2></div>{faq_html(faqs)}</div></section>
{cta_band("Cuéntame qué experiencia ofreces y a quién.")}
"""
    layout("/hospitalidad/", "Sitio web para hoteles boutique, venues y bienestar con reservas directas | leonvelazquez",
           "Sitio web para hospitalidad y bienestar: reservas directas sin comisiones, rutas separadas para huéspedes y organizadores, precios claros y WhatsApp directo.",
           body, crumbs=[("Hospitalidad y bienestar", "/hospitalidad/")], extra_ld=[faq_ld(faqs)])


def precios():
    products = []
    for name, price, desc in [("Start", "1999", "Sitio de hasta 5 secciones con hosting, seguridad y soporte, por mensualidad."),
                              ("Pro", "4999", "Sitio con catálogo, cotizador o reservas, reporte mensual y mejoras, por mensualidad.")]:
        products.append({"@type": "Product", "name": f"Plan {name}", "description": desc,
                         "brand": {"@id": SITE + "/#business"},
                         "offers": {"@type": "Offer", "price": price, "priceCurrency": "MXN", "availability": "https://schema.org/InStock", "url": SITE + "/precios/"}})
    products.append({"@type": "Product", "name": "Proyecto a la medida", "description": "Sitio a la medida con 50% de anticipo y 50% al entregar; código 100% del cliente.",
                     "brand": {"@id": SITE + "/#business"},
                     "offers": {"@type": "AggregateOffer", "lowPrice": "60000", "highPrice": "220000", "priceCurrency": "MXN", "url": SITE + "/precios/"}})
    body = crumbs_html([("Precios", "/precios/")]) + page_hero(
        "Precios", "¿Cuánto cuesta un sitio web para un negocio pequeño? Precios publicados.",
        "Desde MXN $1,999 al mes (USD $120) con sitio, hosting, seguridad y soporte incluidos, o un proyecto único desde MXN $60,000 (USD $3,500) con el código 100% tuyo. Aquí están todos los números, incluyendo qué pasa si decides irte.") + f"""
<section class="section section-subtle"><div class="container">{pricing_cards()}
<div class="addons-grid">
<div class="addon-box"><div><h4>Retenedor de crecimiento</h4><p>Mejoras continuas para aparecer más en Google y ChatGPT y convertir más visitas en mensajes.</p></div><span class="addon-price">MXN $8,000 a $25,000 al mes</span></div>
<div class="addon-box"><div><h4>Consultoría por hora</h4><p>Revisiones, ajustes puntuales o sesiones de estrategia.</p></div><span class="addon-price">MXN $600 a $1,400 por hora</span></div></div></div></section>
<section class="section section-paper"><div class="container">
<div class="section-header"><div class="kicker">Reglas de salida</div><h2>¿Qué pasa si quiero cancelar o llevarme mi sitio?</h2>
<p>Un cliente de mensualidad debe poder hacer cuentas y saber cómo salir. Por eso están por escrito: pagando el plan Pro durante 12 meses sumas MXN $59,988, y durante 24 meses MXN $119,976. A cambio recibes hosting, mantenimiento, mejoras y soporte, que en un proyecto único se cobran aparte.</p></div>
{EXIT_TERMS}</div></section>
<section class="section section-subtle"><div class="container"><div class="section-header"><div class="kicker">Comparativo</div><h2>Mensualidad o proyecto único: ¿cuál me conviene?</h2></div>
<div class="table-wrap"><table class="compare-table"><thead><tr><th>Criterio</th><th>Start</th><th>Pro</th><th>A la medida</th></tr></thead><tbody>
<tr><td>Pago inicial</td><td>Bajo</td><td>Bajo</td><td>50% al inicio, 50% al entregar</td></tr>
<tr><td>Hosting, seguridad y soporte</td><td>Incluidos</td><td>Incluidos</td><td>Se cotizan aparte</td></tr>
<tr><td>Quién es dueño del código</td><td>Licencia mientras pagas; opción de compra desde el mes 12</td><td>Igual que Start</td><td>Tú, desde el lanzamiento</td></tr>
<tr><td>Dominio, textos y datos</td><td>Tuyos siempre</td><td>Tuyos siempre</td><td>Tuyos siempre</td></tr>
<tr><td>Catálogo, cotizador o reservas</td><td>Formulario y WhatsApp</td><td>Sí</td><td>Con reglas propias y conexión a tus sistemas</td></tr></tbody></table></div></div></section>
<section class="section section-paper"><div class="container"><div class="section-header"><div class="kicker">Preguntas</div><h2>Dudas sobre precios.</h2></div>{faq_html(FAQ_PRICING)}</div></section>
{cta_band("¿No sabes cuál plan te conviene? Cuéntame y te recomiendo uno.")}
"""
    layout("/precios/", "Precios de sitio web para PyMEs y solopreneurs: desde MXN $1,999 al mes | leonvelazquez",
           "Precios publicados de sitios web: Start MXN $1,999 al mes, Pro MXN $4,999 al mes y proyecto a la medida desde MXN $60,000. Con reglas de salida claras.",
           body, crumbs=[("Precios", "/precios/")], extra_ld=products + [faq_ld(FAQ_PRICING)])


def casos():
    body = crumbs_html([("Casos", "/casos/")]) + page_hero(
        "Casos reales", "Casos de estudio: dos negocios reales con sitio web que trabaja por ellos.",
        "Aquí explico qué problema tenía cada negocio, qué construí y qué señales de confianza incluye. Prefiero mostrarte menos y que sea verificable: ambos sitios están en línea.") + """
<section class="section section-paper"><div class="container"><div class="packs-grid">
<article class="pack-card"><div><span class="chip chip-accent">Solopreneur / Bienestar</span><h3>La Santa Sofía®</h3><p class="pack-desc">Ceremonias y yoga privado en Akumal. Una sola persona atendiendo parejas, villas y organizadores de retiros.</p></div><div class="pack-actions"><a class="btn btn-accent btn-sm" href="/casos/la-santa-sofia/">Leer el caso</a></div></article>
<article class="pack-card"><div><span class="chip chip-ink">PyME / Industria</span><h3>Supra Seguridad Industrial</h3><p class="pack-desc">Calzado de seguridad en León, Guanajuato. Catálogo técnico que se convierte en cotización con folio.</p></div><div class="pack-actions"><a class="btn btn-accent btn-sm" href="/casos/supra-seguridad-industrial/">Leer el caso</a></div></article>
</div></div></section>""" + cta_band()
    layout("/casos/", "Casos de estudio de sitios web para PyMEs y solopreneurs | leonvelazquez",
           "Dos casos reales: La Santa Sofía® (solopreneur de bienestar en Akumal) y Supra Seguridad Industrial (PyME industrial en León). Problema, solución y señales de confianza.",
           body, crumbs=[("Casos", "/casos/")])


RESULT_NOTE = """<div class="callout"><strong>Sobre los resultados de negocio:</strong> todavía no publico cifras de ventas de este caso. Prefiero mostrarlas solo cuando el cliente las autoriza y se pueden verificar, en lugar de inventar porcentajes. Lo que sí puedes comprobar hoy es que el sitio está en línea y que cada elemento descrito arriba funciona.</div>"""


def caso_sofia():
    body = crumbs_html([("Casos", "/casos/"), ("La Santa Sofía®", "/casos/la-santa-sofia/")]) + page_hero(
        "Caso / Solopreneur de bienestar", "Caso La Santa Sofía®: un sitio que atiende parejas y organizadores de eventos por una sola persona.",
        "La Santa Sofía® es un servicio de ceremonias mayas, yoga privado y retiros en Akumal y el corredor Cancún-Tulum, guiado por una sola persona. Su sitio separa a quienes buscan una experiencia de quienes organizan eventos, publica precios claros y lleva cada consulta a WhatsApp.",
        f'<a class="btn btn-accent btn-lg" href="@@SANTA@@" target="_blank" rel="noopener">Visitar lasantasofia.com</a><a class="btn btn-paper btn-lg" href="/freelancers-y-solopreneurs/">Quiero algo así</a>') + f"""
<section class="section section-paper"><div class="container"><div class="case-card"><div class="case-body">
<div class="case-col"><h4>01 / El problema</h4><p>Una sola persona recibía mensajes de dos públicos muy distintos: parejas que querían una sesión privada y organizadores de bodas o retiros. Mezclarlos confundía a ambos y repetía las mismas preguntas antes de reservar.</p></div>
<div class="case-col"><h4>02 / Qué se construyó</h4><ul class="case-specs"><li><strong>Dos caminos:</strong> uno para parejas y huéspedes de villa, otro para organizadores, retiros y villas.</li><li><strong>Resumen operativo</strong> para que un organizador lo comparta con su equipo.</li><li><strong>Audio y video reales</strong>, sin sobreedición.</li></ul></div>
<div class="case-col"><h4>03 / Señales de confianza</h4><ul class="case-specs"><li>Precios visibles, desde $20 hasta $65 USD.</li><li>Política de cambio por clima sin penalización.</li><li>Más de 30 años de trayectoria en yoga y 18 años en Hotel Las Casitas Akumal.</li><li>Formulario de 30 segundos, WhatsApp directo y respuesta en menos de 24 horas.</li></ul></div>
</div></div>
{testimonial('sofia')}<div style="margin-top:24px">{RESULT_NOTE}</div>
<p style="margin-top:20px;color:var(--ink-2)">Este caso es el ejemplo de lo que puedo hacer para un solopreneur. <a href="/freelancers-y-solopreneurs/" style="text-decoration:underline">Conoce el plan para freelancers y solopreneurs</a>.</p></div></section>{cta_band()}
"""
    layout("/casos/la-santa-sofia/", "Caso La Santa Sofía®: sitio web para una solopreneur de bienestar | leonvelazquez",
           "Cómo un sitio web separa a parejas y organizadores de eventos, publica precios claros y lleva cada consulta a WhatsApp para una guía de bienestar en Akumal.",
           body, crumbs=[("Casos", "/casos/"), ("La Santa Sofía®", "/casos/la-santa-sofia/")])


def caso_supra():
    body = crumbs_html([("Casos", "/casos/"), ("Supra Seguridad Industrial", "/casos/supra-seguridad-industrial/")]) + page_hero(
        "Caso / PyME industrial", "Caso Supra Seguridad Industrial: de catálogo a cotizador técnico para compradores B2B.",
        "Supra Seguridad Industrial S.A. de C.V. fabrica calzado de seguridad en León, Guanajuato (marcas Workmastin y Borsoni). Su sitio permite buscar, comparar y armar una cotización técnica en PDF con folio, validando que cada combinación sea posible.",
        '<a class="btn btn-accent btn-lg" href="@@SUPRA@@" target="_blank" rel="noopener">Visitar el sitio de Supra</a><a class="btn btn-paper btn-lg" href="/industrial/">Quiero algo así</a>') + f"""
<section class="section section-paper"><div class="container"><div class="case-card"><div class="case-body">
<div class="case-col"><h4>01 / El problema</h4><p>Cotizar calzado con requisitos técnicos estrictos (protección dieléctrica, antiestática, casco y suela) por correo o teléfono generaba errores de especificación y ciclos de compra lentos para gerentes de seguridad y compras.</p></div>
<div class="case-col"><h4>02 / Qué se construyó</h4><ul class="case-specs"><li><strong>Catálogo de 43 productos</strong> (17 en stock y 26 sobre pedido) con fichas en PDF.</li><li><strong>Reglas que bloquean combinaciones inválidas</strong>, incluida protección dieléctrica hasta 18,000 V y disipación antiestática.</li><li><strong>Buscador rápido</strong> (⌘K), comparador de 3 modelos y tallas de 22 a 33.</li><li><strong>Carga masiva por CSV</strong> (modelo, talla, cantidad).</li></ul></div>
<div class="case-col"><h4>03 / Señales de confianza</h4><ul class="case-specs"><li>Cotización en PDF con folio automático (formato RFQ-SUPRA-2026-0000).</li><li>Cumplimiento de NOM-113-STPS-2009 e ISO 9001:2015 a la vista.</li><li>Pruebas de desgaste en planta.</li></ul></div>
</div></div>
{testimonial('supra')}<div style="margin-top:24px">{RESULT_NOTE}</div></div></section>{cta_band()}
"""
    layout("/casos/supra-seguridad-industrial/", "Caso Supra Seguridad Industrial: catálogo que cotiza con reglas y PDF | leonvelazquez",
           "Cómo un catálogo de calzado de seguridad se convirtió en cotizador técnico B2B con reglas de compatibilidad, carga CSV y PDF con folio, para una PyME de León, Guanajuato.",
           body, crumbs=[("Casos", "/casos/"), ("Supra Seguridad Industrial", "/casos/supra-seguridad-industrial/")])


def auditoria():
    faqs = [
        ("¿Cómo sé si ChatGPT conoce mi negocio?", "Pregúntale tú mismo: escribe algo como \"¿quién ofrece [tu servicio] en [tu ciudad]?\". Si no apareces ni en ChatGPT, ni en Perplexity, ni en Gemini, probablemente tu sitio no se puede leer bien o no explica con claridad qué haces."),
        ("¿Qué incluye la revisión gratuita?", "Reviso tu sitio y te mando por escrito, en menos de 24 horas hábiles, qué está bloqueando a los buscadores y a la IA, y las 3 correcciones que más te ayudarían."),
        ("¿Tiene costo o compromiso?", "No. La revisión es gratuita y no tienes que contratar nada."),
    ]
    body = crumbs_html([("¿Te encuentra ChatGPT?", "/auditoria-ia/")]) + page_hero(
        "Revisión gratuita", "¿Te encuentra ChatGPT? Revisión gratuita de tu sitio en menos de 24 horas.",
        "Cada vez más gente le pregunta a ChatGPT, Perplexity o Gemini a quién contratar. Esta revisión te dice si tu sitio se puede leer y recomendar, y qué corregir primero. Es gratis, no tienes que contratar nada y recibes un reporte por correo, hecho por mí (no es automático), en menos de 24 horas hábiles.") + f"""
<section class="section section-paper"><div class="container lead-magnet-card">
<div><span class="chip chip-accent" style="margin-bottom:14px">Gratis / sin compromiso</span><h2>Recibe 3 correcciones concretas para tu sitio.</h2>
<p>Reviso tu sitio y te envío un reporte corto, por escrito, en menos de 24 horas hábiles.</p>
<ul class="audit-checklist"><li>/ Si Google y las herramientas de IA pueden entrar a leer tu sitio.</li><li>/ Si tu contenido se ve sin depender de programación pesada.</li><li>/ Si dices con claridad qué haces, para quién y cuánto cuesta.</li><li>/ Las 3 mejoras que más te ayudarían a recibir mensajes.</li></ul></div>
<form class="audit-form" id="audit-form" data-form="audit"><h3>Pídela en 30 segundos</h3>
<div class="field"><label for="a-url">Dirección de tu sitio</label><input type="url" id="a-url" name="url" placeholder="https://tunegocio.com" required /></div>
<div class="field"><label for="a-contact">Tu WhatsApp o correo</label><input type="text" id="a-contact" name="contact" placeholder="+52 ... o correo@ejemplo.com" required /></div>
<button type="submit" class="btn btn-accent" style="width:100%">{SEND_LABEL_AUDIT}</button>
<p class="form-note">{FORM_NOTE_AUDIT}</p>
<div class="form-feedback" role="status" aria-live="polite"></div></form></div></section>
<section class="section section-subtle"><div class="container"><div class="section-header"><div class="kicker">Hazlo tú en 3 minutos</div><h2>Tres pruebas rápidas que puedes hacer ahora.</h2></div>
<div class="steps-grid">
<div class="step"><span class="gate-num">PRUEBA 01</span><h3>Pregúntale a ChatGPT</h3><p>Escribe: "¿quién ofrece [tu servicio] en [tu ciudad]?". Anota si apareces.</p></div>
<div class="step"><span class="gate-num">PRUEBA 02</span><h3>Búscate en Google</h3><p>Busca tu servicio y tu ciudad. Revisa si tu perfil de Google Maps está reclamado y con datos al día.</p></div>
<div class="step"><span class="gate-num">PRUEBA 03</span><h3>Míralo en tu celular</h3><p>Abre tu sitio. ¿Carga rápido y se entiende qué vendes sin hacer scroll?</p></div></div></div></section>
<section class="section section-paper"><div class="container"><div class="section-header"><div class="kicker">Preguntas</div><h2>Sobre la revisión.</h2></div>{faq_html(faqs)}</div></section>
"""
    layout("/auditoria-ia/", "¿Te encuentra ChatGPT? Revisión gratuita de tu sitio web | leonvelazquez",
           "Revisión gratuita para saber si ChatGPT, Perplexity, Gemini y Google pueden leer y recomendar tu sitio. Recibe 3 correcciones concretas en menos de 24 horas hábiles.",
           body, crumbs=[("¿Te encuentra ChatGPT?", "/auditoria-ia/")], extra_ld=[faq_ld(faqs)])


def ingenieria():
    faqs = [
        ("¿Qué es AEO?", "Son las siglas de Answer Engine Optimization: preparar tu sitio para que herramientas como ChatGPT, Perplexity y Gemini puedan leerlo y mencionarlo cuando alguien pregunta por tu servicio."),
        ("¿Qué es HITL?", "Son las siglas de Human in the Loop (humano en el circuito). Significa que uso inteligencia artificial para avanzar rápido, pero una persona (yo) revisa la seguridad, el contenido y la lógica de negocio antes de publicar."),
        ("¿Qué es JSON-LD?", "Es un bloque de datos invisible para el visitante que le explica a buscadores y a la IA quién eres, qué ofreces y cuánto cuesta."),
    ]
    body = crumbs_html([("Cómo lo construyo", "/ingenieria/")]) + page_hero(
        "Transparencia técnica", "Cómo construyo los sitios: la parte técnica, para quien quiera verificarla.",
        "No necesitas leer esta página para contratar. Es para quien quiere comprobar cómo está hecho: cada punto incluye un enlace o una forma de verificarlo tú mismo, sin tener que creerme.") + f"""
<section class="section section-paper"><div class="container"><div class="section-header"><div class="kicker">Las 4 puertas</div><h2>¿Qué hace falta para que una herramienta de IA cite tu sitio?</h2></div>
<div class="gates-grid">
<article class="gate-card" style="background:var(--surface-card);border:1px solid var(--border)"><span class="gate-num">01</span><h3 style="color:var(--ink)">Dejarlas entrar</h3><p style="color:var(--ink-2)">El archivo <a href="/robots.txt" style="text-decoration:underline">robots.txt</a> permite entrar a OAI-SearchBot, ChatGPT-User, GPTBot y PerplexityBot.</p></article>
<article class="gate-card" style="background:var(--surface-card);border:1px solid var(--border)"><span class="gate-num">02</span><h3 style="color:var(--ink)">Que puedan leerlo</h3><p style="color:var(--ink-2)">El sitio es HTML estático: el contenido llega completo, sin depender de programación pesada en el navegador. Comprueba con "Ver código fuente".</p></article>
<article class="gate-card" style="background:var(--surface-card);border:1px solid var(--border)"><span class="gate-num">03</span><h3 style="color:var(--ink)">Que lo entiendan</h3><p style="color:var(--ink-2)">Respuestas directas al inicio de cada página y datos estructurados (JSON-LD). Valídalo en el <a href="https://validator.schema.org/#url=https%3A%2F%2Fleonvelazquez.github.io%2F" style="text-decoration:underline" target="_blank" rel="noopener">validador de Schema.org</a>.</p></article>
<article class="gate-card" style="background:var(--surface-card);border:1px solid var(--border)"><span class="gate-num">04</span><h3 style="color:var(--ink)">Que confíen</h3><p style="color:var(--ink-2)">Casos con sitios en línea, precios publicados, autor identificado y fecha de actualización visible.</p></article></div>
<p style="margin-top:18px"><a class="btn btn-ink btn-sm" href="https://search.google.com/test/rich-results?url=https%3A%2F%2Fleonvelazquez.github.io%2F" target="_blank" rel="noopener">Probar con Google Rich Results Test</a> <a class="btn btn-paper btn-sm" href="/llms.txt">Ver llms.txt</a> <a class="btn btn-paper btn-sm" href="/sitemap.xml">Ver sitemap.xml</a></p></div></section>
<section class="section section-subtle"><div class="container"><div class="section-header"><div class="kicker">Glosario</div><h2>Las siglas, en español.</h2></div>{faq_html(faqs, False)}
<div class="callout" style="margin-top:20px"><strong>Mi método:</strong> uso IA para acelerar la base técnica, pero reviso personalmente seguridad, accesibilidad, rendimiento y reglas de negocio antes de publicar. Código generado sin revisión no sale a producción.</div></div></section>
{cta_band()}
"""
    layout("/ingenieria/", "Cómo construyo los sitios: AEO, datos estructurados y revisión humana | leonvelazquez",
           "Detalles técnicos verificables: robots.txt abierto a buscadores de IA, HTML estático, datos estructurados JSON-LD y revisión humana del código, explicados con un glosario en español.",
           body, crumbs=[("Cómo lo construyo", "/ingenieria/")], extra_ld=[faq_ld(faqs)], priority="0.5")


def contacto():
    body = crumbs_html([("Contacto", "/contacto/")]) + f"""
<section class="section section-paper"><div class="container contact-grid"><div>
<div class="kicker">Contacto</div><h1 style="font-family:var(--font-display);font-size:clamp(30px,4vw,44px);line-height:1.12;margin:0 0 14px">Cuéntame qué vendes y te respondo en menos de 24 horas hábiles.</h1>
<p style="color:var(--ink-2)">Sin formularios largos. Con lo que me cuentes te mando por escrito una recomendación y un rango de inversión.</p>
<div class="sla-box"><strong>Compromiso de respuesta: menos de 24 horas hábiles</strong><span>De lunes a viernes. Si escribes en fin de semana, respondo el siguiente día hábil.</span></div>
<div class="direct-channels"><a class="btn btn-paper" href="mailto:@@EMAIL@@">Escribir a @@EMAIL@@</a>{wa_button("btn btn-accent")}<a class="btn btn-ink" href="/dossier/">Resumen para compras o dirección</a></div></div>
{contact_form("contact-page-form")}</div></section>"""
    layout("/contacto/", "Contacto y cotización en 30 segundos | leonvelazquez",
           "Cotiza tu sitio web en 30 segundos. Respuesta por escrito en menos de 24 horas hábiles con una recomendación y un rango de inversión.",
           body, crumbs=[("Contacto", "/contacto/")], priority="0.7")


def dossier():
    body = crumbs_html([("Resumen para compras", "/dossier/")]) + f"""
<section class="section section-paper"><div class="container" style="max-width:900px"><div class="dossier-sheet">
<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px"><span class="chip chip-accent">Resumen para compras o dirección</span><span style="font-family:var(--font-mono);font-size:11px;text-transform:uppercase;color:var(--ink-3)">Actualizado: @@UPDATED@@</span></div>
<h1 style="font-family:var(--font-display);font-size:32px;line-height:1.15;margin:0 0 10px">leonvelazquez: sitios web que generan solicitudes de clientes</h1>
<p>Documento para compartir internamente con quien decide o aprueba. Imprímelo o guárdalo como PDF.</p>
<div class="dossier-meta-grid"><div class="dossier-meta-card"><span>Responsable</span><strong>León Velázquez</strong></div><div class="dossier-meta-card"><span>Respuesta</span><strong>Menos de 24 horas hábiles</strong></div><div class="dossier-meta-card"><span>Cobertura</span><strong>México, Latinoamérica y EE. UU.</strong></div></div>
<h2>1. Qué hago</h2><p>Diseño y programo sitios web para freelancers, solopreneurs y PyMEs que se encuentran en Google y en herramientas de IA (ChatGPT, Perplexity, Gemini) y convierten visitas en mensajes, cotizaciones o reservas.</p>
<h2>2. Dos casos en producción</h2><ul>
<li><strong>Supra Seguridad Industrial</strong> (León, Guanajuato): catálogo de 43 productos con reglas de compatibilidad, carga CSV y cotización en PDF con folio. <a href="@@SUPRA@@" style="text-decoration:underline">Ver sitio</a>.</li>
<li><strong>La Santa Sofía®</strong> (Akumal, Quintana Roo): sitio de una solopreneur con rutas separadas para huéspedes y organizadores, precios visibles y WhatsApp directo. <a href="@@SANTA@@" style="text-decoration:underline">Ver sitio</a>.</li></ul>
<h2>3. Precios</h2>
<div class="table-wrap"><table class="compare-table"><thead><tr><th>Modelo</th><th>MXN</th><th>USD</th><th>Qué incluye</th></tr></thead><tbody>
<tr><td>Start (mensual)</td><td>$1,999 al mes</td><td>$120 al mes</td><td>Sitio de hasta 5 secciones, hosting, seguridad y soporte</td></tr>
<tr><td>Pro (mensual)</td><td>$4,999 al mes</td><td>$299 al mes</td><td>Catálogo, cotizador o reservas, reporte mensual, mejoras</td></tr>
<tr><td>A la medida (único)</td><td>$60,000 a $220,000</td><td>$3,500 a $25,000</td><td>50% al inicio y 50% al entregar; código 100% del cliente</td></tr>
<tr><td>Retenedor</td><td>$8,000 a $25,000 al mes</td><td>$500 a $2,500 al mes</td><td>Mejoras continuas de visibilidad y conversión</td></tr></tbody></table></div>
<h2>4. Reglas de salida</h2><p>Dominio, textos y datos siempre son del cliente. Contrato de 12 meses y después mes a mes con 30 días de aviso. Opción de compra: {BUYOUT_Y1} mensualidades entre el mes 12 y el 23, {BUYOUT_Y2} desde el mes 24.</p>
<h2>5. Cómo se construye</h2><p>HTML estático y rápido, abierto a buscadores de IA, con datos estructurados. Uso inteligencia artificial para acelerar, y reviso personalmente seguridad, contenido y reglas de negocio antes de publicar. Más detalle en <a href="/ingenieria/" style="text-decoration:underline">Cómo lo construyo</a>.</p>
<h2>6. Contacto</h2><p>@@EMAIL@@ / <a href="/contacto/" style="text-decoration:underline">formulario de 30 segundos</a>. <button type="button" class="btn btn-accent btn-sm no-print" onclick="window.print()">Imprimir o guardar PDF</button></p>
</div></div></section>"""
    layout("/dossier/", "Resumen para compras y dirección | leonvelazquez",
           "Resumen imprimible de la oferta: qué se hace, casos, precios, reglas de salida y contacto, para compartir con quien aprueba la contratación.",
           body, crumbs=[("Resumen para compras", "/dossier/")], priority="0.5")


def not_found():
    html = f"""<!DOCTYPE html><html lang="es" data-theme="light"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>404: página no encontrada | {BRAND}</title><meta name="robots" content="noindex" /><link rel="icon" href="/favicon.ico" sizes="32x32" /><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" /><link rel="apple-touch-icon" href="/apple-touch-icon.png" /><link rel="stylesheet" href="/tokens.css" /><link rel="stylesheet" href="/styles.css" /></head>
<body><main class="container" style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:40px 24px"><article style="max-width:520px;width:100%;background:var(--surface-card);border:2px solid var(--border);box-shadow:var(--shadow-hard);padding:34px">
<div class="kicker">Error 404</div><h1 style="font-family:var(--font-display);font-size:34px;line-height:1.15;margin:0 0 12px">{SLOGAN}</h1>
<p style="color:var(--ink-2);margin:0 0 22px">Esta página no existe o cambió de lugar. Vuelve al inicio.</p><a href="/" class="btn btn-accent">Ir al inicio</a></article></main></body></html>"""
    (ROOT / "404.html").write_text(html, encoding="utf-8")


def seo_files():
    urls = "\n".join(f"  <url><loc>{SITE}{p}</loc><lastmod>{UPDATED_ISO}</lastmod><priority>{pr}</priority></url>" for p, pr in PAGES)
    (ROOT / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}\n</urlset>\n', encoding="utf-8")
    bots = ["*", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "Google-Extended", "Googlebot", "Bingbot", "ClaudeBot", "anthropic-ai"]
    robots = "# Acceso abierto para buscadores y asistentes de IA\n" + "\n".join(f"User-agent: {b}\nAllow: /\n" for b in bots) + f"\nSitemap: {SITE}/sitemap.xml\n"
    (ROOT / "robots.txt").write_text(robots, encoding="utf-8")
    llms = f"""# {BRAND}

> Web y estrategia digital para PyMEs de industria, servicios y hospitalidad, y para freelancers y solopreneurs en México y Latinoamérica. Aparecen en Google y en ChatGPT y reciben cotizaciones y reservas directas. Precios publicados desde MXN $1,999 al mes.

Responsable: León Velázquez. Contacto: {EMAIL}. Respuesta en menos de 24 horas hábiles. Actualizado: {UPDATED}.

## Páginas
- [Inicio]({SITE}/): qué hago y para quién.
- [Freelancers y solopreneurs]({SITE}/freelancers-y-solopreneurs/): sitio sencillo desde MXN $1,999 al mes.
- [Industria]({SITE}/industrial/): catálogo y cotizador técnico para fabricantes y distribuidores.
- [Hospitalidad y bienestar]({SITE}/hospitalidad/): reservas directas sin comisiones.
- [Precios]({SITE}/precios/): Start MXN $1,999/mes (USD $120), Pro MXN $4,999/mes (USD $299), a la medida MXN $60,000 a $220,000 (USD $3,500 a $25,000), retenedor MXN $8,000 a $25,000/mes, consultoría MXN $600 a $1,400/hora.
- [Casos]({SITE}/casos/): La Santa Sofía® (solopreneur, Akumal) y Supra Seguridad Industrial (PyME, León, Guanajuato).
- [Revisión gratuita: ¿te encuentra ChatGPT?]({SITE}/auditoria-ia/)
- [Cómo lo construyo]({SITE}/ingenieria/): detalles técnicos verificables.

## Reglas de salida (planes mensuales)
Dominio, textos y datos siempre del cliente. Contrato de 12 meses (el diseño inicial va incluido sin pago fuerte de entrada) y luego mes a mes con 30 días de aviso. Compra del sitio: {BUYOUT_Y1} mensualidades entre el mes 12 y el 23, {BUYOUT_Y2} desde el mes 24.
"""
    (ROOT / "llms.txt").write_text(llms, encoding="utf-8")


if __name__ == "__main__":
    for f in (home, solo, industrial, hospitalidad, precios, casos, caso_sofia, caso_supra, auditoria, ingenieria, contacto, dossier):
        f()
    not_found()
    seo_files()
    print("Páginas generadas:", len(PAGES))
