// tools/build.mjs — revision 2.
// 02-content/chapters/*.md + exam-bank.json + glossary.json  →  03-site/data/content.json, search-index.json
// and 02-content/CONTENT.md. Zero dependencies: `node tools/build.mjs` (or deno run -A tools/build.mjs).
//
// The build FAILS when:
//  - a [[ref]] points to a missing anchor, or a term anchor is defined twice
//  - a question has no explainedAt, its section doesn't exist, or it comes after the question
//  - an exam question is not placed exactly once (choices in «قسم الخيارات», essays as ::: q blocks)
//  - the theory chapter order doesn't follow the non-choice counts (practical must be last)
//  - watermark text leaks into the output
//  - an exam cue (cues.json) has no source line, a bad explainedAt, or is not shown exactly once
//  - a figure (figures.mjs) is missing at its explanation section or at one of its questions,
//    a [[@part]] or step points to a missing part, or a past question asks for a drawing and has no figure
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { figSvg, allPartIds, partLabel } from "./fig-svg.mjs";

const root = new URL("..", import.meta.url);
const rd = (p) => readFileSync(new URL(p, root), "utf8").replace(/\r\n/g, "\n");
const courses = JSON.parse(rd("02-content/courses.json")).courses;
// Text that must never reach the published site (watermarks, source authors, company and contact details)
const BANNED = [/essmat/i, /111\s*404/, /khalid/i, /22511493/, /Ahmed\s*Waleed/i, /do not publish/i, /Mostafa/i, /Othman/i, /ITR[- ]?Learning/i, /ITR for Communication/i, /716-817-759/, /12590/, /Mariam\s*Saad/i, /ITR Founder/i];
const summary = [];
for (const course of courses) summary.push(await buildCourse(course));
writeFileSync(new URL("03-site/data/courses.json", root), JSON.stringify({ built: new Date().toISOString().slice(0, 10), courses: summary }));
if (summary.some((c) => c.failed)) process.exitCode = 1;

async function buildCourse(course) {
const COURSE = course.id, CD = `02-content/${COURSE}`;
console.log(`\n=== ${COURSE} ===`);
const { figures = [], reviewDrawings = [], figNotes = [] } = await import(`../${CD}/figures.mjs`).catch(() => ({}));
const bank = JSON.parse(rd(`${CD}/exam-bank.json`));
const glossary = JSON.parse(rd(`${CD}/glossary.json`));
const cueData = JSON.parse(rd(`${CD}/cues.json`));
const keyMap = Object.fromEntries(bank.keys.map((k) => [k.key, k]));
const examName = (id) => bank.exams[id]?.name ?? cueData.extraExams[id] ?? id;
const isChoice = (k, v) => ["tf", "mcq"].includes(v.type ?? k.type);
const nonChoice = (k) => k.variants.filter((v) => !isChoice(k, v));
const problems = [];

// ---------------------------------------------------------------- inline + bidi
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const hasArabic = (s) => /[\u0600-\u06FF]/.test(s);
const refsUsed = [];
let curFig = null; // the figure whose Arabic text is being rendered ([[@part|label]] refs)

function inline(s) {
  const keep = [];
  const hold = (html) => `\u0000${keep.push(html) - 1}\u0000`;
  s = s.replace(/`([^`]+)`/g, (_, c) => hold(`<code dir="ltr">${esc(c)}</code>`));
  s = s.replace(/\[\[@([\w-]+)\|([^\]]+)\]\]/g, (_, part, label) => {
    if (!curFig || !allPartIds(curFig).includes(part)) problems.push(`FIG ${curFig?.id}: [[@${part}]] is not a part of the figure`);
    return hold(`<a class="ref fref" href="#" data-part="${part}"${hasArabic(label) ? "" : ' dir="ltr"'}>${esc(label)}</a>`);
  });
  s = s.replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g, (_, id, label) => {
    refsUsed.push(id);
    return hold(`<a class="ref" href="#${id}" data-ref="${id}"${hasArabic(label) ? "" : ' dir="ltr"'}>${esc(label)}</a>`);
  });
  s = esc(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[i]);
}

// Wrap every Latin run in Arabic text with <bdi class="en" dir="ltr">, outside code/ref/bdi.
const ENT = { "&amp;": "\uE001", "&lt;": "\uE002", "&gt;": "\uE003", "&quot;": "\uE004" };
const UNENT = Object.fromEntries(Object.entries(ENT).map(([a, b]) => [b, a]));
const S = "A-Za-z0-9@\uE001-\uE004";
const B = "A-Za-z0-9@._()\\[\\]{}\\-\\/'\":+#=*×→<>,%°^–¹²³⁴⁵⁶⁷⁸⁹⁰−!?\uE001-\uE004";
const RUN = new RegExp(`[(\\[]?[${S}][${B}]*(?:\\s+(?:[\\/\\-+×=→−]+\\s+)?[(\\[]?[${S}][${B}]*)*`, "g");
function trimRun(r) {
  let lead = "", tail = "";
  const count = (s, c) => s.split(c).length - 1;
  for (;;) {
    if (/[.,:;!?]$/.test(r) && r.length > 1 && !/\.\.\.$/.test(r)) { tail = r.slice(-1) + tail; r = r.slice(0, -1); continue; }
    if (r.endsWith(")") && count(r, "(") < count(r, ")")) { tail = ")" + tail; r = r.slice(0, -1); continue; }
    if (r.startsWith("(") && count(r, "(") > count(r, ")")) { lead += "("; r = r.slice(1); continue; }
    break;
  }
  return [lead, r, tail];
}
function bidi(html) {
  html = html.replace(/&(amp|lt|gt|quot);/g, (m) => ENT[m]);
  const parts = html.split(/(<[^>]+>)/);
  let skip = 0;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (p.startsWith("<")) {
      if (/^<(code|bdi|a)\b/.test(p)) skip++;
      else if (/^<\/(code|bdi|a)>/.test(p)) skip--;
      continue;
    }
    if (skip || !p) continue;
    parts[i] = p.replace(RUN, (m) => {
      const [lead, core, tail] = trimRun(m);
      if (!core) return m;
      return `${lead}<bdi class="en" dir="ltr">${core}</bdi>${tail}`;
    });
  }
  return parts.join("")
    .replace(/(ال|لل|بال|وال|فال|كال)ـ\s+(?=<(bdi|a class="ref"))/g, "$1ـ")
    .replace(/[\uE001-\uE004]/g, (c) => UNENT[c]);
}
// Render one line/paragraph with explicit direction
const ar = (s) => bidi(inline(s));
const dirAttr = (s) => (hasArabic(s) ? 'dir="rtl"' : 'dir="ltr" lang="en"');
const line = (s) => (hasArabic(s) ? ar(s) : inline(s));
const plain = (html) => html.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

// ---------------------------------------------------------------- parse chapters
const files = readdirSync(new URL(`${CD}/chapters/`, root)).filter((f) => f.endsWith(".md")).sort();
const anchors = new Map(); // id -> {ch, sec}
const chapters = [];
for (const f of files) {
  const src = rd(`${CD}/chapters/${f}`);
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  const fm = {}; m[1].split("\n").forEach((l) => { const [k, ...v] = l.split(":"); fm[k.trim()] = v.join(":").trim(); });
  const ch = { num: +fm.num, old: +fm.old, slug: fm.slug, topic: fm.topic, label: fm.label, en: inline(fm.en), enText: fm.en.replace(/\*/g, ""),
    ar: fm.ar, block: fm.block, block1: fm.block1 === "true", srcBadge: fm.badge || (fm.block1 === "true" ? "مصدر: مراجعة + اختبارات" : ""), practical: fm.practical === "true", exams: fm.exams === "true", theory: fm.theory === "true", sections: [], essays: [], file: f };
  let cur = null;
  for (const l of src.slice(m[0].length).split("\n")) {
    const h = l.match(/^(#{2,3}) (.+?)\s*\{#([\w-]+)([^}]*)\}\s*$/);
    if (h) {
      const attrs = Object.fromEntries([...h[4].matchAll(/(\w+)="([^"]*)"/g)].map((a) => [a[1], a[2]]));
      cur = { id: h[3], level: h[1].length, title: h[2], src: attrs.src ?? "", keys: (attrs.keys ?? "").split(",").map((s) => s.trim()).filter(Boolean),
        old: (attrs.old ?? "").split(",").map((s) => s.trim()).filter(Boolean), lines: [] };
      ch.sections.push(cur);
    } else if (cur) cur.lines.push(l);
    else if (l.trim()) problems.push(`${f}: text before the first heading`);
  }
  chapters.push(ch);
}
chapters.sort((a, b) => a.num - b.num);

// reading order + numbering
const order = []; // section ids in reading order (chapter end blocks get pseudo ids)
const secInfo = {};
for (const ch of chapters) {
  let m2 = 0, m3 = 0, top = null;
  for (const s of ch.sections) {
    if (s.level === 2) { m2++; m3 = 0; s.num = `${ch.num}.${m2}`; top = s.id; } else { m3++; s.num = `${ch.num}.${m2}.${m3}`; }
    const [arT, enT] = s.title.split(" · ");
    s.ar = arT; s.en = enT ?? "";
    if (secInfo[s.id]) problems.push(`duplicate section id ${s.id}`);
    secInfo[s.id] = { ch: ch.num, slug: ch.slug, num: s.num, en: s.en, ar: s.ar, idx: order.length, top };
    order.push(s.id);
    anchors.set(s.id, { ch: ch.num, sec: s.id });
  }
  for (const end of ["essays", "choices"]) { secInfo[`${ch.slug}-${end}`] = { ch: ch.num, slug: ch.slug, idx: order.length }; order.push(`${ch.slug}-${end}`); }
}
// collect term anchors first (refs may point forward or to other chapters)
for (const ch of chapters) for (const s of ch.sections) for (const l of s.lines) {
  const t = l.match(/^- \{#([\w-]+)\}/);
  if (t) { if (anchors.has(t[1])) problems.push(`duplicate anchor ${t[1]}`); anchors.set(t[1], { ch: ch.num, sec: s.id }); }
}

// ---------------------------------------------------------------- render
const placedTheory = new Set(); // choice keys shown in the theory file
let theoryN = 0, theoryCopyN = 0;
const rawSec = new Map(chapters.flatMap((c) => c.sections.map((s) => [s.id, s.lines]))); // section lines, for ::: theoryfrom
const placedEssay = new Map(); // key -> count of ::: q
const index = [];
const freqOf = (keys) => {
  const counts = new Map(); let n = 0;
  for (const k of keys) {
    const kk = keyMap[k]; if (!kk) { problems.push(`unknown key ${k}`); continue; }
    for (const v of nonChoice(kk)) { n++; counts.set(v.exam, (counts.get(v.exam) ?? 0) + 1); }
  }
  return { n, exams: [...counts].map(([e, c]) => `${examName(e)}${c > 1 ? ` ×${c}` : ""}`) };
};
const badge = (fq, label = "تكرر") => fq.n ? `<button type="button" class="badge" aria-expanded="false" data-exams="${esc(JSON.stringify(fq.exams))}">${label} ×${fq.n}</button>` : "";
function chip(secId, fromIdx, who) {
  const s = secInfo[secId];
  if (!s || !s.num) { problems.push(`${who}: explainedAt "${secId}" is not a section`); return ""; }
  if (fromIdx !== undefined && s.idx > fromIdx) problems.push(`${who}: explainedAt ${secId} comes AFTER the question`);
  return `<a class="where" href="#/${COURSE}/f/${s.slug}/${secId}" data-where="${secId}">انشرح في: <bdi class="en" dir="ltr">${s.num} ${esc(s.en || s.ar)}</bdi> ←</a>`;
}
// English Q/A + Arabic explanation (trick / fix / essay)
function qaBlock(lines) {
  let q = "", a = ""; const arL = [];
  for (const l of lines) {
    if (/^Q:\s*/.test(l)) q = l.replace(/^Q:\s*/, "");
    else if (/^A:\s*/.test(l)) a = l.replace(/^A:\s*/, "");
    else if (l.trim()) arL.push(l.trim());
  }
  return { q, a, ar: arL.join(" ") };
}

// ---------------------------------------------------------------- figures (02-content/figures.mjs)
const figById = Object.fromEntries(figures.map((f) => [f.id, f]));
const figOfKey = {};
for (const f of figures) for (const k of (f.keys ??= [])) { if (!keyMap[k]) problems.push(`FIG ${f.id}: unknown key ${k}`); figOfKey[k] = f; }
const figCopies = new Map(); // fig id -> number of copies rendered
const figPlaces = [];        // {fig, sec, kind, q}
const htmlPreviews = [];
// English answer lines that mention a part get data-parts (so a tap on the part finds its line)
function partsIn(f, text) {
  const t = text.toLowerCase();
  return f.parts.filter((p) => [partLabel(p), ...(p.m ?? [])].filter(Boolean).some((w) => t.includes(w.toLowerCase()))).map((p) => p.id);
}
function figHtml(f, ctx, kind, q) {
  const n = (figCopies.get(f.id) ?? 0) + 1; figCopies.set(f.id, n);
  const suffix = n > 1 ? `--${n}` : "", fid = `fig-${f.id}${suffix}`;
  figPlaces.push({ fig: f.id, sec: ctx.sec, kind, q });
  if (n === 1) ctx.blocks.push({ id: fid, type: "fig", text: `${f.caption} · ${f.labels.join(" · ")} · ${f.parts.map(partLabel).filter(Boolean).join(" · ")} · ${(f.terms ?? []).join(" · ")} · ${f.alt} · ${f.walk.map((w) => w.replace(/\[\[@[\w-]+\|([^\]]+)\]\]/g, "$1")).join(" ")}` });
  const ids = allPartIds(f);
  const chk = (list, who) => list.forEach((p) => { if (!ids.includes(p)) problems.push(`FIG ${f.id}: ${who} uses missing part ${p}`); });
  curFig = f;
  const steps = f.steps.map(([show, arx], i) => { chk(show, `step ${i + 1}`); return `<li data-show="${show.join(" ")}">${ar(arx)}</li>`; }).join("");
  chk(f.min[0], "min");
  const html = `<figure class="fig${f.mode === "hl" ? " fig-hl" : ""}" id="${fid}" data-fig="${f.id}">
    <div class="fig-stage">${figSvg(f, suffix)}<button type="button" class="fig-zoom" aria-label="افتح الرسم بملء الشاشة" title="ملء الشاشة">⤢</button></div>
    <figcaption dir="ltr" lang="en"><b>Figure.</b> ${esc(f.caption)}</figcaption>
    <div class="fig-tools" dir="rtl"><button type="button" class="fig-draw" aria-expanded="false" aria-controls="${fid}-steps">ارسمها خطوة خطوة</button></div>
    <div class="fig-steps" id="${fid}-steps" hidden><ol class="fs-list" hidden>${steps}</ol>
      <p class="fs-count" dir="rtl" aria-live="polite"></p><p class="fs-text" dir="rtl"></p>
      <div class="fs-nav" dir="rtl"><button type="button" class="fs-prev">السابق</button><button type="button" class="fs-next">التالي</button><button type="button" class="fs-exit">اعرض الرسم كامل</button></div>
      <div class="fs-end" hidden><p class="fs-h" dir="rtl">قائمة المصحح: الأسماء اللي لازم تكون في رسمك</p>
        <ul class="fs-check" dir="ltr" lang="en">${f.labels.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
        <p class="fs-h" dir="rtl">الحد الأدنى إذا الوقت ضيق</p><p dir="rtl">${ar(f.min[1])}</p>
        <button type="button" class="fs-min" data-show="${f.min[0].join(" ")}" aria-pressed="false">اعرض النسخة المختصرة</button></div></div></figure>`;
  const walk = `<p class="fig-h" dir="rtl">الرسم جزء جزء</p><ul class="fig-walk" dir="rtl">${f.walk.map((w) => `<li>${ar(w)}</li>`).join("")}</ul>`;
  curFig = null;
  return { html, walk };
}
function htmlPreview(code, ctx) {
  const doc = /<html\b/i.test(code) ? code : `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Preview</title></head><body>${code}</body></html>`;
  htmlPreviews.push(ctx.sec);
  return `<figure class="html-preview"><figcaption dir="rtl">شكل الصفحة في المتصفح (معاينة حيّة للكود اللي فوق)</figcaption>
    <div class="hp-bar" dir="ltr" aria-hidden="true"><span></span><span></span><span></span><b>page.html</b></div>
    <iframe sandbox="allow-same-origin" referrerpolicy="no-referrer" loading="lazy" title="Rendered preview of the HTML page above" srcdoc="${esc(doc)}"></iframe></figure>`;
}
// "src fig=<id> @sec | question" → the figure id and the rest without it
const takeFig = (rest) => { const m = rest.match(/\s+fig=([\w-]+)/); return [m ? figById[m[1]] ?? (problems.push(`unknown figure ${m[1]}`), null) : null, rest.replace(/\s+fig=[\w-]+/, "")]; };

// ---------------------------------------------------------------- CLI blocks, wildcard, syslog, ACL builder (T216B)
const MODES = [[/\(config-router\)#$/, "Router config", "router"], [/\(config-if\)#$/, "Interface config", "if"], [/\(config-(std|ext)-nacl\)#$/, "Named ACL config", "nacl"],
  [/\(config-line\)#$/, "Line config", "line"], [/\(config\)#$/, "Global config", "global"], [/#$/, "Privileged EXEC", "priv"], [/>$/, "User EXEC", "user"]];
const PROMPT = /^([A-Za-z][\w-]*(?:\((?:config[\w-]*)\))?[#>])\s?(.*)$/;
function cliLine(l, last) {
  const m = l.match(PROMPT);
  if (!m) return { html: `<div class="cl out">${esc(l) || "&nbsp;"}</div>`, cmd: "", mode: last };
  const mode = MODES.find(([re]) => re.test(m[1]));
  const badge = mode && mode[2] !== last ? `<span class="mode m-${mode[2]}">${mode[1]}</span>` : "";
  return { html: `<div class="cl"><span class="cp">${esc(m[1])}</span> <span class="cc">${esc(m[2])}</span>${badge}</div>`, cmd: m[2], mode: mode?.[2] ?? last };
}
function cliHtml(lines, id) {
  let last = null; const rows = [], cmds = [];
  for (const l of lines) { const r = cliLine(l, last); rows.push(r.html); if (r.cmd) cmds.push(r.cmd); last = r.mode; }
  const text = lines.join("\n");
  return `<figure class="code cli" id="${id("cli", text)}" data-lang="cli"><button class="copy" type="button" aria-label="نسخ الأوامر">نسخ</button><div class="cli-body" dir="ltr" lang="en">${rows.join("")}</div><code hidden>${esc(cmds.join("\n"))}</code></figure>`;
}
const ip2 = (s) => s.split(".").map(Number);
const isMask = (o) => { const b = o.map((x) => x.toString(2).padStart(8, "0")).join(""); return /^1*0*$/.test(b); };
function wcalcHtml(rest, ctx, id) {
  const [val, dirn] = rest.split(/\s+/);
  const o = ip2(val);
  if (o.length !== 4 || o.some((x) => !(x >= 0 && x <= 255))) { problems.push(`${ctx.sec}: wcalc bad value ${val}`); return ""; }
  const res = o.map((x) => 255 - x).join(".");
  const fromWild = dirn === "wildcard";
  const maskOctets = fromWild ? o.map((x) => 255 - x) : o;
  if (!isMask(maskOctets)) problems.push(`${ctx.sec}: wcalc ${val}: not a contiguous subnet mask`);
  const steps = o.map((x) => `255 − ${x} = ${255 - x}`).join(" · ");
  const rows = fromWild ? [["Full mask", "255.255.255.255"], ["Wildcard (given)", val], ["Subnet mask", res]] : [["Full mask", "255.255.255.255"], ["Subnet mask (given)", val], ["Wildcard", res]];
  ctx.blocks.push({ id: `${ctx.sec}-w${val.replace(/\./g, "-")}`, type: "wild", text: `${rows.map((r) => r.join(" ")).join(" · ")}` });
  return `<div class="wcalc" dir="ltr" lang="en" id="${ctx.sec}-w${val.replace(/\./g, "-")}">${rows.map(([k, v], i) => `<div class="wc-row${i === 2 ? " wc-res" : ""}"><span class="wc-k">${k}</span><span class="wc-op">${i === 1 ? "−" : i === 2 ? "=" : ""}</span><span class="wc-v">${v}</span></div>`).join("")}<div class="wc-steps">${steps}</div></div>`;
}
// %FACILITY-SEVERITY-MNEMONIC: description, with an optional sequence number and timestamp
const SYSLOG = /^\*?(?:(\d+):\s*)?\*?((?:[A-Z][a-z]{2}\s+\d+\s+)?\d+:\d+:\d+(?:\.\d+)?)?:?\s*%([A-Z0-9_]+)-(\d)-([A-Za-z0-9_]+):\s*(.*)$/;
function syslogHtml(msg, exam, ctx) {
  const m = msg.match(SYSLOG);
  if (!m) { problems.push(`${ctx.sec}: syslog line does not parse: ${msg}`); return ""; }
  const [, seq, ts, fac, sev, mn, desc] = m;
  const part = (f, t, ref, label) => { refsUsed.push(ref); return `<span class="sl sl-${f}" data-field="${label}" data-ref="${ref}" tabindex="0" role="button">${esc(t)}</span>`; };
  const sid = `${ctx.sec}-sl${++ctx.sl}`;
  ctx.blocks.push({ id: sid, type: "syslog", text: `${msg} · facility ${fac} · severity ${sev} · mnemonic ${mn}` });
  return `<div class="syslog" id="${sid}">${exam ? `<span class="tag" dir="ltr">${esc(exam)}</span>` : ""}<p class="sl-msg" dir="ltr" lang="en">${seq ? part("seq", seq + ":", "t-sl-seq", "Sequence number") + " " : ""}${ts ? part("ts", ts + ":", "t-sl-time", "Timestamp") + " " : ""}%${part("fac", fac, "t-sl-fac", "Facility")}-${part("sev", sev, "t-sl-sev", "Severity")}-${part("mn", mn, "t-sl-mnem", "MNEMONIC")}: ${part("desc", desc, "t-sl-desc", "Description / message")}</p>
    <p class="sl-out" dir="ltr" lang="en" aria-live="polite"></p>
    <details class="sl-ans"><summary dir="rtl">أظهر الإجابة</summary><ul dir="ltr" lang="en"><li><b>Sequence number:</b> ${seq ? esc(seq) : "No entry listed"}</li><li><b>Timestamp:</b> ${ts ? esc(ts) : "No entry listed"}</li><li><b>Facility:</b> ${esc(fac)}</li><li><b>Severity:</b> ${sev}</li><li><b>MNEMONIC:</b> ${esc(mn)}</li><li><b>Description:</b> ${esc(desc)}</li></ul></details></div>`;
}
// ACL builder: "- policy => ACE" rows, then CLI apply lines, then Arabic notes
function aclbHtml(rest, buf, ctx, id) {
  const rows = [], cli = [], notes = [];
  for (const l of buf) {
    const m = l.match(/^- (.*?)\s*=>\s*(.*)$/);
    if (m) rows.push(m.slice(1));
    else if (PROMPT.test(l.trim()) && !hasArabic(l)) cli.push(l.trim());
    else if (l.trim()) notes.push(l.trim());
  }
  const bid = id("acl", `${rest} ${rows.map((r) => r.join(" ")).join(" · ")} ${cli.join(" ")}`);
  return `<div class="aclb" id="${bid}"><p class="aclb-h" dir="ltr" lang="en">${inline(rest)}</p><ol class="aclb-rows" dir="ltr" lang="en">${rows.map(([pol, ace]) => `<li><span class="aclb-pol">${inline(pol)}</span><span class="aclb-ace"><code>${esc(ace)}</code></span></li>`).join("")}</ol>
    ${cli.length ? cliHtml(cli, id) : ""}${notes.map((n) => `<p ${dirAttr(n)}>${line(n)}</p>`).join("")}</div>`;
}

function renderBlocks(lines, ctx) {
  let html = "", i = 0;
  const id = (type, text) => { const bid = `${ctx.sec}-${++ctx.n}`; ctx.blocks.push({ id: bid, type, text }); return bid; };
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m = l.match(/^```(\w*)/);
    if (m) {
      const buf = []; i++;
      while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]);
      i++;
      const code = buf.join("\n");
      if (m[1] === "cli") { html += cliHtml(buf, id); continue; }
      html += `<figure class="code" id="${id("code", code)}" data-lang="${m[1] || "text"}"><button class="copy" type="button" aria-label="نسخ الكود">نسخ</button><pre dir="ltr"><code>${esc(code)}</code></pre></figure>`;
      if (m[1] === "html" && /<form\b/i.test(code)) html += htmlPreview(code, ctx);
      continue;
    }
    m = l.match(/^(:{3,})\s*(\w+)\s*(.*)$/);
    if (m) {
      const fence = m[1], buf = []; i++;
      while (i < lines.length && lines[i].trim() !== fence) buf.push(lines[i++]);
      i++;
      html += container(m[2], m[3].trim(), buf, ctx, id);
      continue;
    }
    if (l.startsWith("|")) {
      const rows = []; while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(rows[0]), body = rows.slice(2).map(cells);
      const td = (c, t) => `<${t} ${dirAttr(c)}>${line(c)}</${t}>`;
      html += `<div class="table-wrap" id="${id("table", [head, ...body].map((r) => r.map((c) => plain(inline(c))).join(" | ")).join(" \n"))}"><table dir="rtl"><thead><tr>${head.map((c) => td(c, "th")).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => td(c, "td")).join("")}</tr>`).join("")}</tbody></table></div>`;
      continue;
    }
    if (/^(- |\d+\. )/.test(l)) {
      const ordered = /^\d+\. /.test(l), items = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i])) items.push(lines[i++].replace(/^(- |\d+\. )/, ""));
      const tag = ordered ? "ol" : "ul";
      html += `<${tag} dir="rtl">${items.map((t) => `<li id="${id("li", plain(inline(t)))}" ${dirAttr(t)}>${line(t)}</li>`).join("")}</${tag}>`;
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(```|:{3,}|\||- |\d+\. )/.test(lines[i])) buf.push(lines[i++]);
    const text = buf.join(" ");
    html += `<p id="${id("p", plain(inline(text)))}" ${dirAttr(text)}>${line(text)}</p>`;
  }
  return html;
}

function container(type, rest, buf, ctx, id) {
  switch (type) {
    case "terms": {
      const groups = []; // a term line, then an optional "  ع: " Arabic explanation line
      for (const l of buf) {
        if (l.startsWith("- ")) groups.push({ l, ar: "" });
        else if (/^\s+ع:\s*/.test(l) && groups.length) groups.at(-1).ar = l.replace(/^\s+ع:\s*/, "");
      }
      const items = groups.map(({ l, ar: arx }) => {
        const m = l.match(/^- \{#([\w-]+)\}\s*(.*)$/);
        if (!m) { problems.push(`${ctx.sec}: term without {#id}: ${l}`); return ""; }
        if (!arx) problems.push(`${ctx.sec}: term ${m[1]} has no Arabic explanation (add a "  ع: " line)`);
        const body = m[2].replace(/^\*\*([^*]+)\*\*:?\s*/, (_, t) => `<dfn>${esc(t)}</dfn>: `);
        ctx.blocks.push({ id: m[1], type: "term", text: `${plain(inline(m[2]))} ${plain(inline(arx))}` });
        return `<p class="term" id="${m[1]}">${body.includes("<dfn>") ? body.replace(/^(<dfn>.*?<\/dfn>: )(.*)$/, (_, a, b) => a + inline(b)) : inline(body)}${arx ? `<span class="term-ar" dir="rtl" lang="ar">${ar(arx)}</span>` : ""}</p>`;
      });
      return `<div class="terms" dir="ltr" lang="en"><span class="terms-label">Terms</span>${items.join("")}</div>`;
    }
    case "ex": {
      const ls = buf.filter((l) => l.trim());
      return `<div class="ex" id="${id("ex", ls.join(" \n"))}">${ls.map((l) => `<div class="ex-line" ${dirAttr(l)}>${line(l)}</div>`).join("")}</div>`;
    }
    case "trick": case "fix": {
      const { q, a, ar: arx } = qaBlock(buf);
      if (!q || !a || !arx) problems.push(`${ctx.sec}: ${type} needs Q:, A: and an Arabic explanation`);
      const bid = id(type, `${q} ${a} ${arx}`);
      return `<div class="note ${type}" id="${bid}"><span class="note-label">${type === "trick" ? "تريك" : "تصحيح"}</span>
        <p class="nq" dir="ltr" lang="en"><b>Q.</b> ${inline(q)}</p><p class="na" dir="ltr" lang="en"><b>A.</b> ${inline(a)}</p><p dir="rtl">${ar(arx)}</p></div>`;
    }
    case "q": {
      const k = keyMap[rest];
      if (!k) { problems.push(`${ctx.sec}: ::: q unknown key ${rest}`); return ""; }
      placedEssay.set(rest, (placedEssay.get(rest) ?? 0) + 1);
      const vs = nonChoice(k);
      const fq = freqOf([rest]);
      const here = secInfo[ctx.sec].idx;
      const at = k.explainedAt === ctx.sec ? "" : chip(k.explainedAt, here, `q ${rest}`);
      if (k.explainedAt === ctx.sec) chip(k.explainedAt, here, `q ${rest}`);
      const arPts = buf.filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
      const arx = buf.filter((l) => l.trim() && !l.startsWith("- ")).join(" ");
      const arHtml = (arPts.length ? `<ul class="ar-pts" dir="rtl" lang="ar">${arPts.map((p) => `<li>${ar(p)}</li>`).join("")}</ul>` : "") + (arx ? `<p dir="rtl">${ar(arx)}</p>` : "");
      const bid = `fq-${rest}`;
      const pts = [k.master].flat();
      ctx.blocks.push({ id: bid, type: "q", text: `${vs[0].q} ${pts.join(" ")} ${arPts.join(" ")} ${arx}` });
      const variants = vs.slice(1).filter((v) => v.q !== vs[0].q);
      const f = figOfKey[rest], fg = f ? figHtml(f, ctx, "q", vs[0].q) : null;
      const dp = (p) => { const ps = f ? partsIn(f, p) : []; return ps.length ? ` data-parts="${ps.join(" ")}"` : ""; };
      return `<div class="note freq${f ? " figq" : ""}" id="${bid}"><span class="note-label">${f ? "سؤال رسم" : "سؤال متكرر"}</span>${badge(fq, "×").replace("× ×", "×")}
        <p class="nq" dir="ltr" lang="en"><b>Q.</b> ${esc(vs[0].q)}</p>${fg ? fg.html : ""}
        ${pts.length > 1 ? `<ul class="short" dir="ltr" lang="en">${pts.map((p) => `<li${dp(p)}>${esc(p)}</li>`).join("")}</ul>` : `<p class="na" dir="ltr" lang="en"${dp(pts[0])}><b>A.</b> ${esc(pts[0])}</p>`}
        ${arHtml}${fg ? fg.walk : ""}${at}
        ${variants.length ? `<details class="variants"><summary>جا بصيغ ثانية (${variants.length})</summary><ul dir="ltr">${variants.map((v) => `<li>${esc(examName(v.exam))}: “${esc(v.q)}”</li>`).join("")}</ul></details>` : ""}</div>`;
    }
    // Theory file: exam question character for character → its Arabic → short English answer → its Arabic → Arabic explanation.
    // Q <EXAMS>: wording · q: its Arabic (one per wording, or one for all) · T: item => answer, then t: its Arabic = Arabic answer
    // A:/a: answer · o: Arabic of the options (a | b | c) · X: what the exam's picture shows · F: figure id · "- " Arabic points · " // " new line
    // the questions of one theory section again, only those (and only the wordings) asked in the given papers
    case "theoryfrom": {
      const [src, list] = rest.split(/\s+/), only = (list ?? "").split(",").filter(Boolean);
      if (!rawSec.has(src) || !only.length) { problems.push(`${ctx.sec}: ::: theoryfrom needs "<theory section> <EXAM,EXAM>"`); return ""; }
      for (const e of only) if (!bank.exams[e]) problems.push(`${ctx.sec}: ::: theoryfrom unknown exam ${e}`);
      ctx.only = only;
      const html = renderBlocks(rawSec.get(src), ctx);
      ctx.only = null;
      if (!html.includes('class="tq"')) problems.push(`${ctx.sec}: ::: theoryfrom ${src} has no question in these papers`);
      return html;
    }
    case "tq": case "tm": {
      let qs = [], qAr = []; const rows = [], rAr = [], arPts = []; let a = "", aAr = "", oAr = [], ex = "", fg = "", fig = null, at = rest.replace(/^@/, "");
      const lines = (x, f = esc) => x.split(" // ").map(f).join("<br>");
      if (type === "tm") {
        const k = keyMap[rest];
        if (!k) { problems.push(`${ctx.sec}: ::: tm unknown key ${rest}`); return ""; }
        if (!ctx.only) placedTheory.add(rest); at = k.explainedAt;
        const same = (x) => JSON.stringify([x.q, x.options]).toLowerCase().replace(/[^a-z0-9,]+/g, "");
        for (const v of k.variants.filter((v) => isChoice(k, v))) {
          if (!v.exact) { problems.push(`${ctx.sec}: ${rest} has no exact text for ${v.exam}`); continue; }
          const hit = qs.find((x) => same(x) === same(v.exact)); hit ? hit.ex.push(v.exam) : qs.push({ ...v.exact, ex: [v.exam] });
        }
        a = qs[0] ? qs[0].ok.map((i) => qs[0].options[i]).join(" // ") : "";
      }
      for (const l of buf) {
        let m;
        if ((m = l.match(/^Q ([A-Z0-9,]+): (.*)$/))) qs.push({ ex: m[1].split(","), q: m[2] });
        else if ((m = l.match(/^q: (.*)$/))) qAr.push(m[1]);
        else if ((m = l.match(/^T: (.*?) => (.*)$/))) rows.push([m[1], m[2]]);
        else if ((m = l.match(/^t: (.*) = (.*)$/))) rAr.push([m[1], m[2]]);
        else if ((m = l.match(/^A: (.*)$/))) a = m[1];
        else if ((m = l.match(/^a: (.*)$/))) aAr = m[1];
        else if ((m = l.match(/^o: (.*)$/))) oAr = m[1].split(" | ");
        else if ((m = l.match(/^X: (.*)$/))) ex = m[1];
        else if ((m = l.match(/^F: ([\w-]+)$/))) { const f = figById[m[1]]; f ? (fig = f) : problems.push(`${ctx.sec}: unknown figure ${m[1]}`); }
        else if (l.startsWith("- ")) arPts.push(l.slice(2));
        else if (l.trim()) problems.push(`${ctx.sec}: ::: ${type} cannot read "${l}"`);
      }
      const who = qs[0]?.q ?? rest;
      if (!qs.length || !(a || rows.length) || !arPts.length) problems.push(`${ctx.sec}: ::: ${type} needs Q, an answer and Arabic points (${who})`);
      if (!(qAr.length === 1 || qAr.length === qs.length) || (a && !aAr) || rAr.length !== rows.length || (oAr.length && oAr.length !== qs[0].options?.length)) problems.push(`${ctx.sec}: ::: ${type} Arabic translation missing or not matching (${who})`);
      for (const x of qs) for (const e of x.ex) if (!bank.exams[e]) problems.push(`${ctx.sec}: ::: ${type} unknown exam ${e}`);
      if (ctx.only) {
        const first = qs[0], paired = qAr.length === qs.length;
        const kept = qs.map((x, i) => ({ x: { ...x, ex: x.ex.filter((e) => ctx.only.includes(e)) }, t: qAr[i] })).filter((o) => o.x.ex.length);
        if (!kept.length) return "";
        if (paired) qAr = kept.map((o) => o.t);
        qs = kept.map((o) => o.x);
        if (type === "tm") a = qs[0].ok.map((i) => qs[0].options[i]).join(" // ");
        if (oAr.length && qs[0].options.join() !== first.options.join()) problems.push(`${ctx.sec}: ::: tm ${rest} option translations belong to another paper's option order`);
      }
      if (fig) fg = figHtml(fig, ctx, "explain").html;
      const n = ctx.only ? ++theoryCopyN : ++theoryN, bid = `${ctx.only ? "ty" : "tq"}-${n}`;
      if (!ctx.only) ctx.blocks.push({ id: bid, type: "q", text: [...qs.map((x) => x.q), ...qAr, ...rows.map((r) => r.join(" ")), ...rAr.map((r) => r.join(" ")), a, aAr, ...arPts].map((x) => plain(inline(x.replaceAll(" // ", " ")))).join(" ") });
      const tr = (x, c = "") => `<p class="t-ar${c}" dir="rtl" lang="ar">${lines(x, ar)}</p>`;
      const qHtml = qs.map((x, i) => `<p class="qtext" dir="ltr" lang="en"><b>${i ? "or" : `Q${n}.`}</b> ${lines(x.q)} ${[...new Set(x.ex)].map((e) => `<span class="tag">${esc(examName(e))}</span>`).join(" ")}</p>${qAr.length === qs.length || (x.options && !i && qAr[0]) ? tr(qAr[i]) : ""}${x.options ? `<ol class="t-opts" dir="ltr" lang="en">${x.options.map((o, j) => `<li${x.ok.includes(j) ? ' class="ok"' : ""}>${esc(o)}${!i && oAr[j] ? `<span class="t-oar" dir="rtl" lang="ar">${ar(oAr[j])}</span>` : ""}</li>`).join("")}</ol>` : ""}`).join("");
      return `<article class="tq" id="${bid}">${qHtml}${type === "tq" && qAr.length !== qs.length && qAr[0] ? tr(qAr[0]) : ""}
        ${ex ? `<p class="t-note" dir="rtl" lang="ar">الشكل اللي في ورقة الاختبار: <bdi dir="ltr" lang="en">${esc(ex)}</bdi></p>` : ""}${fg}
        ${rows.length ? `<dl class="t-rows" dir="ltr">${rows.map(([d, x], i) => `<div><dt><span dir="ltr" lang="en">${esc(d)}</span>${rAr[i] ? `<span class="t-oar" dir="rtl" lang="ar">${ar(rAr[i][0])}</span>` : ""}</dt><dd><span dir="ltr" lang="en">${esc(x)}</span>${rAr[i] && rAr[i][1] !== x ? `<span class="t-oar" dir="rtl" lang="ar">${ar(rAr[i][1])}</span>` : ""}</dd></div>`).join("")}</dl>` : ""}
        ${a ? `<p class="na" dir="ltr" lang="en"><b>A.</b> ${lines(a)}</p>${tr(aAr, " t-aar")}` : ""}
        <p class="t-h" dir="rtl">الشرح</p><ul class="ar-pts" dir="rtl" lang="ar">${arPts.map((x) => `<li>${ar(x)}</li>`).join("")}</ul>${chip(at, secInfo[ctx.sec].idx, `${type} ${bid}`)}</article>`;
    }
    case "essay": {
      const [ef, rest2] = takeFig(rest); rest = rest2;
      const mm = rest.match(/^(.*?)\s+@([\w-]+)\s*\|\s*(.*)$/);
      if (!mm) { problems.push(`${ctx.sec}: essay needs "<src> @<section> | <question>"`); return ""; }
      const { a, ar: arx } = qaBlock(buf);
      ctx.essays.push({ src: mm[1].replace(/^Review/, "مراجعة"), at: mm[2], q: mm[3], a, ar: arx, fig: ef });
      return "";
    }
    case "fig": {
      const f = figById[rest];
      if (!f) { problems.push(`${ctx.sec}: ::: fig unknown figure ${rest}`); return ""; }
      const fg = figHtml(f, ctx, "explain");
      return `<div class="figwrap">${fg.html}${fg.walk}</div>`;
    }
    case "wcalc": return wcalcHtml(rest, ctx, id);
    case "wpractice": {
      const vals = buf.map((l) => l.trim()).filter(Boolean);
      return `<div class="wpractice" dir="rtl"><label class="wp-l">اكتب subnet mask أو wildcard:
        <input type="text" class="wp-in" dir="ltr" inputmode="decimal" placeholder="255.255.255.224" autocomplete="off"></label>
        <div class="wp-btns"><button type="button" class="wp-go" data-kind="mask">أظهر الخطوات (mask ← wildcard)</button><button type="button" class="wp-go" data-kind="wildcard">من wildcard إلى mask</button></div>
        ${vals.length ? `<p class="wp-try">جرّب قيم الاختبارات: ${vals.map((v) => `<button type="button" class="wp-chip" dir="ltr">${esc(v)}</button>`).join(" ")}</p>` : ""}
        <div class="wp-out" aria-live="polite"></div></div>`;
    }
    case "syslog": {
      ctx.sl ??= 0;
      return buf.filter((l) => l.trim()).map((l) => { const [ex, msg] = l.includes(" | ") ? l.split(" | ") : ["", l]; return syslogHtml(msg.trim(), ex.trim(), ctx); }).join("");
    }
    case "aclb": return aclbHtml(rest, buf, ctx, id);
    case "allchoices": return allChoicesHtml(ctx, rest);
    case "cues": return cuesFor(ctx);
    case "cueindex": return cueIndexHtml(ctx);
    case "say": {
      const { q, a, ar: arx } = qaBlock(buf);
      if (!q || !a || !arx) problems.push(`${ctx.sec}: say needs Q:, A: and an Arabic explanation`);
      const bid = id("say", `${q} ${a} ${arx}`);
      return `<div class="note say" id="${bid}"><span class="note-label">في الورقة</span>
        <p class="nq" dir="ltr" lang="en">“${inline(q)}”</p><p class="na" dir="ltr" lang="en"><b>→</b> ${inline(a)}</p><p dir="rtl">${ar(arx)}</p></div>`;
    }
    case "exam": {
      const [xf, rest2] = takeFig(rest); rest = rest2;
      const mm = rest.match(/^(.*?)\s+@([\w-]+)\s*\|\s*(.*)$/);
      if (!mm) { problems.push(`${ctx.sec}: exam needs "<src> @<section> | <question>"`); return ""; }
      const bullets = buf.filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
      const tip = buf.filter((l) => l.trim() && !l.startsWith("- ")).join(" ");
      const eid = `xq-${++ctx.xq}`;
      ctx.blocks.push({ id: eid, type: "exam", text: `${mm[3]} ${bullets.join(" ")}` });
      const xg = xf ? figHtml(xf, ctx, "exam", mm[3]) : null;
      const xdp = (b) => { const ps = xf ? partsIn(xf, b) : []; return ps.length ? ` data-parts="${ps.join(" ")}"` : ""; };
      return `<article class="qcard essay xq" id="${eid}"><h3 dir="rtl">سؤال ${ctx.xq}</h3>
        <p class="qtext" dir="ltr" lang="en">${esc(mm[3])}</p><div class="tags"><span class="tag" dir="ltr">${esc(mm[1])}</span></div>
        <div class="reveal"><button type="button" class="reveal-btn" aria-expanded="false" aria-controls="${eid}-a">أظهر الإجابة</button>
        <div class="reveal-body" id="${eid}-a" hidden>${xg ? xg.html : ""}<ul class="short" dir="ltr" lang="en">${bullets.map((b) => `<li${xdp(b)}>${inline(b)}</li>`).join("")}</ul>
        ${tip ? `<p dir="rtl" class="tip">${ar(tip)}</p>` : ""}${xg ? xg.walk : ""}${chip(mm[2], secInfo[ctx.sec].idx, `exam ${eid}`)}</div></div></article>`;
    }
    case "reveal": {
      const rid = `${ctx.sec}-r${++ctx.r}`;
      return `<div class="reveal"><button class="reveal-btn" type="button" aria-expanded="false" aria-controls="${rid}">${ar(rest)}</button><div class="reveal-body" id="${rid}" hidden>${renderBlocks(buf, ctx)}</div></div>`;
    }
    default: problems.push(`${ctx.sec}: unknown container ${type}`); return "";
  }
}

// ---------------------------------------------------------------- exam cues (02-content/cues.json)
const CUE_TYPES = Object.keys(cueData.types);
const cues = cueData.cues.map((c) => ({ ...c, count: c.exams.length }));
const cueById = Object.fromEntries(cues.map((c) => [c.id, c]));
const placedCue = new Map();
const examList = (ids) => { const m = new Map(); ids.forEach((e) => m.set(e, (m.get(e) ?? 0) + 1)); return [...m].map(([e, n]) => `${examName(e)}${n > 1 ? ` ×${n}` : ""}`); };
for (const c of cues) {
  if (!CUE_TYPES.includes(c.type)) problems.push(`CUE ${c.id}: unknown type ${c.type}`);
  if (!c.src?.length) problems.push(`CUE ${c.id}: no source line (run tools/verify_cues.py --write)`);
  for (const e of c.exams) if (examName(e) === e) problems.push(`CUE ${c.id}: unknown exam ${e}`);
}
// underline the trigger words inside the exact exam phrase
function cuePhrase(c) {
  let s = c.cue;
  for (const t of c.trig ?? []) {
    const i = s.toLowerCase().indexOf(t.toLowerCase());
    if (i < 0) { problems.push(`CUE ${c.id}: trigger "${t}" not in cue`); continue; }
    s = s.slice(0, i) + "\uE010" + s.slice(i, i + t.length) + "\uE011" + s.slice(i + t.length);
  }
  return esc(s).replace(/\uE010/g, '<span class="trig">').replace(/\uE011/g, "</span>");
}
function cueHtml(c) {
  placedCue.set(c.id, (placedCue.get(c.id) ?? 0) + 1);
  return `<div class="note cue" id="${c.id}" data-src="${esc(c.src.join("; "))}" data-type="${c.type}">
    <span class="note-label">إشارة سؤال</span><button type="button" class="badge" aria-expanded="false" aria-label="شوهدت ${c.count} مرة، اضغط تشوف الاختبارات" data-exams="${esc(JSON.stringify(examList(c.exams)))}">×${c.count}</button><span class="cue-type">${cueData.types[c.type]}</span>
    <p class="cue-q" dir="ltr" lang="en"><span class="cue-k">If the question says</span><q>${cuePhrase(c)}</q></p>
    <p class="cue-a" dir="ltr" lang="en"><span class="cue-k">Expected</span><span>${inline(c.expect)}</span></p>
    <p dir="rtl">${ar(c.why)}</p>
    ${c.variants.length ? `<details class="variants"><summary>جا بصيغ ثانية (${c.variants.length})</summary><ul dir="ltr">${c.variants.map((v) => `<li>“${esc(v)}”</li>`).join("")}</ul></details>` : ""}</div>`;
}
function cuesFor(ctx) {
  ctx.cuesDone = true;
  const list = cues.filter((c) => c.at === ctx.sec).sort((a, b) => b.count - a.count);
  for (const c of list) ctx.blocks.push({ id: c.id, type: "cue", text: [c.cue, ...c.variants, c.expect].join(" · ") });
  return list.map(cueHtml).join("");
}
function cueIndexHtml(ctx) {
  const groups = CUE_TYPES.map((t) => {
    const list = cues.filter((c) => c.type === t).sort((a, b) => b.count - a.count || a.cue.localeCompare(b.cue));
    const rows = list.map((c) => {
      const s = secInfo[c.at];
      return `<li class="ci-row" data-text="${esc([c.cue, ...c.variants, c.expect].join(" ").toLowerCase())}"><a href="#/${COURSE}/f/${s.slug}/${c.id}">
        <span class="ci-n" dir="ltr">×${c.count}</span><span class="ci-cue" dir="ltr" lang="en">${esc(c.cue)}</span>
        <span class="ci-exp" dir="ltr" lang="en">${esc(plain(inline(c.expect)))}</span><span class="ci-at" dir="ltr">${s.num} ${esc(s.en || s.ar)}</span></a></li>`;
    }).join("");
    return `<div class="ci-group" data-type="${t}"><h3 class="ci-h" dir="rtl">${cueData.types[t]} <span class="ci-count">(${list.length})</span></h3><ol class="ci-list" dir="ltr">${rows}</ol></div>`;
  }).join("");
  return `<div class="cue-index"><label class="ci-search" dir="rtl"><span>دوّر في الإشارات</span>
    <input type="search" class="ci-filter" dir="auto" placeholder="values entered by user, MD5, two related keys" autocomplete="off"></label>
    <p class="ci-empty" dir="rtl" hidden>ما فيه إشارة بهذي الكلمات. جرّب كلمة إنجليزية أقصر.</p>${groups}</div>`;
}

// One choice card (used by each file's «قسم الخيارات» and by the final bank)
function choiceCard({ cid, num, q, options, answer, tags, k, fromIdx, others = [], keyWas = null }) {
  return `<article class="qcard choice" id="${cid}" data-key="${k.key}" data-answer="${esc(answer)}">
    <h3 dir="rtl">سؤال ${num}</h3>
    <p class="qtext" dir="ltr" lang="en">${esc(q)}</p>
    <div class="tags">${tags.map((t) => `<span class="tag" dir="ltr">${esc(t)}</span>`).join("")}</div>
    <fieldset class="opts" dir="ltr"><legend class="sr">Choose an answer</legend>
      ${options.map((o) => `<label class="opt"><input type="radio" name="${cid}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join("")}</fieldset>
    <button type="button" class="submit" disabled>Submit</button>
    <div class="feedback" hidden><div class="verdict" dir="rtl"></div>
      <p class="na" dir="ltr" lang="en">${esc(k.master)}</p><p dir="rtl">${ar(k.reason ?? "")}</p>
      ${keyWas ? `<p class="fixline" dir="rtl"><span class="note-label fixl">تصحيح</span> ${ar(`مفتاح إجابة هذا الاختبار قال ${keyWas}، والصحيح ${answer}.`)}</p>` : ""}
      ${k.fix && !keyWas ? `<p class="fixline" dir="rtl"><span class="note-label fixl">تصحيح</span> ${ar(k.fix)}</p>` : ""}
      ${chip(k.explainedAt, fromIdx, `choice ${k.key}`)}
      ${others.length ? `<details class="variants"><summary>جا بصيغ ثانية (${others.length})</summary><ul dir="ltr">${others.map((v) => `<li>${esc(examName(v.exam))}: “${esc(v.q)}” → <b>${v.a === true ? "True" : v.a === false ? "False" : esc(String(v.a))}</b>${v.note ? " ⚠ key says so" : ""}</li>`).join("")}</ul></details>` : ""}
    </div></article>`;
}
// Final bank: every choice question, grouped by exam paper (identical papers merged)
// "::: allchoices A,B" shows only those papers (used by a second, shorter bank)
const EXAM_ORDER = bank.examOrder;
function allChoicesHtml(ctx, only = "") {
  const pick = only.split(",").map((s) => s.trim()).filter(Boolean), pre = pick.length ? `xb-${ctx.sec}` : "xb";
  for (const e of pick) if (!EXAM_ORDER.includes(e)) problems.push(`${ctx.sec}: ::: allchoices unknown exam ${e}`);
  const fromIdx = secInfo[ctx.sec].idx;
  const groups = [];
  for (const ex of EXAM_ORDER.filter((e) => !pick.length || pick.includes(e))) {
    const items = [];
    for (const k of bank.keys) for (const v of k.variants) if (v.exam === ex && isChoice(k, v)) items.push({ k, v });
    if (!items.length) continue;
    const sig = items.map((x) => `${x.k.key}:${x.v.a}`).sort().join("|"); // same questions with same answers = same paper
    const same = groups.find((g) => g.sig === sig);
    if (same) { same.also.push(ex); continue; }
    groups.push({ ex, sig, items, also: [] });
  }
  let total = 0;
  const html = groups.map((g) => {
    const cards = g.items.map(({ k, v }, i) => {
      const type = v.type ?? k.type;
      const correct = v.note ? (type === "mcq" ? k.answer : k.answer ? "True" : "False") : (type === "mcq" ? v.a : v.a ? "True" : "False");
      const keyWas = v.note ? (type === "mcq" ? v.a : v.a ? "True" : "False") : null;
      total++;
      return choiceCard({ cid: `${pre}-${g.ex}-${i + 1}`, num: i + 1, q: v.q, options: type === "mcq" ? v.options : ["True", "False"], answer: correct,
        tags: [examName(v.exam)], k, fromIdx, keyWas });
    }).join("");
    const also = g.also.length ? `<p dir="rtl" class="also">نفس الأسئلة بالضبط جت في: ${g.also.map((e) => `<bdi class="en" dir="ltr">${esc(examName(e))}</bdi>`).join(" و ")}</p>` : "";
    ctx.blocks.push({ id: `${pre}-${g.ex}`, type: "h", text: examName(g.ex) });
    return `<section class="exam-paper" id="${pre}-${g.ex}"><h3 class="sec-t" dir="ltr">${esc(examName(g.ex))} <span class="paper-n">· ${g.items.length} questions</span></h3>${also}${cards}</section>`;
  }).join("");
  ctx.choiceTotal = total;
  return `<p dir="rtl">${groups.length} اختبار، ${total} سؤال. الاختبارات المتطابقة تنعرض مرة وحدة.</p>${html}`;
}

for (const ch of chapters) {
  let html = "";
  const ctx = { essays: ch.essays, xq: 0 };
  for (const s of ch.sections) {
    Object.assign(ctx, { sec: s.id, n: 0, r: 0, blocks: [], cuesDone: false });
    let body = renderBlocks(s.lines, ctx);
    if (!ctx.cuesDone) body += cuesFor(ctx); // cues sit after the explanation unless a ::: cues marker places them
    s.freq = freqOf(s.keys);
    const tag = s.level === 2 ? "h2" : "h3";
    html += `<section class="sec lv${s.level}" id="${s.id}" data-src="${esc(s.src)}" aria-labelledby="${s.id}-t">
      <${tag} class="sec-t" id="${s.id}-t" dir="rtl"><span class="sec-num" dir="ltr">${s.num}</span> ${ar(s.ar)}${s.en ? ` <bdi class="sec-en" dir="ltr">${esc(s.en)}</bdi>` : ""}</${tag}>
      ${s.freq.n ? `<div class="sec-tools">${badge(s.freq)}</div>` : ""}${body}</section>`;
    index.push({ id: s.id, ch: ch.num, sec: s.id, type: "h", text: s.title });
    for (const b of ctx.blocks) index.push({ id: b.id, ch: ch.num, sec: s.id, type: b.type, text: b.text });
    delete s.lines;
  }
  // ---- self-test: essays (review)
  const essIdx = secInfo[`${ch.slug}-essays`].idx;
  if (ch.essays.length) {
    html += `<section class="sec lv2 endsec" id="${ch.slug}-essays"><h2 class="sec-t" dir="rtl">اختبر نفسك: أسئلة مقالية</h2>
      <p dir="rtl">أسئلة من المراجعة. حاول تجاوب قبل ما تفتح الإجابة.</p>
      ${ch.essays.map((e, i) => {
        const eid = `e-${ch.slug}-${i + 1}`;
        index.push({ id: eid, ch: ch.num, sec: `${ch.slug}-essays`, type: "essay", text: e.q });
        const ectx = { sec: `${ch.slug}-essays`, blocks: [] };
        const eg = e.fig ? figHtml(e.fig, ectx, "essay", `${e.src}: ${e.q}`) : null;
        for (const b of ectx.blocks) index.push({ ...b, ch: ch.num, sec: `${ch.slug}-essays` });
        return `<article class="qcard essay" id="${eid}"><h3 dir="rtl">سؤال ${i + 1}</h3>
        <p class="qtext" dir="ltr" lang="en">${esc(e.q)}</p><div class="tags"><span class="tag">${esc(e.src)}</span></div>
        <div class="reveal"><button type="button" class="reveal-btn" aria-expanded="false" aria-controls="${eid}-a">أظهر الإجابة</button>
        <div class="reveal-body" id="${eid}-a" hidden>${eg ? eg.html : ""}<p class="na" dir="ltr" lang="en"${e.fig && partsIn(e.fig, e.a).length ? ` data-parts="${partsIn(e.fig, e.a).join(" ")}"` : ""}><b>A.</b> ${inline(e.a)}</p><p dir="rtl">${ar(e.ar)}</p>${eg ? eg.walk : ""}${chip(e.at, essIdx, `essay ${eid}`)}</div></div></article>`;
      }).join("")}</section>`;
  }
  // ---- choice section from the bank
  const choiceIdx = secInfo[`${ch.slug}-choices`].idx;
  const secOrder = Object.fromEntries(ch.sections.map((s, i) => [s.id, i]));
  const keys = bank.keys.filter((k) => k.topic === ch.topic && k.variants.some((v) => isChoice(k, v)))
    .sort((a, b) => (secOrder[a.explainedAt] ?? 99) - (secOrder[b.explainedAt] ?? 99));
  const cards = [];
  for (const k of keys) {
    if (!k.explainedAt) problems.push(`key ${k.key}: missing explainedAt`);
    const groups = {};
    for (const v of k.variants.filter((v) => isChoice(k, v))) (groups[v.type ?? k.type] ??= []).push(v);
    for (const [type, vs] of Object.entries(groups)) {
      const first = vs.find((v) => !v.note) ?? vs[0];
      const answer = type === "mcq" ? first.a : first.a ? "True" : "False";
      const options = type === "mcq" ? first.options : ["True", "False"];
      const others = k.variants.filter((v) => v !== first && isChoice(k, v));
      const cid = `c-${ch.slug}-${cards.length + 1}`;
      index.push({ id: cid, ch: ch.num, sec: `${ch.slug}-choices`, type: "choice", text: first.q });
      cards.push(`<article class="qcard choice" id="${cid}" data-key="${k.key}" data-answer="${esc(answer)}">
        <h3 dir="rtl">سؤال ${cards.length + 1}</h3>
        <p class="qtext" dir="ltr" lang="en">${esc(first.q)}</p>
        <div class="tags">${vs.map((v) => `<span class="tag">${esc(examName(v.exam))}</span>`).join("")}</div>
        <fieldset class="opts" dir="ltr"><legend class="sr">Choose an answer</legend>
          ${options.map((o) => `<label class="opt"><input type="radio" name="${cid}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join("")}</fieldset>
        <button type="button" class="submit" disabled>Submit</button>
        <div class="feedback" hidden><div class="verdict" dir="rtl"></div>
          <p class="na" dir="ltr" lang="en">${esc(k.master)}</p><p dir="rtl">${ar(k.reason ?? "")}</p>
          ${k.fix ? `<p class="fixline" dir="rtl"><span class="note-label fixl">تصحيح</span> ${ar(k.fix)}</p>` : ""}
          ${chip(k.explainedAt, choiceIdx, `choice ${k.key}`)}
          ${others.length ? `<details class="variants"><summary>جا بصيغ ثانية (${others.length})</summary><ul dir="ltr">${others.map((v) => `<li>${esc(examName(v.exam))}: “${esc(v.q)}” → <b>${v.a === true ? "True" : v.a === false ? "False" : esc(String(v.a))}</b>${v.note ? " ⚠ key says so" : ""}</li>`).join("")}</ul></details>` : ""}
        </div></article>`);
    }
  }
  if (cards.length) {
    html += `<section class="sec lv2 endsec" id="${ch.slug}-choices"><h2 class="sec-t" dir="rtl">قسم الخيارات</h2>
      <p dir="rtl">كل أسئلة الصح/خطأ والاختيار من متعدد عن هذا الملف من الاختبارات السابقة. ما تدخل في عدّ التكرار.</p>${cards.join("")}</section>`;
  }
  ch.html = html;
  ch.freq = freqOf(bank.keys.filter((k) => k.topic === ch.topic).map((k) => k.key));
  ch.hasEssays = ch.essays.length > 0; ch.hasChoices = cards.length > 0;
  ch.sections = ch.sections.map((s) => ({ id: s.id, num: s.num, level: s.level, ar: s.ar, en: s.en, freq: s.freq }));
  delete ch.essays; delete ch.file;
}

// ---------------------------------------------------------------- audits
for (const id of refsUsed) if (!anchors.has(id)) problems.push(`REF: [[${id}]] points to a missing anchor`);
for (const k of bank.keys) {
  const nc = nonChoice(k);
  if (!k.explainedAt) problems.push(`AUDIT: ${k.key} has no explainedAt`);
  if (nc.length && !k.key.startsWith("scenario-")) {
    const n = placedEssay.get(k.key) ?? 0;
    if (n !== 1) problems.push(`AUDIT: non-choice key ${k.key} placed ${n} times (needs exactly one ::: q)`);
  }
  if (k.key.startsWith("scenario-") && !chapters.some((c) => c.sections.some((s) => s.freq.n && rd(`${CD}/chapters/${files.find((f) => f.includes(c.slug))}`).includes(k.key)))) problems.push(`AUDIT: ${k.key} not referenced`);
}
for (const c of cues) {
  if (!secInfo[c.at]?.num) problems.push(`CUE ${c.id}: explainedAt "${c.at}" is not a section`);
  else if ((placedCue.get(c.id) ?? 0) !== 1) problems.push(`CUE ${c.id}: shown ${placedCue.get(c.id) ?? 0} times (needs exactly one)`);
}
// figures: at the explanation section, at every question, and every drawing question has one
const DRAW = /\b(draw|diagram|figure|illustrat|sketch|well-labell?ed)/i;
const missingFig = [];
// a figure covers a question through its keys (shown at the ::: q) or through "for": [key, exam] pairs (one exam's figure, shown in its worked example)
const figFor = new Set(figures.flatMap((f) => (f.for ?? []).map(([k, e]) => `${k}|${e}`)));
for (const k of bank.keys) for (const v of nonChoice(k)) if (DRAW.test(v.q) && !k.figureAs && !figOfKey[k.key] && !figFor.has(`${k.key}|${v.exam}`)) missingFig.push(`${k.key} (${examName(v.exam)}): ${v.q}`);
for (const m of missingFig) problems.push(`FIG: drawing question without a figure — ${m}`);
for (const f of figures) {
  const pl = figPlaces.filter((p) => p.fig === f.id);
  if (!secInfo[f.at]?.num) problems.push(`FIG ${f.id}: at "${f.at}" is not a section`);
  if (!pl.some((p) => ["q", "explain"].includes(p.kind) && (p.sec === f.at || secInfo[p.sec]?.top === f.at))) problems.push(`FIG ${f.id}: not shown in its explanation section ${f.at} (add ::: fig ${f.id})`);
  if (!pl.some((p) => p.kind !== "explain") && !f.for?.length) problems.push(`FIG ${f.id}: not shown at any question`);
  for (const [k, e] of f.for ?? []) if (!keyMap[k]?.variants.some((v) => v.exam === e)) problems.push(`FIG ${f.id}: for [${k}, ${e}] is not an exam question`);
  for (const k of f.keys) if (!pl.some((p) => p.kind === "q" && p.q === nonChoice(keyMap[k])[0]?.q)) problems.push(`FIG ${f.id}: not at the question of ${k}`);
}
for (const r of reviewDrawings) if (!figPlaces.some((p) => p.fig === r.fig && p.kind === "essay")) problems.push(`FIG ${r.fig}: review drawing question not placed (${r.q})`);
const theory = chapters.filter((c) => !c.practical && !c.exams && !c.theory);
for (let i = 1; i < theory.length; i++) if (theory[i].freq.n > theory[i - 1].freq.n) problems.push(`ORDER: ${theory[i].slug} (${theory[i].freq.n}) should come before ${theory[i - 1].slug} (${theory[i - 1].freq.n})`);
const ordered = chapters.filter((c) => !c.theory); // the theory collection, when a course has one, is the last file
if (ordered.length < chapters.length && !chapters.at(-1).theory) problems.push("ORDER: the theory collection must be the last file");
if (ordered.length < chapters.length) for (const k of bank.keys) if (k.type === "mcq" && !placedTheory.has(k.key)) problems.push(`THEORY: choice key ${k.key} is missing from the theory file`);
const lastPractical = ordered.findLastIndex((c) => c.practical), banks = ordered.slice(lastPractical + 1);
if (lastPractical < 0 || !banks.length || !banks.every((c) => c.exams)) problems.push("ORDER: the practical file must be followed only by the final bank files");
const all = JSON.stringify(chapters);
for (const bad of BANNED) if (bad.test(all)) problems.push(`WATERMARK: ${bad}`);

// ---------------------------------------------------------------- glossary, redirects, write
const norm = (s) => s.toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
for (const g of glossary.terms) {
  const needles = [g.term, ...(g.aliases ?? [])].map(norm);
  const hits = index.filter((e) => e.type !== "h" && needles.some((n) => norm(e.text).includes(n)))
    .sort((a, b) => (b.type === "term") - (a.type === "term"));
  const seen = new Set();
  g.places = hits.filter((h) => !seen.has(h.sec) && seen.add(h.sec)).slice(0, 10).map((h) => ({ slug: chapters.find((c) => c.num === h.ch).slug, sec: h.sec, id: h.id }));
}
const redirects = { chapters: {}, sections: {} };
for (const c of chapters) redirects.chapters[c.old] = c.slug;
for (const f of files) for (const m of rd(`${CD}/chapters/${f}`).matchAll(/\{#([\w-]+)[^}]*old="([^"]*)"/g)) for (const o of m[2].split(",")) redirects.sections[o.trim()] = m[1];

mkdirSync(new URL(`03-site/data/${COURSE}/`, root), { recursive: true });
const titleOf = (sec) => { const s = secInfo[sec]; return s?.num ? `${s.num} ${s.ar}` : sec.endsWith("choices") ? "قسم الخيارات" : "أسئلة مقالية"; };
writeFileSync(new URL(`03-site/data/${COURSE}/content.json`, root), JSON.stringify({ built: new Date().toISOString().slice(0, 10), course: COURSE, chapters, glossary: glossary.terms, redirects }));
writeFileSync(new URL(`03-site/data/${COURSE}/search-index.json`, root), JSON.stringify({ aliases: glossary.aliases,
  entries: index.map((e) => ({ ...e, slug: chapters.find((c) => c.num === e.ch).slug, title: titleOf(e.sec) })) }));
writeFileSync(new URL(`${CD}/CONTENT.md`, root), [rd(`${CD}/METHOD.md`), ...files.map((f) => rd(`${CD}/chapters/${f}`))].join("\n\n---\n\n"));
// CUES.md: the cue table, sorted by count (generated from cues.json; edit cues.json, not this file)
const cell = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ");
writeFileSync(new URL(`${CD}/CUES.md`, root), [
  "# Exam cues — «إذا انقال كذا ← تسوي كذا»", "",
  "Generated by `tools/build.mjs` from `02-content/cues.json`. Every cue is an exact line from a past exam; `tools/verify_cues.py` checks it against the local sources and fills `src`. Choice questions count here (they still don't count toward chapter frequency).", "",
  `${cues.length} cues. Types: ${CUE_TYPES.map((t) => `\`${t}\` ${cues.filter((c) => c.type === t).length}`).join(", ")}.`, "",
  "| count | cue | variants | expect | why | type | exams | explainedAt | src |",
  "|---|---|---|---|---|---|---|---|---|",
  ...[...cues].sort((a, b) => b.count - a.count || CUE_TYPES.indexOf(a.type) - CUE_TYPES.indexOf(b.type))
    .map((c) => `| ${c.count} | ${cell(c.cue)} | ${cell(c.variants.join(" / ") || "—")} | ${cell(c.expect)} | ${cell(c.why)} | ${c.type} | ${cell(examList(c.exams).join(", "))} | ${c.at} | ${cell(c.src.join("; "))} |`),
  "", "## Seeds not confirmed in the sources (not published)", "",
  ...cueData.unconfirmed.map((u) => `- ${u.seed}: ${u.why}`), ""].join("\n"));

// DIAGRAMS.md: one row per figure (generated from figures.mjs; edit that file, not this one)
const secName = (id) => { const x = secInfo[id]; return x?.num ? `${x.num} ${x.en || x.ar}` : id.replace(/-(essays|choices)$/, " (end-of-file $1)"); };
writeFileSync(new URL(`${CD}/DIAGRAMS.md`, root), [
  "# Diagrams — questions answered with a figure", "",
  `Generated by \`tools/build.mjs\` from \`${CD}/figures.mjs\`. Every figure is an original SVG redrawn from the course figure (no scans are published); the page crops used to check them are in \`sources/${COURSE}/_figures/\` (gitignored).`, "",
  `${figures.length} figures, ${figPlaces.length} placements, ${htmlPreviews.length} rendered HTML previews (Part III Task 2).`, "",
  "| id | question (exam wording · exams · count) | source | labels the marker looks for | explainedAt | shown at |",
  "|---|---|---|---|---|---|",
  ...figures.map((f) => {
    const qs = f.keys.map((k) => { const v = nonChoice(keyMap[k]); return `“${v[0].q}” · ${[...new Set(v.map((x) => examName(x.exam)))].join(", ")} · ×${v.length}`; });
    const extra = figPlaces.filter((p) => p.fig === f.id && p.kind === "essay").map((p) => `“${p.q}” · review · ×1`);
    const shown = [...new Set(figPlaces.filter((p) => p.fig === f.id).map((p) => `${secName(p.sec)} (${p.kind})`))];
    const forQ = (f.for ?? []).map(([k, e]) => { const v = keyMap[k]?.variants.find((x) => x.exam === e); return v ? `“${v.q}” · ${examName(e)}` : `${k} · ${e}`; });
    return `| \`fig-${f.id}\` | ${cell([...qs, ...forQ, ...extra].join("<br>") || "—")} | ${cell(f.source)} | ${cell(f.labels.join(", "))} | ${f.at} | ${cell(shown.join("; "))} |`;
  }),
  "", "## Drawing questions without a figure", "", missingFig.length ? missingFig.map((m) => `- ${m}`).join("\n") : "None: every past question that asks for a drawing has a figure.", "",
  "## Notes", "", ...figNotes.map((n) => `- ${n}`), ""].join("\n"));

console.log(`figures ${figures.length}, figure copies ${figPlaces.length}, html previews ${htmlPreviews.length}`);
console.log(`chapters ${chapters.length}, sections ${chapters.reduce((a, c) => a + c.sections.length, 0)}, anchors ${anchors.size}, refs ${refsUsed.length}, index ${index.length}`);
chapters.forEach((c) => console.log(`  ${c.num}. ${c.slug} — ${c.freq.n} non-choice`));
if (problems.length) { console.log(`\nBUILD FAILED (${problems.length}):\n` + problems.join("\n")); process.exitCode = 1; }
else console.log("build OK: refs, explainedAt, placement, order, watermark all checked");
return { id: COURSE, label: course.label, ar: course.ar, en: course.en, title: course.title, cover: course.cover, progressKey: course.progressKey, chapters: chapters.length, failed: problems.length > 0 };
}
