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
    { msg: "¿Tomamos un helado después de la peli?", name: "Valeria" },
    { msg: "Si leés esto y la estás pasando mal: contale a alguien hoy. Yo lo hice y no me arrepiento.", name: "@lu.undiaalavez" },
    { msg: "Thiago, sos el mejor hermano del cine paraguayo 💙", name: "@team.thiago" },
    { msg: "Le mandé el corto a mi mejor amiga. Hablamos tres horas.", name: "@desde.bogota" },
    { msg: "Mamá Claudia no soltó la mano. Así se quiere.", name: "@mama.de.dos" }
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

  // ---------- Club de fans: likes, teorías y encuesta (solo en este navegador) ----------
  var CLUB = "udalv-club";
  var club = (function () {
    try { return JSON.parse(localStorage.getItem(CLUB)) || {}; } catch (e) { return {}; }
  })();
  club.likes = club.likes || {};
  club.theories = club.theories || {};
  function saveClub() {
    try { localStorage.setItem(CLUB, JSON.stringify(club)); } catch (e) { /* sin almacenamiento */ }
  }
  function fmt(n) { return n.toLocaleString("es-PY"); }

  document.querySelectorAll("[data-like]").forEach(function (b) {
    var id = b.getAttribute("data-like");
    var base = parseInt(b.getAttribute("data-count"), 10) || 0;
    var label = b.querySelector("span");
    function paint() {
      var on = !!club.likes[id];
      b.setAttribute("aria-pressed", on ? "true" : "false");
      label.textContent = fmt(base + (on ? 1 : 0));
    }
    b.addEventListener("click", function () {
      club.likes[id] = !club.likes[id];
      saveClub();
      paint();
    });
    paint();
  });

  document.querySelectorAll("[data-theory]").forEach(function (t) {
    var id = t.getAttribute("data-theory");
    var yes = parseInt(t.getAttribute("data-yes"), 10) || 0;
    var no = parseInt(t.getAttribute("data-no"), 10) || 0;
    var fill = t.querySelector(".bar span");
    var out = t.querySelector(".theory__vote small");
    var btns = t.querySelectorAll("[data-v]");
    function paint() {
      var mine = club.theories[id];
      var y = yes + (mine === "yes" ? 1 : 0), n = no + (mine === "no" ? 1 : 0);
      var pct = Math.round((y / (y + n)) * 100);
      fill.style.width = pct + "%";
      out.textContent = pct + "% de acuerdo · " + fmt(y + n) + " votos";
      btns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-v") === mine ? "true" : "false"); });
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-v");
        club.theories[id] = club.theories[id] === v ? null : v;
        saveClub();
        paint();
      });
    });
    paint();
  });

  var poll = document.getElementById("poll");
  if (poll) {
    var opts = poll.querySelectorAll("[data-opt]");
    var totalEl = document.getElementById("pollTotal");
    var pollNote = document.getElementById("pollNote");
    var paintPoll = function () {
      var total = 0, counts = [];
      opts.forEach(function (o, i) {
        counts[i] = (parseInt(o.getAttribute("data-base"), 10) || 0) + (club.poll === o.getAttribute("data-opt") ? 1 : 0);
        total += counts[i];
      });
      opts.forEach(function (o, i) {
        var pct = Math.round((counts[i] / total) * 100);
        o.querySelector(".poll__fill").style.width = pct + "%";
        o.querySelector("em").textContent = pct + "%";
        var mine = club.poll === o.getAttribute("data-opt");
        o.classList.toggle("is-mine", mine);
        o.setAttribute("aria-pressed", mine ? "true" : "false");
      });
      totalEl.textContent = fmt(total);
      pollNote.textContent = club.poll ? "¡Gracias por votar! Podés cambiar tu voto cuando quieras." : "Tocá una opción para votar.";
    };
    opts.forEach(function (o) {
      o.addEventListener("click", function () {
        var v = o.getAttribute("data-opt");
        club.poll = club.poll === v ? null : v;
        saveClub();
        paintPoll();
      });
    });
    paintPoll();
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
