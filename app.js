/* leonvelazquez: interacciones mínimas. Todo el contenido ya está en el HTML estático. */
(function () {
  var CFG = window.SITE_CFG || { email: "", wa: "", w3f: "" };

  // Menú móvil
  var menuBtn = document.getElementById("mobile-menu-btn");
  var nav = document.getElementById("primary-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // Buscador rápido (⌘K / Ctrl+K), solo como atajo de escritorio
  var ITEMS = [
    ["Precios y planes", "Start, Pro y proyecto a la medida", "/precios/"],
    ["Reglas de salida", "Dominio, datos y compra del sitio", "/precios/#salida"],
    ["Freelancers y solopreneurs", "Sitio desde MXN $1,999 al mes", "/freelancers-y-solopreneurs/"],
    ["Industria y manufactura", "Catálogo y cotizador técnico", "/industrial/"],
    ["Hospitalidad y bienestar", "Reservas directas sin comisiones", "/hospitalidad/"],
    ["Caso: La Santa Sofía®", "Solopreneur de bienestar en Akumal", "/casos/la-santa-sofia/"],
    ["Caso: Supra Seguridad Industrial", "PyME industrial en León, Guanajuato", "/casos/supra-seguridad-industrial/"],
    ["¿Te encuentra ChatGPT?", "Reporte gratis en 24 horas", "/auditoria-ia/"],
    ["Cómo lo construyo", "Detalles técnicos y glosario", "/ingenieria/"],
    ["Resumen para compras", "Documento imprimible", "/dossier/"],
    ["Contacto", "Cotiza en 30 segundos", "/contacto/"]
  ];
  var modal = document.getElementById("cmd-modal");
  var input = document.getElementById("cmd-input");
  var results = document.getElementById("cmd-results");

  function render(q) {
    q = (q || "").trim().toLowerCase();
    var list = ITEMS.filter(function (i) { return !q || (i[0] + " " + i[1]).toLowerCase().indexOf(q) > -1; });
    results.innerHTML = "";
    if (!list.length) {
      var empty = document.createElement("div");
      empty.style.cssText = "padding:16px;font-size:13.5px";
      empty.textContent = "Sin resultados.";
      results.appendChild(empty);
      return;
    }
    list.forEach(function (i, idx) {
      var a = document.createElement("a");
      a.className = "cmd-item" + (idx === 0 ? " active" : "");
      a.href = i[2];
      var d = document.createElement("div");
      var s = document.createElement("strong"); s.textContent = i[0];
      var p = document.createElement("span"); p.textContent = i[1];
      d.appendChild(s); d.appendChild(p); a.appendChild(d);
      results.appendChild(a);
    });
  }
  function openCmd() { modal.classList.add("open"); render(""); input.value = ""; setTimeout(function () { input.focus(); }, 30); }
  function closeCmd() { modal.classList.remove("open"); }
  if (modal && input && results) {
    input.addEventListener("input", function (e) { render(e.target.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { var f = results.querySelector("a"); if (f) window.location.href = f.href; }
    });
    modal.addEventListener("click", function (e) { if (e.target === modal) closeCmd(); });
    document.getElementById("close-cmd").addEventListener("click", closeCmd);
    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); modal.classList.contains("open") ? closeCmd() : openCmd(); }
      else if (e.key === "Escape") closeCmd();
    });
  }

  // Formularios
  // Con CFG.w3f (Web3Forms) el envío ocurre dentro de la página.
  // Sin llave, se prepara el mensaje y se abre correo o WhatsApp.
  function link(subject, body) {
    if (CFG.wa) return "https://wa.me/" + CFG.wa + "?text=" + encodeURIComponent(body);
    return "mailto:" + CFG.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  function show(fb, text, href, linkText) {
    fb.textContent = "";
    fb.appendChild(document.createTextNode(text));
    if (href) {
      var a = document.createElement("a");
      a.href = href; a.textContent = linkText;
      a.style.cssText = "text-decoration:underline;font-weight:800";
      fb.appendChild(a); fb.appendChild(document.createTextNode("."));
    }
    fb.classList.add("visible");
  }
  document.querySelectorAll("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form), kind = form.getAttribute("data-form"), subject, body;
      if (kind === "audit") {
        subject = "Reporte gratis: " + f.get("url");
        body = "Hola León, quiero el reporte gratis.\nMi sitio: " + f.get("url") + "\nContacto: " + f.get("contact");
      } else {
        subject = "Cotización: " + f.get("name");
        body = "Hola León, quiero cotizar.\nNombre y negocio: " + f.get("name") + "\nTipo de negocio: " + f.get("type") +
               "\nContacto: " + f.get("contact") + "\nObjetivo: " + (f.get("goal") || "(sin especificar)");
      }
      var fb = form.querySelector(".form-feedback");
      var url = link(subject, body);

      if (CFG.w3f) {
        var btn = form.querySelector("button[type=submit]");
        var label = btn.textContent;
        btn.disabled = true; btn.textContent = "Enviando...";
        var payload = {
          access_key: CFG.w3f, subject: subject, from_name: "Sitio web leonvelazquez",
          name: f.get("name") || "Solicitud de reporte", message: body, botcheck: f.get("botcheck") ? true : ""
        };
        var contact = String(f.get("contact") || "");
        if (contact.indexOf("@") > -1) payload.email = contact;
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        }).then(function (r) { return r.json(); }).then(function (j) {
          if (!j.success) throw new Error("fail");
          show(fb, "Listo, recibí tu mensaje. Te respondo en menos de 24 horas hábiles.");
          form.reset();
        }).catch(function () {
          show(fb, "No se pudo enviar desde aquí. ", url, "Haz clic para enviarlo por " + (CFG.wa ? "WhatsApp" : "correo"));
        }).then(function () { btn.disabled = false; btn.textContent = label; });
        return;
      }

      show(fb, "Tu mensaje está listo. Si tu app de " + (CFG.wa ? "WhatsApp" : "correo") + " no se abrió, ", url, "haz clic aquí para enviarlo");
      window.location.href = url;
    });
  });
})();
