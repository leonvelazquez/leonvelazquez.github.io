#!/usr/bin/env python3
"""Generador del sitio leonvelazquez (HTML estático, una URL por intención de compra).
Uso: python3 _build/build.py   (desde la raíz del repositorio)
Para migrar a dominio propio: cambia SITE y EMAIL y vuelve a ejecutar.
"""
import json, pathlib, datetime

ROOT = pathlib.Path(__file__).resolve().parent.parent

# ---------------- CONFIGURACIÓN (edita aquí) ----------------
SITE = "https://leonvelazquez.github.io"
EMAIL = ""                             # correo del dominio propio (hola@tudominio.com). Vacío: no se muestra correo
CONTACTO_ARCO = f'<a href="mailto:{EMAIL}">{EMAIL}</a>' if EMAIL else 'por el <a href="/#cotizar">formulario de este sitio</a>'
WHATSAPP = ""                          # formato internacional sin + ni espacios, ej. 5214771234567
BRAND = "leonvelazquez"
SLOGAN = "Menos ruido, más señal."
UPDATED = "20 de diciembre de 2026"
UPDATED_ISO = "2026-12-20"
SUPRA = "https://supra.shoes/"
SANTA = "https://lasantasofia.com/"
W3F_KEY = "8c9afc20-8d76-4a06-8026-a98e1b7faf81"          # Access key gratis de web3forms.com. Si está vacío, el formulario abre correo/WhatsApp.
GA4_ID = ""           # ID de medición Google Analytics 4 (ej. G-XXXXXXXXXX)
CLARITY_ID = ""       # ID de proyecto Microsoft Clarity (ej. abc123xyz)
GSC_VERIFICATION = "" # Token content de meta google-site-verification (opcional)
TESTIMONIALS = {}    # {"sofia": ("Texto", "Nombre, rol, ciudad"), "supra": ("Texto", "Nombre, rol, ciudad")}
BUYOUT_Y1 = 3        # mensualidades para comprar el sitio entre el mes 12 y el 23 (PROPUESTA: confirmar)
BUYOUT_Y2 = 1        # mensualidades para comprar el sitio desde el mes 24 (PROPUESTA: confirmar)
START_BUY1, PRO_BUY1 = f"MXN ${1999*BUYOUT_Y1:,}", f"MXN ${4999*BUYOUT_Y1:,}"
START_BUY2, PRO_BUY2 = f"MXN ${1999*BUYOUT_Y2:,}", f"MXN ${4999*BUYOUT_Y2:,}"
if W3F_KEY:
    SEND_LABEL = "Enviar mi mensaje"
    FORM_NOTE = "Llega directo a mi correo sin salir de esta página. Uso tus datos solo para responderte."
elif WHATSAPP:
    SEND_LABEL = "Enviar por WhatsApp"
    FORM_NOTE = "Se abre WhatsApp con tu mensaje ya escrito. Uso tus datos solo para responderte."
else:
    SEND_LABEL = "Enviar mi mensaje"
    FORM_NOTE = "Formulario en preparación: todavía no envía."
FONTS = "https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=Hanken+Grotesk:wght@400;700;800&display=swap"
FONT_HOME = '<link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap" />'
FONT_LINKS = FONT_HOME


def art(name, cls):
    """Piezas hechas a mano por Mirtha: aparecen solo si el archivo existe en assets/mirtha/."""
    for ext in ("svg", "webp", "png"):
        if (ROOT / "assets" / "mirtha" / f"{name}.{ext}").exists():
            return f'<img class="{cls}" src="/assets/mirtha/{name}.{ext}" alt="" aria-hidden="true" />'
    return ""


def testimonial(key):
    t = TESTIMONIALS.get(key)
    if not t:
        return ""
    return f'<blockquote class="testimonial"><p>“{t[0]}”</p><cite>{t[1]}</cite></blockquote>'
# ------------------------------------------------------------

PAGES = []  # (path, priority)


def wa_button(cls="btn btn-accent", location="general"):
    if not WHATSAPP:
        return ""
    return f'<a class="{cls}" href="https://wa.me/{WHATSAPP}?text=Hola%20Le%C3%B3n%2C%20quiero%20cotizar%20un%20sitio%20web" target="_blank" rel="noopener" data-track="whatsapp" data-track-location="{location}">Escribir por WhatsApp</a>'


def analytics_head():
    parts = []
    if GSC_VERIFICATION:
        parts.append(f'<meta name="google-site-verification" content="{GSC_VERIFICATION}" />')
    if GA4_ID:
        parts.append(
            f'<script async src="https://www.googletagmanager.com/gtag/js?id={GA4_ID}"></script>\n'
            f'<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}'
            f'gtag("js",new Date());gtag("config","{GA4_ID}");</script>'
        )
    if CLARITY_ID:
        parts.append(
            f'<script>(function(c,l,a,r,i,t,y){{c[a]=c[a]||function(){{(c[a].q=c[a].q||[]).push(arguments)}};'
            f't=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;'
            f'y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);}})'
            f'(window,document,"clarity","script","{CLARITY_ID}");</script>'
        )
    return "\n".join(parts)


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
         "url": SITE + "/", **({"email": EMAIL} if EMAIL else {}), "image": SITE + "/assets/leon-velazquez.jpg", "slogan": SLOGAN,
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
    graph.append({"@type": "WebPage", "@id": SITE + path + "#page", "url": SITE + path, "name": title,
                  "inLanguage": "es-MX", "dateModified": UPDATED_ISO, "author": {"@type": "Person", "name": "León Velázquez"}})
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
    url = SITE + path
    nav = [("/#incluye", "Qué incluye"), ("/#casos", "Casos"), ("/#precios", "Precios")]
    nav_html = "".join(f'<a href="{h}">{t}</a>' for h, t in nav)
    mail = f'<a href="mailto:{EMAIL}">{EMAIL}</a>' if EMAIL else ""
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
<link rel="icon" href="/favicon.ico?v=25" sizes="32x32" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=25" />
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png?v=25" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=25" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=25" />
<meta property="og:type" content="website" />
<meta property="og:url" content="{url}" />
<meta property="og:title" content="{title}" />
<meta property="og:description" content="{desc}" />
<meta property="og:image" content="{SITE}/assets/og.jpg" />
<meta name="twitter:card" content="summary_large_image" />
<meta property="og:locale" content="es_MX" />
{FONT_HOME}
<link rel="stylesheet" href="/styles.css?v=25" />
<noscript><style>@media (max-width:960px){{.header-inner{{flex-wrap:wrap;padding-top:8px;padding-bottom:8px}}.nav-links{{display:flex!important;position:static!important;flex-direction:row!important;flex-wrap:wrap;gap:0 14px!important;border:0!important;padding:0!important;width:100%}}.nav-links a{{min-height:40px}}.mobile-menu-btn{{display:none!important}}}}</style></noscript>
<script type="application/ld+json">{ld}</script>
<script>window.SITE_CFG={json.dumps({"email": EMAIL, "wa": WHATSAPP, "w3f": W3F_KEY})};</script>
{analytics_head()}
</head>
<body class="{page_class}">
<header class="site-header"><div class="container header-inner">
<a href="/" class="brand-logo" aria-label="{BRAND}, inicio"><span class="brand-wordmark">{BRAND}</span></a>
<nav class="nav-links" id="primary-nav" aria-label="Navegación principal">{nav_html}<a href="/#cotizar" class="btn btn-accent btn-sm nav-cta">Cotizar ahora</a></nav>
<button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Abrir menú" aria-expanded="false"><span aria-hidden="true">///</span></button>
</div></header>
<main>
{body}
</main>
<footer class="site-footer v2-footer"><div class="container">
<div class="v2-footer-row"><div><span class="brand-wordmark">{BRAND}</span><p>{SLOGAN}</p></div>
<nav aria-label="Pie de página">{mail}<a href="/precios/">Precios</a><a href="/auditoria-ia/">Auditoría IA</a><a href="/precios/#salida">Reglas de salida</a><a href="/privacidad/">Aviso de privacidad</a></nav></div>
<div class="footer-bottom"><span>© 2026 León Velázquez</span><span>Actualizado: <time datetime="{UPDATED_ISO}">{UPDATED}</time></span></div>
</div></footer>
<script src="/app.js?v=24" defer></script>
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
    wa = wa_button("btn btn-paper v2-wa", location=fid)
    return f"""<form class="contact-card" id="{fid}" data-form="contact" novalidate>
<div class="field"><label for="{fid}-name">Nombre y negocio</label><input type="text" id="{fid}-name" name="name" autocomplete="name" placeholder="Ana Torres, Estudio Ana" aria-describedby="{fid}-name-err" required /><p class="field-error" id="{fid}-name-err" role="alert"></p></div>
<div class="field"><label for="{fid}-contact">Tu WhatsApp o correo</label><input type="text" id="{fid}-contact" name="contact" autocomplete="email" autocapitalize="off" placeholder="477 123 4567 o ana@estudio.mx" aria-describedby="{fid}-contact-err" required /><p class="field-error" id="{fid}-contact-err" role="alert"></p></div>
<div class="field"><label for="{fid}-type">Tipo de negocio</label><select id="{fid}-type" name="type">
<option>Servicios o comercio</option><option>Industria o B2B</option><option>Hospitalidad o bienestar</option><option>Independiente</option></select></div>
<div class="field"><label for="{fid}-goal">Qué quieres lograr, o qué página tienes hoy <span class="label-opt">(opcional)</span></label><textarea id="{fid}-goal" name="goal" rows="2"></textarea></div>
<input type="checkbox" name="botcheck" class="sr-only" tabindex="-1" autocomplete="off" aria-hidden="true" /><button type="submit" class="btn btn-accent btn-lg" style="width:100%">{SEND_LABEL}</button>
<p class="form-note">{FORM_NOTE} <a href="/privacidad/">Aviso de privacidad</a>.</p>
<div class="form-feedback" role="status" aria-live="polite"></div>
{wa}
</form>"""


def cta_band(text="¿Quieres que te diga en 24 horas qué te conviene?"):
    return f"""<section class="section section-ink"><div class="container" style="display:flex;gap:20px;align-items:center;justify-content:space-between;flex-wrap:wrap">
<h2 style="font-weight:400;margin:0;font-size:clamp(22px,3vw,30px);max-width:640px">{text}</h2>
<div class="hero-ctas" style="margin:0"><a class="btn btn-accent btn-lg" href="/#cotizar">Cotizar mi sitio</a><a class="btn btn-paper btn-lg" href="/auditoria-ia/">Revisar si ChatGPT me encuentra</a></div></div></section>"""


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
<ul class="check-list"><li>Diseñado según tus reglas de negocio.</li><li>Conexión con sistemas que ya usas.</li><li>Capacitación a tu equipo.</li><li>El código es 100% tuyo desde el lanzamiento.</li><li>Opción de sumar <strong>Dirección Creativa e Ilustración hecha a mano por Mirtha de la Garza</strong> (creadora de <a href="https://www.instagram.com/quieroposh/" target="_blank" rel="noopener">Quiero Posh ↗</a>: inversión superior, cupo limitado).</li></ul></div>
<div><p class="ownership-note">Hosting y mantenimiento se cotizan aparte.</p><a class="btn btn-ink" style="width:100%" href="/contacto/">Pedir alcance</a></div></article>
</div>"""


# ====================== PÁGINAS ======================
def lead_form():
    return f"""<form class="contact-card h-form" id="home-form" data-form="lead" method="POST" action="https://api.web3forms.com/submit">
<input type="hidden" name="access_key" value="{W3F_KEY}" />
<input type="hidden" name="subject" value="Cotización desde leonvelazquez.github.io" />
<input type="hidden" name="from_name" value="Sitio web leonvelazquez" />
<input type="hidden" name="redirect" value="{SITE}/gracias/" />
<div class="field"><label for="home-form-name">Nombre</label><input type="text" id="home-form-name" name="name" autocomplete="name" placeholder="Ana Torres" aria-describedby="home-form-name-err" required minlength="2" /><p class="field-error" id="home-form-name-err" role="alert"></p></div>
<div class="field"><label for="home-form-email">Correo</label><input type="email" id="home-form-email" name="email" autocomplete="email" inputmode="email" autocapitalize="off" placeholder="ana@estudio.mx" aria-describedby="home-form-email-err" required /><p class="field-error" id="home-form-email-err" role="alert"></p></div>
<div class="field"><label for="home-form-message">¿Qué vendes y qué quieres lograr?</label><textarea id="home-form-message" name="message" rows="4" placeholder="Tengo un estudio de yoga y quiero que me reserven en línea." aria-describedby="home-form-message-err" required minlength="5"></textarea><p class="field-error" id="home-form-message-err" role="alert"></p></div>
<input type="checkbox" name="botcheck" class="sr-only" tabindex="-1" autocomplete="off" aria-hidden="true" />
<button type="submit" class="b-pill b-submit">Enviar mi mensaje</button>
<p class="form-note">Te respondo por escrito en menos de 24 horas hábiles. Uso tus datos solo para responderte. <a href="/privacidad/">Aviso de privacidad</a>.</p>
<div class="form-feedback" role="status" aria-live="polite"></div>
{wa_button("btn btn-paper v2-wa", "home-form")}
</form>"""


def home():
    faqs = [
        ("¿Cuánto cuesta un sitio web para mi negocio?", "Desde MXN $1,999 al mes con el plan Start, o MXN $4,999 al mes con el plan Pro si necesitas catálogo, cotizador o reservas. Si prefieres pagar una sola vez y quedarte con el código, un proyecto a la medida va de MXN $60,000 a MXN $220,000."),
        ("¿Qué incluye la mensualidad?", "Diseño adaptado a tu negocio, hosting, certificado SSL, respaldos, soporte, ajustes cada mes, SEO local y la configuración que permite a buscadores y asistentes de IA leerte. Gestiono tu dominio, que queda a tu nombre; la anualidad del registro se paga aparte."),
        ("¿Qué significa aparecer en ChatGPT?", "Que cuando alguien le pregunte quién ofrece tu servicio, pueda leer tu sitio y citarte. Preparo el sitio para eso, igual que para Google. Nadie puede garantizar que un asistente te mencione; lo que sí controlo es que pueda leerte y entenderte."),
        ("¿Y si quiero cancelar?", f"Tu dominio, textos y datos son tuyos. El contrato inicial es de 12 meses; después cancelas con 30 días de aviso o compras el sitio completo: {BUYOUT_Y1} mensualidades entre el mes 12 y el 23, {BUYOUT_Y2} desde el mes 24."),
        ("¿En cuánto tiempo queda listo?", "Depende del contenido y del alcance. Te doy la fecha por escrito junto con la cotización, que llega en menos de 24 horas hábiles."),
        ("¿Para quién es?", "Para PyMEs y negocios locales de servicios, comercio, industria, hospitalidad y bienestar, y para quienes trabajan por su cuenta."),
        ("¿Cuándo conviene sumar la dirección creativa y el toque humano de Mirtha de la Garza?", "Los planes mensuales resuelven toda la operación digital y la estrategia de tu negocio. Cuando tu marca busca además dirección creativa, identidad visual de autor e ilustración hecha a mano (un toque humano irreplicable por IA), sumamos el trabajo de Mirtha de la Garza, creadora de Quiero Posh (https://www.instagram.com/quieroposh/), como proyecto a medida con mayor inversión y cupo limitado."),
    ]
    incluye = [
        ("Diseño a tu medida", "Un sitio que refleja tu negocio, pensado para el pulgar y ligero para que cargue rápido."),
        ("Hosting, SSL y respaldos", "Tu sitio siempre en línea y seguro, sin que tengas que contratar ni vigilar nada técnico."),
        ("Google y asistentes de IA", "SEO local, Google Business y datos estructurados para que Google, ChatGPT y Perplexity puedan leerte y citarte."),
        ("WhatsApp y formulario", "Botón directo a tu WhatsApp y un formulario corto que te llega a tu correo."),
        ("Soporte y ajustes cada mes", "Cambios de texto, fotos y precios incluidos. Escribes y lo resuelvo."),
        ("Dominio a tu nombre", "Yo lo gestiono, pero queda registrado a tu nombre desde el primer día."),
    ]
    inc_html = "".join(f'<li><h3>{t}</h3><p>{d}</p></li>' for t, d in incluye)
    def tile(img, w, h, alt, name, result, ext, case, first=False):
        pri = ' fetchpriority="high"' if first else ' loading="lazy"'
        ext_a = f'<a class="b-cap-ext" href="{ext}" target="_blank" rel="noopener">Sitio ↗</a>' if ext else ""
        return f'''<li class="b-tile"><a class="b-img" href="{case}" aria-label="{name}"><img src="{img}" width="{w}" height="{h}" alt="{alt}"{pri} /></a>
<div class="b-cap"><div class="b-cap-top"><a class="b-cap-title" href="{case}">{name}</a>{ext_a}</div><p class="b-cap-sub">{result}</p></div></li>'''
    tiles = "\n".join([
        tile("/assets/sofia-escritorio.webp", 960, 600, "Portada de lasantasofia.com", "Santa Sofía®", "Akumal · Reservas directas por WhatsApp sin comisiones.", "@@SANTA@@", "/casos/la-santa-sofia/", True),
        tile("/assets/supra-escritorio.webp", 960, 600, "Sitio de Supra Seguridad Industrial", "Supra Seguridad Industrial", "León · Catálogo B2B con reglas técnicas y cotizador.", "@@SUPRA@@", "/casos/supra-seguridad-industrial/"),
        tile("/assets/sbnl-escritorio.webp", 1200, 750, "Sitio y juego de SBNL × Little Miss Tic Tac", "SBNL × Little Miss Tic Tac", "Nuevo León · Sitio web y juego interactivo para comunidad.", "https://ellaspatinan.mx/", "/casos/sbnl/"),
    ])
    rows_inc = "".join(f'<li><h3>{t}</h3><p>{d}</p></li>' for t, d in incluye)
    body = f"""
<section class="b-intro"><div class="b-intro-grid">
<h1>Sitios web que te consiguen clientes en Google y ChatGPT.</h1>
<div class="b-intro-side">
<p>Diseño, publico y mantengo toda la solución digital y estrategia de tu negocio, con opción de dirección creativa de autor.</p>
<div class="b-intro-cta"><a class="b-pill b-pill-solid" href="#cotizar">Cotizar mi sitio</a><span class="b-intro-meta">Desde MXN $1,999/mes · Respuesta &lt; 24 h</span></div>
</div></div></section>

<section class="b-grid" id="casos" aria-label="Sitios en línea hoy"><ul>
{tiles}
</ul></section>

<section class="b-sec" id="incluye"><h2>Qué incluye</h2>
<ul class="b-rows">{rows_inc}</ul></section>

<section class="b-sec" id="precios"><h2>Precios</h2>
<ul class="b-rows b-prices">
<li><h3>Start</h3><p><strong>MXN $1,999 al mes.</strong> Sitio de hasta 5 secciones, WhatsApp y formulario. Contrato inicial de 12 meses, sin pago fuerte de entrada.</p></li>
<li><h3>Pro</h3><p><strong>MXN $4,999 al mes.</strong> Catálogo, cotizador o reservas, y reporte mensual. Hosting, SSL, respaldos, soporte y SEO local incluidos en ambos planes.</p></li>
<li><h3>Proyecto único</h3><p><strong>Desde MXN $60,000, hasta $220,000.</strong> 50% al inicio y 50% al entregar. El código es tuyo desde el día uno; hosting y mantenimiento se cotizan aparte. Opción de sumar <strong>Dirección Creativa e Ilustración hecha a mano por Mirtha de la Garza</strong> (creadora de <a href="https://www.instagram.com/quieroposh/" target="_blank" rel="noopener">Quiero Posh ↗</a>: identidad visual de autor y toque humano irreplicable por IA, con inversión superior y cupo limitado).</p></li>
</ul>
<h2 id="salida" class="b-h2-sub">Reglas de salida: nadie queda atrapado</h2>
<ul class="b-rows">
<li><h3>Tu dominio</h3><p>Siempre es tuyo. Se registra a tu nombre desde el primer día.</p></li>
<li><h3>Tus datos</h3><p>Tus textos, fotos y datos son tuyos. Si cancelas, te los entrego en un archivo.</p></li>
<li><h3>Por qué 12 meses</h3><p>El diseño y la programación inicial van incluidos sin un pago fuerte de entrada; el primer año los recupera. Después cancelas cuando quieras con 30 días de aviso, mes a mes.</p></li>
<li><h3>Comprar tu sitio</h3><p>Entre el mes 12 y el 23 cuesta {BUYOUT_Y1} mensualidades (Start: {START_BUY1}; Pro: {PRO_BUY1}). Desde el mes 24 cuesta {BUYOUT_Y2} mensualidad (Start: {START_BUY2}; Pro: {PRO_BUY2}). Te lo llevas completo y lo alojas donde quieras.</p></li>
</ul>
<p class="b-small"><a href="/precios/">Ver todos los planes</a></p></section>

<section class="b-sec" id="preguntas"><h2>Preguntas frecuentes</h2>
{faq_html(faqs)}
<p class="b-small">Precios y reglas actualizados el <time datetime="{UPDATED_ISO}">{UPDATED}</time>.</p></section>

<section class="b-sec" id="cotizar"><h2>Contacto</h2>
<div class="b-contact"><div><p class="b-claim">Cuéntame qué vendes y te respondo por escrito en menos de 24 h hábiles.</p>
<figure class="b-founder"><button type="button" class="b-photo-btn" data-lightbox="/assets/leon-velazquez.jpg?v=24" data-alt="León Velázquez" aria-label="Ampliar foto de León Velázquez"><img src="/assets/leon-velazquez.jpg?v=24" width="960" height="640" loading="lazy" alt="León Velázquez" /><span class="b-photo-hint" aria-hidden="true">+ Ampliar</span></button><figcaption>Estrategia digital y desarrollo web con León Velázquez. Para proyectos de autor, sumamos la dirección creativa y el trazo hecho a mano de <strong>Mirtha de la Garza</strong> (<a href="https://www.instagram.com/quieroposh/" target="_blank" rel="noopener">Quiero Posh ↗</a>).</figcaption></figure></div>
{lead_form()}
</div></section>
"""
    layout("/", "Sitios web para PyMEs que se encuentran en Google y ChatGPT | leonvelazquez",
           "Diseño, publicación y mantenimiento de tu sitio web, conectado a WhatsApp y Google Business. Desde MXN $1,999 al mes, con precios y reglas de salida a la vista.",
           body, extra_ld=[faq_ld(faqs)], priority="1.0", page_class="home")


def gracias():
    body = f"""<section class="h-section"><div class="container h-thanks">
<h1 class="h-h2">Listo, recibí tu mensaje.</h1>
<p class="h-lead">Te respondo por escrito en menos de 24 horas hábiles, al correo que dejaste.</p>
<p><a class="btn btn-accent" href="/">Volver al inicio</a> <a class="h-link" href="/precios/">Ver precios</a></p>
</div></section>"""
    layout("/gracias/", "Mensaje recibido | leonvelazquez", "Recibí tu mensaje y te respondo en menos de 24 horas hábiles.", body)
    PAGES.pop()
    p = ROOT / "gracias" / "index.html"
    p.write_text(p.read_text(encoding="utf-8").replace('content="index, follow, max-image-preview:large"', 'content="noindex, follow"'), encoding="utf-8")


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
<div class="section-header"><div class="kicker">02 / Ejemplo real</div><h2>Santa Sofía®: una persona, un sitio que vende por ella.</h2>
<p>Sofía guía ceremonias y yoga privado en Akumal y en la Riviera Maya. Su sitio separa a quienes buscan una sesión para pareja o villa de quienes organizan eventos o retiros, muestra precios claros, con clases desde $20 USD, y le lleva los mensajes directo a WhatsApp.</p></div>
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
<div class="callout"><strong>Ejemplo real:</strong> Supra Seguridad Industrial, en León, Guanajuato: catálogo, comparador y cotización formal. <a href="/casos/supra-seguridad-industrial/" style="text-decoration:underline">Lee el caso completo</a>.</div>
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
        ("¿Sirve para un negocio de una sola persona?", "Sí. Santa Sofía® es un ejemplo: una guía que atiende parejas, villas y retiros desde un solo sitio."),
    ]
    body = crumbs_html([("Hospitalidad y bienestar", "/hospitalidad/")]) + page_hero(
        "Para hoteles boutique, venues, retiros y bienestar", "Sitio web para hospitalidad y bienestar: más reservas directas, sin comisiones.",
        "Si ofreces estancias, ceremonias, retiros o experiencias, tu sitio puede recibir reservas y consultas directas de dos tipos de cliente: personas que quieren la experiencia y organizadores que arman eventos. Cada uno ve su camino, sus precios y un botón para escribirte.",
        '<a class="btn btn-accent btn-lg" href="/contacto/">Cotizar en 30 segundos</a><a class="btn btn-paper btn-lg" href="/casos/la-santa-sofia/">Ver caso Santa Sofía®</a>') + f"""
<section class="section section-paper"><div class="container">
<div class="section-header"><div class="kicker">01 / Qué incluye</div><h2>¿Qué debe tener el sitio de un negocio de hospitalidad?</h2></div>
<div class="packs-grid"><article class="pack-card"><div><h3>Dos caminos claros</h3><ul class="check-list"><li>Una ruta para huéspedes y parejas.</li><li>Otra para organizadores, retiros y villas.</li><li>Resumen descargable para quien decide en equipo.</li></ul></div></article>
<article class="pack-card"><div><h3>Confianza desde la primera pantalla</h3><ul class="check-list"><li>Precios visibles y política clara (por ejemplo, cambios por clima sin penalización).</li><li>Fotos, audio y video reales, sin sobreedición.</li><li>Formulario de 30 segundos y WhatsApp directo.</li></ul></div></article></div>
<div class="callout"><strong>Ejemplo real:</strong> Santa Sofía®, en Akumal, Quintana Roo. <a href="/casos/la-santa-sofia/" style="text-decoration:underline">Lee el caso completo</a>.</div>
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
<tr><td>Pago inicial</td><td data-label="Start">Bajo</td><td data-label="Pro">Bajo</td><td data-label="A la medida">50% al inicio, 50% al entregar</td></tr>
<tr><td>Hosting, seguridad y soporte</td><td data-label="Start">Incluidos</td><td data-label="Pro">Incluidos</td><td data-label="A la medida">Se cotizan aparte</td></tr>
<tr><td>Quién es dueño del código</td><td data-label="Start">Licencia mientras pagas; opción de compra desde el mes 12</td><td data-label="Pro">Igual que Start</td><td data-label="A la medida">Tú, desde el lanzamiento</td></tr>
<tr><td>Dominio, textos y datos</td><td data-label="Start">Tuyos siempre</td><td data-label="Pro">Tuyos siempre</td><td data-label="A la medida">Tuyos siempre</td></tr>
<tr><td>Catálogo, cotizador o reservas</td><td data-label="Start">Formulario y WhatsApp</td><td data-label="Pro">Sí</td><td data-label="A la medida">Con reglas propias y conexión a tus sistemas</td></tr></tbody></table></div></div></section>
<section class="section section-paper"><div class="container"><div class="section-header"><div class="kicker">Preguntas</div><h2>Dudas sobre precios.</h2></div>{faq_html(FAQ_PRICING)}</div></section>
<div class="container"><p><a href="/dossier/">Resumen de una hoja para compras o dirección</a></p></div>
{cta_band("¿No sabes cuál plan te conviene? Cuéntame y te recomiendo uno.")}
"""
    layout("/precios/", "Precios de sitio web para PyMEs y solopreneurs: desde MXN $1,999 al mes | leonvelazquez",
           "Precios publicados de sitios web: Start MXN $1,999 al mes, Pro MXN $4,999 al mes y proyecto a la medida desde MXN $60,000. Con reglas de salida claras.",
           body, crumbs=[("Precios", "/precios/")], extra_ld=products + [faq_ld(FAQ_PRICING)])


def casos():
    body = crumbs_html([("Casos", "/casos/")]) + page_hero(
        "Casos reales", "Casos de estudio: tres proyectos en línea que resuelven un problema real.",
        "Aquí explico qué problema tenía cada proyecto, qué construí y qué señales de confianza incluye. Todos están en línea y los puedes probar.") + """
<section class="section section-paper"><div class="container"><div class="b-grid" style="padding:0"><ul>
<li class="b-tile"><a class="b-img" href="/casos/la-santa-sofia/" aria-label="Santa Sofía®"><img src="/assets/sofia-escritorio.webp" width="960" height="600" alt="Portada de lasantasofia.com" fetchpriority="high" /></a>
<div class="b-cap"><div class="b-cap-top"><a class="b-cap-title" href="/casos/la-santa-sofia/">Santa Sofía®</a><a class="b-cap-ext" href="@@SANTA@@" target="_blank" rel="noopener">Sitio ↗</a></div><p class="b-cap-sub">Akumal · Reservas directas por WhatsApp sin comisiones.</p></div></li>
<li class="b-tile"><a class="b-img" href="/casos/supra-seguridad-industrial/" aria-label="Supra Seguridad Industrial"><img src="/assets/supra-escritorio.webp" width="960" height="600" alt="Sitio de Supra Seguridad Industrial" loading="lazy" /></a>
<div class="b-cap"><div class="b-cap-top"><a class="b-cap-title" href="/casos/supra-seguridad-industrial/">Supra Seguridad Industrial</a><a class="b-cap-ext" href="@@SUPRA@@" target="_blank" rel="noopener">Sitio ↗</a></div><p class="b-cap-sub">León · Catálogo B2B con reglas técnicas y cotizador.</p></div></li>
<li class="b-tile"><a class="b-img" href="/casos/sbnl/" aria-label="SBNL × Little Miss Tic Tac"><img src="/assets/sbnl-escritorio.webp" width="1200" height="750" alt="Sitio y juego de SBNL × Little Miss Tic Tac" loading="lazy" /></a>
<div class="b-cap"><div class="b-cap-top"><a class="b-cap-title" href="/casos/sbnl/">SBNL × Little Miss Tic Tac</a><a class="b-cap-ext" href="https://ellaspatinan.mx/" target="_blank" rel="noopener">Sitio ↗</a></div><p class="b-cap-sub">Nuevo León · Sitio web y juego interactivo para comunidad.</p></div></li>
</ul></div></div></section>""" + cta_band()
    layout("/casos/", "Casos de estudio de sitios web para PyMEs y proyectos | leonvelazquez",
           "Tres proyectos reales en línea: Santa Sofía® (Akumal), Supra Seguridad Industrial (León) y SBNL × Little Miss Tic Tac (Nuevo León).",
           body, crumbs=[("Casos", "/casos/")])


RESULT_NOTE = """<div class="callout"><strong>Sobre los resultados de negocio:</strong> todavía no publico cifras de ventas de este caso. Prefiero mostrarlas solo cuando el cliente las autoriza y se pueden verificar, en lugar de inventar porcentajes. Lo que sí puedes comprobar hoy es que el sitio está en línea y que cada elemento descrito arriba funciona.</div>"""


def caso_sofia():
    body = crumbs_html([("Casos", "/casos/"), ("Santa Sofía®", "/casos/la-santa-sofia/")]) + page_hero(
        "Caso / Solopreneur de bienestar", "Caso Santa Sofía®: un sitio que atiende parejas y organizadores de eventos por una sola persona.",
        "Santa Sofía® es un servicio de ceremonias mayas, yoga privado y retiros en Akumal y el corredor Cancún-Tulum, guiado por una sola persona. Su sitio separa a quienes buscan una experiencia de quienes organizan eventos, publica precios claros y lleva cada consulta a WhatsApp.",
        f'<a class="btn btn-accent btn-lg" href="@@SANTA@@" target="_blank" rel="noopener">Visitar lasantasofia.com</a><a class="btn btn-paper btn-lg" href="/freelancers-y-solopreneurs/">Quiero algo así</a>') + f"""
<section class="section section-paper"><div class="container">
<div class="case-media-single"><figure class="case-media-item"><img src="/assets/sofia-escritorio.webp" width="960" height="600" alt="Vista de escritorio de lasantasofia.com" fetchpriority="high" /><figcaption>Portada de lasantasofia.com en escritorio.</figcaption></figure></div>
<div class="case-card"><div class="case-body">
<div class="case-col"><h4>01 / El problema</h4><p>Una sola persona recibía mensajes de dos públicos muy distintos: parejas que querían una sesión privada y organizadores de bodas o retiros. Mezclarlos confundía a ambos y repetía las mismas preguntas antes de reservar.</p></div>
<div class="case-col"><h4>02 / Qué se construyó</h4><ul class="case-specs"><li><strong>Dos caminos:</strong> uno para parejas y huéspedes de villa, otro para organizadores, retiros y villas.</li><li><strong>Resumen operativo</strong> para que un organizador lo comparta con su equipo.</li><li><strong>Audio y video reales</strong>, sin sobreedición.</li></ul></div>
<div class="case-col"><h4>03 / Señales de confianza</h4><ul class="case-specs"><li>Precios visibles: clases desde $20 USD y ceremonias desde $400 USD.</li><li>Política de cambio por clima sin penalización.</li><li>Más de 30 años de trayectoria en yoga y 18 años en Hotel Las Casitas Akumal.</li><li>Formulario de 30 segundos, WhatsApp directo y respuesta en menos de 24 horas.</li></ul></div>
</div></div>
{testimonial('sofia')}<div style="margin-top:24px">{RESULT_NOTE}</div>
<p style="margin-top:20px;color:var(--ink-2)">Este caso es el ejemplo de lo que puedo hacer para un solopreneur. <a href="/freelancers-y-solopreneurs/" style="text-decoration:underline">Conoce el plan para freelancers y solopreneurs</a>.</p></div></section>{cta_band()}
"""
    layout("/casos/la-santa-sofia/", "Caso Santa Sofía®: sitio web para una solopreneur de bienestar | leonvelazquez",
           "Cómo un sitio web separa a parejas y organizadores de eventos, publica precios claros y lleva cada consulta a WhatsApp para una guía de bienestar en Akumal.",
           body, crumbs=[("Casos", "/casos/"), ("Santa Sofía®", "/casos/la-santa-sofia/")])


def caso_supra():
    body = crumbs_html([("Casos", "/casos/"), ("Supra Seguridad Industrial", "/casos/supra-seguridad-industrial/")]) + page_hero(
        "Caso / PyME industrial", "Caso Supra Seguridad Industrial: de catálogo a cotizador técnico para compradores B2B.",
        "Supra Seguridad Industrial S.A. de C.V. fabrica calzado de seguridad en León, Guanajuato (marcas Workmastin y Borsoni). Su sitio permite buscar, comparar y pedir una cotización técnica formal con folio.",
        '<a class="btn btn-accent btn-lg" href="@@SUPRA@@" target="_blank" rel="noopener">Visitar el sitio de Supra</a><a class="btn btn-paper btn-lg" href="/industrial/">Quiero algo así</a>') + f"""
<section class="section section-paper"><div class="container">
<div class="case-media-single"><figure class="case-media-item"><img src="/assets/supra-escritorio.webp" width="960" height="600" alt="Vista de escritorio de supra.shoes" fetchpriority="high" /><figcaption>Catálogo técnico de Supra Seguridad Industrial en escritorio.</figcaption></figure></div>
<div class="case-card"><div class="case-body">
<div class="case-col"><h4>01 / El problema</h4><p>Cotizar calzado con requisitos técnicos estrictos (protección dieléctrica, antiestática, casco y suela) por correo o teléfono generaba errores de especificación y ciclos de compra lentos para gerentes de seguridad y compras.</p></div>
<div class="case-col"><h4>02 / Qué se construyó</h4><ul class="case-specs"><li><strong>Catálogo de 47 modelos certificados NOM-113</strong> (14 en stock y 33 sobre pedido) y 3 accesorios, con fichas en PDF.</li><li><strong>Comparador</strong> de hasta 3 modelos y filtros por protección, tipo y marca.</li><li><strong>Solicitud de cotización formal</strong> con folio, y vía rápida por WhatsApp.</li></ul></div>
<div class="case-col"><h4>03 / Señales de confianza</h4><ul class="case-specs"><li>NOM-113-STPS-2009 (NYCE) a la vista.</li><li>ISO 9001:2015 con número de certificado.</li><li>Pruebas en planta.</li></ul></div>
</div></div>
{testimonial('supra')}<div style="margin-top:24px">{RESULT_NOTE}</div></div></section>{cta_band()}
"""
    layout("/casos/supra-seguridad-industrial/", "Caso Supra Seguridad Industrial: catálogo técnico que cotiza | leonvelazquez",
           "Cómo un catálogo de calzado de seguridad se convirtió en cotizador técnico B2B con comparador y solicitud con folio, para una PyME de León, Guanajuato.",
           body, crumbs=[("Casos", "/casos/"), ("Supra Seguridad Industrial", "/casos/supra-seguridad-industrial/")])


def caso_sbnl():
    body = crumbs_html([("Casos", "/casos/"), ("SBNL × Little Miss Tic Tac", "/casos/sbnl/")]) + page_hero(
        "Caso / Sitio y juego interactivo", "Caso SBNL × Little Miss Tic Tac: un sitio y juego web hechos para una comunidad real.",
        "Proyecto para la comunidad de niñas que patinan en Nuevo León (ellaspatinan.mx). Combina una portada clara y de alto impacto visual con un juego interactivo ligero que corre directo en el navegador del celular, sin descargas ni registros.",
        '<a class="btn btn-accent btn-lg" href="https://ellaspatinan.mx/" target="_blank" rel="noopener">Visitar ellaspatinan.mx</a><a class="btn btn-paper btn-lg" href="/contacto/">Quiero algo así</a>') + f"""
<section class="section section-paper"><div class="container">
<div class="case-media-grid">
<figure class="case-media-item"><img src="/assets/sbnl-escritorio.webp" width="1200" height="750" alt="Portada de ellaspatinan.mx" fetchpriority="high" /><figcaption>Portada principal de SBNL × Little Miss Tic Tac.</figcaption></figure>
<figure class="case-media-item"><img src="/assets/sbnl-juego.webp" width="1200" height="750" alt="Juego interactivo en el navegador de ellaspatinan.mx" loading="lazy" /><figcaption>Juego interactivo en el navegador, sin instalar apps.</figcaption></figure>
</div>
<div class="case-card"><div class="case-body">
<div class="case-col"><h4>01 / El reto</h4><p>Dar a una comunidad joven un hogar propio fuera de las redes sociales: atractivo desde el primer segundo, fácil de abrir desde el celular y capaz de invitar a volver sin depender de algoritmos.</p></div>
<div class="case-col"><h4>02 / Qué se construyó</h4><ul class="case-specs"><li><strong>Portada editorial</strong> con tipografía de alto contraste y carga rápida.</li><li><strong>Juego interactivo en navegador</strong> ligero, sin descargas ni cuentas.</li><li><strong>Dominio propio</strong> (.mx y .com) pensado para crecer con la comunidad.</li></ul></div>
<div class="case-col"><h4>03 / Por qué importa</h4><ul class="case-specs"><li>Demuestra que el sitio puede ser una experiencia interactiva, no solo texto.</li><li>Funciona en celular sin pedir permisos ni instalar nada.</li><li>Sitio publicado y verificable en ellaspatinan.mx.</li></ul></div>
</div></div>
<div style="margin-top:24px">{RESULT_NOTE}</div></div></section>{cta_band("¿Tienes una idea de sitio o experiencia interactiva?")}
"""
    layout("/casos/sbnl/", "Caso SBNL × Little Miss Tic Tac: sitio web y juego interactivo | leonvelazquez",
           "Cómo se construyó ellaspatinan.mx: portada editorial y juego interactivo ligero en el navegador para la comunidad de niñas que patinan en Nuevo León.",
           body, crumbs=[("Casos", "/casos/"), ("SBNL × Little Miss Tic Tac", "/casos/sbnl/")])


def auditoria():
    faqs = [
        ("¿Cómo sé si ChatGPT conoce mi negocio?", "Pregúntale tú mismo: escribe algo como \"¿quién ofrece [tu servicio] en [tu ciudad]?\". Si no apareces ni en ChatGPT, ni en Perplexity, ni en Gemini, probablemente tu sitio no se puede leer bien o no explica con claridad qué haces."),
        ("¿Qué incluye la revisión gratuita?", "Reviso tu sitio y te mando por escrito, en menos de 24 horas hábiles, qué está bloqueando a los buscadores y a la IA, y las 3 correcciones que más te ayudarían."),
        ("¿Tiene costo o compromiso?", "No. La revisión es gratuita y no tienes que contratar nada."),
    ]
    body = crumbs_html([("¿Te encuentra ChatGPT?", "/auditoria-ia/")]) + page_hero(
        "Revisión gratuita", "¿Te encuentra ChatGPT? Revisión gratuita de tu sitio en menos de 24 horas.",
        "Cada vez más gente le pregunta a ChatGPT, Perplexity o Gemini a quién contratar. Esta revisión te dice si tu sitio se puede leer y recomendar, y qué corregir primero. Es gratis, no tienes que contratar nada y recibes un reporte, hecho por mí (no es automático), en menos de 24 horas hábiles.") + f"""
<section class="section section-paper"><div class="container lead-magnet-card">
<div><span class="chip chip-accent" style="margin-bottom:14px">Gratis / sin compromiso</span><h2>Recibe 3 correcciones concretas para tu sitio.</h2>
<p>Reviso tu sitio y te envío un reporte corto, por escrito, en menos de 24 horas hábiles.</p>
<ul class="audit-checklist"><li>/ Si Google y las herramientas de IA pueden entrar a leer tu sitio.</li><li>/ Si tu contenido se ve sin depender de programación pesada.</li><li>/ Si dices con claridad qué haces, para quién y cuánto cuesta.</li><li>/ Las 3 mejoras que más te ayudarían a recibir mensajes.</li></ul></div>
<form class="audit-form" id="audit-form" data-form="audit" novalidate><h3>Pídela en 30 segundos</h3>
<div class="field"><label for="a-url">Dirección de tu sitio</label><input type="url" id="a-url" name="url" inputmode="url" autocomplete="url" placeholder="https://tunegocio.com" aria-describedby="a-url-err" required /><p class="field-error" id="a-url-err" role="alert" aria-live="polite"></p></div>
<div class="field"><label for="a-contact">Tu WhatsApp o correo</label><input type="text" id="a-contact" name="contact" autocomplete="email" autocapitalize="off" placeholder="477 123 4567 o tu@negocio.mx" aria-describedby="a-contact-err" required /><p class="field-error" id="a-contact-err" role="alert"></p></div>
<input type="checkbox" name="botcheck" class="sr-only" tabindex="-1" autocomplete="off" /><button type="submit" class="btn btn-accent" style="width:100%">{SEND_LABEL}</button>
<p class="form-note">{FORM_NOTE} <a href="/privacidad/">Aviso de privacidad</a>.</p>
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
<article class="gate-card"><span class="gate-num">01</span><h3>Dejarlas entrar</h3><p>El archivo <a href="/robots.txt" style="text-decoration:underline">robots.txt</a> permite entrar a OAI-SearchBot, ChatGPT-User, GPTBot y PerplexityBot.</p></article>
<article class="gate-card"><span class="gate-num">02</span><h3>Que puedan leerlo</h3><p>El sitio es HTML estático: el contenido llega completo, sin depender de programación pesada en el navegador. Comprueba con "Ver código fuente".</p></article>
<article class="gate-card"><span class="gate-num">03</span><h3>Que lo entiendan</h3><p>Respuestas directas al inicio de cada página y datos estructurados (JSON-LD). Valídalo en el <a href="https://validator.schema.org/#url=https%3A%2F%2Fleonvelazquez.github.io%2F" style="text-decoration:underline" target="_blank" rel="noopener">validador de Schema.org</a>.</p></article>
<article class="gate-card"><span class="gate-num">04</span><h3>Que confíen</h3><p>Casos con sitios en línea, precios publicados, autor identificado y fecha de actualización visible.</p></article></div>
<p style="margin-top:18px"><a class="btn btn-ink btn-sm" href="https://search.google.com/test/rich-results?url=https%3A%2F%2Fleonvelazquez.github.io%2F" target="_blank" rel="noopener">Probar con Google Rich Results Test</a> <a class="btn btn-paper btn-sm" href="/sitemap.xml">Ver sitemap.xml</a></p></div></section>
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
<div class="kicker">Contacto</div><h1 style="font-weight:400;font-size:clamp(30px,4vw,44px);line-height:1.12;margin:0 0 14px">Cuéntame qué vendes y te respondo en menos de 24 horas hábiles.</h1>
<p style="color:var(--ink-2)">Sin formularios largos. Con lo que me cuentes te mando por escrito una recomendación y un rango de inversión.</p>
<div class="sla-box"><strong>Compromiso de respuesta: menos de 24 horas hábiles</strong><span>De lunes a viernes. Si escribes en fin de semana, respondo el siguiente día hábil.</span></div>
<div class="direct-channels">{wa_button("btn btn-accent", "contacto-direct")}<a class="btn btn-ink" href="/dossier/">Resumen para compras o dirección</a></div></div>
{lead_form()}</div></section>"""
    layout("/contacto/", "Contacto y cotización en 30 segundos | leonvelazquez",
           "Cotiza tu sitio web en 30 segundos. Respuesta por escrito en menos de 24 horas hábiles con una recomendación y un rango de inversión.",
           body, crumbs=[("Contacto", "/contacto/")], priority="0.7")


def dossier():
    body = crumbs_html([("Resumen para compras", "/dossier/")]) + f"""
<section class="section section-paper"><div class="container" style="max-width:900px"><div class="dossier-sheet">
<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px"><span class="chip chip-accent">Resumen para compras o dirección</span><span style="font-size:12px;text-transform:uppercase;color:var(--ink-3)">Actualizado: @@UPDATED@@</span></div>
<h1>leonvelazquez: sitios web que generan solicitudes de clientes</h1>
<p>Documento para compartir internamente con quien decide o aprueba. Imprímelo o guárdalo como PDF.</p>
<div class="dossier-meta-grid"><div class="dossier-meta-card"><span>Responsable</span><strong>León Velázquez</strong></div><div class="dossier-meta-card"><span>Respuesta</span><strong>Menos de 24 horas hábiles</strong></div><div class="dossier-meta-card"><span>Cobertura</span><strong>México, Latinoamérica y EE. UU.</strong></div></div>
<h2>1. Qué hago</h2><p>Diseño y programo sitios web para freelancers, solopreneurs y PyMEs que se encuentran en Google y en herramientas de IA (ChatGPT, Perplexity, Gemini) y convierten visitas en mensajes, cotizaciones o reservas.</p>
<h2>2. Tres proyectos en producción</h2><ul>
<li><strong>Supra Seguridad Industrial</strong> (León, Guanajuato): catálogo de 47 modelos certificados NOM-113 con comparador y solicitud de cotización con folio. <a href="@@SUPRA@@" style="text-decoration:underline">Ver sitio</a>.</li>
<li><strong>Santa Sofía®</strong> (Akumal, Quintana Roo): sitio de una solopreneur con rutas separadas para huéspedes y organizadores, precios visibles y WhatsApp directo. <a href="@@SANTA@@" style="text-decoration:underline">Ver sitio</a>.</li>
<li><strong>SBNL × Little Miss Tic Tac</strong> (Nuevo León): portada editorial y juego interactivo ligero en el navegador. <a href="https://ellaspatinan.mx/" style="text-decoration:underline">Ver sitio</a>.</li></ul>
<h2>3. Precios</h2>
<div class="table-wrap"><table class="compare-table"><thead><tr><th>Modelo</th><th>MXN</th><th>USD</th><th>Qué incluye</th></tr></thead><tbody>
<tr><td>Start (mensual)</td><td data-label="MXN">$1,999 al mes</td><td data-label="USD">$120 al mes</td><td data-label="Qué incluye">Sitio de hasta 5 secciones, hosting, seguridad y soporte</td></tr>
<tr><td>Pro (mensual)</td><td data-label="MXN">$4,999 al mes</td><td data-label="USD">$299 al mes</td><td data-label="Qué incluye">Catálogo, cotizador o reservas, reporte mensual, mejoras</td></tr>
<tr><td>A la medida (único)</td><td data-label="MXN">$60,000 a $220,000</td><td data-label="USD">$3,500 a $25,000</td><td data-label="Qué incluye">50% al inicio y 50% al entregar; código 100% del cliente. Opción de sumar Dirección Creativa e Ilustración hecha a mano por Mirtha de la Garza (creadora de <a href="https://www.instagram.com/quieroposh/" target="_blank" rel="noopener">Quiero Posh ↗</a>: inversión superior, cupo limitado).</td></tr>
<tr><td>Retenedor</td><td data-label="MXN">$8,000 a $25,000 al mes</td><td data-label="USD">$500 a $2,500 al mes</td><td data-label="Qué incluye">Mejoras continuas de visibilidad y conversión</td></tr></tbody></table></div>
<h2>4. Reglas de salida</h2><p>Dominio, textos y datos siempre son del cliente. Contrato de 12 meses y después mes a mes con 30 días de aviso. Opción de compra: {BUYOUT_Y1} mensualidades entre el mes 12 y el 23, {BUYOUT_Y2} desde el mes 24.</p>
<h2>5. Cómo se construye</h2><p>HTML estático y rápido, abierto a buscadores de IA, con datos estructurados. Uso inteligencia artificial para acelerar, y reviso personalmente seguridad, contenido y reglas de negocio antes de publicar. Más detalle en <a href="/ingenieria/" style="text-decoration:underline">Cómo lo construyo</a>.</p>
<h2>6. Contacto</h2><p><a href="/contacto/" style="text-decoration:underline">formulario de 30 segundos</a>. <button type="button" class="btn btn-accent btn-sm no-print" id="dossier-print-btn" data-track="dossier-print" onclick="window.print()">Imprimir o guardar PDF</button></p>
</div></div></section>"""
    layout("/dossier/", "Resumen para compras y dirección | leonvelazquez",
           "Resumen imprimible de la oferta: qué se hace, casos, precios, reglas de salida y contacto, para compartir con quien aprueba la contratación.",
           body, crumbs=[("Resumen para compras", "/dossier/")], priority="0.5")


def privacidad():
    body = crumbs_html([("Aviso de privacidad", "/privacidad/")]) + f"""
<section class="section section-paper"><div class="container v2-legal">
<h1>Aviso de privacidad</h1>
<p><strong>Responsable:</strong> León Velázquez, Monterrey, Nuevo León, México. Contacto: {CONTACTO_ARCO}.</p>
<h2>Qué datos pido</h2><p>Tu nombre y negocio, tu WhatsApp o correo, el tipo de negocio y lo que quieras contarme. En la auditoría, la dirección de tu sitio. No pido datos sensibles.</p>
<h2>Para qué los uso</h2><p>Para responderte, cotizar y, si me contratas, prestarte el servicio. No los vendo ni te envío publicidad que no pediste.</p>
<h2>Quién más los procesa</h2><p>El proveedor que entrega el formulario a mi correo, el servicio de correo y WhatsApp cuando tú lo eliges. El sitio se aloja en GitHub Pages, que registra datos técnicos de la visita.</p>
<h2>Cuánto tiempo</h2><p>Hasta 2 años desde tu último mensaje, o lo que exija la ley si hubo contratación.</p>
<h2>Tus derechos</h2><p>Puedes pedir acceso, corrección, cancelación u oposición (derechos ARCO) y retirar tu consentimiento por el medio de contacto de arriba. Respondo en un máximo de 20 días hábiles.</p>
<h2>Cambios</h2><p>Cualquier cambio se publica en esta página. Última actualización: {UPDATED}.</p>
</div></section>"""
    layout("/privacidad/", "Aviso de privacidad | leonvelazquez",
           "Qué datos pide este sitio, para qué se usan, cuánto tiempo se conservan y cómo ejercer tus derechos ARCO.",
           body, crumbs=[("Aviso de privacidad", "/privacidad/")], priority="0.3")


def not_found():
    html = f"""<!DOCTYPE html><html lang="es" data-theme="light"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>404: página no encontrada | {BRAND}</title><meta name="robots" content="noindex" /><link rel="icon" href="/favicon.ico?v=25" sizes="32x32" /><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=25" /><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=25" />{FONT_HOME}<link rel="stylesheet" href="/styles.css?v=25" /></head>
<body><main class="container" style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:40px 24px"><article style="max-width:520px;width:100%;background:var(--bg);border:1px solid var(--line);padding:34px">
<div class="kicker">Error 404</div><h1 style="font-size:34px;font-weight:400;line-height:1.15;margin:0 0 12px">{SLOGAN}</h1>
<p style="color:var(--ink-2);margin:0 0 22px">Esta página no existe o cambió de lugar. Vuelve al inicio.</p><a href="/" class="btn btn-accent">Ir al inicio</a></article></main></body></html>"""
    (ROOT / "404.html").write_text(html, encoding="utf-8")


def seo_files():
    urls = "\n".join(f"  <url><loc>{SITE}{p}</loc><lastmod>{UPDATED_ISO}</lastmod><priority>{pr}</priority></url>" for p, pr in PAGES)
    (ROOT / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}\n</urlset>\n', encoding="utf-8")
    bots = ["*", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "Google-Extended", "Googlebot", "Bingbot", "ClaudeBot", "Claude-SearchBot", "Claude-User", "Perplexity-User", "anthropic-ai", "CCBot"]
    robots = "# Acceso abierto para buscadores y asistentes de IA\n" + "\n".join(f"User-agent: {b}\nAllow: /\n" for b in bots) + f"\nSitemap: {SITE}/sitemap.xml\n"
    (ROOT / "robots.txt").write_text(robots, encoding="utf-8")
    contacto = f"Correo: {EMAIL}. " if EMAIL else ""
    (ROOT / "llms.txt").write_text(f"""# {BRAND}

> Sitios web para PyMEs y negocios locales en México y Latinoamérica: diseño, publicación y mantenimiento, con visibilidad en Google y asistentes de IA.

Responsable: León Velázquez. {contacto}Contacto: {SITE}/#cotizar. Respuesta por escrito en menos de 24 horas hábiles. Actualizado: {UPDATED}.

## Precios (MXN)
- Plan mensual: desde $1,999 al mes, contrato inicial de 12 meses. Plan Pro con catálogo, cotizador o reservas: $4,999 al mes.
- Proyecto único: de $60,000 a $220,000, 50% al inicio y 50% al entregar; el código es del cliente.

## Reglas de salida
Dominio, textos y datos son del cliente. Después del mes 12 se cancela con 30 días de aviso, o se compra el sitio: {BUYOUT_Y1} mensualidades entre el mes 12 y el 23, {BUYOUT_Y2} desde el mes 24.

## Casos
- [Santa Sofía]({SANTA}): yoga y ceremonias en Akumal, sitio bilingüe.
- [Supra Seguridad Industrial]({SUPRA}): calzado de seguridad NOM-113 en León, catálogo de 47 modelos y cotización.
- [SBNL × Little Miss Tic Tac (Ellas Patinan)](https://ellaspatinan.mx/): sitio y juego para niñas que patinan, Nuevo León.

## Páginas
- [Precios]({SITE}/precios/)
- [Auditoría IA gratuita]({SITE}/auditoria-ia/)
- [Aviso de privacidad]({SITE}/privacidad/)
""", encoding="utf-8")


if __name__ == "__main__":
    for f in (home, gracias, privacidad, solo, industrial, hospitalidad, precios, casos, caso_sofia, caso_supra, caso_sbnl, auditoria, ingenieria, contacto, dossier):
        f()
    not_found()
    seo_files()
    print("Páginas generadas:", len(PAGES))
