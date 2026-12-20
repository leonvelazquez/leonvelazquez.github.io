/* leonvelazquez: interacciones mínimas. Todo el contenido ya está en el HTML estático. */
(function () {
  var CFG = window.SITE_CFG || { email: "", wa: "", w3f: "" };

  // Analítica unificada (GA4 + Microsoft Clarity + Plausible si aplica)
  function track(eventName, params) {
    var data = params || {};
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, data);
    }
    if (typeof window.clarity === "function") {
      window.clarity("event", eventName);
    }
    if (typeof window.plausible === "function") {
      window.plausible(eventName, { props: data });
    }
  }

  // Menú móvil
  var menuBtn = document.getElementById("mobile-menu-btn");
  var nav = document.getElementById("primary-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // Seguimiento de /dossier/ (vista e impresión/PDF)
  var path = window.location.pathname || "/";
  if (path.indexOf("/dossier") === 0) {
    track("dossier_view", { page_path: path });
    var lastPrintTs = 0;
    function trackDossierPrint(source) {
      var now = Date.now();
      if (now - lastPrintTs < 1500) return;
      lastPrintTs = now;
      track("dossier_print", { page_path: path, source: source });
    }
    var printBtn = document.getElementById("dossier-print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () { trackDossierPrint("button"); });
    }
    window.addEventListener("beforeprint", function () { trackDossierPrint("browser"); });
  }

  // Seguimiento de clics en WhatsApp y CTAs
  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest ? e.target.closest("a, button") : null;
    if (!el) return;
    var href = el.getAttribute("href") || "";
    if (el.getAttribute("data-track") === "whatsapp" || href.indexOf("wa.me/") > -1) {
      track("whatsapp_click", {
        location: el.getAttribute("data-track-location") || path,
        page_path: path
      });
      return;
    }
    if (el.tagName === "A" && el.classList.contains("btn")) {
      track("cta_click", {
        cta_text: (el.textContent || "").trim().slice(0, 60),
        destination: href,
        page_path: path
      });
    }
  });

  // Validación en línea (onBlur + limpieza inmediata al corregir)
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_CHARS_RE = /^[\d\s()+-]+$/;

  function getErrorEl(input) {
    var id = input.getAttribute("aria-describedby");
    return id ? document.getElementById(id) : null;
  }

  function setFieldError(input, message) {
    var errEl = getErrorEl(input);
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (errEl) {
        errEl.textContent = message;
        errEl.classList.add("visible");
      }
      return false;
    }
    input.removeAttribute("aria-invalid");
    if (errEl) {
      errEl.textContent = "";
      errEl.classList.remove("visible");
    }
    return true;
  }

  function validateField(input) {
    var name = input.name;
    var val = (input.value || "").trim();

    if (name === "name") {
      if (!val || val.length < 2) {
        return setFieldError(input, "Escribe tu nombre o el de tu negocio.");
      }
      return setFieldError(input, "");
    }

    if (name === "email") {
      if (!val) return setFieldError(input, "Escribe tu correo para poder responderte.");
      if (!EMAIL_RE.test(val)) return setFieldError(input, "Revisa tu correo: parece incompleto.");
      return setFieldError(input, "");
    }

    if (name === "message") {
      if (val.length < 5) return setFieldError(input, "Cuéntame en una frase qué necesitas.");
      return setFieldError(input, "");
    }

    if (name === "contact") {
      if (!val) return setFieldError(input, "Escribe tu WhatsApp o tu correo para poder responderte.");
      var isMail = EMAIL_RE.test(val);
      var isPhone = PHONE_CHARS_RE.test(val) && val.replace(/\D/g, "").length >= 10;
      if (!isMail && !isPhone) return setFieldError(input, "Escribe un correo o un número a 10 dígitos.");
      return setFieldError(input, "");
    }

    if (name === "url") {
      if (!val) {
        return setFieldError(input, "Escribe la dirección de tu sitio web.");
      }
      var normalized = /^https?:\/\//i.test(val) ? val : "https://" + val;
      try {
        var parsed = new URL(normalized);
        if (parsed.hostname.indexOf(".") === -1) throw new Error("host");
        input.value = normalized;
      } catch (_err) {
        return setFieldError(input, "Incluye una dirección válida (ej. https://tunegocio.com).");
      }
      return setFieldError(input, "");
    }

    return setFieldError(input, "");
  }

  // Formularios
  // Con CFG.w3f (Web3Forms) el envío ocurre dentro de la página.
  // Sin llave, se abre WhatsApp con el mensaje escrito. Nunca se usa mailto.
  function link(body) {
    return CFG.wa ? "https://wa.me/" + CFG.wa + "?text=" + encodeURIComponent(body) : "";
  }

  function show(fb, text, href, linkText) {
    fb.textContent = "";
    fb.appendChild(document.createTextNode(text));
    if (href) {
      var a = document.createElement("a");
      a.href = href;
      a.textContent = linkText;
      a.style.cssText = "text-decoration:underline;font-weight:800";
      fb.appendChild(a);
      fb.appendChild(document.createTextNode("."));
    }
    fb.classList.add("visible");
  }

  document.querySelectorAll("form[data-form]").forEach(function (form) {
    var fields = Array.prototype.slice.call(form.querySelectorAll("input[aria-describedby], textarea[aria-describedby]"));

    form.noValidate = true;
    fields.forEach(function (input) {
      input.addEventListener("blur", function () {
        validateField(input);
      });
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") {
          validateField(input);
        }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var firstInvalid = null;
      fields.forEach(function (input) {
        var ok = validateField(input);
        if (!ok && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var f = new FormData(form);
      var kind = form.getAttribute("data-form");
      var contact = String(f.get("contact") || "").trim();
      var subject, body;

      if (kind === "lead") {
        contact = String(f.get("email") || "").trim();
        subject = "Cotización: " + f.get("name");
        body = String(f.get("message") || "").trim();
      } else if (kind === "audit") {
        subject = "Auditoría IA: " + f.get("url");
        body = "Hola León, quiero el reporte gratis.\nMi sitio: " + f.get("url") + "\nContacto: " + contact;
      } else {
        subject = "Cotización: " + f.get("name");
        body = "Hola León, quiero cotizar.\nNombre y negocio: " + f.get("name") +
               "\nTipo de negocio: " + f.get("type") +
               "\nContacto: " + contact +
               "\nObjetivo: " + (f.get("goal") || "(sin especificar)");
      }

      var fb = form.querySelector(".form-feedback");
      var url = link(body);

      if (CFG.w3f) {
        var btn = form.querySelector("button[type=submit]");
        var label = btn.textContent;
        btn.disabled = true;
        btn.textContent = "Enviando...";
        var payload = {
          access_key: CFG.w3f,
          subject: subject,
          from_name: "Sitio web leonvelazquez",
          name: f.get("name") || "Solicitud de reporte",
          message: body + (kind === "lead" ? "\n\nCorreo: " + contact : ""),
          botcheck: f.get("botcheck") ? true : ""
        };
        if (EMAIL_RE.test(contact)) payload.email = contact;
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        }).then(function (r) { return r.json(); }).then(function (j) {
          if (!j.success) throw new Error("fail");
          track("generate_lead", { form_type: kind, page_path: path });
          show(fb, "Listo, recibí tu mensaje. Te respondo en menos de 24 horas hábiles.");
          form.reset();
          fields.forEach(function (input) { setFieldError(input, ""); });
        }).catch(function () {
          if (url) show(fb, "No se pudo enviar desde aquí. ", url, "Envíalo por WhatsApp");
          else show(fb, "No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.");
        }).then(function () {
          btn.disabled = false;
          btn.textContent = label;
        });
        return;
      }

      if (url) {
        track("generate_lead", { form_type: kind, page_path: path, transport: "whatsapp" });
        show(fb, "Tu mensaje está listo. Si WhatsApp no se abrió, ", url, "haz clic aquí");
        window.location.href = url;
      } else {
        show(fb, "Este formulario todavía no está conectado; tu mensaje no se envió.");
      }
    });
  });

  // Lightbox nativo para ampliar retrato del fundador
  var lbTriggers = document.querySelectorAll("[data-lightbox]");
  if (lbTriggers.length && typeof HTMLDialogElement === "function") {
    var dlg = document.createElement("dialog");
    dlg.className = "b-lightbox";
    dlg.setAttribute("aria-label", "Foto ampliada");
    var bar = document.createElement("div");
    bar.className = "b-lightbox-bar";
    var cap = document.createElement("span");
    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn btn-sm";
    closeBtn.textContent = "Cerrar ×";
    closeBtn.addEventListener("click", function () { dlg.close(); });
    bar.appendChild(cap);
    bar.appendChild(closeBtn);
    var bigImg = document.createElement("img");
    dlg.appendChild(bar);
    dlg.appendChild(bigImg);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    document.body.appendChild(dlg);
    lbTriggers.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var alt = btn.getAttribute("data-alt") || "";
        bigImg.src = btn.getAttribute("data-lightbox");
        bigImg.alt = alt;
        cap.textContent = alt;
        dlg.showModal();
      });
    });
  }
})();
