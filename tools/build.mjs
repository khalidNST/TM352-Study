// tools/build.mjs — converts 02-content/chapters/*.md (+ exam-bank.json, glossary.json)
// into 03-site/data/content.json and 03-site/data/search-index.json, and regenerates
// 02-content/CONTENT.md. Zero dependencies: runs with `node tools/build.mjs`
// or `deno run --allow-read --allow-write tools/build.mjs`.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";

const root = new URL("..", import.meta.url);
const rd = (p) => readFileSync(new URL(p, root), "utf8").replace(/\r\n/g, "\n");
const bank = JSON.parse(rd("02-content/exam-bank.json"));
const glossary = JSON.parse(rd("02-content/glossary.json"));
const keyMap = Object.fromEntries(bank.keys.map((k) => [k.key, k]));
const examName = (id) => bank.exams[id]?.name ?? id;
const problems = [];

// ---------- inline markdown ----------
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = esc(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>");
  s = s.replace(/«([^»]*[A-Za-z][^»]*)»/g, "«<bdi>$1</bdi>»");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code dir="ltr">${esc(codes[i])}</code>`);
}
const stripTags = (h) => h.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const hasArabic = (s) => /[\u0600-\u06FF]/.test(s);

// ---------- block markdown ----------
// Returns {html, blocks:[{id,type,text}]}; ids are stable: <sectionId>-<n>
function renderBlocks(lines, ctx) {
  let html = "";
  let i = 0;
  const id = (type, text) => {
    const bid = `${ctx.sec}-${++ctx.n}`;
    ctx.blocks.push({ id: bid, type, text });
    return bid;
  };
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    // fenced code
    let m = line.match(/^```(\w*)/);
    if (m) {
      const lang = m[1] || "text"; const buf = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]);
      i++;
      const code = buf.join("\n");
      const bid = id("code", code);
      html += `<figure class="code" id="${bid}" data-lang="${lang}"><button class="copy" type="button" aria-label="نسخ الكود">نسخ</button><pre dir="ltr"><code>${esc(code)}</code></pre></figure>`;
      continue;
    }
    // containers ::: / ::::
    m = line.match(/^(:{3,})\s*(\w+)\s*(.*)$/);
    if (m) {
      const fence = m[1], type = m[2], rest = m[3].trim(); const buf = [];
      i++;
      while (i < lines.length && lines[i].trim() !== fence) buf.push(lines[i++]);
      i++;
      html += container(type, rest, buf, ctx, id);
      continue;
    }
    // table
    if (line.startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(rows[0]); const body = rows.slice(2).map(cells);
      const bid = id("table", [head, ...body].map((r) => r.map((c) => stripTags(inline(c))).join(" | ")).join(" \n"));
      html += `<div class="table-wrap" id="${bid}"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      continue;
    }
    // lists
    if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d+\. /.test(line); const items = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i])) items.push(lines[i++].replace(/^(- |\d+\. )/, ""));
      const tag = ordered ? "ol" : "ul";
      html += `<${tag}>${items.map((t) => `<li id="${id("li", stripTags(inline(t)))}">${inline(t)}</li>`).join("")}</${tag}>`;
      continue;
    }
    // paragraph
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(```|:{3,}|\||- |\d+\. |#{2,3} )/.test(lines[i])) buf.push(lines[i++]);
    const text = buf.join(" ");
    const bid = id("p", stripTags(inline(text)));
    html += `<p id="${bid}"${hasArabic(text) ? "" : ' dir="ltr"'}>${inline(text)}</p>`;
  }
  return html;
}

function container(type, rest, buf, ctx, id) {
  const body = buf.join("\n");
  switch (type) {
    case "ex": {
      const ls = buf.filter((l) => l.trim());
      const bid = id("ex", ls.join(" \n"));
      return `<div class="ex" id="${bid}">${ls.map((l) => `<div class="ex-line"${hasArabic(l) ? "" : ' dir="ltr"'}>${inline(l)}</div>`).join("")}</div>`;
    }
    case "def": {
      const bid = id("def", stripTags(inline(body)));
      return `<aside class="def" id="${bid}" dir="ltr" lang="en"><span class="def-label">Exam answer</span><p>${inline(buf.join(" "))}</p></aside>`;
    }
    case "trap": case "fix": {
      const bid = id(type, stripTags(inline(body)));
      const label = type === "trap" ? "⚠ فخ" : "⚠ تصحيح";
      return `<aside class="callout ${type}" id="${bid}"><span class="callout-label">${label}</span><p>${inline(buf.join(" "))}</p></aside>`;
    }
    case "reveal": {
      const rid = `${ctx.sec}-r${++ctx.r}`;
      const inner = renderBlocks(buf, ctx);
      return `<div class="reveal"><button class="reveal-btn" type="button" aria-expanded="false" aria-controls="${rid}">${inline(rest)}</button><div class="reveal-body" id="${rid}" hidden>${inner}</div></div>`;
    }
    case "essay": {
      const [src, q] = rest.split("|").map((s) => s.trim());
      ctx.essays.push({ src: src.replace(/^Review/, "مراجعة"), q, a: inline(buf.join(" ")), sec: ctx.sec });
      return "";
    }
    default:
      problems.push(`unknown container ${type} in ${ctx.sec}`);
      return "";
  }
}

// ---------- frequency helpers ----------
function freqOf(keys) {
  const counts = new Map(); let n = 0;
  for (const k of keys) {
    const kk = keyMap[k];
    if (!kk) { problems.push(`unknown key ${k}`); continue; }
    for (const v of kk.variants) { n++; counts.set(v.exam, (counts.get(v.exam) ?? 0) + 1); }
  }
  return { n, exams: [...counts].map(([e, c]) => `${examName(e)}${c > 1 ? ` ×${c}` : ""}`) };
}

// ---------- chapters ----------
const files = readdirSync(new URL("02-content/chapters/", root)).filter((f) => f.endsWith(".md")).sort();
const chapters = [];
const index = [];
const usedKeys = new Map();

for (const f of files) {
  const src = rd(`02-content/chapters/${f}`);
  const fm = {}; const fmMatch = src.match(/^---\n([\s\S]*?)\n---\n/);
  fmMatch[1].split("\n").forEach((l) => { const [k, ...v] = l.split(":"); fm[k.trim()] = v.join(":").trim(); });
  const body = src.slice(fmMatch[0].length).split("\n");
  const ch = {
    num: +fm.num, slug: fm.slug, topic: fm.topic, label: fm.label, en: inline(fm.en), enText: fm.en.replace(/\*/g, ""),
    ar: fm.ar, block: fm.block, block1: fm.block1 === "true", practical: fm.practical === "true",
    sections: [], quiz: [], essays: [],
  };
  // split into sections by ## / ###
  let cur = null;
  const flush = () => { if (cur) ch.sections.push(cur); };
  for (const line of body) {
    const h = line.match(/^(#{2,3}) (.+?)\s*\{#([\w-]+)([^}]*)\}\s*$/);
    if (h) {
      flush();
      const attrs = Object.fromEntries([...h[4].matchAll(/(\w+)="([^"]*)"/g)].map((a) => [a[1], a[2]]));
      const keys = (attrs.keys ?? "").split(",").map((s) => s.trim()).filter(Boolean);
      cur = { id: h[3], level: h[1].length, title: h[2], src: attrs.src ?? "", keys, lines: [] };
      keys.forEach((k) => usedKeys.set(k, [...(usedKeys.get(k) ?? []), `${f}#${h[3]}`]));
    } else if (cur) cur.lines.push(line);
    else if (line.trim()) problems.push(`text before first heading in ${f}`);
  }
  flush();
  const ctx = { sec: "", n: 0, r: 0, blocks: [], essays: ch.essays };
  for (const s of ch.sections) {
    ctx.sec = s.id; ctx.n = 0; ctx.r = 0; ctx.blocks = [];
    s.html = renderBlocks(s.lines, ctx);
    s.titleHtml = inline(s.title);
    s.freq = freqOf(s.keys);
    delete s.lines;
    index.push({ id: s.id, ch: ch.num, sec: s.id, type: "h", text: s.title });
    for (const b of ctx.blocks) index.push({ id: b.id, ch: ch.num, sec: s.id, type: b.type, text: b.text });
  }
  // quiz from the bank
  if (!ch.practical) {
    const topicKeys = bank.keys.filter((k) => k.topic === ch.topic && !k.practical);
    for (const k of topicKeys) {
      if (k.type === "essay") {
        ch.quiz.push({ kind: "essay", key: k.key, q: k.variants[0].q, a: esc(k.master), fix: k.fix ?? null,
          exams: k.variants.map((v) => examName(v.exam)), variants: k.variants.slice(1).map((v) => ({ exam: examName(v.exam), q: v.q })) });
        continue;
      }
      const groups = {};
      for (const v of k.variants) (groups[v.type ?? k.type] ??= []).push(v);
      for (const [type, vs] of Object.entries(groups)) {
        const first = vs.find((v) => !v.note) ?? vs[0];
        const answer = type === "mcq" ? first.a : first.a ? "True" : "False";
        ch.quiz.push({
          kind: type, key: k.key, q: first.q,
          options: type === "mcq" ? first.options : ["True", "False"], answer,
          reason: k.reason ?? "", master: k.master, fix: k.fix ?? null,
          exams: vs.map((v) => examName(v.exam)),
          variants: k.variants.filter((v) => v !== first).map((v) => ({ exam: examName(v.exam), q: v.q, a: v.a === true ? "True" : v.a === false ? "False" : v.a ?? null, note: v.note ?? null })),
        });
      }
    }
    ch.quiz.forEach((q, i) => {
      q.id = `q-${ch.num}-${i + 1}`;
      index.push({ id: q.id, ch: ch.num, sec: "quiz", type: "quiz", text: `${q.q} ${stripTags(q.master ?? q.a)}` });
    });
    ch.essays.forEach((e, i) => {
      e.id = `e-${ch.num}-${i + 1}`;
      index.push({ id: e.id, ch: ch.num, sec: "quiz", type: "essay", text: `${e.q} ${stripTags(e.a)}` });
    });
  }
  const s = freqOf(bank.keys.filter((k) => k.topic === ch.topic).map((k) => k.key));
  ch.freq = s;
  chapters.push(ch);
}

// ---------- audits ----------
// 1) every bank key is used: in its chapter quiz (theory) or referenced by a practical section
for (const k of bank.keys) {
  const inQuiz = chapters.some((c) => c.quiz.some((q) => q.key === k.key));
  const inPractical = (usedKeys.get(k.key) ?? []).some((u) => u.startsWith("07-"));
  if (!inQuiz && !inPractical) problems.push(`AUDIT: key ${k.key} not shown in any quiz or practical section`);
  if (inQuiz && chapters.filter((c) => c.quiz.some((q) => q.key === k.key)).length > 1) problems.push(`AUDIT: key ${k.key} in more than one chapter quiz`);
}
// 2) chapter order matches the frequency ranking (practical last)
const theory = chapters.filter((c) => !c.practical);
for (let i = 1; i < theory.length; i++) if (theory[i].freq.n > theory[i - 1].freq.n) problems.push(`ORDER: ${theory[i].slug} has more appearances than ${theory[i - 1].slug}`);
if (!chapters.at(-1).practical) problems.push("ORDER: practical chapter is not last");
// 3) no watermark text
const all = JSON.stringify(chapters);
for (const bad of [/khalid/i, /22511493/, /Ahmed\s*Waleed/i, /do not publish/i]) if (bad.test(all)) problems.push(`WATERMARK: ${bad} found in output`);

// ---------- glossary locations ----------
const norm = (s) => s.toLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
for (const g of glossary.terms) {
  const needles = [g.term, ...(g.aliases ?? [])].map(norm);
  const hits = index.filter((e) => e.type !== "h" && needles.some((n) => norm(e.text).includes(n)));
  const seen = new Set();
  g.places = hits.filter((h) => !seen.has(h.sec) && seen.add(h.sec)).slice(0, 12).map((h) => ({ ch: h.ch, sec: h.sec, id: h.id }));
}

// ---------- write ----------
mkdirSync(new URL("03-site/data/", root), { recursive: true });
const sectionTitles = {};
chapters.forEach((c) => c.sections.forEach((s) => (sectionTitles[s.id] = s.title)));
writeFileSync(new URL("03-site/data/content.json", root), JSON.stringify({ built: new Date().toISOString().slice(0, 10), chapters, glossary: glossary.terms }));
writeFileSync(new URL("03-site/data/search-index.json", root), JSON.stringify({ aliases: glossary.aliases, entries: index.map((e) => ({ ...e, title: e.sec === "quiz" ? "اختبر نفسك" : sectionTitles[e.sec] })) }));

// CONTENT.md = method + every chapter (single readable source)
const content = [rd("02-content/METHOD.md"), ...files.map((f) => rd(`02-content/chapters/${f}`))].join("\n\n---\n\n");
writeFileSync(new URL("02-content/CONTENT.md", root), content);

console.log(`chapters: ${chapters.length}, sections: ${chapters.reduce((a, c) => a + c.sections.length, 0)}, quiz items: ${chapters.reduce((a, c) => a + c.quiz.length, 0)}, essays: ${chapters.reduce((a, c) => a + c.essays.length, 0)}, index entries: ${index.length}`);
chapters.forEach((c) => console.log(`  ${c.num}. ${c.slug} — ${c.freq.n} appearances`));
if (problems.length) { console.log("\nPROBLEMS:\n" + problems.join("\n")); process.exitCode = 1; } else console.log("audit: OK (all exam questions placed, order OK, no watermark)");
