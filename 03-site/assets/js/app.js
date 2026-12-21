/* TM352 Review — vanilla JS, no dependencies. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const main = $("#main");
  const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  const arNum = (n) => String(n).replace(/\d/g, (d) => AR_DIGITS[d]);
  const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let DATA, INDEX, current = null, secObserver = null, peekObserver = null;

  // ---------- storage (safe) ----------
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
  };

  // ---------- Arabic / English normalization ----------
  const TASHKEEL = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/;
  function normChar(c) {
    if (TASHKEEL.test(c)) return "";
    if ("أإآٱ".includes(c)) return "ا";
    if (c === "ة") return "ه";
    if (c === "ى") return "ي";
    if (c === "–" || c === "—") return "-";
    return c.toLowerCase();
  }
  const norm = (s) => [...String(s)].map(normChar).join("");
  // normalized string + map back to original indices (for highlighting)
  function normMap(s) {
    let out = ""; const map = [];
    for (let i = 0; i < s.length; i++) { const n = normChar(s[i]); for (const ch of n) { out += ch; map.push(i); } }
    return { out, map };
  }

  // ---------- toasts ----------
  function toast(msg, action, ms = 4200) {
    const t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status");
    t.innerHTML = `<span>${escH(msg)}</span>`;
    if (action) {
      const b = document.createElement("button"); b.type = "button"; b.textContent = action.label;
      b.onclick = () => { action.run(); t.remove(); }; t.append(b);
    }
    $("#toasts").append(t);
    setTimeout(() => t.remove(), action ? 9000 : ms);
  }

  // ---------- helpers ----------
  const chByNum = (n) => DATA.chapters.find((c) => c.num === n);
  const color = (n) => (n % 2 ? "linen" : "sage");
  const badge = (freq, extra = "") => freq && freq.n
    ? `<button type="button" class="badge ${extra}" aria-expanded="false" data-exams="${escH(JSON.stringify(freq.exams))}">تكرر ×${freq.n}</button>` : "";
  function splitTitle(t) {
    const m = t.match(/^([\d.]+)\s+(.*)$/); let num = "", rest = t;
    if (m) { num = m[1]; rest = m[2]; }
    const [ar, en] = rest.split(" · ");
    return { num, ar, en };
  }
  function tabInner(c, { showBadge = true } = {}) {
    return `<div class="tab-row"><span class="tab-label">( ${String(c.num).padStart(2, "0")} · ${escH(c.label)} )</span>${showBadge ? badge(c.freq) : ""}${c.practical ? '<span class="practical-mark">العملي</span>' : ""}</div>
      <div class="tab-row"><span class="tab-ar">${escH(c.ar)}</span><span class="tab-en">${c.en}</span></div>`;
  }

  // ---------- HOME ----------
  function renderHome() {
    current = null; setChrome();
    const offs = [0, 0.5, 1, 0.25, 0.75, 0.12, 0.6];
    const total = DATA.chapters.reduce((a, c) => a + (c.practical ? 0 : c.freq.n), 0);
    main.innerHTML = `<div class="cover">
      <div class="cover-top">
        <img class="cover-mark" src="assets/icons/asterisk.svg" alt="" width="84" height="84">
        <div class="cover-caps">TM352<br>FINAL REVIEW<br>2026</div>
      </div>
      <h1 class="cover-title">TM352 <em>Review</em></h1>
      <p class="cover-sub">مراجعة النهائي: كل المادة في سبعة ملفات</p>
      <p class="cover-note">الملفات مرتبة حسب تكرار الأسئلة في الاختبارات السابقة (${arNum(total)} سؤال نظري)، والعملي دايماً آخر ملف. افتح أي ملف وكمّل القراءة للتالي.</p>
      <p class="legend">الرقم على كل ملف = كم مرة جا موضوعه في الاختبارات. اضغط عليه تشوف أي اختبارات.</p>
      <ol class="folders">
        ${DATA.chapters.map((c, i) => `<li class="folder ${color(c.num)}${c.practical ? " practical" : ""}" style="--f:${offs[i % offs.length]};--off-m:${(i % 3) * 14}px">
          <div class="tab">${tabInner(c)}</div><div class="body"></div>
          <a class="stretch" href="#/ch/${c.num}" aria-label="افتح الملف ${c.num}: ${escH(c.ar)}"></a>
        </li>`).join("")}
      </ol>
      <p class="cover-foot">ملخص بكلماتنا لمواد TM352 (Web, Mobile and Cloud Technologies). الملفات الأصلية ما تنشرت هنا.</p>
    </div>`;
    document.title = "TM352 Review · مراجعة النهائي";
  }

  // ---------- CHAPTER ----------
  function sectionHtml(s) {
    const t = splitTitle(s.title); const tag = s.level === 2 ? "h2" : "h3";
    return `<section class="sec" id="${s.id}" data-src="${escH(s.src)}" aria-labelledby="${s.id}-t">
      <${tag} class="sec-t" id="${s.id}-t"><span class="sec-num">${t.num}</span>${escH(t.ar)}${t.en ? `<span class="en">${escH(t.en)}</span>` : ""}</${tag}>
      ${s.freq.n ? `<div class="sec-tools">${badge(s.freq)}</div>` : ""}
      ${s.html}</section>`;
  }
  function quizHtml(c) {
    if (c.practical) return "";
    let n = 0;
    const cards = c.quiz.map((q) => {
      n++;
      if (q.kind === "essay") return essayCard(q.id, n, q.q, q.a, q.exams, q.variants, q.fix);
      return `<article class="qcard" id="${q.id}" data-key="${q.key}" data-answer="${escH(q.answer)}">
        <h3>سؤال ${arNum(n)}</h3>
        <p class="qtext" lang="en">${escH(q.q)}</p>
        <fieldset class="opts"><legend class="visually-hidden" hidden>اختر إجابة</legend>
          ${q.options.map((o) => `<label class="opt"><input type="radio" name="${q.id}" value="${escH(o)}"><span>${escH(o)}</span></label>`).join("")}
        </fieldset>
        <button type="button" class="submit" disabled>Submit</button>
        <div class="feedback" hidden>
          <div class="verdict"></div>
          <p>${escH(q.reason)}</p>
          <p class="master" lang="en">${escH(q.master)}</p>
          ${q.fix ? `<aside class="callout fix"><span class="callout-label">⚠ تصحيح</span><p>${escH(q.fix)}</p></aside>` : ""}
          <div class="tags">${q.exams.map((e) => `<span class="tag">${escH(e)}</span>`).join("")}</div>
          ${q.variants.length ? `<div class="variants">جا بصيغ ثانية:<ul>${q.variants.map((v) => `<li>${escH(v.exam)}: “${escH(v.q)}” ${v.a ? `→ <strong>${escH(v.a)}</strong>` : ""}${v.note ? " ⚠ مفتاح الإجابة غلط" : ""}</li>`).join("")}</ul></div>` : ""}
        </div></article>`;
    });
    const essays = c.essays.map((e) => { n++; return essayCard(e.id, n, e.q, e.a, [e.src], [], null); });
    return `<section class="quiz" id="quiz"><h2>اختبر نفسك</h2>
      <p class="quiz-intro">كل أسئلة الاختبارات السابقة عن هذا الموضوع (صح/خطأ و MCQ)، وبعدها أسئلة Part II المقالية.</p>
      ${cards.join("")}${essays.join("")}</section>`;
  }
  function essayCard(id, n, q, a, exams, variants, fix) {
    return `<article class="qcard" id="${id}"><h3>سؤال ${arNum(n)}</h3>
      <p class="essay-q" lang="en">${escH(q)}</p>
      <div class="tags">${exams.map((e) => `<span class="tag">${escH(e)}</span>`).join("")}</div>
      <div class="reveal"><button type="button" class="reveal-btn" aria-expanded="false" aria-controls="${id}-a">أظهر الإجابة</button>
      <div class="reveal-body" id="${id}-a" hidden><div class="essay-a" lang="en">${a}</div>
      ${fix ? `<aside class="callout fix"><span class="callout-label">⚠ تصحيح</span><p>${escH(fix)}</p></aside>` : ""}
      ${variants.length ? `<div class="variants">جا بصيغ ثانية:<ul>${variants.map((v) => `<li>${escH(v.exam)}: “${escH(v.q)}”</li>`).join("")}</ul></div>` : ""}
      </div></div></article>`;
  }

  function renderChapter(num, anchor) {
    const c = chByNum(num);
    if (!c) return renderHome();
    const switched = !current || current.num !== num;
    current = c; setChrome();
    if (switched) {
      const next = chByNum(num + 1);
      main.innerHTML = `<article class="chapter" id="ch-${c.num}">
        <header class="ch-head ${color(c.num)}"><div class="tab">${tabInner(c, { showBadge: false })}</div><div class="strip"></div>
          <h1 class="ch-title">${c.en}</h1><p class="ch-ar">${escH(c.ar)}</p>
          <div class="ch-meta">${badge(c.freq)}<span>${escH(c.block)}</span>${c.block1 ? '<span class="src-badge">مصدر: مراجعة + اختبارات</span>' : ""}</div>
        </header>
        ${c.sections.map(sectionHtml).join("")}
        ${quizHtml(c)}
      </article>
      ${next ? `<div class="next-peek ${color(next.num)}"><a href="#/ch/${next.num}" data-next="${next.num}"><div class="tab">${tabInner(next, { showBadge: false })}</div></a>
        <p class="peek-hint">الملف الجاي. كمّل نزول أو اضغط عليه.</p><div class="peek-sentinel" aria-hidden="true" style="height:1px"></div></div>`
        : `<div class="next-peek"><p class="peek-hint">خلصت كل الملفات. <a href="#/">ارجع للفهرس</a></p></div>`}`;
      document.title = `${c.enText} · ${c.ar} · TM352`;
      buildRail(); observeSections(); observePeek();
      closeFind();
    }
    if (anchor) goTo(anchor); else if (switched) window.scrollTo(0, 0);
  }

  function goTo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const hidden = el.closest(".reveal-body[hidden]");
    if (hidden) toggleReveal(hidden.previousElementSibling, true);
    requestAnimationFrame(() => {
      el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
    });
  }

  // ---------- rail + sheet ----------
  function navList(cls) {
    return DATA.chapters.map((c) => {
      const head = `<a class="ch${current && c.num === current.num ? " cur" : ""}" href="#/ch/${c.num}">${String(c.num).padStart(2, "0")} · ${escH(c.ar)}</a>`;
      if (!current || c.num !== current.num) return head;
      return head + c.sections.filter((s) => s.level === 2).map((s) => `<a href="#/ch/${c.num}/${s.id}" data-sec="${s.id}">${escH(s.title)}</a>`).join("")
        + (c.practical ? "" : `<a href="#/ch/${c.num}/quiz" data-sec="quiz">اختبر نفسك</a>`);
    }).join("");
  }
  function buildRail() {
    const rail = $("#rail");
    const lines = DATA.chapters.map((c) => {
      const chl = `<a class="rl ch${current && c.num === current.num ? " on" : ""}" href="#/ch/${c.num}" aria-label="الملف ${c.num}: ${escH(c.ar)}"></a>`;
      if (!current || c.num !== current.num) return chl;
      return chl + c.sections.filter((s) => s.level === 2).map((s) => `<a class="rl" href="#/ch/${c.num}/${s.id}" data-sec="${s.id}" aria-label="${escH(s.title)}"></a>`).join("")
        + (c.practical ? "" : `<a class="rl" href="#/ch/${c.num}/quiz" data-sec="quiz" aria-label="اختبر نفسك"></a>`);
    }).join("");
    rail.innerHTML = `${lines}<div class="rail-panel">${navList()}</div>`;
    $("#sheet-list").innerHTML = navList();
  }
  function markSection(id) {
    $$("[data-sec]").forEach((a) => {
      const on = a.dataset.sec === id;
      a.classList.toggle(a.classList.contains("rl") ? "on" : "cur", on);
      if (on && a.closest(".rail-panel, #sheet-list")) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
    if (current) store.set("tm352.progress", { ch: current.num, sec: id });
  }
  function observeSections() {
    secObserver?.disconnect();
    const visible = new Map();
    secObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.boundingClientRect.top : null));
      const on = [...visible].filter(([, v]) => v !== null).sort((a, b) => Math.abs(a[1]) - Math.abs(b[1]))[0];
      if (on) {
        let id = on[0];
        const el = document.getElementById(id);
        if (el.tagName === "SECTION" && el.querySelector("h3")) { /* level-2 */ }
        // map level-3 sections to their parent level-2 for the rail
        const sec = current.sections.find((s) => s.id === id);
        if (sec && sec.level === 3) { const idx = current.sections.indexOf(sec); for (let i = idx; i >= 0; i--) if (current.sections[i].level === 2) { id = current.sections[i].id; break; } }
        markSection(id);
      }
    }, { rootMargin: "-20% 0px -60% 0px" });
    $$("section.sec, #quiz", main).forEach((s) => secObserver.observe(s));
  }
  function observePeek() {
    peekObserver?.disconnect();
    const s = $(".peek-sentinel", main);
    if (!s) return;
    let armed = false;
    setTimeout(() => (armed = true), 1200);
    peekObserver = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && armed && window.scrollY > 400) openNext();
    });
    peekObserver.observe(s);
  }
  function openNext() {
    const n = chByNum(current.num + 1);
    if (!n) return;
    location.hash = `#/ch/${n.num}`;
  }

  // ---------- chrome (arrows, bottom bar, find button) ----------
  function setChrome() {
    const inCh = !!current;
    const prev = inCh ? chByNum(current.num - 1) : null, next = inCh ? chByNum(current.num + 1) : null;
    $("#edge-prev").hidden = !prev; $("#edge-next").hidden = !next;
    $("#bb-prev").disabled = !prev; $("#bb-next").disabled = !next;
    $("#btn-find").hidden = !inCh;
    $("#rail").hidden = !inCh; $("#sheet-btn").hidden = !inCh;
    if (!inCh) { $("#rail").innerHTML = ""; $("#sheet-list").innerHTML = navList(); }
  }
  const go = (d) => { if (current) { const c = chByNum(current.num + d); if (c) location.hash = `#/ch/${c.num}`; } };

  // ---------- GLOSSARY ----------
  function renderGlossary() {
    current = null; setChrome();
    const terms = [...DATA.glossary].sort((a, b) => a.term.replace(/^@/, "").localeCompare(b.term.replace(/^@/, ""), "en", { sensitivity: "base" }));
    const letter = (t) => t.term.replace(/^@/, "")[0].toUpperCase();
    const letters = [...new Set(terms.map(letter))];
    main.innerHTML = `<div class="gloss"><h1>Glossary <em>A–Z</em></h1>
      <p>كل مصطلح بالإنجليزي مع معناه بالعربي، والأماكن اللي ذُكر فيها.</p>
      <nav class="az" aria-label="الحروف">${letters.map((l) => `<a href="#/glossary" data-letter="${l}">${l}</a>`).join("")}</nav>
      <dl>${terms.map((t) => `<div class="gterm" id="g-${letter(t)}-${escH(t.term.replace(/\W+/g, ""))}" data-l="${letter(t)}"><dt>${escH(t.term)}</dt><dd>${escH(t.ar)}
        <div class="gplaces">${t.places.map((p) => { const c = chByNum(p.ch); const s = c.sections.find((x) => x.id === p.sec); return `<a href="#/ch/${p.ch}/${p.id}">${c.num} · ${escH(s ? splitTitle(s.title).ar : "اختبر نفسك")}</a>`; }).join("") || "<span>—</span>"}</div></dd></div>`).join("")}</dl></div>`;
    document.title = "Glossary · TM352";
    window.scrollTo(0, 0);
  }

  // ---------- SEARCH ----------
  let normIndex = null;
  function aliasGroups(q) {
    const nq = norm(q).trim(); const alts = new Set([nq]);
    for (const g of INDEX.aliases) {
      const ng = g.map(norm);
      if (ng.some((a) => a === nq || (nq.length >= 3 && (a.includes(nq) || nq.includes(a) && a.length >= 3)))) ng.forEach((a) => alts.add(a));
    }
    return [...alts].filter(Boolean);
  }
  function snippet(text, alts) {
    const { out, map } = normMap(text);
    let pos = -1, len = 0;
    for (const a of alts) { const p = out.indexOf(a); if (p >= 0 && (pos < 0 || p < pos)) { pos = p; len = a.length; } }
    if (pos < 0) return escH(text.slice(0, 140));
    const s = map[pos], e = map[Math.min(pos + len - 1, map.length - 1)] + 1;
    const from = Math.max(0, s - 60), to = Math.min(text.length, e + 80);
    return (from ? "…" : "") + escH(text.slice(from, s)) + `<mark>${escH(text.slice(s, e))}</mark>` + escH(text.slice(e, to)) + (to < text.length ? "…" : "");
  }
  function runSearch(q) {
    const box = $("#search-results");
    if (!q.trim()) { box.innerHTML = `<p class="sr-empty">اكتب كلمة بالعربي أو الإنجليزي. أمثلة: Glance، ديفي، readObject، هايبرد، breakpoints.</p>`; return; }
    normIndex ??= INDEX.entries.map((e) => norm(e.text));
    const alts = aliasGroups(q);
    const hits = [];
    INDEX.entries.forEach((e, i) => {
      const t = normIndex[i]; let score = 0;
      for (const a of alts) { if (t.includes(a)) score += a === alts[0] ? 3 : 1; }
      if (!score) {
        const words = alts[0].split(/\s+/).filter((w) => w.length > 1);
        if (words.length > 1 && words.every((w) => t.includes(w))) score = 1;
      }
      if (score) hits.push({ e, score: score + (e.type === "h" ? 2 : e.type === "def" ? 1 : 0) });
    });
    if (!hits.length) { box.innerHTML = `<p class="sr-empty">ما لقينا «${escH(q)}». جرّب كلمة أقصر أو المصطلح بالإنجليزي.</p>`; return; }
    hits.sort((a, b) => a.e.ch - b.e.ch || b.score - a.score);
    const byCh = new Map();
    for (const h of hits.slice(0, 120)) {
      if (!byCh.has(h.e.ch)) byCh.set(h.e.ch, new Map());
      const secs = byCh.get(h.e.ch); if (!secs.has(h.e.sec)) secs.set(h.e.sec, []);
      secs.get(h.e.sec).push(h.e);
    }
    box.innerHTML = `<p class="sr-empty" style="padding:6px 4px">${arNum(hits.length)} نتيجة</p>` + [...byCh].map(([ch, secs]) => {
      const c = chByNum(ch);
      return `<div class="sr-ch">( ${String(ch).padStart(2, "0")} · ${escH(c.label)} )</div>` + [...secs].map(([sec, es]) =>
        `<div class="sr-sec">${escH(es[0].title ?? "")}</div>` + es.slice(0, 6).map((e) => `<a class="sr-item" href="#/ch/${ch}/${e.id}">${snippet(e.text, alts)}</a>`).join("")).join("");
    }).join("");
  }
  function openSearch() {
    $("#search").hidden = false; const i = $("#search-input"); i.focus(); i.select(); runSearch(i.value);
  }
  function closeSearch() { $("#search").hidden = true; }

  // ---------- FIND IN PAGE ----------
  let hits = [], hitIdx = -1;
  function clearFind() {
    $$("mark.find-hit", main).forEach((m) => { const p = m.parentNode; p.replaceChild(document.createTextNode(m.textContent), m); p.normalize(); });
    hits = []; hitIdx = -1; $("#find-count").textContent = "0 / 0";
  }
  function doFind(q) {
    clearFind();
    const nq = norm(q).trim();
    if (!nq || !current) return;
    // open all reveals so hidden matches are counted too
    const root = $(".chapter", main);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest("button, .pop, script") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const text = node.nodeValue; const { out, map } = normMap(text);
      const ranges = []; let p = out.indexOf(nq);
      while (p >= 0) { ranges.push([map[p], map[p + nq.length - 1] + 1]); p = out.indexOf(nq, p + nq.length); }
      if (!ranges.length) continue;
      const frag = document.createDocumentFragment(); let last = 0;
      for (const [s, e] of ranges) {
        frag.append(text.slice(last, s));
        const m = document.createElement("mark"); m.className = "find-hit"; m.textContent = text.slice(s, e); frag.append(m); hits.push(m); last = e;
      }
      frag.append(text.slice(last)); node.parentNode.replaceChild(frag, node);
    }
    if (hits.length) stepFind(0, true); else $("#find-count").textContent = "0 / 0";
  }
  function stepFind(d, abs) {
    if (!hits.length) return;
    hits[hitIdx]?.classList.remove("cur");
    hitIdx = abs ? d : (hitIdx + d + hits.length) % hits.length;
    const m = hits[hitIdx]; m.classList.add("cur");
    const hidden = m.closest(".reveal-body[hidden]"); if (hidden) toggleReveal(hidden.previousElementSibling, true);
    const fb = m.closest(".feedback[hidden]"); if (fb) fb.hidden = false;
    m.scrollIntoView({ block: "center" });
    $("#find-count").textContent = `${hitIdx + 1} / ${hits.length}`;
  }
  function openFind() { if (!current) return; $("#findbar").hidden = false; const i = $("#find-input"); i.focus(); i.select(); if (i.value) doFind(i.value); }
  function closeFind() { clearFind(); $("#findbar").hidden = true; }

  // ---------- interactions ----------
  function toggleReveal(btn, force) {
    const body = document.getElementById(btn.getAttribute("aria-controls"));
    const open = force ?? body.hidden;
    body.hidden = !open; btn.setAttribute("aria-expanded", String(open));
  }
  function closePops(except) { $$(".pop").forEach((p) => { if (p.parentElement !== except) { p.parentElement.setAttribute("aria-expanded", "false"); p.remove(); } }); }

  document.addEventListener("click", (ev) => {
    const t = ev.target;
    const b = t.closest(".badge");
    if (b) {
      ev.preventDefault(); ev.stopPropagation();
      const open = b.getAttribute("aria-expanded") === "true"; closePops(b);
      if (open) { b.setAttribute("aria-expanded", "false"); b.querySelector(".pop")?.remove(); return; }
      const exams = JSON.parse(b.dataset.exams || "[]");
      const pop = document.createElement("span"); pop.className = "pop"; pop.setAttribute("role", "tooltip");
      pop.innerHTML = `جا في:<ul>${exams.map((e) => `<li dir="ltr">${escH(e)}</li>`).join("")}</ul>`;
      b.append(pop); b.setAttribute("aria-expanded", "true"); return;
    }
    closePops();
    if (t.closest(".copy")) {
      const code = t.closest("figure").querySelector("code").textContent;
      navigator.clipboard?.writeText(code).then(() => { t.textContent = "تم النسخ"; setTimeout(() => (t.textContent = "نسخ"), 1400); }, () => toast("ما قدرنا ننسخ. حدّد الكود وانسخه يدوي."));
      return;
    }
    const rv = t.closest(".reveal-btn"); if (rv) { toggleReveal(rv); return; }
    const sub = t.closest(".submit");
    if (sub && !sub.disabled) {
      const card = sub.closest(".qcard"); const chosen = card.querySelector("input:checked"); if (!chosen) return;
      const right = card.dataset.answer; const ok = chosen.value === right;
      $$(".opt", card).forEach((o) => { const v = o.querySelector("input").value; o.classList.toggle("correct", v === right); o.classList.toggle("wrong", v === chosen.value && !ok); });
      const fb = card.querySelector(".feedback"); fb.hidden = false; fb.className = `feedback ${ok ? "ok" : "no"}`;
      fb.querySelector(".verdict").textContent = ok ? `✓ صح. الإجابة: ${right}` : `✗ خطأ. الإجابة الصحيحة: ${right}`;
      sub.textContent = "Try again"; sub.classList.add("again"); sub.disabled = false;
      sub.onclick = (e) => { if (!sub.classList.contains("again")) return; e.stopPropagation(); reset(card); };
      return;
    }
    const nl = t.closest("[data-letter]"); if (nl) { ev.preventDefault(); $(`[data-l="${nl.dataset.letter}"]`)?.scrollIntoView({ block: "start" }); return; }
    if (t.closest(".sr-item")) closeSearch();
    if (t.closest("#sheet a")) closeSheet();
  });
  function reset(card) {
    const sub = card.querySelector(".submit"); sub.classList.remove("again"); sub.onclick = null;
    sub.textContent = "Submit"; sub.disabled = true;
    $$("input", card).forEach((i) => (i.checked = false));
    $$(".opt", card).forEach((o) => o.classList.remove("correct", "wrong"));
    card.querySelector(".feedback").hidden = true;
  }
  document.addEventListener("change", (ev) => {
    if (ev.target.matches(".qcard input[type=radio]")) { const s = ev.target.closest(".qcard").querySelector(".submit"); if (!s.classList.contains("again")) s.disabled = false; }
  });

  const openSheet = () => { $("#sheet").hidden = false; $("#sheet-btn").setAttribute("aria-expanded", "true"); $("#sheet-list").innerHTML = navList(); $("#sheet-close").focus(); };
  const closeSheet = () => { $("#sheet").hidden = true; $("#sheet-btn").setAttribute("aria-expanded", "false"); };
  $("#sheet-btn").onclick = openSheet; $("#bb-folders").onclick = () => (current ? openSheet() : (location.hash = "#/"));
  $("#sheet-close").onclick = closeSheet; $("#sheet").addEventListener("click", (e) => { if (e.target.id === "sheet") closeSheet(); });
  $("#btn-search").onclick = openSearch; $("#bb-search").onclick = openSearch; $("#search-close").onclick = closeSearch;
  $("#search").addEventListener("click", (e) => { if (e.target.id === "search") closeSearch(); });
  let st; $("#search-input").addEventListener("input", (e) => { clearTimeout(st); st = setTimeout(() => runSearch(e.target.value), 120); });
  $("#btn-find").onclick = openFind; $("#find-close").onclick = closeFind;
  $("#find-prev").onclick = () => stepFind(-1); $("#find-next").onclick = () => stepFind(1);
  let ft; $("#find-input").addEventListener("input", (e) => { clearTimeout(ft); ft = setTimeout(() => doFind(e.target.value), 160); });
  $("#find-input").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); stepFind(e.shiftKey ? -1 : 1); } });
  $("#edge-prev").onclick = () => go(-1); $("#edge-next").onclick = () => go(1);
  $("#bb-prev").onclick = () => go(-1); $("#bb-next").onclick = () => go(1);

  document.addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName);
    if (e.key === "Escape") {
      if (!$("#search").hidden) closeSearch(); else if (!$("#sheet").hidden) closeSheet(); else if (!$("#findbar").hidden) closeFind(); else closePops();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f" && current) { e.preventDefault(); openFind(); return; }
    if (!typing && e.key === "/") { e.preventDefault(); openSearch(); }
  });

  // ---------- router ----------
  function route() {
    const h = decodeURIComponent(location.hash || "#/");
    closeSearch(); closeSheet();
    let m;
    if ((m = h.match(/^#\/ch\/(\d+)(?:\/([\w-]+))?/))) {
      const n = +m[1]; const anchor = m[2];
      const prevNum = current?.num;
      renderChapter(n, anchor);
      if (prevNum && prevNum !== n && !anchor) toast(`📂 وصلت الملف ${arNum(n)}: ${chByNum(n)?.ar ?? ""}`);
    } else if (h.startsWith("#/glossary")) renderGlossary();
    else renderHome();
    main.focus({ preventScroll: true });
  }

  // ---------- boot ----------
  Promise.all([fetch("data/content.json").then((r) => r.json()), fetch("data/search-index.json").then((r) => r.json())])
    .then(([d, idx]) => {
      DATA = d; INDEX = idx;
      window.addEventListener("hashchange", route);
      const fresh = !location.hash || location.hash === "#/" || location.hash === "#";
      route();
      const p = store.get("tm352.progress");
      if (fresh && p && chByNum(p.ch)) {
        toast("تم استرجاع تقدمك", { label: "كمّل", run: () => (location.hash = `#/ch/${p.ch}/${p.sec}`) });
      }
    })
    .catch(() => { main.innerHTML = `<p style="padding:2rem">ما قدرنا نحمّل المحتوى. افتح الموقع من سيرفر (مو من ملف مباشر): <code dir="ltr">python -m http.server -d 03-site</code></p>`; });
})();
