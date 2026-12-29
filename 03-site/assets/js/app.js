/* Final review site (TM352, T216B) — multi-course. Vanilla JS, no dependencies.
   Views: #/ (course picker), #/<course> (folders), #/<course>/f/<slug>[/<id>] (one continuous document of all files), #/<course>/glossary.
   Old TM352 hashes #/f/…, #/glossary and #/ch/<oldNum>[/<oldId>] are redirected to #/tm352/…. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const main = $("#main");
  const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const arNum = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isPhone = () => matchMedia("(max-width: 767px)").matches;
  const noHover = () => matchMedia("(hover: none)").matches;

  let COURSES = [], C = null, COURSE = null, DATA, INDEX, view = null, cur = null, curSec = null, readerReady = false, quietUntil = 0, chObs, secObs;

  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } },
  };
  const bySlug = (s) => DATA.chapters.find((c) => c.slug === s);
  const byNum = (n) => DATA.chapters.find((c) => c.num === n);
  const color = (n) => (n % 2 ? "linen" : "sage");

  // ---------- normalization (search + find) ----------
  const TASHKEEL = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/;
  const normChar = (c) => TASHKEEL.test(c) ? "" : "أإآٱ".includes(c) ? "ا" : c === "ة" ? "ه" : c === "ى" ? "ي" : c === "–" || c === "—" ? "-" : c.toLowerCase();
  const norm = (s) => [...String(s)].map(normChar).join("");
  function normMap(s) { let out = ""; const map = []; for (let i = 0; i < s.length; i++) for (const ch of normChar(s[i])) { out += ch; map.push(i); } return { out, map }; }

  // ---------- toasts ----------
  function toast(msg, action) {
    const t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status"); t.innerHTML = `<span>${escH(msg)}</span>`;
    if (action) { const b = document.createElement("button"); b.type = "button"; b.textContent = action.label; b.onclick = () => { action.run(); t.remove(); }; t.append(b); }
    $$(".toast").forEach((x) => x.remove());
    $("#toasts").append(t); setTimeout(() => t.remove(), action ? 9000 : 3600);
  }

  const badge = (fq) => fq && fq.n ? `<button type="button" class="badge" aria-expanded="false" data-exams="${escH(JSON.stringify(fq.exams))}">تكرر ×${fq.n}</button>` : "";
  const tabInner = (c, withBadge) => `<div class="tab-row"><span class="tab-label" dir="ltr">( ${String(c.num).padStart(2, "0")} · ${escH(c.label)} )</span>${withBadge ? badge(c.freq) : ""}${c.practical ? '<span class="practical-mark">العملي</span>' : ""}${c.exams ? '<span class="practical-mark">تدريب</span>' : ""}${c.theory ? '<span class="practical-mark">النظري</span>' : ""}</div>
    <div class="tab-row"><span class="tab-ar">${escH(c.ar)}</span><span class="tab-en" dir="ltr">${c.en}</span></div>`;

  // ---------- COURSE PICKER (first screen) ----------
  const progKey = (id) => COURSES.find((c) => c.id === id)?.progressKey ?? `${id}.progress.v1`;
  function renderPicker() {
    view = "picker"; readerReady = false; cur = null; C = null; COURSE = null; chrome();
    const offs = [0, 0.6, 0.3];
    main.innerHTML = `<div class="cover picker">
      <div class="cover-top"><img class="cover-mark" src="assets/icons/asterisk.svg" alt="" width="84" height="84"><div class="cover-caps" dir="ltr">FINAL<br>REVIEW<br>2026</div></div>
      <h1 class="cover-title" dir="ltr">Final <em>Review</em></h1>
      <p class="cover-sub">اختر المادة</p>
      <p class="cover-note">كل مادة لها ملفاتها، مرتبة حسب تكرار الأسئلة في الاختبارات السابقة. تقدمك ينحفظ لكل مادة لحالها.</p>
      <ol class="folders courses">${COURSES.map((c, i) => {
        const p = store.get(progKey(c.id));
        return `<li class="folder ${i % 2 ? "sage" : "linen"}" style="--f:${offs[i % offs.length]};--off-m:${(i % 3) * 14}px">
          <div class="tab"><div class="tab-row"><span class="tab-label" dir="ltr">( ${escH(c.id.toUpperCase())} · ${escH(c.label)} )</span><span class="practical-mark">${arNum(c.chapters)} ملفات</span></div>
          <div class="tab-row"><span class="tab-ar">${escH(c.ar)}</span><span class="tab-en" dir="ltr">${c.en}</span></div>
          ${p?.slug ? `<div class="tab-row"><span class="last-pos">آخر مكان وقفت فيه: <a href="#/${c.id}/f/${p.slug}/${p.sec}">كمّل من هنا</a></span></div>` : ""}</div><div class="body"></div>
          <a class="stretch" href="#/${c.id}" aria-label="افتح مادة ${escH(c.id.toUpperCase())}: ${escH(c.ar)}"></a></li>`; }).join("")}</ol>
      <p class="cover-foot">ملخصات بكلماتنا. الملفات الأصلية ما تنشرت هنا.</p></div>`;
    document.title = "Final Review · مراجعة النهائي"; window.scrollTo(0, 0);
  }

  // ---------- HOME (the course's folders index) ----------
  function renderHome() {
    view = "home"; readerReady = false; cur = null; chrome();
    const cv = COURSE.cover, offs = [0, 0.5, 1, 0.25, 0.75, 0.12, 0.6];
    main.innerHTML = `<div class="cover">
      <div class="cover-top"><img class="cover-mark" src="assets/icons/asterisk.svg" alt="" width="84" height="84"><div class="cover-caps" dir="ltr">${cv.caps.map(escH).join("<br>")}</div></div>
      <h1 class="cover-title" dir="ltr">${COURSE.en}</h1>
      <p class="cover-sub">${escH(cv.sub)}</p>
      <p class="cover-note">${escH(cv.note)}</p>
      ${cv.introHtml ?? ""}
      ${cv.link ? `<a class="cover-link" href="${cv.link[0]}"><span>${escH(cv.link[1])}</span><span class="cl-sub">${escH(cv.link[2])}</span></a>` : ""}
      <p class="legend">الرقم على كل ملف = كم مرة جا موضوعه سؤال مقالي أو عملي. اضغط عليه تشوف الاختبارات.</p>
      <ol class="folders">${DATA.chapters.map((c, i) => `<li class="folder ${color(c.num)}${c.practical ? " practical" : ""}${c.exams ? " exams" : ""}" style="--f:${offs[i % offs.length]};--off-m:${(i % 3) * 14}px">
          <div class="tab">${tabInner(c, true)}</div><div class="body"></div>
          <a class="stretch" href="#/${C}/f/${c.slug}" aria-label="افتح الملف ${c.num}: ${escH(c.ar)}"></a></li>`).join("")}</ol>
      <p class="cover-foot">${escH(cv.foot)}</p></div>`;
    document.title = `${COURSE.title} · مراجعة النهائي`;
    window.scrollTo(0, 0);
  }

  // ---------- READER: one continuous document ----------
  function buildReader() {
    main.innerHTML = DATA.chapters.map((c) => `<article class="chapter" id="ch-${c.slug}" data-num="${c.num}" aria-label="الملف ${c.num}: ${escH(c.ar)}">
      <header class="ch-head ${color(c.num)}"><div class="tab">${tabInner(c, false)}</div><div class="strip"></div>
        <h1 class="ch-title" dir="ltr">${c.en}</h1><p class="ch-ar">${escH(c.ar)}</p>
        <div class="ch-meta">${badge(c.freq)}<span dir="ltr">${escH(c.block)}</span>${c.srcBadge ? `<span class="src-badge">${escH(c.srcBadge)}</span>` : ""}</div></header>
      ${c.html}</article>`).join("") + `<p class="end-note">خلصت كل الملفات. <a href="#/${C}">ارجع للفهرس</a></p>`;
    readerReady = true;
    chObs?.disconnect(); secObs?.disconnect();
    // the chapter crossing the middle band of the viewport is "current"
    chObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setChapter(+e.target.dataset.num, true); }), { rootMargin: "-45% 0px -54% 0px" });
    $$("article.chapter", main).forEach((a) => chObs.observe(a));
    secObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setSection(e.target.id); }), { rootMargin: "-30% 0px -65% 0px" });
    $$("section.sec.lv2", main).forEach((s) => secObs.observe(s));
  }

  function setChapter(num, fromScroll) {
    if (cur && cur.num === num) return;
    cur = byNum(num); // no toast when the file changes (removed on request)
    if (view === "reader" && fromScroll) history.replaceState(null, "", `#/${C}/f/${cur.slug}`);
    document.title = `${cur.enText} · ${cur.ar} · ${C.toUpperCase()}`;
    chrome(); buildRail();
  }
  function setSection(id) {
    curSec = id;
    $$("[data-sec]").forEach((a) => { const on = a.dataset.sec === id; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current"); });
    if (cur) store.set(progKey(C), { slug: cur.slug, sec: id, t: Date.now() });
  }

  function openReader(slug, id) {
    view = "reader";
    if (!readerReady) buildReader();
    const c = bySlug(slug) ?? DATA.chapters[0];
    quietUntil = Date.now() + 1500;
    setChapter(c.num, false);
    const target = (id && document.getElementById(id)) || document.getElementById(`ch-${c.slug}`);
    const hidden = target.closest(".reveal-body[hidden]"); if (hidden) toggleReveal(hidden.previousElementSibling, true);
    const det = target.closest("details"); if (det) det.open = true;
    requestAnimationFrame(() => {
      if (!id && c.num === 1) window.scrollTo(0, 0);
      else target.scrollIntoView({ block: !id || target.tagName === "SECTION" ? "start" : "center" });
      if (id) flash(target);
    });
  }
  function flash(el) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }

  // ---------- rail (desktop + iPad) ----------
  function railItems() {
    const prev = byNum(cur.num - 1), next = byNum(cur.num + 1), items = [];
    if (prev) items.push({ cls: "file", label: `الملف السابق: ${prev.num} · ${prev.ar}`, href: `#/${C}/f/${prev.slug}` });
    items.push({ cls: "file cur", label: `${cur.num} · ${cur.ar}`, href: `#/${C}/f/${cur.slug}` });
    cur.sections.filter((s) => s.level === 2).forEach((s) => items.push({ cls: "sec", label: `${s.num} ${s.ar}`, href: `#/${C}/f/${cur.slug}/${s.id}`, sec: s.id }));
    if (cur.hasEssays) items.push({ cls: "sec", label: "أسئلة مقالية", href: `#/${C}/f/${cur.slug}/${cur.slug}-essays`, sec: `${cur.slug}-essays` });
    if (cur.hasChoices) items.push({ cls: "sec", label: "قسم الخيارات", href: `#/${C}/f/${cur.slug}/${cur.slug}-choices`, sec: `${cur.slug}-choices` });
    if (next) items.push({ cls: "file", label: `الملف التالي: ${next.num} · ${next.ar}`, href: `#/${C}/f/${next.slug}` });
    return items;
  }
  function buildRail() {
    if (!cur) return;
    const items = railItems();
    $("#rail").innerHTML = `<div class="rail-lines" aria-hidden="true">${items.map((it) => `<a class="rl ${it.cls}" href="${it.href}" tabindex="-1"${it.sec ? ` data-sec="${it.sec}"` : ""}></a>`).join("")}</div>
      <div class="rail-panel" role="menu">${items.map((it) => `<a role="menuitem" class="rp ${it.cls}" href="${it.href}"${it.sec ? ` data-sec="${it.sec}"` : ""}>${escH(it.label)}</a>`).join("")}</div>`;
    $("#rail").tabIndex = 0;
    $("#fab-index").innerHTML = DATA.chapters.map((c) => `<a class="fi file${c.num === cur.num ? " cur" : ""}" href="#/${C}/f/${c.slug}">${c.num} · ${escH(c.ar)}</a>` +
      (c.num === cur.num ? items.filter((it) => it.sec).map((it) => `<a class="fi sec" href="${it.href}" data-sec="${it.sec}">${escH(it.label)}</a>`).join("") : "")).join("");
    if (curSec) setSection(curSec);
  }
  const rail = $("#rail");
  rail.addEventListener("keydown", (e) => {
    const links = $$(".rp", rail); if (!links.length) return;
    const i = links.indexOf(document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); rail.classList.add("open");
      const n = i < 0 ? (e.key === "ArrowDown" ? 0 : links.length - 1) : (i + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
      links[n].focus();
    } else if (e.key === "Enter" && document.activeElement === rail) { rail.classList.add("open"); links[0].focus(); }
    else if (e.key === "Escape") { rail.classList.remove("open"); rail.focus(); }
  });
  rail.addEventListener("click", (e) => {
    // touch screens: the first tap opens the panel instead of jumping
    if (noHover() && !rail.classList.contains("open")) { e.preventDefault(); rail.classList.add("open"); return; }
    if (e.target.closest("a")) rail.classList.remove("open");
  });
  rail.addEventListener("focusout", (e) => { if (!rail.contains(e.relatedTarget)) rail.classList.remove("open"); });

  // ---------- floating button (phone + iPad) ----------
  const fab = $("#fab"), fabmenu = $("#fabmenu");
  const openFab = () => { if (cur) buildRail(); fabmenu.hidden = false; fab.setAttribute("aria-expanded", "true"); fabmenu.classList.toggle("sheet", isPhone()); $("#fm-folders").focus(); };
  const closeFab = () => { fabmenu.hidden = true; fab.setAttribute("aria-expanded", "false"); };
  fab.onclick = () => (fabmenu.hidden ? openFab() : closeFab());
  fabmenu.addEventListener("click", (e) => { if (e.target === fabmenu || e.target.closest("a")) closeFab(); });
  $("#fm-prev").onclick = () => { closeFab(); go(-1); };
  $("#fm-next").onclick = () => { closeFab(); go(1); };
  $("#fm-search").onclick = () => { closeFab(); openSearch(); };
  $("#fm-courses").onclick = () => closeFab();
  const go = (d) => { if (!C) return; const c = cur ? byNum(cur.num + d) : DATA.chapters[0]; if (c) location.hash = `#/${C}/f/${c.slug}`; };

  function chrome() {
    const reader = view === "reader";
    $("#btn-find").hidden = !reader;
    rail.hidden = !reader;
    fab.hidden = false;
    $("#fm-prev").disabled = !reader || !cur || !byNum(cur.num - 1);
    $("#fm-next").disabled = !reader || !cur || !byNum(cur.num + 1);
    if (!reader) $("#fab-index").innerHTML = C ? DATA.chapters.map((c) => `<a class="fi file" href="#/${C}/f/${c.slug}">${c.num} · ${escH(c.ar)}</a>`).join("")
      : COURSES.map((c) => `<a class="fi file" href="#/${c.id}">${escH(c.id.toUpperCase())} · ${escH(c.ar)}</a>`).join("");
    const home = C ? `#/${C}` : "#/";
    $("#btn-folders").href = home; $("#fm-folders").href = home;
    $("#btn-folders").hidden = !C; $("#btn-gloss").hidden = !C; $("#btn-gloss").href = C ? `#/${C}/glossary` : "#/";
    $("#btn-folders").classList.toggle("here", view === "home");
    $("#btn-courses").classList.toggle("here", view === "picker");
    $("#brand-t").textContent = C ? C.toUpperCase() : "Review";
    $("#search-cur").textContent = C ? `(الحالية: ${C.toUpperCase()})` : "";
  }

  // ---------- GLOSSARY ----------
  function renderGlossary() {
    view = "glossary"; readerReady = false; cur = null; chrome();
    const letter = (t) => t.term.replace(/^@/, "")[0].toUpperCase();
    const terms = [...DATA.glossary].sort((a, b) => a.term.replace(/^@/, "").localeCompare(b.term.replace(/^@/, ""), "en", { sensitivity: "base" }));
    const letters = [...new Set(terms.map(letter))];
    main.innerHTML = `<div class="gloss"><h1 dir="ltr">Glossary <em>A–Z</em></h1><p>كل مصطلح بالإنجليزي مع معناه بالعربي، والأماكن اللي ذُكر فيها.</p>
      <nav class="az" aria-label="الحروف" dir="ltr">${letters.map((l) => `<a href="#/${C}/glossary" data-letter="${l}">${l}</a>`).join("")}</nav>
      <dl>${terms.map((t) => `<div class="gterm" data-l="${letter(t)}"><dt dir="ltr">${escH(t.term)}</dt><dd>${escH(t.ar)}<div class="gplaces">${t.places.map((p) => {
        const c = bySlug(p.slug); const s = c.sections.find((x) => x.id === p.sec);
        return `<a href="#/${C}/f/${p.slug}/${p.id}">${s ? `${s.num} ${escH(s.ar)}` : escH(c.ar)}</a>`; }).join("") || "—"}</div></dd></div>`).join("")}</dl></div>`;
    document.title = `Glossary · ${C.toUpperCase()}`; window.scrollTo(0, 0);
  }

  // ---------- SEARCH ----------
  const normCache = new Map();
  const searchAll = () => !C || $("#search-all").checked;
  async function searchSets() { // [{course, index}] in scope
    const ids = searchAll() ? COURSES.map((c) => c.id) : [C];
    return Promise.all(ids.map(async (id) => ({ id, index: (await loadCourse(id)).index })));
  }
  function alts(q, aliases) {
    const nq = norm(q).trim(); const out = new Set([nq]);
    for (const g of aliases) { const ng = g.map(norm); if (ng.some((a) => a === nq || (nq.length >= 3 && (a.includes(nq) || (nq.includes(a) && a.length >= 3))))) ng.forEach((a) => out.add(a)); }
    return [...out].filter(Boolean);
  }
  function snippet(text, al) {
    const { out, map } = normMap(text); let pos = -1, len = 0;
    for (const a of al) { const p = out.indexOf(a); if (p >= 0 && (pos < 0 || p < pos)) { pos = p; len = a.length; } }
    if (pos < 0) return escH(text.slice(0, 140));
    const s = map[pos], e = map[Math.min(pos + len - 1, map.length - 1)] + 1, from = Math.max(0, s - 60), to = Math.min(text.length, e + 80);
    return `<bdi>${from ? "…" : ""}${escH(text.slice(from, s))}<mark>${escH(text.slice(s, e))}</mark>${escH(text.slice(e, to))}${to < text.length ? "…" : ""}</bdi>`;
  }
  const TYPE = { fig: "رسم", cue: "إشارة سؤال", say: "هيكل السؤال", term: "مصطلح", q: "سؤال متكرر", choice: "خيارات", essay: "مقالي", trick: "تريك", fix: "تصحيح" };
  async function runSearch(q) {
    const box = $("#search-results");
    if (!q.trim()) { box.innerHTML = `<p class="sr-empty">اكتب كلمة بالعربي أو الإنجليزي. أمثلة: ${C === "t216b" ? "wildcard، passive-interface، PAT، syslog" : "Glance، ديفي، readObject، هايبرد، breakpoints"}.</p>`; return; }
    const sets = await searchSets(), many = sets.length > 1;
    box.innerHTML = sets.map(({ id, index }) => searchOne(q, id, index, many)).join("") || `<p class="sr-empty">ما لقينا «${escH(q)}». جرّب كلمة أقصر أو المصطلح بالإنجليزي.</p>`;
  }
  function searchOne(q, cid, IDX, many) {
    if (!normCache.has(cid)) normCache.set(cid, IDX.entries.map((e) => norm(e.text)));
    const normIndex = normCache.get(cid), chs = cache[cid].data.chapters;
    const al = alts(q, IDX.aliases), hits = [];
    IDX.entries.forEach((e, i) => {
      const t = normIndex[i]; let score = 0;
      for (const a of al) if (t.includes(a)) score += a === al[0] ? 3 : 1;
      if (!score) { const w = al[0].split(/\s+/).filter((x) => x.length > 1); if (w.length > 1 && w.every((x) => t.includes(x))) score = 1; }
      if (score) hits.push({ e, score: score + (e.type === "term" ? 3 : e.type === "h" ? 2 : 0) });
    });
    if (!hits.length) return many ? "" : `<p class="sr-empty">ما لقينا «${escH(q)}». جرّب كلمة أقصر أو المصطلح بالإنجليزي.</p>`;
    hits.sort((a, b) => a.e.ch - b.e.ch || b.score - a.score);
    // exam cues first (the phrase as it appears in the exam), then the explanations
    const cueHits = hits.filter((h) => h.e.type === "cue").sort((a, b) => (norm(b.e.text).includes(al[0]) - norm(a.e.text).includes(al[0])) || a.e.text.length - b.e.text.length).slice(0, 8); // exact phrase, then the shortest (most specific) cue
    const item = (e) => `<a class="sr-item" href="#/${cid}/f/${e.slug}/${e.id}">${TYPE[e.type] ? `<span class="sr-type">${TYPE[e.type]}</span>` : ""}${snippet(e.text, al)}</a>`;
    const cueHtml = cueHits.length ? `<div class="sr-ch sr-cues">إشارات السؤال</div>` + cueHits.map((h) => item(h.e)).join("") : "";
    const byCh = new Map();
    for (const h of hits.filter((h) => h.e.type !== "cue").slice(0, 140)) { if (!byCh.has(h.e.ch)) byCh.set(h.e.ch, new Map()); const m = byCh.get(h.e.ch); if (!m.has(h.e.sec)) m.set(h.e.sec, []); m.get(h.e.sec).push(h.e); }
    return (many ? `<div class="sr-course" dir="ltr">${escH(cid.toUpperCase())}</div>` : "") + `<p class="sr-count">${arNum(hits.length)} نتيجة</p>` + cueHtml + [...byCh].map(([ch, secs]) => { const c = chs.find((x) => x.num === ch);
      return `<div class="sr-ch" dir="ltr">( ${String(ch).padStart(2, "0")} · ${escH(c.label)} )</div>` + [...secs].map(([, es]) =>
        `<div class="sr-sec">${escH(es[0].title ?? "")}</div>` + es.slice(0, 6).map(item).join("")).join(""); }).join("");
  }
  $("#search-all").addEventListener("change", () => runSearch($("#search-input").value));
  const openSearch = () => { $("#search").hidden = false; $(".search-scope").hidden = !C; if (!C) $("#search-all").checked = true; const i = $("#search-input"); i.focus(); i.select(); runSearch(i.value); };
  const closeSearch = () => { $("#search").hidden = true; };

  // ---------- FIND IN PAGE ----------
  let hits = [], hitIdx = -1;
  function clearFind() { $$("mark.find-hit", main).forEach((m) => { const p = m.parentNode; p.replaceChild(document.createTextNode(m.textContent), m); p.normalize(); }); hits = []; hitIdx = -1; $("#find-count").textContent = "0 / 0"; }
  function doFind(q) {
    clearFind(); const nq = norm(q).trim(); if (!nq || view !== "reader") return;
    const w = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest("button, .pop, svg, .fs-list") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    for (const node of nodes) {
      const text = node.nodeValue, { out, map } = normMap(text), ranges = []; let p = out.indexOf(nq);
      while (p >= 0) { ranges.push([map[p], map[p + nq.length - 1] + 1]); p = out.indexOf(nq, p + nq.length); }
      if (!ranges.length) continue;
      const frag = document.createDocumentFragment(); let last = 0;
      for (const [s, e] of ranges) { frag.append(text.slice(last, s)); const m = document.createElement("mark"); m.className = "find-hit"; m.textContent = text.slice(s, e); frag.append(m); hits.push(m); last = e; }
      frag.append(text.slice(last)); node.parentNode.replaceChild(frag, node);
    }
    if (hits.length) stepFind(0, true);
  }
  function stepFind(d, abs) {
    if (!hits.length) return; hits[hitIdx]?.classList.remove("cur");
    hitIdx = abs ? d : (hitIdx + d + hits.length) % hits.length;
    const m = hits[hitIdx]; m.classList.add("cur");
    const hb = m.closest(".reveal-body[hidden]"); if (hb) toggleReveal(hb.previousElementSibling, true);
    const fb = m.closest(".feedback[hidden]"); if (fb) fb.hidden = false;
    const det = m.closest("details"); if (det) det.open = true;
    quietUntil = Date.now() + 1200; m.scrollIntoView({ block: "center" });
    $("#find-count").textContent = `${hitIdx + 1} / ${hits.length}`;
  }
  const openFind = () => { if (view !== "reader") return; $("#findbar").hidden = false; const i = $("#find-input"); i.focus(); i.select(); if (i.value) doFind(i.value); };
  const closeFind = () => { clearFind(); $("#findbar").hidden = true; };

  // ---------- interactions ----------
  function toggleReveal(btn, force) { const b = document.getElementById(btn.getAttribute("aria-controls")); const open = force ?? b.hidden; b.hidden = !open; btn.setAttribute("aria-expanded", String(open)); }
  const closePops = (except) => $$(".pop").forEach((p) => { if (p.parentElement !== except) { p.parentElement.setAttribute("aria-expanded", "false"); p.remove(); } });
  let returnTo = null;

  document.addEventListener("click", (ev) => {
    if (ev.defaultPrevented) return;
    const t = ev.target;
    const b = t.closest(".badge");
    if (b) {
      ev.preventDefault(); ev.stopPropagation();
      const open = b.getAttribute("aria-expanded") === "true"; closePops(b);
      if (open) { b.setAttribute("aria-expanded", "false"); b.querySelector(".pop")?.remove(); return; }
      const pop = document.createElement("span"); pop.className = "pop"; pop.setAttribute("role", "tooltip");
      pop.innerHTML = `جا في:<ul dir="ltr">${JSON.parse(b.dataset.exams || "[]").map((e) => `<li>${escH(e)}</li>`).join("")}</ul>`;
      b.append(pop); b.setAttribute("aria-expanded", "true"); return;
    }
    closePops();
    if (!t.closest("#rail")) rail.classList.remove("open");
    if (toolClick(ev, t)) return;
    if (figClick(ev, t)) return;
    const ref = t.closest("a.ref");
    if (ref) { // Arabic → English reference
      ev.preventDefault();
      const el = document.getElementById(ref.dataset.ref); if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top < 70 || r.bottom > innerHeight - 20) { quietUntil = Date.now() + 1200; el.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" }); }
      el.classList.remove("pulse"); void el.offsetWidth; el.classList.add("pulse"); setTimeout(() => el.classList.remove("pulse"), 2100);
      return;
    }
    const where = t.closest("a.where");
    if (where) { // "انشرح في" chip: go to the explanation, offer a way back
      ev.preventDefault();
      returnTo = where.closest(".qcard, .note") ?? where;
      const el = document.getElementById(where.dataset.where);
      quietUntil = Date.now() + 1500;
      el.scrollIntoView({ block: "start", behavior: reduced() ? "auto" : "smooth" }); flash(el);
      $("#backq").hidden = false; return;
    }
    if (t.closest(".copy")) {
      const code = t.closest("figure").querySelector("code").textContent;
      navigator.clipboard?.writeText(code).then(() => { t.textContent = "تم النسخ"; setTimeout(() => (t.textContent = "نسخ"), 1400); }, () => toast("ما قدرنا ننسخ. حدّد الكود وانسخه يدوي."));
      return;
    }
    const rv = t.closest(".reveal-btn"); if (rv) { toggleReveal(rv); return; }
    const sub = t.closest(".submit");
    if (sub) {
      const card = sub.closest(".qcard");
      if (sub.classList.contains("again")) { resetCard(card); return; }
      const chosen = card.querySelector("input:checked"); if (!chosen) return;
      const right = card.dataset.answer, ok = chosen.value === right;
      $$(".opt", card).forEach((o) => { const v = o.querySelector("input").value; o.classList.toggle("correct", v === right); o.classList.toggle("wrong", v === chosen.value && !ok); });
      const fb = card.querySelector(".feedback"); fb.hidden = false; fb.classList.toggle("ok", ok); fb.classList.toggle("no", !ok);
      fb.querySelector(".verdict").innerHTML = ok ? `✓ صح. الإجابة: <bdi dir="ltr">${escH(right)}</bdi>` : `✗ خطأ. الإجابة الصحيحة: <bdi dir="ltr">${escH(right)}</bdi>`;
      sub.textContent = "Try again"; sub.classList.add("again"); return;
    }
    const same = t.closest('a[href^="#/"]');
    if (same && same.getAttribute("href") === location.hash) { ev.preventDefault(); route(); return; }
    const nl = t.closest("[data-letter]"); if (nl) { ev.preventDefault(); $(`[data-l="${nl.dataset.letter}"]`)?.scrollIntoView({ block: "start" }); return; }
    if (t.closest(".sr-item")) closeSearch();
  });
  function resetCard(card) {
    const s = card.querySelector(".submit"); s.classList.remove("again"); s.textContent = "Submit"; s.disabled = true;
    $$("input", card).forEach((i) => (i.checked = false)); $$(".opt", card).forEach((o) => o.classList.remove("correct", "wrong"));
    card.querySelector(".feedback").hidden = true;
  }
  document.addEventListener("change", (e) => { if (e.target.matches(".qcard input[type=radio]")) e.target.closest(".qcard").querySelector(".submit").disabled = false; });
  // hover on an Arabic reference lightly marks its English span (no scrolling)
  document.addEventListener("mouseover", (e) => {
    if (noHover()) return;
    const r = e.target.closest?.("a.ref");
    if (r) { (r.classList.contains("fref") ? figPart(r, r.dataset.part) : [document.getElementById(r.dataset.ref)]).forEach((el) => el?.classList.add("hl")); return; }
    const p = e.target.closest?.(".fig-stage [data-part]");
    if (p) partLines(p.closest(".fig"), p.dataset.part).forEach((el) => el.classList.add("hl"));
  });
  document.addEventListener("mouseout", (e) => {
    const r = e.target.closest?.("a.ref, .fig-stage [data-part]");
    if (r) $$(".hl", r.closest(".note, .figwrap, .reveal-body, section") ?? document).forEach((el) => el.classList.remove("hl"));
  });
  $("#backq").onclick = () => { if (returnTo) { quietUntil = Date.now() + 1500; returnTo.scrollIntoView({ block: "center" }); flash(returnTo); } $("#backq").hidden = true; };

  $("#btn-search").onclick = openSearch; $("#search-close").onclick = closeSearch;
  $("#search").addEventListener("click", (e) => { if (e.target.id === "search") closeSearch(); });
  let st; $("#search-input").addEventListener("input", (e) => { clearTimeout(st); st = setTimeout(() => runSearch(e.target.value), 120); });
  $("#btn-find").onclick = openFind; $("#find-close").onclick = closeFind;
  $("#find-prev").onclick = () => stepFind(-1); $("#find-next").onclick = () => stepFind(1);
  // cue index filter (inside «كيف تنبني أسئلة الفاينل»)
  document.addEventListener("input", (e) => {
    const f = e.target.closest?.(".ci-filter"); if (!f) return;
    const box = f.closest(".cue-index"), words = norm(f.value).trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    $$(".ci-row", box).forEach((r) => { const ok = words.every((w) => norm(r.dataset.text).includes(w)); r.hidden = !ok; shown += ok; });
    $$(".ci-group", box).forEach((g) => { g.hidden = !$$(".ci-row:not([hidden])", g).length; });
    $(".ci-empty", box).hidden = shown > 0;
  });
  let ft; $("#find-input").addEventListener("input", (e) => { clearTimeout(ft); ft = setTimeout(() => doFind(e.target.value), 160); });
  $("#find-input").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); stepFind(e.shiftKey ? -1 : 1); } });
  document.addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName);
    if (e.key === "Escape" && fv && !fv.hidden) { closeView(); return; }
    if (e.key === "Escape") { if (!$("#search").hidden) closeSearch(); else if (!fabmenu.hidden) closeFab(); else if (!$("#findbar").hidden) closeFind(); else closePops(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f" && view === "reader") { e.preventDefault(); openFind(); return; }
    if (!typing && e.key === "/") { e.preventDefault(); openSearch(); }
  });


  // ---------- syslog anatomy + wildcard practice (T216B) ----------
  function toolClick(ev, t) {
    const sl = t.closest(".sl[data-field]");
    if (sl) {
      const box = sl.closest(".syslog");
      $$(".sl.on", box).forEach((x) => x.classList.remove("on")); sl.classList.add("on");
      $(".sl-out", box).innerHTML = `<b>${escH(sl.textContent)}</b> = ${escH(sl.dataset.field)}`;
      const term = document.getElementById(sl.dataset.ref);
      if (term && onScreen(term)) pulse(term);
      return true;
    }
    const chip = t.closest(".wp-chip");
    if (chip) { const w = chip.closest(".wpractice"); $(".wp-in", w).value = chip.textContent; wild(w, "mask"); return true; }
    const go = t.closest(".wp-go"); if (go) { wild(go.closest(".wpractice"), go.dataset.kind); return true; }
    return false;
  }
  document.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".sl[data-field]")) { e.preventDefault(); e.target.click(); } });
  function wild(w, kind) {
    const out = $(".wp-out", w), raw = $(".wp-in", w).value.trim(), o = raw.split(".").map((x) => Number(x));
    if (o.length !== 4 || o.some((x) => !Number.isInteger(x) || x < 0 || x > 255)) { out.innerHTML = `<p dir="rtl">اكتب أربع أرقام بين 0 و 255 بينها نقاط، مثل <bdi dir="ltr">255.255.255.224</bdi>.</p>`; return; }
    const r = o.map((x) => 255 - x), mask = kind === "mask" ? o : r;
    const bits = mask.map((x) => x.toString(2).padStart(8, "0")).join(""), okMask = /^1*0*$/.test(bits);
    const rows = kind === "mask" ? [["Full mask", "255.255.255.255"], ["Subnet mask (given)", raw], ["Wildcard", r.join(".")]] : [["Full mask", "255.255.255.255"], ["Wildcard (given)", raw], ["Subnet mask", r.join(".")]];
    out.innerHTML = `<div class="wcalc" dir="ltr" lang="en">${rows.map(([k, v], i) => `<div class="wc-row${i === 2 ? " wc-res" : ""}"><span class="wc-k">${k}</span><span class="wc-op">${i === 1 ? "−" : i === 2 ? "=" : ""}</span><span class="wc-v">${v}</span></div>`).join("")}
      <div class="wc-steps">${o.map((x) => `255 − ${x} = ${255 - x}`).join(" · ")}</div></div>
      ${okMask ? `<p dir="rtl">الطريقة: اطرح كل خانة من 255. والـ prefix هنا <bdi dir="ltr">/${bits.indexOf("0") < 0 ? 32 : bits.indexOf("0")}</bdi>.</p>` : `<p dir="rtl" class="wp-bad">انتبه: <bdi dir="ltr">${escH(kind === "mask" ? raw : r.join("."))}</bdi> مو subnet mask صحيح، لأن الواحدات (1) لازم تكون ورا بعض من اليسار. الطرح نفسه صحيح، بس القيمة ما تنفع كـ mask.</p>`}`;
  }
  $("#main").addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches(".wp-in")) { e.preventDefault(); wild(e.target.closest(".wpractice"), "mask"); } });

  // ---------- figures: references, step-by-step drawing, full screen ----------
  const figScope = (el) => el.closest(".note.figq, .figwrap, .reveal-body") ?? el.closest("section");
  const figOf = (el) => { const sc = figScope(el); return sc?.querySelector(".fig"); };
  const figPart = (el, part) => { const f = el.closest(".fig") ?? figOf(el); return f ? $$(`.fig-svg [data-part="${part}"]`, f) : []; };
  // the English answer lines (or the Arabic walk-through refs) that belong to a part
  function partLines(fig, part) {
    const sc = figScope(fig); if (!sc) return [];
    const en = $$("[data-parts]", sc).filter((l) => l.dataset.parts.split(" ").includes(part));
    return en.length ? en : $$(`a.fref[data-part="${part}"]`, sc);
  }
  function pulse(el) { el.classList.remove("pulse"); void el.getBoundingClientRect(); el.classList.add("pulse"); setTimeout(() => el.classList.remove("pulse"), 2100); }
  function onScreen(el) { const r = el.getBoundingClientRect(); return r.bottom > 70 && r.top < innerHeight - 20; }
  function figClick(ev, t) {
    const fr = t.closest("a.fref");
    if (fr) { // Arabic reference → the component in the figure
      ev.preventDefault();
      const parts = figPart(fr, fr.dataset.part); if (!parts.length) return true;
      const stage = parts[0].closest(".fig-stage");
      if (!onScreen(stage)) { quietUntil = Date.now() + 1200; stage.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" }); }
      parts.forEach(pulse); return true;
    }
    if (t.closest(".fig-zoom")) { openView(t.closest(".fig")); return true; }
    const part = t.closest(".fig-stage [data-part]");
    if (part && !t.closest(".fig.stepping")) { // component → its line in the answer
      pulse(part);
      const lines = partLines(part.closest(".fig"), part.dataset.part);
      if (lines.length && !lines.some(onScreen)) { quietUntil = Date.now() + 1200; lines[0].scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" }); }
      lines.forEach(pulse); return true;
    }
    if (t.closest(".fig-stage")) { openView(t.closest(".fig")); return true; }
    const draw = t.closest(".fig-draw"); if (draw) { stepMode(draw.closest(".fig"), draw.getAttribute("aria-expanded") !== "true"); return true; }
    const nav = t.closest(".fs-prev, .fs-next, .fs-exit, .fs-min");
    if (nav) {
      const fig = nav.closest(".fig");
      if (nav.matches(".fs-exit")) stepMode(fig, false);
      else if (nav.matches(".fs-min")) showMin(fig, nav.getAttribute("aria-pressed") !== "true");
      else showStep(fig, +fig.dataset.step + (nav.matches(".fs-next") ? 1 : -1));
      return true;
    }
    return false;
  }
  function stepMode(fig, on) {
    const btn = $(".fig-draw", fig), box = $(".fig-steps", fig);
    btn.setAttribute("aria-expanded", String(on)); box.hidden = !on;
    fig.classList.toggle("stepping", on);
    if (on) showStep(fig, 0); else { $$(".fx", fig).forEach((x) => x.classList.remove("on", "now")); $(".fs-min", fig).setAttribute("aria-pressed", "false"); }
  }
  function showStep(fig, i) {
    const steps = $$(".fs-list li", fig), n = steps.length; i = Math.max(0, Math.min(n - 1, i));
    fig.dataset.step = i; fig.classList.add("stepping"); $(".fs-min", fig).setAttribute("aria-pressed", "false");
    const shown = new Set(), now = new Set(steps[i].dataset.show.split(" "));
    steps.slice(0, i + 1).forEach((li) => li.dataset.show.split(" ").forEach((p) => shown.add(p)));
    $$(".fig-svg .fx", fig).forEach((x) => { x.classList.toggle("on", shown.has(x.dataset.part)); x.classList.toggle("now", now.has(x.dataset.part)); });
    $(".fs-count", fig).textContent = `الخطوة ${arNum(i + 1)} من ${arNum(n)}`;
    $(".fs-text", fig).innerHTML = steps[i].innerHTML;
    $(".fs-prev", fig).disabled = i === 0; $(".fs-next", fig).disabled = i === n - 1;
    $(".fs-end", fig).hidden = i !== n - 1;
  }
  function showMin(fig, on) {
    const b = $(".fs-min", fig); b.setAttribute("aria-pressed", String(on));
    if (!on) { showStep(fig, +fig.dataset.step); return; }
    const keep = new Set(b.dataset.show.split(" "));
    $$(".fig-svg .fx", fig).forEach((x) => { x.classList.toggle("on", keep.has(x.dataset.part)); x.classList.remove("now"); });
    $(".fs-count", fig).textContent = "النسخة المختصرة";
  }
  // full screen: pinch-zoom and pan (touch), wheel zoom and drag (mouse), Esc or ✕ closes
  let fv = null, fvBack = null;
  const view_ = { s: 1, x: 0, y: 0 }, ptrs = new Map(); let pinch = null, drag = null;
  function openView(fig) {
    if (!fv) {
      fv = document.createElement("div"); fv.className = "figview"; fv.hidden = true; fv.setAttribute("role", "dialog"); fv.setAttribute("aria-modal", "true");
      fv.innerHTML = `<div class="fv-bar"><span class="fv-title" dir="ltr"></span><button type="button" class="fv-reset" aria-label="رجّع الحجم">⟲</button><button type="button" class="fv-close" aria-label="سكّر">✕</button></div><div class="fv-stage"></div><p class="fv-hint">قرّب بإصبعين أو بعجلة الماوس، واسحب عشان تتحرك. Esc يسكّر.</p>`;
      document.body.append(fv);
      fv.querySelector(".fv-close").onclick = closeView; fv.querySelector(".fv-reset").onclick = () => fitView();
      const st = fv.querySelector(".fv-stage");
      st.addEventListener("wheel", (e) => { e.preventDefault(); zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.15 : 1 / 1.15); }, { passive: false });
      st.addEventListener("pointerdown", (e) => { try { st.setPointerCapture(e.pointerId); } catch { /* synthetic pointer */ } ptrs.set(e.pointerId, [e.clientX, e.clientY]); if (ptrs.size === 1) { drag = [e.clientX - view_.x, e.clientY - view_.y]; st.classList.add("drag"); } else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), s: view_.s }; drag = null; } });
      st.addEventListener("pointermove", (e) => {
        if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, [e.clientX, e.clientY]);
        if (pinch && ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoomAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (pinch.s * d / pinch.d) / view_.s); }
        else if (drag) { view_.x = e.clientX - drag[0]; view_.y = e.clientY - drag[1]; applyView(); }
      });
      const up = (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!ptrs.size) { drag = null; st.classList.remove("drag"); } };
      st.addEventListener("pointerup", up); st.addEventListener("pointercancel", up);
      st.addEventListener("dblclick", () => fitView());
    }
    const svg = fig.querySelector(".fig-svg").cloneNode(true);
    svg.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id")); svg.removeAttribute("aria-labelledby");
    svg.setAttribute("aria-label", fig.querySelector("figcaption").textContent.replace(/^Figure\.\s*/, ""));
    svg.querySelectorAll(".fx").forEach((x) => x.classList.remove("on", "now", "pulse", "hl"));
    const st = fv.querySelector(".fv-stage"); st.replaceChildren(svg);
    fv.querySelector(".fv-title").textContent = svg.getAttribute("aria-label");
    fvBack = document.activeElement; fv.hidden = false; document.documentElement.style.overflow = "hidden";
    fitView(); fv.querySelector(".fv-close").focus();
  }
  function fitView() { view_.s = 1; view_.x = 0; view_.y = 0; applyView(); }
  function zoomAt(cx, cy, k) {
    const st = fv.querySelector(".fv-stage").getBoundingClientRect(), s2 = Math.max(0.5, Math.min(8, view_.s * k)); k = s2 / view_.s;
    view_.x = cx - st.left - (cx - st.left - view_.x) * k; view_.y = cy - st.top - (cy - st.top - view_.y) * k; view_.s = s2; applyView();
  }
  function applyView() { const svg = fv.querySelector("svg"); if (svg) svg.style.transform = `translate(${view_.x}px, ${view_.y}px) scale(${view_.s})`; }
  function closeView() { if (!fv || fv.hidden) return; fv.hidden = true; document.documentElement.style.overflow = ""; fvBack?.focus?.(); }
  // rendered HTML previews (sandboxed srcdoc, no scripts): fit the iframe to its page
  document.addEventListener("load", (e) => {
    const f = e.target; if (!(f instanceof HTMLIFrameElement) || !f.closest(".html-preview")) return;
    try { const d = f.contentDocument; f.style.height = `${Math.min(900, Math.ceil(d.body.getBoundingClientRect().height) + 34)}px`; } catch { /* keep default height */ }
  }, true);

  // ---------- data per course ----------
  const cache = {};
  async function loadCourse(id) {
    if (!cache[id]) {
      const [data, index] = await Promise.all([fetch(`data/${id}/content.json`, { cache: "no-cache" }).then((r) => r.json()), fetch(`data/${id}/search-index.json`, { cache: "no-cache" }).then((r) => r.json())]);
      cache[id] = { data, index };
    }
    return cache[id];
  }
  async function useCourse(id) {
    if (C === id && DATA) return;
    const d = await loadCourse(id);
    C = id; COURSE = COURSES.find((c) => c.id === id); DATA = d.data; INDEX = d.index;
    readerReady = false; cur = null; curSec = null;
  }

  // ---------- router ----------
  let lastCourse = null;
  async function route() {
    let h = decodeURIComponent(location.hash || "#/");
    closeSearch(); closeFab();
    // old TM352 links (before courses): #/f/…, #/glossary, #/ch/…
    if (/^#\/(f|ch)\//.test(h) || h.startsWith("#/glossary")) { history.replaceState(null, "", h.replace(/^#\//, "#/tm352/")); h = location.hash; }
    const cm = h.match(/^#\/([a-z0-9]+)(\/.*)?$/);
    const cid = cm && COURSES.some((c) => c.id === cm[1]) ? cm[1] : null;
    if (!cid) { renderPicker(); closeFind(); return; }
    await useCourse(cid);
    const rest = cm[2] ?? "";
    let m = rest.match(/^\/ch\/(\d+)(?:\/([\w-]+))?/); // revision-1 links
    if (m) {
      if (!readerReady) buildReader();
      const slug = DATA.redirects.chapters[m[1]] ?? DATA.chapters[0].slug;
      let id = m[2] ?? "";
      while (id && !DATA.redirects.sections[id] && !document.getElementById(id) && id.includes("-")) id = id.replace(/-[^-]+$/, ""); // block ids → section
      id = DATA.redirects.sections[id] ?? id;
      history.replaceState(null, "", `#/${C}/f/${slug}${id ? `/${id}` : ""}`);
      m = null; return route();
    }
    if ((m = rest.match(/^\/f\/([\w-]+)(?:\/([\w-]+))?/))) openReader(m[1], m[2]);
    else if (rest.startsWith("/glossary")) renderGlossary();
    else {
      renderHome();
      const p = store.get(progKey(C));
      if (lastCourse !== C && p && bySlug(p.slug)) { const c = C; toast("تم استرجاع تقدمك", { label: "كمّل", run: () => (location.hash = `#/${c}/f/${p.slug}/${p.sec}`) }); }
    }
    lastCourse = C;
    if (view !== "reader") closeFind();
  }

  // ---------- boot ----------
  fetch("data/courses.json", { cache: "no-cache" }).then((r) => r.json()).then((d) => {
    COURSES = d.courses;
    window.addEventListener("hashchange", route);
    return route();
  }).catch(() => { main.innerHTML = `<p style="padding:2rem">ما قدرنا نحمّل المحتوى. افتح الموقع من سيرفر: <code dir="ltr">python -m http.server -d 03-site</code></p>`; });
})();
