/* MS Ventures - shared site behaviour (vanilla JS, no build step) */
(function () {
  "use strict";

  var CFG = window.MSV_CONFIG || {};
  var BRAND = CFG.brand || "MS Ventures";

  var ICONS = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.23 8.23 0 0 1 8.24 8.24c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.64 4.19 3.7.59.25 1.04.41 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.9 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>'
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function telHref(p) { return "tel:" + String(p || "").replace(/[^\d+]/g, ""); }

  function vehicleTitle(v) {
    return [v.brand === "Various" ? "" : v.brand, v.model, v.trim].filter(Boolean).join(" ");
  }

  function categoryName(data, slug) {
    var c = (data.categories || []).find(function (x) { return x.slug === slug; });
    return c ? c.name : slug;
  }

  function generalWa() { return CFG.generalWaLink ? CFG.generalWaLink() : "#"; }
  function quoteWa() { return CFG.quoteWaLink ? CFG.quoteWaLink() : generalWa(); }
  function vehicleWa(v, catName) { return CFG.vehicleWaLink ? CFG.vehicleWaLink(v, catName) : generalWa(); }

  /* ---------- Chrome: top bar, header, footer, floating button ---------- */
  function renderChrome() {
    var page = document.body.getAttribute("data-page") || "";
    var topbar = document.getElementById("topbar");
    if (topbar) {
      topbar.innerHTML =
        '<div class="container">' +
        '<span class="hide-sm">' + esc(CFG.address || "") + "</span>" +
        '<span><a href="' + telHref(CFG.phone) + '">' + esc(CFG.phone || "") + '</a> &nbsp;·&nbsp; <a href="mailto:' + esc(CFG.email || "") + '">' + esc(CFG.email || "") + "</a>" +
        (CFG.showPlaceholderNotice ? ' &nbsp;<span class="placeholder-tag">(placeholder contact)</span>' : "") +
        "</span></div>";
    }

    var header = document.getElementById("site-header");
    if (header) {
      var links = [
        ["inventory.html", "Inventory", "inventory"],
        ["index.html#categories", "Categories", "categories"],
        ["index.html#process", "Export Process", "process"],
        ["index.html#about", "About", "about"],
        ["index.html#contact", "Contact", "contact"]
      ];
      header.innerHTML =
        '<div class="container header-inner">' +
        '<a class="brand" href="index.html" aria-label="' + esc(BRAND) + ' home"><span class="brand-mark">MS</span>' +
        '<span class="brand-text"><strong>' + esc(BRAND) + "</strong><span>" + esc(CFG.tagline || "Vehicle Export") + "</span></span></a>" +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
        '<nav class="nav" id="main-nav" aria-label="Main navigation">' +
        links.map(function (l) {
          var current = (l[2] === "inventory" && (page === "inventory" || page === "vehicle")) ? ' aria-current="page"' : "";
          return '<a href="' + l[0] + '"' + current + ">" + l[1] + "</a>";
        }).join("") +
        '<a class="btn btn-wa btn-sm" data-wa-general target="_blank" rel="noopener" href="' + generalWa() + '">' + ICONS.wa + " WhatsApp Us</a>" +
        "</nav>" +
        '<a class="btn btn-wa btn-sm header-cta" data-wa-general target="_blank" rel="noopener" href="' + generalWa() + '">' + ICONS.wa + " WhatsApp Us</a>" +
        "</div>";

      var toggle = header.querySelector(".nav-toggle");
      var nav = header.querySelector(".nav");
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.addEventListener("click", function (e) {
        if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
      });
    }

    var footer = document.getElementById("site-footer");
    if (footer) {
      footer.innerHTML =
        '<div class="container footer-grid">' +
        '<div class="footer-brand"><a class="brand" href="index.html"><span class="brand-mark">MS</span><span class="brand-text"><strong>' + esc(BRAND) + "</strong><span>" + esc(CFG.tagline || "") + "</span></span></a>" +
        "<p>Dubai-based export partner supplying new passenger, commercial, fleet, modified and emergency vehicles, plus parts, to dealers, fleets and organisations worldwide.</p></div>" +
        '<div><h3>Explore</h3><ul><li><a href="inventory.html">All Inventory</a></li><li><a href="index.html#categories">Vehicle Categories</a></li><li><a href="index.html#process">Export Process</a></li><li><a href="index.html#about">About ' + esc(BRAND) + "</a></li></ul></div>" +
        '<div><h3>Categories</h3><ul id="footer-cats"></ul></div>' +
        '<div><h3>Contact</h3><ul><li><a data-wa-general target="_blank" rel="noopener" href="' + generalWa() + '">WhatsApp: ' + esc(CFG.whatsappDisplay || "") + "</a></li>" +
        '<li><a href="' + telHref(CFG.phone) + '">Phone: ' + esc(CFG.phone || "") + "</a></li>" +
        '<li><a href="mailto:' + esc(CFG.email || "") + '">' + esc(CFG.email || "") + "</a></li>" +
        "<li>" + esc(CFG.address || "") + "</li></ul></div>" +
        "</div>" +
        '<div class="container footer-bottom"><span>&copy; ' + new Date().getFullYear() + " " + esc(BRAND) + ". All rights reserved.</span>" +
        '<span class="disclaimer">Vehicle illustrations are placeholders. Brand names are trademarks of their respective owners and are used only to describe available vehicles.</span></div>';
    }

    var float = document.createElement("a");
    float.className = "wa-float";
    float.href = generalWa();
    float.target = "_blank";
    float.rel = "noopener";
    float.setAttribute("aria-label", "Chat with " + BRAND + " on WhatsApp");
    float.innerHTML = ICONS.wa + "<span>Enquire on WhatsApp</span>";
    document.body.appendChild(float);

    document.querySelectorAll("[data-wa-general]").forEach(function (a) { a.href = generalWa(); });
    document.querySelectorAll("[data-wa-quote]").forEach(function (a) { a.href = quoteWa(); });
    document.querySelectorAll("[data-brand]").forEach(function (el) { el.textContent = BRAND; });
  }

  /* ---------- Data ---------- */
  function loadData() {
    return fetch("data/inventory.json", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("Could not load inventory (" + r.status + ")");
      return r.json();
    });
  }

  function showError(el, err) {
    el.innerHTML = '<div class="empty"><h3>Inventory could not be loaded</h3><p>' + esc(err && err.message ? err.message : "Please try again.") +
      ' If you opened this file directly from your computer, view it through a web server or the hosted site.</p><a class="btn btn-wa" target="_blank" rel="noopener" href="' + generalWa() + '">' + ICONS.wa + " Ask on WhatsApp</a></div>";
  }

  /* ---------- Visuals ---------- */
  // Uses the local image file from inventory.json when present; if it fails to load,
  // falls back to the generated SVG illustration for that body style.
  function visual(v, opts) {
    opts = opts || {};
    var art = window.MSV_ART ? window.MSV_ART(v.art || v.category, { color: v.color, label: opts.label, alt: opts.alt }) : "";
    if (!v.image) return art;
    return '<img class="veh-img" src="' + esc(v.image) + '" alt="' + esc(opts.alt || "Vehicle illustration") + '" loading="lazy" decoding="async"' +
      ' data-art="' + esc(v.art || v.category || "") + '" data-color="' + esc(v.color || "") + '"' +
      (opts.label ? ' data-label="' + esc(opts.label) + '"' : "") + ' onerror="window.MSV_IMG_FALLBACK && window.MSV_IMG_FALLBACK(this)">';
  }
  window.MSV_IMG_FALLBACK = function (img) {
    if (!window.MSV_ART || img.getAttribute("data-fallback-done")) return;
    img.setAttribute("data-fallback-done", "1");
    var wrap = document.createElement("div");
    wrap.innerHTML = window.MSV_ART(img.getAttribute("data-art"), { color: img.getAttribute("data-color"), label: img.getAttribute("data-label"), alt: img.getAttribute("alt") });
    if (wrap.firstChild) img.parentNode.replaceChild(wrap.firstChild, img);
  };

  /* ---------- Cards ---------- */
  function specList(v) {
    var items = [];
    if (v.category === "parts") {
      items.push(v.condition || "New");
      if (v.color && v.color !== "N/A") items.push(v.color);
    } else {
      if (v.engine && v.engine !== "N/A") items.push(v.engine);
      if (v.transmission && v.transmission !== "N/A") items.push(v.transmission);
      if (v.seats) items.push(v.seats + " seats");
      if (v.steering && v.steering !== "N/A") items.push(v.steering);
    }
    return '<ul class="specs">' + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
  }

  function vehicleCard(v, data) {
    var cat = categoryName(data, v.category);
    var title = vehicleTitle(v);
    var url = "vehicle.html?id=" + encodeURIComponent(v.id);
    return '<article class="vcard">' +
      '<a class="vcard-media" href="' + url + '" aria-label="View details: ' + esc(title) + '">' +
      visual(v, { alt: title + " illustration" }) +
      '<span class="badge">' + esc(cat) + "</span>" +
      (v.year ? '<span class="badge badge-right">' + esc(v.year) + "</span>" : "") +
      "</a>" +
      '<div class="vcard-body"><span class="vcard-id">Stock ID ' + esc(v.id) + "</span>" +
      '<h3><a href="' + url + '">' + esc(title) + "</a></h3>" +
      specList(v) +
      '<div class="vcard-price">Price: <strong>' + esc(v.price || "POA") + "</strong></div>" +
      '<div class="vcard-actions"><a class="btn btn-outline-dark btn-sm" href="' + url + '">View Details</a>' +
      '<a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + vehicleWa(v, cat) + '" aria-label="Inquire about ' + esc(title) + ' on WhatsApp">' + ICONS.wa + " Inquire</a></div>" +
      "</div></article>";
  }

  /* ---------- Home ---------- */
  function initHome(data) {
    var feat = document.getElementById("featured-grid");
    if (feat) {
      var list = data.vehicles.filter(function (v) { return v.featured; }).slice(0, 8);
      feat.innerHTML = list.map(function (v) { return vehicleCard(v, data); }).join("");
    }

    var counts = {};
    data.vehicles.forEach(function (v) { counts[v.category] = (counts[v.category] || 0) + 1; });

    var cats = document.getElementById("category-grid");
    if (cats) {
      cats.innerHTML = data.categories.map(function (c) {
        return '<a class="cat-card" href="inventory.html?cat=' + encodeURIComponent(c.slug) + '">' +
          '<div class="cat-media"><img class="veh-img" src="assets/img/category-' + esc(c.slug) + '.svg" alt="' + esc(c.name) + ' illustration" loading="lazy" data-art="' + esc(c.art) + '" data-color="Silver" onerror="window.MSV_IMG_FALLBACK && window.MSV_IMG_FALLBACK(this)"></div>' +
          '<div class="cat-body"><span class="cat-group">' + esc(c.group) + "</span><h3>" + esc(c.name) + "</h3><p>" + esc(c.blurb) + "</p>" +
          '<span class="cat-link">Browse ' + esc(c.name) + ' &rarr;</span><span class="cat-count">' + (counts[c.slug] || 0) + " listed</span></div></a>";
      }).join("");
    }

    var pc = document.getElementById("portfolio-cats");
    if (pc) {
      pc.innerHTML = data.categories.map(function (c) {
        return '<a href="inventory.html?cat=' + encodeURIComponent(c.slug) + '">' + esc(c.name) + "</a>";
      }).join("");
    }

    var brands = document.getElementById("brand-list");
    if (brands) {
      var names = ["Toyota", "Nissan", "Mitsubishi", "Ford", "Mercedes-Benz", "Lexus", "Land Rover", "GMC", "Chevrolet", "BMW", "Suzuki", "Hyundai", "Isuzu"];
      brands.innerHTML = names.map(function (b) {
        return '<li><a href="inventory.html?brand=' + encodeURIComponent(b) + '">' + esc(b) + "</a></li>";
      }).join("");
    }

    var fc = document.getElementById("footer-cats");
    if (fc) {
      fc.innerHTML = data.categories.map(function (c) {
        return '<li><a href="inventory.html?cat=' + encodeURIComponent(c.slug) + '">' + esc(c.name) + "</a></li>";
      }).join("");
    }
  }

  /* ---------- Inventory ---------- */
  function initInventory(data) {
    var grid = document.getElementById("inventory-grid");
    if (!grid) return;
    var params = new URLSearchParams(window.location.search);
    var f = {
      q: document.getElementById("f-search"),
      cat: document.getElementById("f-category"),
      brand: document.getElementById("f-brand"),
      steering: document.getElementById("f-steering"),
      transmission: document.getElementById("f-transmission"),
      fuel: document.getElementById("f-fuel"),
      year: document.getElementById("f-year"),
      sort: document.getElementById("f-sort")
    };

    function fill(select, values, allLabel) {
      select.innerHTML = '<option value="">' + allLabel + "</option>" + values.map(function (v) {
        var val = typeof v === "object" ? v.value : v;
        var lab = typeof v === "object" ? v.label : v;
        return '<option value="' + esc(val) + '">' + esc(lab) + "</option>";
      }).join("");
    }
    fill(f.cat, data.categories.map(function (c) { return { value: c.slug, label: c.name }; }), "All categories");
    var brands = Array.from(new Set(data.vehicles.map(function (v) { return v.brand; }))).sort();
    fill(f.brand, brands, "All brands");
    fill(f.steering, ["LHD", "RHD"], "Any steering");
    fill(f.transmission, ["Automatic", "Manual"], "Any transmission");
    var fuels = Array.from(new Set(data.vehicles.map(function (v) { return v.fuel; }).filter(function (x) { return x && x !== "N/A"; }))).sort();
    if (f.fuel) fill(f.fuel, fuels, "Any fuel");
    var years = Array.from(new Set(data.vehicles.map(function (v) { return v.year; }))).sort(function (a, b) { return b - a; });
    fill(f.year, years, "Any year");

    // Apply URL parameters (?cat=, ?brand=, ?q=)
    var catParam = (params.get("cat") || "").toLowerCase();
    if (catParam && data.categories.some(function (c) { return c.slug === catParam; })) f.cat.value = catParam;
    var brandParam = params.get("brand");
    if (brandParam) {
      var match = brands.find(function (b) { return b.toLowerCase() === brandParam.toLowerCase(); });
      if (match) f.brand.value = match;
    }
    if (params.get("q")) f.q.value = params.get("q");

    function apply() {
      var q = f.q.value.trim().toLowerCase();
      var terms = q.split(/\s+/).filter(Boolean);
      var out = data.vehicles.filter(function (v) {
        if (f.cat.value && v.category !== f.cat.value) return false;
        if (f.brand.value && v.brand !== f.brand.value) return false;
        if (f.steering.value && v.steering !== f.steering.value) return false;
        if (f.transmission.value && v.transmission !== f.transmission.value) return false;
        if (f.fuel && f.fuel.value && v.fuel !== f.fuel.value) return false;
        if (f.year.value && String(v.year) !== f.year.value) return false;
        if (terms.length) {
          var hay = [vehicleTitle(v), v.id, categoryName(data, v.category), v.engine, v.steering, v.transmission, v.year, v.color, v.fuel].join(" ").toLowerCase();
          if (!terms.every(function (t) { return hay.indexOf(t) !== -1; })) return false;
        }
        return true;
      });
      var s = f.sort.value;
      if (s === "year-desc") out.sort(function (a, b) { return b.year - a.year; });
      if (s === "year-asc") out.sort(function (a, b) { return a.year - b.year; });
      if (s === "name") out.sort(function (a, b) { return vehicleTitle(a).localeCompare(vehicleTitle(b)); });

      grid.innerHTML = out.length
        ? out.map(function (v) { return vehicleCard(v, data); }).join("")
        : '<div class="empty" style="grid-column:1/-1"><h3>No vehicles match these filters</h3><p>Try clearing a filter, or tell us what you need on WhatsApp and we will source it for you.</p><a class="btn btn-wa" target="_blank" rel="noopener" href="' + generalWa() + '">' + ICONS.wa + " Ask on WhatsApp</a></div>";

      var count = document.getElementById("results-count");
      count.textContent = out.length + (out.length === 1 ? " vehicle" : " vehicles") + " found";

      var chips = [];
      if (f.cat.value) chips.push(categoryName(data, f.cat.value));
      if (f.brand.value) chips.push(f.brand.value);
      if (f.steering.value) chips.push(f.steering.value);
      if (f.transmission.value) chips.push(f.transmission.value);
      if (f.fuel && f.fuel.value) chips.push(f.fuel.value);
      if (f.year.value) chips.push("Year " + f.year.value);
      if (q) chips.push('"' + q + '"');
      document.getElementById("active-chips").innerHTML = chips.map(function (c) { return '<span class="chip">' + esc(c) + "</span>"; }).join("");

      var heading = document.getElementById("inv-title");
      if (heading) heading.textContent = f.cat.value ? categoryName(data, f.cat.value) : "Vehicle Inventory";
      document.title = (f.cat.value ? categoryName(data, f.cat.value) : "Inventory") + " | " + BRAND;

      // keep URL in sync without reloading
      var p = new URLSearchParams();
      if (f.cat.value) p.set("cat", f.cat.value);
      if (f.brand.value) p.set("brand", f.brand.value);
      if (q) p.set("q", q);
      var qs = p.toString();
      try { history.replaceState(null, "", "inventory.html" + (qs ? "?" + qs : "")); } catch (e) { /* ignore on file:// */ }
    }

    [f.q, f.cat, f.brand, f.steering, f.transmission, f.fuel, f.year, f.sort].filter(Boolean).forEach(function (el) {
      el.addEventListener(el === f.q ? "input" : "change", apply);
    });
    document.getElementById("clear-filters").addEventListener("click", function () {
      [f.q, f.cat, f.brand, f.steering, f.transmission, f.fuel, f.year].filter(Boolean).forEach(function (el) { el.value = ""; });
      apply();
    });
    var ft = document.getElementById("filter-toggle");
    if (ft) ft.addEventListener("click", function () {
      var open = document.getElementById("filters").classList.toggle("open");
      ft.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Category pills for all categories
    var pills = document.getElementById("cat-pills");
    function renderPills() {
      if (!pills) return;
      var html = '<button type="button" class="cat-pill" data-cat=""' + (f.cat.value ? ' aria-pressed="false"' : ' aria-pressed="true"') + '>All</button>';
      html += data.categories.map(function (c) {
        return '<button type="button" class="cat-pill" data-cat="' + esc(c.slug) + '"' + (f.cat.value === c.slug ? ' aria-pressed="true"' : ' aria-pressed="false"') + ">" + esc(c.name) + "</button>";
      }).join("");
      pills.innerHTML = html;
    }
    if (pills) {
      pills.addEventListener("click", function (e) {
        var b = e.target.closest("[data-cat]");
        if (!b) return;
        f.cat.value = b.getAttribute("data-cat");
        apply();
      });
    }
    var baseApply = apply;
    apply = function () { baseApply(); renderPills(); };

    apply();
    var fc = document.getElementById("footer-cats");
    if (fc) fc.innerHTML = data.categories.map(function (c) { return '<li><a href="inventory.html?cat=' + encodeURIComponent(c.slug) + '">' + esc(c.name) + "</a></li>"; }).join("");
  }

  /* ---------- Vehicle detail ---------- */
  function initVehicle(data) {
    var root = document.getElementById("vehicle-root");
    if (!root) return;
    var id = (new URLSearchParams(window.location.search).get("id") || "").toUpperCase();
    var v = data.vehicles.find(function (x) { return String(x.id).toUpperCase() === id; });
    var fc = document.getElementById("footer-cats");
    if (fc) fc.innerHTML = data.categories.map(function (c) { return '<li><a href="inventory.html?cat=' + encodeURIComponent(c.slug) + '">' + esc(c.name) + "</a></li>"; }).join("");

    if (!v) {
      document.title = "Vehicle not found | " + BRAND;
      root.innerHTML = '<div class="empty"><h3>We could not find that vehicle</h3><p>It may have been sold or the link may be incomplete. Browse the full inventory or ask us on WhatsApp.</p>' +
        '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn btn-dark" href="inventory.html">Browse Inventory</a>' +
        '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + generalWa() + '">' + ICONS.wa + " Ask on WhatsApp</a></div></div>";
      return;
    }

    var cat = categoryName(data, v.category);
    var title = vehicleTitle(v);
    document.title = title + " | " + BRAND;
    var isParts = v.category === "parts";

    var rows = [["Stock ID", v.id], ["Category", cat], ["Brand", v.brand], ["Model year", v.year], ["Condition", v.condition]];
    if (!isParts) {
      rows.push(["Engine", v.engine], ["Fuel", v.fuel], ["Transmission", v.transmission], ["Drivetrain", v.drivetrain], ["Steering", v.steering], ["Seats", v.seats || "—"]);
    }
    rows.push(["Colour", v.color]);
    if (v.exportRegions && v.exportRegions.length) rows.push(["Typical export regions", v.exportRegions.join(", ")]);
    rows.push(["Price", v.price || "POA"]);

    var wa = vehicleWa(v, cat);
    var mailSubject = "Quote request: " + title + " (" + v.id + ")";

    root.innerHTML =
      '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="inventory.html">Inventory</a> / <a href="inventory.html?cat=' + encodeURIComponent(v.category) + '">' + esc(cat) + "</a> / <span>" + esc(title) + "</span></nav>" +
      '<div class="detail-layout">' +
      '<div><div class="detail-media">' + visual(v, { label: cat, alt: title + " illustration" }) + "</div>" +
      '<p class="detail-caption">Placeholder illustration. Request actual photos and a condition report on WhatsApp.</p>' +
      (v.description ? '<div class="export-notes"><h2>About this ' + (isParts ? "item" : "vehicle") + "</h2><p>" + esc(v.description) + "</p></div>" : "") +
      ((v.highlights && v.highlights.length) ? '<div class="export-notes"><h2>Highlights</h2><ul class="highlights">' + v.highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul></div>" : "") +
      '<div class="export-notes"><h2>Export &amp; shipping</h2><ul>' +
      "<li>" + esc(v.notes || "") + "</li>" +
      "<li>Pre-shipment inspection and photos available on request before payment.</li>" +
      "<li>Export documents (commercial invoice, certificate of origin, bill of lading) prepared for your destination.</li>" +
      "<li>Shipping by RORO or container, with transit times confirmed in your quote.</li>" +
      "</ul></div></div>" +
      '<div class="detail-panel"><span class="cat-group">' + esc(cat) + "</span><h1>" + esc(title) + "</h1>" +
      '<div class="detail-meta"><span class="pill-gold pill">Stock ID ' + esc(v.id) + '</span><span class="pill">' + esc(v.year) + "</span>" +
      (!isParts && v.steering !== "N/A" ? '<span class="pill">' + esc(v.steering) + "</span>" : "") +
      '<span class="pill">' + esc(v.condition) + "</span></div>" +
      '<table class="spec-table"><tbody>' + rows.map(function (r) { return "<tr><th scope=\"row\">" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</tbody></table>" +
      '<div class="detail-actions">' +
      '<a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="' + wa + '">' + ICONS.wa + " Get a Quote / Inquire on WhatsApp</a>" +
      '<a class="btn btn-outline-dark btn-block" href="mailto:' + esc(CFG.email || "") + "?subject=" + encodeURIComponent(mailSubject) + '">' + ICONS.mail + " Email for a Quote</a>" +
      '<a class="btn btn-dark btn-block" href="inventory.html?cat=' + encodeURIComponent(v.category) + '">More ' + esc(cat) + "</a>" +
      "</div>" +
      (CFG.showPlaceholderNotice ? '<p class="notice">Contact details on this site are placeholders and will be replaced with the official ' + esc(BRAND) + " contacts.</p>" : "") +
      "</div></div>";

    var related = data.vehicles.filter(function (x) { return x.category === v.category && x.id !== v.id; }).slice(0, 3);
    var rel = document.getElementById("related");
    if (rel) {
      if (related.length) {
        rel.innerHTML = '<div class="section-head"><div><span class="section-label">You may also like</span><h2>More ' + esc(cat) + "</h2></div>" +
          '<a class="btn btn-outline-dark" href="inventory.html?cat=' + encodeURIComponent(v.category) + '">View all</a></div>' +
          '<div class="grid grid-3">' + related.map(function (x) { return vehicleCard(x, data); }).join("") + "</div>";
      } else {
        rel.hidden = true;
      }
    }

    var fl = document.querySelector(".wa-float");
    if (fl) fl.href = wa;
  }

  /* ---------- Contact section values ---------- */
  function fillContact() {
    var map = {
      "c-whatsapp": CFG.whatsappDisplay, "c-phone": CFG.phone, "c-email": CFG.email, "c-address": CFG.address, "c-hours": CFG.hours
    };
    Object.keys(map).forEach(function (k) {
      document.querySelectorAll('[data-contact="' + k + '"]').forEach(function (el) { el.textContent = map[k] || ""; });
    });
    document.querySelectorAll('[data-href="phone"]').forEach(function (a) { a.href = telHref(CFG.phone); });
    document.querySelectorAll('[data-href="email"]').forEach(function (a) { a.href = "mailto:" + (CFG.email || ""); });
    var n = document.getElementById("placeholder-notice");
    if (n) n.hidden = !CFG.showPlaceholderNotice;
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderChrome();
    fillContact();
    var page = document.body.getAttribute("data-page");
    loadData().then(function (data) {
      if (page === "home") initHome(data);
      if (page === "inventory") initInventory(data);
      if (page === "vehicle") initVehicle(data);
      if (page !== "home") {
        var fc = document.getElementById("footer-cats");
        if (fc && !fc.children.length) fc.innerHTML = data.categories.map(function (c) { return '<li><a href="inventory.html?cat=' + encodeURIComponent(c.slug) + '">' + esc(c.name) + "</a></li>"; }).join("");
      }
    }).catch(function (err) {
      var target = document.getElementById("featured-grid") || document.getElementById("inventory-grid") || document.getElementById("vehicle-root");
      if (target) showError(target, err);
      var cats = document.getElementById("category-grid");
      if (cats) cats.innerHTML = "";
    });
  });
})();
