/* BRIO, script commun : menu, apparitions douces, témoignages, animation d'arrivée. */
(function () {
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Menu sur téléphone */
  var btn = document.querySelector(".menu-btn");
  if (btn) {
    btn.addEventListener("click", function () {
      var ouvert = document.documentElement.classList.toggle("menu-ouvert");
      btn.setAttribute("aria-expanded", ouvert);
      btn.textContent = ouvert ? "Fermer" : "Menu";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.documentElement.classList.contains("menu-ouvert")) btn.click();
    });
    /* Un lien du menu (ex. Contact sur l'accueil) ferme le menu avant d'aller à la section */
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (!document.documentElement.classList.contains("menu-ouvert")) return;
        btn.click();
        var url = new URL(a.href, location.href);
        var cible = url.pathname === location.pathname && url.hash ? document.querySelector(url.hash) : null;
        if (!cible) return;
        e.preventDefault();
        history.pushState(null, "", url.hash);
        setTimeout(function () {
          cible.scrollIntoView({ behavior: reduit ? "auto" : "smooth", block: "start" });
        }, 30);
      });
    });
  }

  /* Bouton « Revenir en haut » : apparaît après un écran de défilement */
  var haut = document.createElement("button");
  haut.type = "button";
  haut.className = "haut";
  haut.setAttribute("aria-label", "Revenir en haut de la page");
  haut.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
  document.body.appendChild(haut);
  haut.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduit ? "auto" : "smooth" });
    var lien = document.querySelector(".logo");
    if (lien) lien.focus({ preventScroll: true });
  });
  function majHaut() { haut.classList.toggle("visible", window.scrollY > window.innerHeight * 0.9); }
  window.addEventListener("scroll", majHaut, { passive: true });
  majHaut();

  /* Apparitions douces au défilement */
  var blocs = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduit) {
    var io = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("vu"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    blocs.forEach(function (b) { io.observe(b); });
  } else {
    blocs.forEach(function (b) { b.classList.add("vu"); });
  }

  /* Témoignages : défilement manuel (flèches, points, clavier, doigt) */
  document.querySelectorAll(".slider").forEach(function (sl) {
    var piste = sl.querySelector(".piste");
    var cartes = Array.prototype.slice.call(piste.children);
    var zone = sl.closest("section") || sl;
    var prec = zone.querySelector(".prec"), suiv = zone.querySelector(".suiv");
    var points = sl.querySelector(".points");
    var etat = sl.querySelector(".etat");

    cartes.forEach(function (c) {
      /* « Lire la suite » pour les textes longs */
      var txt = c.querySelector(".texte");
      var plus = c.querySelector(".suite");
      if (txt && plus) {
        requestAnimationFrame(function () {
          if (txt.scrollHeight <= txt.clientHeight + 4) { plus.hidden = true; c.classList.add("courte"); }
        });
        plus.addEventListener("click", function () {
          var ouvert = c.classList.toggle("ouverte");
          plus.textContent = ouvert ? "Réduire" : "Lire la suite";
          plus.setAttribute("aria-expanded", ouvert);
        });
      }
    });

    function largeurPas() { return cartes[0].getBoundingClientRect().width + parseFloat(getComputedStyle(piste).columnGap || 0); }
    var cur = 0;
    function index() { return Math.round(piste.scrollLeft / largeurPas()); }
    function aller(i) {
      i = Math.max(0, Math.min(cartes.length - 1, i));
      cur = i;
      piste.scrollTo({ left: i * largeurPas(), behavior: reduit ? "auto" : "smooth" });
    }
    /* Un rond = un groupe de témoignages visibles (3 sur ordinateur, 2 ou 1 sur petit écran) */
    function visibles() { return Math.max(1, Math.round(piste.clientWidth / largeurPas())); }
    function nbPages() { return Math.ceil(cartes.length / visibles()); }
    function construirePoints() {
      var n = nbPages();
      if (points.children.length === n) return;
      points.innerHTML = "";
      for (var k = 0; k < n; k++) (function (k) {
        var p = document.createElement("button");
        p.type = "button";
        p.setAttribute("aria-label", "Groupe de témoignages " + (k + 1) + " sur " + n);
        p.addEventListener("click", function () { aller(Math.min(k * visibles(), cartes.length - visibles())); });
        points.appendChild(p);
      })(k);
    }
    function maj() {
      construirePoints();
      var i = index(); cur = i;
      var fin = piste.scrollLeft + piste.clientWidth >= piste.scrollWidth - 4;
      var page = fin ? nbPages() - 1 : Math.floor(i / visibles());
      Array.prototype.forEach.call(points.children, function (p, k) {
        p.setAttribute("aria-current", k === page ? "true" : "false");
      });
      if (prec) prec.disabled = piste.scrollLeft < 4;
      if (suiv) suiv.disabled = fin;
      if (etat) etat.textContent = "Témoignages " + (i + 1) + " à " + Math.min(cartes.length, i + visibles()) + " sur " + cartes.length;
    }
    if (prec) prec.addEventListener("click", function () { aller(cur - 1); });
    if (suiv) suiv.addEventListener("click", function () { aller(cur + 1); });
    piste.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); aller(index() + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); aller(index() - 1); }
    });
    var t;
    piste.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(maj, 60); });
    window.addEventListener("resize", maj);
    maj();
  });

  /* Animation d'arrivée (1,5 s, première visite seulement) */
  var root = document.documentElement;
  var intro = document.querySelector(".intro");
  if (!intro || !root.classList.contains("intro-on")) return;

  var point = intro.querySelector(".point"), barre = intro.querySelector(".barre"), logo = intro.querySelector(".scene img");
  var lent = /intro=lent/.test(location.search) ? 6 : 1;
  var RALENTI = 2500 / 1500;   /* durée réelle : 2,5 s (choix de Pauline), la chronologie ci-dessous reste en base 1500 */
  var fini = false, debut = null, DUREE = 1500;
  try { sessionStorage.setItem("brio-intro-vue", "1"); } catch (e) {}

  function terminer() {
    if (fini) return;
    fini = true;
    root.classList.remove("intro-on");
    intro.remove();
    document.removeEventListener("keydown", touche);
  }
  function touche(e) { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); terminer(); } }
  intro.addEventListener("click", terminer);
  document.addEventListener("keydown", touche);

  function seg(t, a, b) { return Math.min(1, Math.max(0, (t - a) / (b - a))); }
  function sortie(x) { return 1 - Math.pow(1 - x, 3); }
  function rebond(x) { var c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }
  function dedans(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }

  function image(ts) {
    if (fini) return;
    if (debut === null) debut = ts;
    var t = (ts - debut) / (lent * RALENTI);

    var r = point.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;

    var s1 = rebond(seg(t, 120, 320));                 // le point apparaît
    var s2 = sortie(seg(t, 320, 560));                 // la barre se dessine
    var s3 = sortie(seg(t, 520, 800));                 // BRIO apparaît
    var s4 = dedans(seg(t, 860, DUREE));               // le point devient un grand cercle

    barre.style.transform = "scaleY(" + s2 + ")";
    logo.style.opacity = s3 * (1 - seg(t, 860, 1000));
    barre.style.opacity = 1 - seg(t, 860, 1000);

    var d0 = point.offsetWidth || 30;
    var diag = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
    var echelle = s4 > 0 ? 1 + s4 * ((diag * 2.6) / d0 - 1) : s1;
    point.style.transform = "translate(-50%,-50%) scale(" + echelle + ")";

    /* Un trou s'ouvre au centre du cercle jaune et révèle la page */
    var rayon = (d0 * echelle) / 2;
    var trou = s4 > 0 ? Math.max(0, rayon - (60 + 140 * (1 - s4))) : 0;
    intro.style.setProperty("--cx", cx + "px");
    intro.style.setProperty("--cy", cy + "px");
    intro.style.setProperty("--trou", trou + "px");

    if (t >= DUREE) terminer(); else requestAnimationFrame(image);
  }
  requestAnimationFrame(image);
})();

/* Curseur : un point noir qui devient jaune au-dessus des zones noires.
   Seulement avec une souris (pas sur écran tactile). */
(function () {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  var c = document.createElement("div");
  c.className = "curseur";
  c.setAttribute("aria-hidden", "true");
  document.body.appendChild(c);
  document.documentElement.classList.add("curseur-on");

  var SOMBRE = ".sombre, .site-footer, .btn, .intro, .bande-cta";
  var LIEN = "a, button, summary, label, [role=button]";

  document.addEventListener("mousemove", function (e) {
    c.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    c.classList.add("visible");
    var el = e.target instanceof Element ? e.target : null;
    c.classList.toggle("jaune", !!(el && el.closest(SOMBRE) && !el.closest(".point-jaune")));
    c.classList.toggle("lien", !!(el && el.closest(LIEN)));
  }, { passive: true });
  document.addEventListener("mouseleave", function () { c.classList.remove("visible"); });
  document.addEventListener("mousedown", function () { c.classList.add("appui"); });
  document.addEventListener("mouseup", function () { c.classList.remove("appui"); });
})();
