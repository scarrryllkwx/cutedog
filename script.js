/* =================================================================
   МИЛЫЙ ПЁС — интерактив
   ================================================================= */
(function () {
  "use strict";

  // Помечаем, что JS работает — скрытое состояние reveal-блоков включается только тогда.
  document.documentElement.classList.add("js");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Год в футере ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ============================================================
     ДАННЫЕ ЦЕН: груминг собак (со скриншотов прайса).
     Формат: [название, цена "от", доп.строки]
     ============================================================ */
  const breeds = [
    ["Австралийская овчарка", "от 2800 ₽", "выставочная — от 3500 ₽"],
    ["Акита американская", "от 3500 ₽", "выставочная — от 4000 ₽"],
    ["Аляскинский маламут", "от 4500 ₽"],
    ["Американский стаффордширский терьер", "от 2500 ₽"],
    ["Бассенджи", "2500 ₽"],
    ["БШО (большая швейцарская овчарка)", "от 3800 ₽"],
    ["Бельгийская овчарка (малинуа, грюнендаль, тервюрен)", "от 2900 ₽"],
    ["Бернский зенненхунд", "от 4000 ₽", "выставочная — от 4500 ₽"],
    ["Бигль", "2500 ₽"],
    ["Боксёр", "от 2500 ₽"],
    ["Бордер-колли", "от 2500 ₽", "выставочная — от 2800 ₽"],
    ["Вельш-корги пемброк", "от 2300 ₽", "выставочная — от 2500 ₽"],
    ["Вельш-корги кардиган", "от 2500 ₽", "выставочная — от 2800 ₽"],
    ["ВЕО (восточноевропейская овчарка)", "от 3500 ₽", "выставочная — от 3800 ₽"],
    ["Вольфшпиц (кеесхонд)", "от 3000 ₽"],
    ["Джек-рассел-терьер", "от 2000 ₽"],
    ["Жесткошёрстные (только под машинку)", "от 2200 ₽"],
    ["Доберман", "от 2500 ₽"],
    ["Золотистый ретривер", "от 3500 ₽"],
    ["Ирландский волкодав", "от 4000 ₽"],
    ["Йоркширский терьер", "от 1700 ₽", "модельная — от 2000 ₽"],
    ["Кавалер кинг чарльз спаниель", "от 2000 ₽", "под машинку — от 2500 ₽"],
    ["Кавказская овчарка", "от 5500 ₽"],
    ["Кане-корсо", "от 3500 ₽"],
    ["Кинг-чарльз спаниель", "от 2000 ₽", "под машинку — от 2200 ₽"],
    ["Колли", "от 3500 ₽"],
    ["Лабрадор", "от 2500 ₽"],
    ["Метис · 1–5 кг", "от 1800 ₽"],
    ["Метис · 6–10 кг", "от 2200 ₽"],
    ["Метис · 11–20 кг", "от 2500 ₽"],
    ["Метис · 21–30 кг", "от 2800 ₽"],
    ["Миниатюрная американская овчарка", "от 2500 ₽", "выставочная — от 3000 ₽"],
    ["Мопс", "от 2000 ₽"],
    ["Немецкая овчарка (короткошёрстная)", "от 3300 ₽", "выставочная — от 3800 ₽"],
    ["Немецкая овчарка (длинношёрстная)", "от 3500 ₽", "выставочная — от 4000 ₽"],
    ["Папильон", "от 2000 ₽"],
    ["Пти-брабансон", "от 1500 ₽"],
    ["Самоед", "от 3500 ₽"],
    ["Сибирский хаски", "от 3500 ₽"],
    ["Сиба-ину", "от 2300 ₽"],
    ["Такса", "от 2000 ₽"],
    ["Французский бульдог", "от 1800 ₽"],
    ["Чау-чау", "от 3500 ₽"],
    ["Чихуахуа", "от 1800 ₽"],
    ["Шпиц померанский, малый", "от 1800 ₽"],
    ["Шпиц средний, японский", "от 2500 ₽"],
  ];

  const listEl = document.getElementById("breed-list");
  const emptyEl = document.getElementById("breed-empty");

  function renderBreeds(filter) {
    if (!listEl) return;
    const q = (filter || "").trim().toLowerCase();
    const rows = breeds.filter(b => !q || b[0].toLowerCase().includes(q));
    listEl.innerHTML = rows.map(b => `
      <div class="price-row">
        <span class="price-row__name">${b[0]}${b[2] ? `<small>${b[2]}</small>` : ""}</span>
        <span class="price-row__val">${b[1]}</span>
      </div>`).join("");
    if (emptyEl) emptyEl.hidden = rows.length !== 0;
  }
  renderBreeds("");

  const search = document.getElementById("breed-search");
  if (search) search.addEventListener("input", e => renderBreeds(e.target.value));

  /* ============================================================
     ТАБЫ ЦЕН
     ============================================================ */
  const tabs = document.querySelectorAll(".ptab");
  const panels = document.querySelectorAll(".ppanel");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const name = tab.dataset.tab;
      tabs.forEach(t => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", t === tab); });
      panels.forEach(p => p.classList.toggle("is-active", p.dataset.panel === name));
    });
  });

  /* ============================================================
     ОТЗЫВЫ: рендер звёзд из data-stars
     ============================================================ */
  document.querySelectorAll(".review__stars").forEach(el => {
    const n = Math.max(0, Math.min(5, parseInt(el.dataset.stars || "5", 10)));
    el.textContent = "★".repeat(n) + "☆".repeat(5 - n);
  });

  /* ============================================================
     ШАПКА: фон при скролле + подсветка активной ссылки
     ============================================================ */
  const header = document.getElementById("header");
  const navLinks = document.querySelectorAll(".nav__link");
  const sections = [...navLinks].map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    let current = "";
    const pos = window.scrollY + 140;
    sections.forEach(sec => { if (sec.offsetTop <= pos) current = "#" + sec.id; });
    navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ============================================================
     МОБИЛЬНОЕ МЕНЮ
     ============================================================ */
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (burger && nav) {
    const toggle = (open) => {
      const isOpen = open ?? !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
    };
    burger.addEventListener("click", () => toggle());
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => toggle(false)));
    // закрытие меню при клике вне него и при скролле
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("is-open") && !nav.contains(e.target) && !burger.contains(e.target)) toggle(false);
    });
    window.addEventListener("scroll", () => { if (nav.classList.contains("is-open")) toggle(false); }, { passive: true });
  }

  /* ============================================================
     SCROLL-REVEAL + СЧЁТЧИКИ
     Проверка по getBoundingClientRect на scroll/resize/load —
     надёжно работает во всех окружениях (не зависит от IO).
     ============================================================ */
  const reveals = [...document.querySelectorAll(".reveal")];
  const counters = [...document.querySelectorAll(".stat__num[data-count]")];

  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const dur = 1200; const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  if (reduceMotion) {
    reveals.forEach(el => el.classList.add("is-visible"));
    counters.forEach(el => el.textContent = el.dataset.count + (el.dataset.suffix || ""));
  } else {
    const countedSet = new Set();
    let ticking = false;

    function check() {
      ticking = false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      reveals.forEach(el => {
        if (el.classList.contains("is-visible")) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > 0) el.classList.add("is-visible");
      });
      counters.forEach(el => {
        if (countedSet.has(el)) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > 0) { countedSet.add(el); animateCount(el); }
      });
    }
    function onCheck() { if (!ticking) { ticking = true; requestAnimationFrame(check); } }

    window.addEventListener("scroll", onCheck, { passive: true });
    window.addEventListener("resize", onCheck, { passive: true });
    window.addEventListener("load", check);
    check();

    // Страховка: если за 3 с ничего не раскрылось (например, не сработали события) —
    // показываем всё, чтобы контент никогда не остался невидимым.
    setTimeout(() => {
      if (!document.querySelector(".reveal.is-visible")) {
        reveals.forEach(el => el.classList.add("is-visible"));
        counters.forEach(el => { if (!countedSet.has(el)) { countedSet.add(el); animateCount(el); } });
      }
    }, 3000);
  }

  /* ============================================================
     КАСТОМНЫЙ СЕЛЕКТ (вместо нативного <select>)
     ============================================================ */
  document.querySelectorAll(".cselect").forEach((root) => {
    const trigger = root.querySelector(".cselect__trigger");
    const valueEl = root.querySelector(".cselect__value");
    const input = root.querySelector('input[type="hidden"]');
    const opts = [...root.querySelectorAll(".cselect__opt")];
    let active = -1;

    const setActive = (i) => {
      active = i;
      opts.forEach((o, k) => o.classList.toggle("is-active", k === i));
      if (opts[i]) opts[i].scrollIntoView({ block: "nearest" });
    };
    const open = () => {
      root.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      setActive(opts.findIndex((o) => o.classList.contains("is-selected")));
    };
    const close = () => {
      root.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    };
    const choose = (o) => {
      opts.forEach((x) => x.classList.remove("is-selected"));
      o.classList.add("is-selected");
      valueEl.textContent = o.dataset.value;
      input.value = o.dataset.value;
      root.classList.add("is-filled");
      root.classList.remove("is-invalid");
      close();
      trigger.focus();
    };

    trigger.addEventListener("click", () => (root.classList.contains("is-open") ? close() : open()));
    opts.forEach((o) => o.addEventListener("click", () => choose(o)));
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!root.classList.contains("is-open")) { open(); return; }
        setActive(Math.min(opts.length - 1, Math.max(0, active + (e.key === "ArrowDown" ? 1 : -1))));
      } else if (e.key === "Enter" || e.key === " ") {
        if (root.classList.contains("is-open")) { e.preventDefault(); if (opts[active]) choose(opts[active]); }
      } else if (e.key === "Escape") { close(); }
    });
    document.addEventListener("click", (e) => { if (!root.contains(e.target)) close(); });

    root._reset = () => {
      opts.forEach((x) => x.classList.remove("is-selected", "is-active"));
      valueEl.textContent = "";
      input.value = "";
      root.classList.remove("is-filled", "is-invalid");
    };
  });

  /* ============================================================
     ФОРМА ЗАЯВКИ
     ВНИМАНИЕ: пока заявка обрабатывается на клиенте (нет бэкенда).
     Когда заказчик даст канал (ВК-сообщения / Telegram / почта / CRM),
     подключи отправку здесь (fetch на endpoint или открытие мессенджера).
     Значение услуги лежит в скрытом input[name="service"] (FormData его заберёт).
     ============================================================ */
  const form = document.getElementById("lead-form");
  const success = document.getElementById("lf-success");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const cselect = form.querySelector(".cselect");
      const serviceInput = cselect && cselect.querySelector('input[type="hidden"]');
      if (serviceInput && !serviceInput.value) {
        cselect.classList.add("is-invalid");
        cselect.querySelector(".cselect__trigger").focus();
        return;
      }
      // const data = Object.fromEntries(new FormData(form));
      // TODO: отправить data в выбранный канал заказчика.
      form.querySelector("button[type=submit]").disabled = true;
      if (success) success.hidden = false;
      form.reset();
      if (cselect && cselect._reset) cselect._reset();
      setTimeout(() => {
        if (success) success.hidden = true;
        form.querySelector("button[type=submit]").disabled = false;
      }, 6000);
    });
  }

  /* ============================================================
     ЛАЙТБОКС ПОРТФОЛИО
     Окно подгоняется под пропорции фото (img: max-width/height + auto).
     ============================================================ */
  (function () {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    const lbImg = document.getElementById("lb-img");
    const counter = document.getElementById("lb-counter");
    const links = [...document.querySelectorAll(".folio__item")];
    if (!links.length) return;
    const items = links.map((a) => ({ src: a.getAttribute("href"), alt: (a.querySelector("img") || {}).alt || "" }));
    let idx = 0;

    function show(i) {
      idx = (i + items.length) % items.length;
      lbImg.src = items[idx].src;
      lbImg.alt = items[idx].alt;
      if (counter) counter.textContent = (idx + 1) + " / " + items.length;
    }
    function open(i) { show(i); lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("lb-lock"); }
    function close() { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); document.body.classList.remove("lb-lock"); lbImg.src = ""; }

    links.forEach((a, i) => a.addEventListener("click", (e) => { e.preventDefault(); open(i); }));
    document.getElementById("lb-close").addEventListener("click", close);
    document.getElementById("lb-prev").addEventListener("click", (e) => { e.stopPropagation(); show(idx - 1); });
    document.getElementById("lb-next").addEventListener("click", (e) => { e.stopPropagation(); show(idx + 1); });
    lbImg.addEventListener("click", (e) => e.stopPropagation());
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(idx - 1);
      else if (e.key === "ArrowRight") show(idx + 1);
    });
  })();

  /* ============================================================
     АНИМИРОВАННЫЙ ФОН: дрейфующие листья и лапки (бренд-цвета)
     ============================================================ */
  const canvas = document.getElementById("bg-canvas");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let W, H, dpr, items = [], raf, running = true;

    const greens = ["#2D5C44", "#3E7C5B", "#28533C"];
    const golds = ["#C2AC7C", "#A8915F"];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeItem() {
      const isLeaf = Math.random() < 0.5;
      const size = (isLeaf ? 18 : 14) + Math.random() * 22;
      return {
        type: isLeaf ? "leaf" : "paw",
        x: Math.random() * W,
        y: H + Math.random() * H,
        size,
        speed: 0.1 + Math.random() * 0.3,
        drift: (Math.random() - 0.5) * 0.22,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.005,
        sway: Math.random() * Math.PI * 2,
        alpha: 0.05 + Math.random() * 0.09,
        color: isLeaf ? greens[(Math.random() * greens.length) | 0] : golds[(Math.random() * golds.length) | 0],
      };
    }

    function initItems() {
      const count = Math.min(20, Math.max(9, Math.round(W / 80)));
      items = Array.from({ length: count }, () => {
        const it = makeItem();
        it.y = Math.random() * H;
        return it;
      });
    }

    function drawPaw() {
      ctx.beginPath();
      const pads = [[20, 20, 7, 9], [44, 20, 7, 9], [9, 34, 6, 8], [55, 34, 6, 8]];
      pads.forEach(([cx, cy, rx, ry]) => { ctx.moveTo(cx - 32 + rx, cy - 32); ctx.ellipse(cx - 32, cy - 32, rx, ry, 0, 0, Math.PI * 2); });
      ctx.moveTo(17, 14); ctx.ellipse(0, 14, 17, 15, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawLeaf() {
      // лист с прожилкой
      ctx.beginPath();
      ctx.moveTo(0, -26);
      ctx.bezierCurveTo(20, -14, 20, 14, 0, 28);
      ctx.bezierCurveTo(-20, 14, -20, -14, 0, -26);
      ctx.fill();
      ctx.globalAlpha *= 0.6;
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 26);
      ctx.lineWidth = 2; ctx.strokeStyle = "#fff"; ctx.stroke();
    }

    function tick(t) {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      items.forEach(it => {
        it.y -= it.speed;
        it.sway += 0.01;
        it.x += it.drift + Math.sin(it.sway) * 0.25;
        it.rot += it.spin;
        if (it.y < -60) Object.assign(it, makeItem(), { y: H + 40 });
        if (it.x < -60) it.x = W + 40; if (it.x > W + 60) it.x = -40;
        ctx.save();
        ctx.translate(it.x, it.y);
        ctx.rotate(it.rot);
        ctx.scale(it.size / (it.type === "leaf" ? 52 : 64), it.size / (it.type === "leaf" ? 52 : 64));
        ctx.globalAlpha = it.alpha;
        ctx.fillStyle = it.color;
        if (it.type === "leaf") drawLeaf(); else drawPaw();
        ctx.restore();
      });
      raf = requestAnimationFrame(tick);
    }

    function start() { if (!running) { running = true; raf = requestAnimationFrame(tick); } }
    function stop() { running = false; cancelAnimationFrame(raf); }

    resize(); initItems(); raf = requestAnimationFrame(tick);

    let rt;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { resize(); initItems(); }, 200); });
    document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  }
})();
