/* =========================================================
   8 Brew and Else Surabaya — interaksi halaman
   ========================================================= */
(function () {
  "use strict";

  const WA_NUMBER = "6285186843889";
  const MENU_IMG_DIR = "images/menu/";
  const TAB_LABELS = { makanan: "Makanan", minuman: "Minuman", dessert: "Dessert" };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const escapeHTML = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));

  const slugify = (str) =>
    String(str).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  const imgName = (item) => item.img || slugify(item.n);

  const priceLabel = (p) => p.split("/").map((x) => x.trim() + "K").join(" / ");

  // Ratakan data menu agar mudah dicari & difilter
  const ALL_ITEMS = [];
  MENU.forEach((group) => {
    group.items.forEach((item) => {
      ALL_ITEMS.push({ ...item, tab: group.tab, cat: group.cat });
    });
  });

  /* ---------- Tahun di footer ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Fallback foto: tampilkan placeholder bila foto tidak ada ---------- */
  function watchImage(img, onFail) {
    const fail = () => onFail(img);
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) {
      fail();
    } else {
      img.addEventListener("error", fail, { once: true });
    }
  }

  $$(".ph img").forEach((img) => {
    watchImage(img, (el) => el.closest(".ph").classList.add("is-missing"));
  });

  // Logo hero: bila logo.png tidak ada, tampilkan nama dalam huruf Sacramento
  const heroLogo = $("#heroLogo");
  watchImage(heroLogo, () => {
    heroLogo.hidden = true;
    $("#heroLogoText").hidden = false;
  });

  /* ---------- Navigasi ---------- */
  const nav = $("#nav");
  const navToggle = $("#navToggle");

  function setNavOpen(open) {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Tutup navigasi" : "Buka navigasi");
  }

  navToggle.addEventListener("click", () => setNavOpen(!nav.classList.contains("is-open")));
  $$(".nav-links a").forEach((a) => a.addEventListener("click", () => setNavOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setNavOpen(false);
  });

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Tandai link navigasi sesuai bagian yang sedang dilihat
  const navLinks = $$(".nav-links a");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => sectionObserver.observe(s));
  }

  /* ---------- Fade-in saat scroll ---------- */
  let revealObserver = null;
  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  }

  function observeReveal(elements) {
    elements.forEach((el) => {
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add("is-visible");
    });
  }
  observeReveal($$(".reveal"));

  /* ---------- Zoom tipis saat foto disentuh (perangkat sentuh) ---------- */
  document.addEventListener("touchstart", (e) => {
    const target = e.target.closest(".zoom");
    $$(".zoom.is-touched").forEach((el) => { if (el !== target) el.classList.remove("is-touched"); });
    if (target) target.classList.add("is-touched");
  }, { passive: true });

  document.addEventListener("touchend", () => {
    setTimeout(() => $$(".zoom.is-touched").forEach((el) => el.classList.remove("is-touched")), 900);
  }, { passive: true });

  /* ---------- 3. Favorit ---------- */
  function renderFavorites() {
    const favs = ALL_ITEMS.filter((it) => it.t.includes("fav"));
    const grid = $("#favGrid");
    grid.innerHTML = favs.map((it) => `
      <article class="fav-card reveal">
        <figure class="fav-media zoom ph">
          <img src="${MENU_IMG_DIR + imgName(it)}.jpg" alt="${escapeHTML(it.n)}" loading="lazy">
        </figure>
        <div class="fav-body">
          <span class="fav-cat">${escapeHTML(it.cat)}</span>
          <h3 class="fav-name">${escapeHTML(it.n)}${it.v ? " " + escapeHTML(it.v) : ""} <span class="gold">★</span></h3>
          <span class="fav-price">${priceLabel(it.p)}</span>
        </div>
      </article>`).join("");

    $$("img", grid).forEach((img) => {
      watchImage(img, (el) => el.closest(".ph").classList.add("is-missing"));
    });
    observeReveal($$(".reveal", grid));
  }
  renderFavorites();

  /* ---------- 4. Menu: tab, pencarian, filter ---------- */
  const state = { tab: "makanan", query: "", tags: new Set() };
  const menuList = $("#menuList");
  const menuStatus = $("#menuStatus");
  const chipReset = $("#chipReset");

  function matches(item) {
    if (state.query) {
      const hay = [item.n, item.v, item.d, item.cat].filter(Boolean).join(" ").toLowerCase();
      if (!state.query.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    for (const tag of state.tags) {
      if (!item.t.includes(tag)) return false;
    }
    return true;
  }

  function itemHTML(item) {
    const fav = item.t.includes("fav");
    const tags = item.t.filter((t) => t !== "fav");
    const tagHTML = (fav ? ["fav"] : []).concat(tags)
      .map((t) => `<span class="tag tag-${t}">${t === "fav" ? "★ " : ""}${TAG_LABELS[t]}</span>`).join("");

    return `
      <li class="m-item">
        <figure class="m-thumb zoom ph">
          <img src="${MENU_IMG_DIR + imgName(item)}.jpg" alt="${escapeHTML(item.n)}" loading="lazy">
        </figure>
        <div class="m-main">
          <div class="m-top">
            <h4 class="m-name">${escapeHTML(item.n)}${fav ? '<span class="star" aria-label="Favorit">★</span>' : ""}
              ${item.v ? `<span class="m-variant">${escapeHTML(item.v)}</span>` : ""}
            </h4>
            <span class="m-dots" aria-hidden="true"></span>
            <span class="m-price">${priceLabel(item.p)}</span>
          </div>
          ${item.d ? `<p class="m-desc">${escapeHTML(item.d)}</p>` : ""}
          ${tagHTML ? `<div class="m-tags">${tagHTML}</div>` : ""}
        </div>
      </li>`;
  }

  function renderMenu() {
    const groups = MENU
      .filter((g) => g.tab === state.tab)
      .map((g) => ({ ...g, items: g.items.filter(matches) }))
      .filter((g) => g.items.length);

    const total = groups.reduce((sum, g) => sum + g.items.length, 0);
    const filtering = state.query || state.tags.size;

    if (!total) {
      // Beri tahu jika ada hasil di tab lain
      const elsewhere = Object.keys(TAB_LABELS)
        .filter((tab) => tab !== state.tab)
        .map((tab) => ({ tab, count: ALL_ITEMS.filter((it) => it.tab === tab && matches(it)).length }))
        .filter((x) => x.count);

      menuList.innerHTML = `
        <div class="menu-empty">
          <span class="script">Belum ada yang cocok</span>
          <p>Coba kata kunci atau filter lain.</p>
          ${elsewhere.length ? `<p>${elsewhere.map((x) =>
            `<button class="chip" data-goto="${x.tab}">Lihat ${x.count} di ${TAB_LABELS[x.tab]}</button>`).join(" ")}</p>` : ""}
        </div>`;
    } else {
      menuList.innerHTML = groups.map((g) => `
        <section class="menu-cat${g.tone ? " tone-" + g.tone : ""}">
          <header class="menu-cat-head">
            <h3 class="menu-cat-title">${escapeHTML(g.cat)}</h3>
            ${g.note ? `<p class="menu-cat-note">${escapeHTML(g.note)}</p>` : ""}
          </header>
          <ul class="menu-items">${g.items.map(itemHTML).join("")}</ul>
        </section>`).join("") +
        `<p class="menu-foot-note">Harga dalam ribuan Rupiah, belum termasuk pajak &amp; service.</p>`;

      // Thumbnail menu hanya ditampilkan bila fotonya ada
      $$(".m-thumb img", menuList).forEach((img) => {
        watchImage(img, (el) => el.closest(".m-thumb").remove());
      });
    }

    menuStatus.textContent = filtering ? `${total} menu ditemukan` : "";
    chipReset.hidden = !filtering;
  }

  function setTab(tab) {
    state.tab = tab;
    $$(".tab").forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    renderMenu();
  }

  $$(".tab").forEach((btn) => btn.addEventListener("click", () => setTab(btn.dataset.tab)));

  menuList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-goto]");
    if (btn) setTab(btn.dataset.goto);
  });

  let searchTimer;
  $("#menuSearch").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = e.target.value.trim().toLowerCase();
      renderMenu();
    }, 150);
  });

  $$("#chips .chip[data-tag]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const tag = chip.dataset.tag;
      if (state.tags.has(tag)) state.tags.delete(tag);
      else state.tags.add(tag);
      chip.setAttribute("aria-pressed", String(state.tags.has(tag)));
      renderMenu();
    });
  });

  chipReset.addEventListener("click", () => {
    state.tags.clear();
    state.query = "";
    $("#menuSearch").value = "";
    $$("#chips .chip[data-tag]").forEach((c) => c.setAttribute("aria-pressed", "false"));
    renderMenu();
  });

  renderMenu();

  /* ---------- 5. Galeri: lightbox ---------- */
  const lightbox = $("#lightbox");
  const lbImg = $("#lbImg");
  let lastFocus = null;

  function openLightbox(src, alt) {
    lastFocus = document.activeElement;
    lbImg.src = src;
    lbImg.alt = alt;
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    $("#lbClose").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lbImg.removeAttribute("src");
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }

  $$(".g-item").forEach((fig) => {
    fig.setAttribute("tabindex", "0");
    const open = () => {
      if (fig.classList.contains("is-missing")) return;
      const img = $("img", fig);
      openLightbox(img.currentSrc || img.src, img.alt);
    };
    fig.addEventListener("click", open);
    fig.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    });
  });

  $("#lbClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  /* ---------- 6. Reservasi → WhatsApp ---------- */
  const form = $("#resForm");
  const fName = $("#resName");
  const fDate = $("#resDate");
  const fTime = $("#resTime");
  const fPax = $("#resPax");

  const pad = (n) => String(n).padStart(2, "0");
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  fDate.min = todayStr;

  $$(".step").forEach((btn) => {
    btn.addEventListener("click", () => {
      const min = Number(fPax.min) || 1;
      const max = Number(fPax.max) || 100;
      const val = (parseInt(fPax.value, 10) || 0) + Number(btn.dataset.step);
      fPax.value = Math.min(max, Math.max(min, val));
      setError(fPax, "");
    });
  });

  function setError(input, msg) {
    input.classList.toggle("is-invalid", !!msg);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    const err = $(`.err[data-for="${input.id}"]`);
    if (err) err.textContent = msg;
  }

  [fName, fDate, fTime, fPax].forEach((input) => {
    input.addEventListener("input", () => setError(input, ""));
  });

  function validate() {
    let ok = true;
    const name = fName.value.trim();
    const pax = parseInt(fPax.value, 10);

    if (name.length < 2) { setError(fName, "Mohon isi nama Anda."); ok = false; }
    if (!fDate.value) { setError(fDate, "Pilih tanggal."); ok = false; }
    else if (fDate.value < todayStr) { setError(fDate, "Tanggal sudah lewat."); ok = false; }
    if (!fTime.value) { setError(fTime, "Pilih jam."); ok = false; }
    else if (fDate.value === todayStr) {
      const now = new Date();
      const nowStr = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      if (fTime.value <= nowStr) { setError(fTime, "Jam sudah lewat."); ok = false; }
    }
    if (!pax || pax < 1) { setError(fPax, "Minimal 1 orang."); ok = false; }
    else if (pax > 100) { setError(fPax, "Untuk lebih dari 100 orang, hubungi kami langsung."); ok = false; }

    return ok;
  }

  function formatDate(value) {
    const [y, m, d] = value.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("id-ID", {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) {
      const firstInvalid = $(".is-invalid", form);
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const message =
      "Halo 8 Brew and Else, saya ingin reservasi meja.\n\n" +
      `Nama: ${fName.value.trim()}\n` +
      `Tanggal: ${formatDate(fDate.value)}\n` +
      `Jam: ${fTime.value}\n` +
      `Jumlah orang: ${parseInt(fPax.value, 10)}\n\n` +
      "Terima kasih.";

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
})();
