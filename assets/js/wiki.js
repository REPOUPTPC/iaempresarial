/* =========================================================
 *  Wiki IA UPTPC - Funcionalidades Interactivas
 *  Taller: Transformación Digital Empresarial mediante IA
 *  Solo Bootstrap + JavaScript vainilla (sin CSS personalizado)
 * ========================================================= */

(function () {
  "use strict";

  /* ---------- 1. Barra de progreso de scroll ---------- */
  function initScrollProgress() {
    var bar = document.getElementById("scrollProgress");
    if (!bar) return;
    function update() {
      var scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      var height =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      var pct = height > 0 ? (scrollTop / height) * 100 : 0;
      bar.style.width = pct + "%";
      bar.setAttribute("aria-valuenow", Math.round(pct));
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ---------- 2. Boton volver arriba ---------- */
  function initBackToTop() {
    var btn = document.getElementById("btnTop");
    if (!btn) return;
    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY > 400) {
          btn.removeAttribute("hidden");
          btn.style.opacity = "1";
          btn.style.pointerEvents = "auto";
        } else {
          btn.style.opacity = "0";
          btn.style.pointerEvents = "none";
        }
      },
      { passive: true }
    );
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 3. Resaltado de seccion activa en sidebar ---------- */
  function initActiveSection() {
    var links = document.querySelectorAll("#sidebarNav .nav-link");
    var sections = [];
    links.forEach(function (l) {
      var href = l.getAttribute("href");
      if (href && href.startsWith("#")) {
        var target = document.querySelector(href);
        if (target) sections.push({ link: l, el: target });
      }
    });
    if (!sections.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            links.forEach(function (l) { l.classList.remove("active", "fw-bold"); });
            var found = sections.find(function (s) { return s.el === entry.target; });
            if (found) {
              found.link.classList.add("active", "fw-bold");
            }
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { observer.observe(s.el); });
  }

  /* ---------- 4. Copiar prompts al portapapeles ---------- */
  function initCopyButtons() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetSel = btn.getAttribute("data-copy");
        var target = document.querySelector(targetSel);
        if (!target) return;
        var text = target.innerText.trim();
        navigator.clipboard.writeText(text).then(function () {
          var original = btn.innerHTML;
          btn.innerHTML =
            '<i class="bi bi-check2-circle"></i> <span class="ms-1">Copiado!</span>';
          btn.classList.remove("btn-outline-primary");
          btn.classList.add("btn-success");
          setTimeout(function () {
            btn.innerHTML = original;
            btn.classList.remove("btn-success");
            btn.classList.add("btn-outline-primary");
          }, 2200);
        });
      });
    });
  }

  /* ---------- 5. Buscador en vivo de modulos (index) ---------- */
  function initLiveSearch() {
    var input = document.getElementById("searchInput");
    if (!input) return;
    var cards = document.querySelectorAll("[data-searchable]");
    var emptyMsg = document.getElementById("searchEmpty");
    function filter() {
      var q = input.value.toLowerCase().trim();
      var visible = 0;
      cards.forEach(function (card) {
        var haystack = (card.getAttribute("data-searchable") || "").toLowerCase();
        var match = q === "" || haystack.indexOf(q) !== -1;
        card.style.display = match ? "" : "none";
        if (match) visible++;
      });
      if (emptyMsg) emptyMsg.style.display = visible === 0 ? "" : "none";
    }
    input.addEventListener("input", filter);
    filter();
  }

  /* ---------- 6. Filtro por categoria (index) ---------- */
  function initCategoryFilter() {
    var btns = document.querySelectorAll("[data-filter]");
    var cards = document.querySelectorAll("[data-category]");
    if (!btns.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-filter");
        btns.forEach(function (b) {
          b.classList.remove("active", "btn-primary");
          b.classList.add("btn-outline-primary");
        });
        btn.classList.add("active", "btn-primary");
        btn.classList.remove("btn-outline-primary");
        cards.forEach(function (card) {
          var c = card.getAttribute("data-category");
          var col = card.closest(".col-12");
          if (!col) return;
          if (cat === "all" || c === cat) col.classList.remove("d-none");
          else col.classList.add("d-none");
        });
      });
    });
  }

  /* ---------- 7. Acordeon "expandir todo" ---------- */
  function initExpandAll() {
    var btn = document.getElementById("btnExpandAll");
    if (!btn) return;
    var expanded = false;
    btn.addEventListener("click", function () {
      expanded = !expanded;
      document
        .querySelectorAll(".accordion-collapse")
        .forEach(function (acc) {
          if (expanded && !acc.classList.contains("show")) {
            new bootstrap.Collapse(acc, { show: true });
          } else if (!expanded && acc.classList.contains("show")) {
            var inst = bootstrap.Collapse.getInstance(acc) || new bootstrap.Collapse(acc, { hide: true });
            inst.hide();
          }
        });
      btn.innerHTML = expanded
        ? '<i class="bi bi-chevron-double-up"></i> Contraer todo'
        : '<i class="bi bi-chevron-double-down"></i> Expandir todo';
    });
  }

  /* ---------- 8. Modo lectura (aumenta tipografia) ---------- */
  function initReadingMode() {
    var btn = document.getElementById("btnReading");
    if (!btn) return;
    var root = document.documentElement;
    var modes = [
      { name: "Normal", fs: "1rem" },
      { name: "Grande", fs: "1.15rem" },
      { name: "Muy grande", fs: "1.3rem" },
    ];
    var idx = 0;
    function apply() {
      root.style.fontSize = modes[idx].fs;
      btn.innerHTML = '<i class="bi bi-type"></i> Letra: ' + modes[idx].name;
    }
    btn.addEventListener("click", function () {
      idx = (idx + 1) % modes.length;
      apply();
    });
    apply();
  }

  /* ---------- 9. Toast para acciones ---------- */
  window.wikiToast = function (message) {
    var host = document.getElementById("toastHost");
    if (!host) return;
    var t = document.createElement("div");
    t.className = "toast align-items-center text-white bg-primary border-0 mb-2";
    t.role = "alert";
    t.innerHTML =
      '<div class="d-flex"><div class="toast-body">' +
      message +
      '</div><button class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>';
    host.appendChild(t);
    var inst = new bootstrap.Toast(t, { delay: 2400 });
    inst.show();
    t.addEventListener("hidden.bs.toast", function () { t.remove(); });
  };

  /* ---------- 10. Componentes compartidos (header/footer) ---------- */
var componentTemplates = {
  header: '<nav class="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm sticky-top" style="top:4px;">\n  <div class="container">\n    <a class="navbar-brand d-flex align-items-center gap-2" href="__BASE_PATH__index.html">\n      <img src="__BASE_PATH__assets/logos/logo-uptpc.png" alt="UPTPC" height="44" />\n      <span class="badge bg-primary rounded-pill fw-semibold">Wiki IA</span>\n    </a>\n    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Abrir menu">\n      <span class="navbar-toggler-icon"></span>\n    </button>\n    <div class="collapse navbar-collapse" id="mainNav">\n      <ul class="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-1 align-items-lg-center">\n        <li class="nav-item"><a class="nav-link fw-medium" href="__BASE_PATH__index.html#inicio">Inicio</a></li>\n        <li class="nav-item"><a class="nav-link fw-medium" href="__BASE_PATH__index.html#modulos">Modulos</a></li>\n        <li class="nav-item"><a class="nav-link fw-medium" href="__BASE_PATH__index.html#como-usar">Como usar</a></li>\n        <li class="nav-item"><a class="nav-link fw-medium" href="__BASE_PATH__modulos/conclusion.html">Conclusion</a></li>\n        <li class="nav-item ms-lg-2">\n          <button id="btnReading" class="btn btn-sm btn-outline-primary" type="button" aria-label="Cambiar tamano de letra"></button>\n        </li>\n      </ul>\n    </div>\n  </div>\n</nav>',
  footer: '<footer class="bg-white border-top pt-5 pb-4">\n  <div class="container">\n    <div class="row g-4 align-items-center">\n      <div class="col-md-4 text-center text-md-start">\n        <img src="__BASE_PATH__assets/logos/logo-uptpc.png" alt="UPTPC" height="70" class="mb-2" />\n      </div>\n      <div class="col-md-4 text-center">\n        <img src="__BASE_PATH__assets/logos/educacion-universitaria.png" alt="Educacion Universitaria" height="70" class="mx-2 my-2" />\n        <img src="__BASE_PATH__assets/logos/ciencia-tecnologia.png" alt="Ciencia y Tecnologia" height="70" class="mx-2 my-2" />\n      </div>\n      <div class="col-md-4 text-center text-md-end">\n        <h6 class="fw-bold mb-2" style="color:#0a2a6c;">Taller IA UPTPC</h6>\n        <p class="small text-secondary mb-1"><i class="bi bi-person-fill me-1"></i> Jose Herrera</p>\n        <p class="small text-secondary mb-1"><i class="bi bi-envelope me-1"></i> sereinf@uptpc.edu.ve</p>\n        <p class="small text-secondary mb-1"><i class="bi bi-whatsapp me-1"></i> <a href="https://api.whatsapp.com/send?phone=584141448515&text=Saludos%20cordiales%20deseo%20exponer%20el%20siguiente%20caso:&source=&data=&app_absent=" target="_blank" rel="noopener noreferrer" class="text-secondary text-decoration-none">+58 414 1448515</a></p>\n        <p class="small text-secondary mb-1"><i class="bi bi-github me-1"></i> Desplegado en GitHub Pages</p>\n        <p class="small text-secondary mb-0"><i class="bi bi-globe2 me-1"></i> <a href="https://www.uptpc.edu.ve" target="_blank" rel="noopener noreferrer" class="text-secondary text-decoration-none">www.uptpc.edu.ve</a></p>\n      </div>\n    </div>\n    <hr class="my-4" />\n    <div class="text-center small text-secondary mb-3">\n      Universidad Politecnica Territorial de Puerto Cabello.<br/>\n      <em>"Tambien somos Ciencia para la vida"</em>\n    </div>\n    <div class="text-center small text-secondary">\n      &copy; <span id="year"></span> UPTPC - Unidad de Ciencia y Tecnologia. Contenido bajo licencia academica abierta.\n    </div>\n  </div>\n</footer>'
};

  function getComponentBasePath() {
    return window.location.pathname.includes("/modulos/") ? "../" : "";
  }

  function loadComponent(selector, componentPath, onLoaded) {
    var target = document.querySelector(selector);
    if (!target) {
      if (onLoaded) onLoaded();
      return;
    }

    var basePath = getComponentBasePath();
    var fallbackHtml = componentPath.indexOf("header") !== -1 ? componentTemplates.header : componentTemplates.footer;

    function applyHtml(html) {
      target.outerHTML = html.replace(/__BASE_PATH__/g, basePath);
      if (onLoaded) onLoaded();
    }

    fetch(basePath + componentPath, { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("No se pudo cargar el componente");
        return response.text();
      })
      .then(function (html) {
        applyHtml(html);
      })
      .catch(function (error) {
        console.warn(error);
        applyHtml(fallbackHtml);
      });
  }

  function initSharedComponents(onReady) {
    var pending = 0;
    var done = false;
    function finish() {
      if (!done && typeof onReady === "function") {
        done = true;
        onReady();
      }
    }

    if (document.querySelector("nav.navbar")) {
      pending++;
      loadComponent("nav.navbar", "assets/components/header.html", function () {
        pending--;
        if (pending === 0) finish();
      });
    }

    if (document.querySelector("footer")) {
      pending++;
      loadComponent("footer", "assets/components/footer.html", function () {
        var year = document.getElementById("year");
        if (year) year.textContent = new Date().getFullYear();
        pending--;
        if (pending === 0) finish();
      });
    }

    if (pending === 0) finish();
  }

  /* ---------- 11. Inicializacion ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initSharedComponents(function () {
      initScrollProgress();
      initBackToTop();
      initActiveSection();
      initCopyButtons();
      initLiveSearch();
      initCategoryFilter();
      initExpandAll();
      initReadingMode();
    });
  });
})();
