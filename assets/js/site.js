/* =========================================================
   MARISCOZ MÁRQUEZ — SITE SCRIPT
   Language switch (EN/ES), header, mobile nav, reveal,
   home featured dishes and the full menu, from menu-data.js
   ========================================================= */
(function () {
  "use strict";

  /* ---------- UI text ---------- */
  var T = {
    en: {
      navMenu: "Menu", navStory: "Our Story", navSpecials: "Specials", navVisit: "Visit",
      call: "Call", order: "View menu", directions: "Directions",
      heroTag: "Fresh Seafood & Tex-Mex · Cleveland, Texas",
      heroLead: "Gulf oysters, aguachiles, towers and zarandeado, next to the Tex-Mex classics the family has always made.",
      address: "Address", hours: "Hours", phone: "Phone",
      hoursSoon: "[Hours to confirm]", phoneSoon: "[Phone to confirm]",
      featEyebrow: "From our kitchen", featTitle: "House favorites",
      featLead: "The plates people come back for, straight from our kitchen to your table.",
      seeFull: "See the full menu",
      seaTitle: "Seafood", seaText: "Oysters, ceviches, aguachiles, cocktails, towers and seafood boil.",
      texTitle: "Tex-Mex", texText: "Fajitas, molcajete, enchiladas, taco plates and combination plates.",
      explore: "Explore",
      storyEyebrow: "Our story · Since 1986",
      storyTitle: "Three generations at the table",
      storyQuote: "“The z in Mariscoz is the z in Márquez.”",
      storyP1: "In October 1986, a young couple opened a small taquería on the north side of Houston. They had little more than hard work, family and a dream. Over the years, that taquería grew into a small chain and then into full restaurants. For four decades, the family has served Mexican food the way it is served at home: recipes learned beside the stove and handed down from one generation to the next, from grandparents to children, and from children to grandchildren.",
      storyP3: "Forty years after that first taquería, the third generation opens Mariscoz Márquez in Cleveland, Texas, with eyes on the Pacific coast: Sinaloa-style aguachiles and ceviches, zarandeado from Nayarit and fresh Gulf oysters. The Tex-Mex classics he grew up with keep their place at the table. The z is no typo. It is the family name, and the promise that comes with it.",
      statGen: "generations",
      statYears: "years in Houston kitchens",
      statName: "family name",
      lunchWhen: "Monday – Friday · 11 AM – 3 PM", lunchTitle: "Lunch Specials", lunchFrom: "from",
      happyWhen: "Monday – Friday · 12 – 6 PM", happyTitle: "Happy Hour",
      seeLunch: "See lunch specials", seeBar: "See bar menu",
      galEyebrow: "@mariscozmarquez", galTitle: "Fresh from the coast", follow: "Follow us on Instagram",
      revTitle: "Ate with us? Tell Cleveland about it.", revText: "Your Google review helps more families find us.",
      revBtn: "Leave a Google review",
      visitEyebrow: "Visit us", visitTitle: "Come hungry", openMaps: "Open in Google Maps",
      footTag: "Eat Oysters · Love Longer", footExplore: "Explore", footVisit: "Visit", footFollow: "Follow",
      rights: "All rights reserved.",
      menuEyebrow: "Our menu", menuTitle: "Menu", menuScript: "Eat Oysters · Love Longer",
      menuLead: "Seafood from the coast and Tex-Mex from home. Prices subject to change.",
      featured: "House favorite", market: "MKT",
      soonTitle: "Brunch is coming", soonText: "We're preparing a weekend brunch menu. Follow us to be the first to know.",
      soonTag: "Soon",
      photo: "Photo",
      seePhoto: "See photo", photoHint: "Tap a dish with the camera to see its photo. Tap again to hide it."
    },
    es: {
      navMenu: "Menú", navStory: "Historia", navSpecials: "Especiales", navVisit: "Visítanos",
      call: "Llamar", order: "Ver menú", directions: "Cómo llegar",
      heroTag: "Mariscos frescos y Tex-Mex · Cleveland, Texas",
      heroLead: "Ostiones del Golfo, aguachiles, torres y zarandeado, junto a los clásicos Tex-Mex que la familia siempre ha cocinado.",
      address: "Dirección", hours: "Horario", phone: "Teléfono",
      hoursSoon: "[Horario por confirmar]", phoneSoon: "[Teléfono por confirmar]",
      featEyebrow: "De nuestra cocina", featTitle: "Los favoritos de la casa",
      featLead: "Los platillos por los que la gente regresa, directo de nuestra cocina a tu mesa.",
      seeFull: "Ver el menú completo",
      seaTitle: "Mariscos", seaText: "Ostiones, ceviches, aguachiles, cócteles, torres y seafood boil.",
      texTitle: "Tex-Mex", texText: "Fajitas, molcajete, enchiladas, platos de tacos y combinaciones.",
      explore: "Explorar",
      storyEyebrow: "Nuestra historia · Desde 1986",
      storyTitle: "Tres generaciones a la mesa",
      storyQuote: "“La z de Mariscoz es la z de Márquez.”",
      storyP1: "En octubre de 1986, un joven matrimonio abrió una pequeña taquería en el norte de Houston. Tenían poco más que trabajo, familia y un sueño. Con los años, esa taquería se convirtió en una pequeña cadena y después en restaurantes completos. Desde hace cuatro décadas, la familia sirve la comida mexicana como se sirve en casa: recetas aprendidas junto al fogón que pasan de una generación a otra, de los abuelos a los hijos y de los hijos a los nietos.",
      storyP3: "Cuarenta años después de aquella primera taquería, la tercera generación abre Mariscoz Márquez en Cleveland, Texas, con la mirada puesta en la costa del Pacífico: aguachiles y ceviches estilo Sinaloa, zarandeado de Nayarit y ostiones frescos del Golfo. Los clásicos Tex-Mex con los que creció siguen teniendo su lugar en la mesa. La z no es un error. Es el apellido de la familia y la promesa que viene con él.",
      statGen: "generaciones",
      statYears: "años en cocinas de Houston",
      statName: "apellido",
      lunchWhen: "Lunes a viernes · 11 AM – 3 PM", lunchTitle: "Lunch Specials", lunchFrom: "desde",
      happyWhen: "Lunes a viernes · 12 – 6 PM", happyTitle: "Happy Hour",
      seeLunch: "Ver lunch specials", seeBar: "Ver menú de bar",
      galEyebrow: "@mariscozmarquez", galTitle: "Recién llegado de la costa", follow: "Síguenos en Instagram",
      revTitle: "¿Ya nos visitaste? Cuéntale a Cleveland.", revText: "Tu reseña en Google ayuda a que más familias nos encuentren.",
      revBtn: "Déjanos tu reseña en Google",
      visitEyebrow: "Visítanos", visitTitle: "Ven con hambre", openMaps: "Abrir en Google Maps",
      footTag: "Eat Oysters · Love Longer", footExplore: "Explora", footVisit: "Visítanos", footFollow: "Síguenos",
      rights: "Todos los derechos reservados.",
      menuEyebrow: "Nuestro menú", menuTitle: "Menú", menuScript: "Eat Oysters · Love Longer",
      menuLead: "Mariscos de la costa y Tex-Mex de casa. Precios sujetos a cambio.",
      featured: "Favorito de la casa", market: "MKT",
      soonTitle: "Muy pronto: Brunch", soonText: "Estamos preparando un menú de brunch de fin de semana. Síguenos para enterarte primero.",
      soonTag: "Pronto",
      photo: "Foto",
      seePhoto: "Ver foto", photoHint: "Toca un platillo con cámara para ver su foto. Tócalo otra vez para ocultarla."
    }
  };

  var lang = "en", langChosen = false;
  try { lang = localStorage.getItem("mm-lang") || ""; } catch (e) { lang = ""; }
  langChosen = lang === "en" || lang === "es";
  if (lang !== "en" && lang !== "es") {
    lang = ((navigator.language || "en").toLowerCase().indexOf("es") === 0) ? "es" : "en";
  }

  var CAMERA = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ph(label, photo, cls) {
    if (photo) return '<div class="ph ' + (cls || "") + '"><img src="' + esc(photo) + '" alt="' + esc(label) + '" loading="lazy"></div>';
    return '<div class="ph ' + (cls || "") + '"><span class="ph-label">' + CAMERA + T[lang].photo + " · " + esc(label) + "</span></div>";
  }
  function money(p) { if (!p) return ""; return p === "MKT" ? T[lang].market : p; }
  var CAM_SM = '<svg class="cam" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';

  /* ---------- Lightbox (gallery + menu dishes) ---------- */
  var LB = (function () {
    var LBL = {
      en: { close: "Close", prev: "Previous photo", next: "Next photo" },
      es: { close: "Cerrar", prev: "Foto anterior", next: "Foto siguiente" }
    };
    var box = null, slides = [], cur = 0, opener = null, x0 = null;
    function build() {
      box = document.createElement("div");
      box.className = "lb"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.hidden = true;
      box.innerHTML =
        '<button type="button" class="lb-close" data-k="close"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
        '<button type="button" class="lb-nav lb-prev" data-k="prev"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
        '<figure class="lb-fig"><img class="lb-img" alt=""><figcaption class="lb-cap"><div class="lb-row"><span class="lb-name"></span><span class="lb-meta"></span></div><p class="lb-desc"></p><span class="lb-count"></span></figcaption></figure>' +
        '<button type="button" class="lb-nav lb-next" data-k="next"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>';
      document.body.appendChild(box);
      box.addEventListener("click", function (e) {
        var k = e.target.closest("[data-k]");
        if (k) { var a = k.getAttribute("data-k"); if (a === "close") close(); else show(cur + (a === "next" ? 1 : -1)); return; }
        if (!e.target.closest(".lb-img") && !e.target.closest(".lb-cap")) close();
      });
      document.addEventListener("keydown", function (e) {
        if (!box || box.hidden) return;
        if (e.key === "Escape") close();
        else if (e.key === "ArrowRight") show(cur + 1);
        else if (e.key === "ArrowLeft") show(cur - 1);
        else if (e.key === "Tab") {
          var f = Array.prototype.filter.call(box.querySelectorAll("button"), function (b) { return b.offsetParent !== null; }), first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
      box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      box.addEventListener("touchend", function (e) {
        if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
      });
    }
    function show(i) {
      cur = (i + slides.length) % slides.length;
      var s = slides[cur], img = box.querySelector(".lb-img");
      img.src = s.src; img.alt = s.alt || s.title || "";
      box.querySelector(".lb-name").textContent = s.title || "";
      box.querySelector(".lb-meta").textContent = s.meta || "";
      var d = box.querySelector(".lb-desc"); d.textContent = s.desc || ""; d.hidden = !s.desc;
      box.querySelector(".lb-count").textContent = (cur + 1) + " / " + slides.length;
      var multi = slides.length > 1;
      box.querySelectorAll(".lb-nav").forEach(function (n) { n.hidden = !multi; });
      box.querySelector(".lb-count").hidden = !multi;
    }
    function open(list, i, from) {
      if (!box) build();
      slides = list; opener = from;
      var l = LBL[lang]; box.querySelectorAll("[data-k]").forEach(function (b) { b.setAttribute("aria-label", l[b.getAttribute("data-k")]); });
      show(i || 0); box.hidden = false;
      requestAnimationFrame(function () { box.classList.add("on"); });
      document.documentElement.style.overflow = "hidden";
      box.querySelector(".lb-close").focus();
    }
    function close() {
      box.classList.remove("on"); document.documentElement.style.overflow = "";
      setTimeout(function () { box.hidden = true; }, 250);
      if (opener && document.body.contains(opener)) opener.focus();
    }
    return { open: open };
  })();

  /* ---------- Language ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    var d = T[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n"); if (d[k] != null) el.textContent = d[k];
    });
    document.querySelectorAll("[data-en]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + lang);
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set") === lang ? "true" : "false");
    });
    renderFeatured();
    renderMenu();
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-set");
      try { localStorage.setItem("mm-lang", lang); } catch (e) {}
      applyLang();
    });
  });

  /* ---------- Holidays: Dec 1 to Jan 6, turns itself off ---------- */
  function holiday() {
    var d = new Date(), m = d.getMonth(), day = d.getDate();
    var on = (m === 11) || (m === 0 && day <= 6) || /[?&]holiday=1/.test(location.search);
    if (!on || /[?&]holiday=0/.test(location.search)) return;
    document.body.classList.add("is-holiday");
    var bar = document.querySelector(".holiday-bar"); if (bar) bar.hidden = false;
    // Santa hat on the browser-tab icon too
    document.querySelectorAll('link[rel="icon"]').forEach(function (l) { l.href = /48/.test(l.getAttribute("sizes") || "") ? "favicon-holiday-48.png" : "favicon-holiday-192.png"; });
    // the header is taller in December: keep the sticky menu tabs right below it
    var hdr = document.querySelector(".site-header"), tabs = document.querySelector(".menu-tabs-bar"), tq = 0;
    if (hdr && tabs) {
      var fit = function () { tq = 0; tabs.style.top = Math.round(hdr.getBoundingClientRect().height) - 1 + "px"; };
      var q = function () { if (!tq) tq = requestAnimationFrame(fit); };
      window.addEventListener("scroll", q, { passive: true }); window.addEventListener("resize", q);
      hdr.addEventListener("transitionend", q); fit();
    }
    // Santa hat on the header logo
    var logo = document.querySelector(".site-header .brand img");
    if (logo && !document.querySelector(".santa-hat")) {
      var wrapL = document.createElement("span"); wrapL.className = "brand-logo";
      logo.parentNode.insertBefore(wrapL, logo); wrapL.appendChild(logo);
      wrapL.insertAdjacentHTML("beforeend", "<svg class=\"santa-hat\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs> <linearGradient id=\"hr\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\".7\"><stop offset=\"0\" stop-color=\"#EF3D46\"/><stop offset=\".5\" stop-color=\"#C81D2C\"/><stop offset=\"1\" stop-color=\"#76101B\"/></linearGradient> <radialGradient id=\"hf\" cx=\".36\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".6\" stop-color=\"#F4EFE8\"/><stop offset=\"1\" stop-color=\"#C9C0B3\"/></radialGradient> <filter id=\"hz\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"1.1\" numOctaves=\"2\" seed=\"5\"/><feDisplacementMap in=\"SourceGraphic\" scale=\"2.6\"/></filter> <filter id=\"hb\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"2.6\"/></filter> <filter id=\"hb2\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"1.2\"/></filter> <clipPath id=\"hc\"><circle cx=\"100\" cy=\"100\" r=\"49\"/></clipPath> <clipPath id=\"hbody\"><path d=\"M 59.0 71.3 C 61.0 45.3, 82 22, 106 18 C 126 15, 146 22, 160 36 C 166 42, 170 52, 170 62 C 164 54, 157 50, 150 51 C 148 56, 146 61, 141.0 71.3 A 50 50 0 0 0 59.0 71.3 Z\"/></clipPath></defs><g transform=\"rotate(-12 100 100)\"> <g clip-path=\"url(#hc)\" opacity=\".5\"><path d=\"M 60.1 79.1 A 47 47 0 0 1 139.9 79.1\" fill=\"none\" stroke=\"#000\" stroke-width=\"9\" filter=\"url(#hb)\"/></g> <path d=\"M 59.0 71.3 C 61.0 45.3, 82 22, 106 18 C 126 15, 146 22, 160 36 C 166 42, 170 52, 170 62 C 164 54, 157 50, 150 51 C 148 56, 146 61, 141.0 71.3 A 50 50 0 0 0 59.0 71.3 Z\" fill=\"url(#hr)\"/> <g clip-path=\"url(#hbody)\">  <path d=\"M 70 58 C 74 40, 88 27, 106 23\" fill=\"none\" stroke=\"#FF9A9A\" stroke-opacity=\".45\" stroke-width=\"5\" stroke-linecap=\"round\" filter=\"url(#hb)\"/>  <path d=\"M 112 22 C 120 34, 124 44, 124 54\" fill=\"none\" stroke=\"#5E0A15\" stroke-opacity=\".55\" stroke-width=\"3\" stroke-linecap=\"round\" filter=\"url(#hb2)\"/>  <path d=\"M 140 24 C 146 32, 150 40, 152 50\" fill=\"none\" stroke=\"#5E0A15\" stroke-opacity=\".6\" stroke-width=\"3\" stroke-linecap=\"round\" filter=\"url(#hb2)\"/>  <path d=\"M 150 51 C 157 50, 164 54, 170 62 L 176 40 Z\" fill=\"#4E0710\" opacity=\".55\" filter=\"url(#hb2)\"/> </g> <g fill=\"url(#hf)\" filter=\"url(#hz)\"><circle cx=\"57.9\" cy=\"74.1\" r=\"5.8\"/><circle cx=\"60.2\" cy=\"76.1\" r=\"4.0\"/><circle cx=\"54.0\" cy=\"72.4\" r=\"3.6\"/><circle cx=\"60.0\" cy=\"71.1\" r=\"5.0\"/><circle cx=\"62.0\" cy=\"72.5\" r=\"3.7\"/><circle cx=\"56.1\" cy=\"68.9\" r=\"4.8\"/><circle cx=\"61.9\" cy=\"67.8\" r=\"6.3\"/><circle cx=\"63.4\" cy=\"70.5\" r=\"3.9\"/><circle cx=\"58.9\" cy=\"66.5\" r=\"3.9\"/><circle cx=\"64.9\" cy=\"65.2\" r=\"5.7\"/><circle cx=\"67.0\" cy=\"67.7\" r=\"4.3\"/><circle cx=\"61.3\" cy=\"64.0\" r=\"3.8\"/><circle cx=\"66.9\" cy=\"62.7\" r=\"5.3\"/><circle cx=\"69.1\" cy=\"65.5\" r=\"3.9\"/><circle cx=\"64.4\" cy=\"59.5\" r=\"3.8\"/><circle cx=\"69.3\" cy=\"60.5\" r=\"6.1\"/><circle cx=\"72.0\" cy=\"63.4\" r=\"4.9\"/><circle cx=\"66.4\" cy=\"58.4\" r=\"4.6\"/><circle cx=\"71.4\" cy=\"59.0\" r=\"5.0\"/><circle cx=\"74.1\" cy=\"61.0\" r=\"4.3\"/><circle cx=\"70.9\" cy=\"55.3\" r=\"4.5\"/><circle cx=\"75.1\" cy=\"56.5\" r=\"5.5\"/><circle cx=\"77.0\" cy=\"58.9\" r=\"4.2\"/><circle cx=\"73.9\" cy=\"54.0\" r=\"4.5\"/><circle cx=\"78.0\" cy=\"54.2\" r=\"6.1\"/><circle cx=\"79.4\" cy=\"58.6\" r=\"4.4\"/><circle cx=\"75.6\" cy=\"52.4\" r=\"3.7\"/><circle cx=\"80.8\" cy=\"54.6\" r=\"6.0\"/><circle cx=\"82.1\" cy=\"57.6\" r=\"4.0\"/><circle cx=\"80.9\" cy=\"50.6\" r=\"4.1\"/><circle cx=\"84.5\" cy=\"51.8\" r=\"6.0\"/><circle cx=\"86.4\" cy=\"56.0\" r=\"4.1\"/><circle cx=\"82.9\" cy=\"48.5\" r=\"4.8\"/><circle cx=\"87.3\" cy=\"52.2\" r=\"5.2\"/><circle cx=\"88.3\" cy=\"55.1\" r=\"4.3\"/><circle cx=\"86.7\" cy=\"48.9\" r=\"4.1\"/><circle cx=\"91.0\" cy=\"50.7\" r=\"6.2\"/><circle cx=\"92.3\" cy=\"54.2\" r=\"4.4\"/><circle cx=\"91.2\" cy=\"47.9\" r=\"4.8\"/><circle cx=\"95.3\" cy=\"49.6\" r=\"6.0\"/><circle cx=\"95.0\" cy=\"54.0\" r=\"3.6\"/><circle cx=\"94.8\" cy=\"47.4\" r=\"3.6\"/><circle cx=\"97.7\" cy=\"50.6\" r=\"5.4\"/><circle cx=\"97.6\" cy=\"54.5\" r=\"3.7\"/><circle cx=\"97.2\" cy=\"46.7\" r=\"3.5\"/><circle cx=\"102.5\" cy=\"49.9\" r=\"5.1\"/><circle cx=\"101.1\" cy=\"53.9\" r=\"4.0\"/><circle cx=\"101.0\" cy=\"45.9\" r=\"4.9\"/><circle cx=\"105.2\" cy=\"50.3\" r=\"5.0\"/><circle cx=\"104.1\" cy=\"54.0\" r=\"3.9\"/><circle cx=\"106.3\" cy=\"47.3\" r=\"3.5\"/><circle cx=\"109.6\" cy=\"50.9\" r=\"5.1\"/><circle cx=\"108.0\" cy=\"55.1\" r=\"4.2\"/><circle cx=\"110.5\" cy=\"46.8\" r=\"4.5\"/><circle cx=\"111.6\" cy=\"51.6\" r=\"5.1\"/><circle cx=\"111.8\" cy=\"55.1\" r=\"4.6\"/><circle cx=\"112.5\" cy=\"48.3\" r=\"4.6\"/><circle cx=\"116.6\" cy=\"52.2\" r=\"6.0\"/><circle cx=\"115.0\" cy=\"55.7\" r=\"3.8\"/><circle cx=\"116.5\" cy=\"49.3\" r=\"3.5\"/><circle cx=\"117.7\" cy=\"53.6\" r=\"5.3\"/><circle cx=\"118.0\" cy=\"56.4\" r=\"4.1\"/><circle cx=\"121.3\" cy=\"50.0\" r=\"4.8\"/><circle cx=\"121.5\" cy=\"55.3\" r=\"5.2\"/><circle cx=\"119.6\" cy=\"58.5\" r=\"4.4\"/><circle cx=\"124.5\" cy=\"51.7\" r=\"4.2\"/><circle cx=\"125.5\" cy=\"56.4\" r=\"5.0\"/><circle cx=\"123.8\" cy=\"59.4\" r=\"4.6\"/><circle cx=\"127.3\" cy=\"53.9\" r=\"3.7\"/><circle cx=\"128.3\" cy=\"59.1\" r=\"6.0\"/><circle cx=\"126.6\" cy=\"62.2\" r=\"4.1\"/><circle cx=\"131.0\" cy=\"55.8\" r=\"3.7\"/><circle cx=\"129.8\" cy=\"60.6\" r=\"6.2\"/><circle cx=\"128.7\" cy=\"64.2\" r=\"4.7\"/><circle cx=\"134.0\" cy=\"58.2\" r=\"4.0\"/><circle cx=\"133.1\" cy=\"63.3\" r=\"4.9\"/><circle cx=\"131.9\" cy=\"66.0\" r=\"4.2\"/><circle cx=\"136.5\" cy=\"60.9\" r=\"4.7\"/><circle cx=\"136.1\" cy=\"66.1\" r=\"5.3\"/><circle cx=\"132.8\" cy=\"67.8\" r=\"4.3\"/><circle cx=\"138.1\" cy=\"62.5\" r=\"3.7\"/><circle cx=\"138.7\" cy=\"68.7\" r=\"5.5\"/><circle cx=\"136.1\" cy=\"69.9\" r=\"4.1\"/><circle cx=\"141.7\" cy=\"66.3\" r=\"4.2\"/><circle cx=\"139.9\" cy=\"71.1\" r=\"5.5\"/><circle cx=\"136.5\" cy=\"72.7\" r=\"4.6\"/><circle cx=\"142.9\" cy=\"67.9\" r=\"4.5\"/><circle cx=\"142.2\" cy=\"73.8\" r=\"5.6\"/><circle cx=\"139.8\" cy=\"75.3\" r=\"3.6\"/><circle cx=\"145.2\" cy=\"71.9\" r=\"3.9\"/><circle cx=\"56.7\" cy=\"75.0\" r=\"6.2\"/><circle cx=\"143.3\" cy=\"75.0\" r=\"6.2\"/></g> <ellipse cx=\"100.0\" cy=\"49.0\" rx=\"26\" ry=\"2.2\" fill=\"#fff\" opacity=\".55\" filter=\"url(#hb2)\"/> <g filter=\"url(#hz)\"><circle cx=\"171\" cy=\"70\" r=\"9.5\" fill=\"url(#hf)\"/></g> <circle cx=\"168\" cy=\"66.5\" r=\"3.4\" fill=\"#fff\" opacity=\".85\" filter=\"url(#hb2)\"/></g></svg>");
    }
    // "Happy Holidays" over the hero title
    var tag = document.querySelector(".hero .eyebrow");
    if (tag && !document.querySelector(".hero-holiday")) {
      tag.insertAdjacentHTML("beforebegin", '<p class="hero-holiday"><span class="hh-star" aria-hidden="true">✦</span><span data-en="Happy Holidays" data-es="Felices Fiestas">' + (lang === "es" ? "Felices Fiestas" : "Happy Holidays") + '</span><span class="hh-star" aria-hidden="true">✦</span></p>');
    }
    var cv = document.querySelector(".hero-sparkle"); if (!cv || !cv.getContext) return;
    cv.hidden = false;
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0, P = [];
    var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function size() {
      var r = cv.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(70, Math.max(28, W * H / 22000)));
      P = []; for (var i = 0; i < n; i++) P.push(make(true));
    }
    function make(any) {
      // more sparkles near the top, fewer over the text at the bottom
      var y = Math.pow(Math.random(), 1.7) * H * 0.85;
      return { x: Math.random() * W, y: any ? y : H * (0.2 + Math.random() * 0.5), r: 0.6 + Math.random() * 1.8,
        ph: Math.random() * 6.28, sp: 1.2 + Math.random() * 2.2, vy: -(0.18 + Math.random() * 0.42), vx: (Math.random() - 0.5) * 0.22,
        star: Math.random() < 0.18 };
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) {
        var p = P[i], a = 0.25 + 0.75 * Math.pow((Math.sin(t / 1000 * p.sp + p.ph) + 1) / 2, 2);
        if (!still) { p.y += p.vy; p.x += p.vx; if (p.y < -10) { P[i] = make(false); P[i].y = H * 0.85; continue; } }
        var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        g.addColorStop(0, "rgba(255,226,150," + (0.9 * a) + ")"); g.addColorStop(0.35, "rgba(226,170,69," + (0.35 * a) + ")"); g.addColorStop(1, "rgba(226,170,69,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 6, 0, 6.283); ctx.fill();
        if (p.star && a > 0.6) {
          ctx.strokeStyle = "rgba(255,236,180," + ((a - 0.6) * 1.6) + ")"; ctx.lineWidth = 0.8;
          var L = p.r * 7 * a; ctx.beginPath(); ctx.moveTo(p.x - L, p.y); ctx.lineTo(p.x + L, p.y); ctx.moveTo(p.x, p.y - L); ctx.lineTo(p.x, p.y + L); ctx.stroke();
        }
      }
    }
    var visible = true, raf = 0;
    function loop(t) { draw(t); raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0; }
    size(); window.addEventListener("resize", size);
    // with "reduce motion" on, the sparkles still twinkle in place but do not drift
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop); }).observe(cv);
    document.addEventListener("visibilitychange", function () { if (!document.hidden && visible && !raf) raf = requestAnimationFrame(loop); });
    raf = requestAnimationFrame(loop);
  }

  /* ---------- Browser tab: call people back when they switch tabs ---------- */
  function tabCallback() {
    var title = document.title, timer = 0, on = false, links, saved, badge;
    var MSG = { en: "🦐 Don't go! Your oysters are waiting", es: "🦐 ¡No te vayas! Tus ostiones te esperan" };
    function makeBadge(src, done) {
      var img = new Image(); img.onload = function () {
        try {
          var c = document.createElement("canvas"); c.width = c.height = 64; var x = c.getContext("2d");
          x.drawImage(img, 0, 0, 64, 64);
          x.beginPath(); x.arc(50, 14, 12, 0, 6.283); x.fillStyle = "#E2AA45"; x.fill(); x.lineWidth = 3; x.strokeStyle = "#07121F"; x.stroke();
          done(c.toDataURL("image/png"));
        } catch (e) { done(null); }
      }; img.src = src;
    }
    function set(href) { links.forEach(function (l) { l.href = href; }); }
    document.addEventListener("visibilitychange", function () {
      links = links || Array.prototype.slice.call(document.querySelectorAll('link[rel="icon"]'));
      if (document.hidden) {
        title = document.title; saved = links.map(function (l) { return l.href; });
        document.title = MSG[lang] || MSG.en;
        var go = function () { timer = setInterval(function () { on = !on; set(on && badge ? badge : saved[saved.length - 1]); }, 1000); };
        if (badge === undefined) makeBadge(saved[saved.length - 1], function (b) { badge = b; go(); }); else go();
      } else {
        clearInterval(timer); timer = 0; on = false; document.title = title;
        if (saved) links.forEach(function (l, i) { l.href = saved[i]; });
      }
    });
  }

  /* ---------- First visit: ask which language ---------- */
  function langPicker() {
    if (langChosen) return;
    var flag = function (code) { var b = document.querySelector('.lang button[data-set="' + code + '"] svg'); return b ? b.outerHTML : ""; };
    var w = document.createElement("div");
    w.className = "lang-pick"; w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-labelledby", "lp-t");
    w.innerHTML = '<div class="lp-card"><img src="assets/img/logo-sm.webp?v=11" alt="" width="96" height="94">' +
      '<p class="lp-t" id="lp-t">Choose your language<span>Elige tu idioma</span></p>' +
      '<div class="lp-btns"><button type="button" data-pick="en">' + flag("en") + '<span>English</span></button>' +
      '<button type="button" data-pick="es">' + flag("es") + '<span>Español</span></button></div></div>';
    document.body.appendChild(w);
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(function () { w.classList.add("on"); });
    var first = w.querySelector('[data-pick="' + lang + '"]'); if (first) first.focus();
    w.addEventListener("click", function (e) {
      var b = e.target.closest("[data-pick]"); if (!b) return;
      lang = b.getAttribute("data-pick"); langChosen = true;
      try { localStorage.setItem("mm-lang", lang); } catch (err) {}
      applyLang();
      w.classList.remove("on"); document.documentElement.style.overflow = "";
      setTimeout(function () { w.remove(); }, 400);
    });
  }

  /* ---------- Header + mobile nav ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var nav = document.querySelector(".nav");
  document.querySelectorAll("[data-nav-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      document.querySelector(".menu-toggle").setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  if (nav) nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); }); });

  /* ---------- Reveal ---------- */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  function watchReveal(root) {
    (root || document).querySelectorAll(".reveal:not(.in)").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
  }

  /* ---------- Data helpers ---------- */
  var M = window.MM_MENU;
  function findItem(name) {
    if (!M) return null;
    for (var t = 0; t < M.tabs.length; t++) for (var s = 0; s < M.tabs[t].sections.length; s++) {
      var sec = M.tabs[t].sections[s];
      for (var i = 0; i < (sec.items || []).length; i++) if (sec.items[i].name === name) return { item: sec.items[i], sec: sec, tab: M.tabs[t] };
    }
    return null;
  }
  function itemPrice(it, sec) {
    if (it.price) return money(it.price);
    if (it.prices) { var ps = it.prices.filter(Boolean); return ps.length ? money(ps[0]) : ""; }
    return "";
  }

  /* ---------- Home: featured dishes ---------- */
  var HOME_FEATURED = ["Torre de Mariscos", "Camarones Roca", "Molcajete", "Fresh Raw Oysters"];
  function renderFeatured() {
    var root = document.getElementById("featured-root"); if (!root || !M) return;
    var cards = HOME_FEATURED.map(function (n) {
      var f = findItem(n); if (!f) return "";
      var title = n === "Verdes" ? "Aguachiles Verdes" : n;
      var num = String(HOME_FEATURED.indexOf(n) + 1).padStart(2, "0");
      var desc = f.item[lang] || "";
      return '<a class="dish reveal" href="menu.html#' + f.sec.id + '"><span class="dish-num">' + num + '</span>' + ph(title, f.item.photo) +
        '<div class="dish-meta"><h3>' + esc(title) + '</h3><span class="price">' + esc(itemPrice(f.item, f.sec)) + "</span></div>" +
        (desc ? "<p>" + esc(desc) + "</p>" : "") + "</a>";
    });
    // two staggered columns: 1 & 3 on the left (wide), 2 & 4 on the right
    var left = "", right = "";
    cards.forEach(function (c, i) { c = c.replace('class="dish reveal"', 'class="dish d' + (i + 1) + ' reveal"'); if (i % 2 === 0) left += c; else right += c; });
    root.innerHTML = '<div class="dcol dcol-a">' + left + '</div><div class="dcol dcol-b">' + right + "</div>";
    watchReveal(root);
  }

  /* ---------- Menu page ---------- */
  // the 5 signature dishes shown big at the top of their section
  var INSIGNIA = {
    "Torre de Mariscos": "assets/img/food/torre-mariscos.webp",
    "Camarones Roca": "assets/img/food/camarones-roca-limpia.webp",
    "Fresh Raw Oysters": "assets/img/food/ostiones.webp",
    "Caldo de Mariscos": "assets/img/food/caldo-mariscos.webp",
    "Molcajete": "assets/img/food/molcajete.webp"
  };
  var activeTab = null;
  function renderItem(it, sec) {
    if (it.group) return '<div class="group-label">' + esc(it.group[lang]) + "</div>";
    var right;
    if (it.prices) {
      right = it.prices.map(function (p) { return '<span class="p' + (p ? "" : " empty") + '">' + (p ? esc(money(p)) : "–") + "</span>"; }).join("");
    } else {
      right = '<span class="price">' + esc(money(it.price)) + "</span>";
    }
    var desc = it[lang];
    var pics = itemPhotos(it), name, key = sec.id + "|" + sec.items.indexOf(it);
    if (pics.length) {
      name = '<button type="button" class="item-name item-photo-btn" data-photo-key="' + key + '" aria-expanded="false" aria-controls="dr-' + key.replace("|", "-") + '" aria-label="' + esc(T[lang].seePhoto + ": " + it.name) + '">' +
        '<span>' + esc(it.name) + '</span>' + CAM_SM + (pics.length > 1 ? '<span class="pic-count">' + pics.length + "</span>" : "") + "</button>";
    } else {
      name = '<span class="item-name">' + esc(it.name) + "</span>";
    }
    var drawer = pics.length ? '<div class="item-drawer" id="dr-' + key.replace("|", "-") + '" hidden>' + pics.map(function (src) {
      return '<img data-src="' + esc(src) + '" alt="' + esc(it.name) + '">'; }).join("") + "</div>" : "";
    return '<div class="item' + (pics.length ? " has-photo" : "") + '"><div class="item-top">' + name + '<span class="item-lead" aria-hidden="true"></span>' + right + "</div>" +
      (desc ? '<p class="item-desc">' + esc(desc) + "</p>" : "") + drawer + "</div>";
  }
  function itemPhotos(it) { return it.photos ? it.photos : (it.photo ? [it.photo] : []); }
  function itemPriceText(it, sec) {
    if (it.price) return money(it.price);
    if (!it.prices) return "";
    return it.prices.map(function (p, i) { return p ? (sec.cols ? sec.cols[lang][i] + " " : "") + money(p) : ""; }).filter(Boolean).join(" · ");
  }
  function renderSection(sec) {
    var h = '<section class="menu-section' + (sec.highlight ? " highlight" : "") + '" id="' + sec.id + '">';
    var alt = sec.en !== sec.es ? '<span class="alt">' + esc(lang === "en" ? sec.es : sec.en) + "</span>" : "";
    h += '<div class="menu-section-head"><h2 class="h-display">' + esc(sec[lang]) + alt + "</h2>";
    var note = lang === "en" ? sec.noteEn : sec.noteEs;
    if (note) h += '<p class="note">' + esc(note) + "</p>";
    h += "</div>";
    if (sec.banner) h += '<figure class="insignia bar-banner' + (sec.banner.tall ? " tall" : "") + '"><button type="button" class="insignia-zoom banner-zoom" data-src="' + esc(sec.banner.src) + '" data-cap="' + esc(sec.banner[lang]) + '" aria-label="' + esc(sec.banner[lang]) + '">' + ph(sec.banner[lang], sec.banner.src) +
      '<span class="zoom-ic" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span></button><figcaption><span class="feat-name">' + esc(sec.banner[lang]) + "</span></figcaption></figure>";
    var feats = (sec.items || []).filter(function (it) { return INSIGNIA[it.name]; });
    if (feats.length) h += feats.map(function (it) {
      return '<figure class="insignia"><button type="button" class="insignia-zoom" data-sec="' + sec.id + '" data-idx="' + sec.items.indexOf(it) + '" aria-label="' + esc(T[lang].seePhoto + ": " + it.name) + '">' + ph(it.name, INSIGNIA[it.name]) +
        '<span class="zoom-ic" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span></button>' + '<figcaption><span class="feat-name">' + esc(it.name) + '</span><span class="badge">' + T[lang].featured + "</span></figcaption></figure>";
    }).join("");
    if (sec.cols) h += '<div class="cols-head">' + sec.cols[lang].map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") + "</div>";
    if (sec.items) h += sec.items.map(function (i) { return renderItem(i, sec); }).join("");
    if (sec.list) h += '<ul class="beer-list">' + sec.list.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>";
    return h + "</section>";
  }
  function renderMenu() {
    var tabsEl = document.getElementById("menu-tabs"), body = document.getElementById("menu-root"), chips = document.getElementById("section-chips");
    if (!tabsEl || !body || !M) return;
    if (!activeTab) {
      var hash = (location.hash || "").slice(1);
      activeTab = M.tabs[0].id;
      M.tabs.forEach(function (t) { if (t.id === hash) activeTab = t.id; t.sections.forEach(function (s) { if (s.id === hash) activeTab = t.id; }); });
    }
    tabsEl.innerHTML = M.tabs.map(function (t) {
      return '<button type="button" role="tab" aria-selected="' + (t.id === activeTab) + '" aria-controls="panel-' + t.id + '" data-tab="' + t.id + '">' +
        esc(t[lang]) + (t.soon ? '<span class="soon">' + T[lang].soonTag + "</span>" : "") + "</button>";
    }).join("");
    var tab = M.tabs.filter(function (t) { return t.id === activeTab; })[0];
    chips.innerHTML = tab.sections.map(function (s) { return '<a href="#' + s.id + '">' + esc(s[lang]) + "</a>"; }).join("");
    if (tab.soon) {
      body.innerHTML = '<div class="soon-panel"><span class="eyebrow center">' + T[lang].soonTag + '</span><h2 class="h-display">' + T[lang].soonTitle + "</h2><p>" + T[lang].soonText +
        '</p><a class="btn" href="https://www.instagram.com/mariscozmarquez" target="_blank" rel="noopener">Instagram</a></div>';
    } else {
      body.innerHTML = '<div class="menu-grid" id="panel-' + tab.id + '" role="tabpanel">' + tab.sections.map(renderSection).join("") + "</div>";
    }
    var notes = document.getElementById("menu-notes");
    if (notes) notes.innerHTML = M.notes[lang].map(function (n) { return "<p style=\"margin:0\">" + esc(n) + "</p>"; }).join("");
    tabsEl.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        activeTab = b.getAttribute("data-tab");
        renderMenu();
        var top = document.querySelector(".menu-tabs-bar").getBoundingClientRect().top + window.scrollY - 72;
        if (window.scrollY > top) window.scrollTo({ top: top, behavior: "smooth" });
        try { history.replaceState(null, "", "#" + activeTab); } catch (e) {}
      });
    });
    watchReveal(body);
  }
  // tap a signature photo: open it big and complete
  document.addEventListener("click", function (e) {
    var z = e.target.closest && e.target.closest(".insignia-zoom"); if (!z) return;
    if (z.classList.contains("banner-zoom")) { LB.open([{ src: z.getAttribute("data-src"), title: z.getAttribute("data-cap"), alt: z.getAttribute("data-cap") }], 0, z); return; }
    var sec = null; (window.MM_MENU.tabs || []).forEach(function (t) { t.sections.forEach(function (x) { if (x.id === z.getAttribute("data-sec")) sec = x; }); });
    if (!sec) return;
    var it = sec.items[+z.getAttribute("data-idx")];
    LB.open([{ src: INSIGNIA[it.name], title: it.name, alt: it.name, meta: itemPriceText(it, sec), desc: it[lang] || "" }], 0, z);
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".item-photo-btn"); if (!b) return;
    var dr = document.getElementById(b.getAttribute("aria-controls")); if (!dr) return;
    var open = b.getAttribute("aria-expanded") !== "true";
    if (open) {
      dr.querySelectorAll("img[data-src]").forEach(function (im) {
        im.addEventListener("load", function () { if (im.naturalHeight > im.naturalWidth) { im.classList.add("tall"); im.style.aspectRatio = String(Math.max(im.naturalWidth / im.naturalHeight, 2 / 3)); } });
        im.src = im.getAttribute("data-src"); im.removeAttribute("data-src");
      });
      dr.hidden = false; requestAnimationFrame(function () { dr.classList.add("open"); });
    } else {
      dr.classList.remove("open"); setTimeout(function () { if (!dr.classList.contains("open")) dr.hidden = true; }, 350);
    }
    b.setAttribute("aria-expanded", String(open));
    b.closest(".item").classList.toggle("is-open", open);
  });

  applyLang();
  holiday();
  tabCallback();
  langPicker();
  watchReveal();
  /* ---------- Gallery: click a photo to see it whole ---------- */
  (function () {
    var gal = document.querySelector(".gallery"); if (!gal) return;
    var imgs = Array.prototype.slice.call(gal.querySelectorAll(".ph img")); if (!imgs.length) return;
    var EXPAND = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
    var slides = imgs.map(function (img) { return { src: img.getAttribute("src"), alt: img.alt, title: img.alt }; });
    var buttons = imgs.map(function (img, i) {
      var ph = img.parentElement, b = document.createElement("button");
      b.type = "button"; b.className = ph.className + " gal-btn";
      while (ph.firstChild) b.appendChild(ph.firstChild);
      var ic = document.createElement("span"); ic.className = "gal-zoom"; ic.innerHTML = EXPAND; b.appendChild(ic);
      ph.parentNode.replaceChild(b, ph);
      b.addEventListener("click", function () { LB.open(slides, i, b); });
      return b;
    });
    function labels() { buttons.forEach(function (b, i) { b.setAttribute("aria-label", T[lang].seePhoto + ": " + imgs[i].alt); }); }
    labels();
    document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", labels); });
  })();

  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();
