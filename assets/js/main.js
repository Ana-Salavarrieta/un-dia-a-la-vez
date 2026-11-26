/* Un día a la vez — interacciones compartidas (fanpage + canal) */
(function () {
  "use strict";

  // Video del corto en Google Drive (compartido con enlace)
  var DRIVE_ID = "1SxlkQ0S8lYeodss2uECbvntC3d-MZajJ";
  var DRIVE_PREVIEW = "https://drive.google.com/file/d/" + DRIVE_ID + "/preview";
  var DRIVE_VIEW = "https://drive.google.com/file/d/" + DRIVE_ID + "/view";

  // ---------- Menú móvil ----------
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ---------- Modal ----------
  var modal = document.getElementById("modal");
  var frame = document.getElementById("modalFrame");
  var note = document.getElementById("modalNote");
  var lastFocus = null;
  var sbIndex = 0;
  var SB_TOTAL = 10;

  function openModal() {
    lastFocus = document.activeElement;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    var c = modal.querySelector("[data-close]");
    if (c) c.focus();
  }
  function closeModal() {
    modal.classList.remove("is-open");
    frame.innerHTML = "";
    note.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  function playVideo() {
    frame.innerHTML = '<iframe src="' + DRIVE_PREVIEW + '" allow="autoplay; fullscreen" allowfullscreen title="Un día a la vez — cortometraje"></iframe>';
    note.innerHTML = '¿No carga? <a href="' + DRIVE_VIEW + '" target="_blank" rel="noopener">Abrilo en Google Drive</a>.';
    openModal();
  }

  function showStoryboard(i) {
    sbIndex = ((i - 1 + SB_TOTAL) % SB_TOTAL) + 1;
    var n = sbIndex < 10 ? "0" + sbIndex : "" + sbIndex;
    frame.innerHTML = '<img src="assets/img/storyboard-' + n + '.webp" alt="Storyboard, página ' + sbIndex + '">';
    note.innerHTML = '<button class="sb-nav" data-sb-step="-1">← Anterior</button> Página ' + sbIndex + ' de ' + SB_TOTAL + ' <button class="sb-nav" data-sb-step="1">Siguiente →</button>';
    if (!modal.classList.contains("is-open")) openModal();
  }

  if (modal) {
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest("[data-play]")) { e.preventDefault(); playVideo(); return; }
      var sbOpen = t.closest("[data-sb-open]");
      if (sbOpen) { showStoryboard(parseInt(sbOpen.getAttribute("data-sb-open"), 10)); return; }
      var sbLink = t.closest("[data-sb]");
      if (sbLink) { e.preventDefault(); showStoryboard(parseInt(sbLink.getAttribute("data-sb"), 10)); return; }
      var step = t.closest("[data-sb-step]");
      if (step) { showStoryboard(sbIndex + parseInt(step.getAttribute("data-sb-step"), 10)); return; }
      if (t.closest("[data-close]") || t === modal) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeModal();
      if (frame.querySelector("img")) {
        if (e.key === "ArrowRight") showStoryboard(sbIndex + 1);
        if (e.key === "ArrowLeft") showStoryboard(sbIndex - 1);
      }
    });
  }

  // ---------- Muro de apoyo (solo en este navegador) ----------
  var form = document.getElementById("wallForm");
  var list = document.getElementById("wallNotes");
  var KEY = "udalv-muro";
  var seed = [
    { msg: "Hoy cerré la cuenta. Estoy aprendiendo de nuevo.", name: "Carmen" },
    { msg: "¿Tomamos un helado después de la peli?", name: "Valeria" }
  ];
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function save(arr) {
    try { localStorage.setItem(KEY, JSON.stringify(arr.slice(0, 20))); } catch (e) { /* sin almacenamiento */ }
  }
  var mem = load();
  function render() {
    if (!list) return;
    list.innerHTML = "";
    mem.concat(seed).forEach(function (n) {
      var li = document.createElement("li");
      li.textContent = n.msg;
      var s = document.createElement("small");
      s.textContent = "— " + (n.name || "Anónimo");
      li.appendChild(s);
      list.appendChild(li);
    });
  }
  if (form && list) {
    render();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = form.msg.value.trim();
      if (!msg) return;
      mem.unshift({ msg: msg, name: form.name.value.trim() });
      save(mem);
      render();
      form.reset();
    });
  }

  // ---------- Pestañas del canal ----------
  var tabs = document.querySelectorAll("[role=tab]");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
    });
  });

  // ---------- Botón suscribirse (mockup) ----------
  var sub = document.querySelector("[data-subscribe]");
  if (sub) {
    sub.addEventListener("click", function () {
      var on = sub.classList.toggle("is-on");
      sub.textContent = on ? "Suscripto ✓" : "Suscribirse";
      sub.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
})();
