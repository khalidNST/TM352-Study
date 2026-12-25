// tools/fig-svg.mjs — draws one figure from 02-content/figures.mjs as an inline SVG.
// No markers or <defs>: arrowheads are plain polygons, so a copy of the SVG (full-screen view) needs no id fixes.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const r1 = (n) => Math.round(n * 10) / 10;

function textLines(cx, cy, label, { fs = 13.5, cls = "ft", anchor = "middle", rot = false } = {}) {
  const lines = String(label).split("\n");
  const lh = fs * 1.22;
  const y0 = cy - ((lines.length - 1) * lh) / 2 + fs * 0.36;
  const tr = rot ? ` transform="rotate(-90 ${cx} ${cy})"` : "";
  return `<text class="${cls}" x="${cx}" y="${r1(y0)}" font-size="${fs}" text-anchor="${anchor}"${tr}>${lines.map((l, i) => `<tspan x="${cx}" dy="${i ? r1(lh) : 0}">${esc(l)}</tspan>`).join("")}</text>`;
}

function arrowHead([x1, y1], [x2, y2]) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = 10, Wd = 5;
  const bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
  const px = -Math.sin(a) * Wd, py = Math.cos(a) * Wd;
  return `<polygon class="fah" points="${r1(x2)},${r1(y2)} ${r1(bx + px)},${r1(by + py)} ${r1(bx - px)},${r1(by - py)}"/>`;
}

function shape(p) {
  const tone = p.tone ? ` tone-${p.tone}` : "";
  switch (p.t) {
    case "box": {
      const fs = p.fs ?? 13.5;
      const cy = p.ly ?? p.y + p.h / 2 - (p.sub ? 8 : 0);
      return `<rect class="s fbox${tone}" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="${p.r ?? 8}"/>` +
        textLines(p.x + p.w / 2, cy, p.label, { fs, cls: "ft" }) +
        (p.sub ? textLines(p.x + p.w / 2, cy + 19, p.sub, { fs: 12, cls: "fsub" }) : "");
    }
    case "zone": {
      const pos = p.lpos ?? "tl";
      const L = { tl: [p.x + 10, p.y + 17, "start"], bl: [p.x + 10, p.y + p.h - 9, "start"], br: [p.x + p.w - 10, p.y + p.h - 9, "end"],
        b: [p.x + p.w / 2, p.y + p.h - 9, "middle"], t: [p.x + p.w / 2, p.y + 20, "middle"] }[pos];
      return `<rect class="s fzone${tone}" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="${p.r ?? 12}"/>` +
        (p.label ? `<text class="fzl" x="${L[0]}" y="${L[1]}" font-size="12.5" text-anchor="${L[2]}">${esc(p.label)}</text>` : "");
    }
    case "cloud":
      return `<path class="s fcloud" vector-effect="non-scaling-stroke" transform="translate(${p.x} ${p.y}) scale(${(p.w / 100).toFixed(3)} ${(p.h / 60).toFixed(3)})" d="M22,58 C8,58 3,44 15,37 C10,23 28,13 40,21 C46,6 70,6 74,22 C88,17 99,32 90,43 C99,52 90,60 80,58 Z"/>` +
        textLines(p.x + p.w / 2, p.y + p.h * 0.6, p.label);
    case "db": {
      const rx = p.w / 2, ry = Math.min(9, p.h / 6);
      return `<path class="s fdb" d="M${p.x},${p.y + ry} V${p.y + p.h - ry} A${rx},${ry} 0 0 0 ${p.x + p.w},${p.y + p.h - ry} V${p.y + ry} A${rx},${ry} 0 0 0 ${p.x},${p.y + ry} A${rx},${ry} 0 0 0 ${p.x + p.w},${p.y + ry}"/>` +
        textLines(p.x + p.w / 2, p.y + p.h / 2 + ry / 2, p.label, { fs: 12.5 });
    }
    case "actor": {
      const { x, y } = p;
      return `<circle class="s fact" cx="${x}" cy="${y + 8}" r="8"/><path class="s fact" fill="none" d="M${x},${y + 16} V${y + 38} M${x - 12},${y + 24} H${x + 12} M${x},${y + 38} L${x - 10},${y + 54} M${x},${y + 38} L${x + 10},${y + 54}"/>` +
        textLines(x, y + 68, p.label, { fs: 13 });
    }
    case "text":
      return textLines(p.x, p.y, p.label, { fs: p.fs ?? (p.small ? 12 : 13.5), cls: p.tc ?? (p.strong ? "ft fstrong" : p.small ? "fsub" : "ft"), rot: p.rot, anchor: p.anchor });
    case "router":
      return `<circle class="s frouter" cx="${p.x}" cy="${p.y}" r="${p.r ?? 17}"/><path class="s fl frx" fill="none" d="M${p.x - 8},${p.y - 3} h16 M${p.x - 8},${p.y + 3} h16"/>` +
        textLines(p.x, p.y + (p.r ?? 17) + 12, p.label, { fs: 13, cls: "ft fstrong" });
    case "pc":
      return `<rect class="s fpc" x="${p.x - 12}" y="${p.y - 9}" width="24" height="16" rx="2"/><path class="s fl" d="M${p.x - 7},${p.y + 11} h14"/>` +
        (p.label ? textLines(p.x, p.y + 23, p.label, { fs: 11, cls: "fsub" }) : "");
    case "server":
      return `<rect class="s fpc" x="${p.x - 9}" y="${p.y - 14}" width="18" height="28" rx="2"/>` + (p.label ? textLines(p.x, p.y + 26, p.label, { fs: 11, cls: "fsub" }) : "");
    case "sw":
      return `<rect class="s fsw" x="${p.x - 20}" y="${p.y - 8}" width="40" height="16" rx="3"/>` + (p.label ? textLines(p.x, p.y + 20, p.label, { fs: 11, cls: "fsub" }) : "");
    case "line": {
      const list = p.segs ?? [p.pts];
      let out = "";
      list.forEach((pts, i) => {
        const kind = p.kindBy?.[i] ?? p.kind ?? "plain";
        const pt = pts.map((q) => q.join(",")).join(" ");
        out += `<polyline class="hit" points="${pt}"/><polyline class="s fl k-${kind}" points="${pt}"/>`;
        const last = i === list.length - 1 || p.arrowAll;
        if ((p.arrow === "end" || p.arrow === "both" || p.arrowAll) && last) out += arrowHead(pts.at(-2), pts.at(-1));
        if (p.arrow === "both" || p.arrow === "start") out += arrowHead(pts[1], pts[0]);
      });
      if (p.label) {
        const [a, b] = list[0];
        const lx = p.lx ?? (a[0] + b[0]) / 2, ly = p.ly ?? (a[1] + b[1]) / 2 - 8;
        out += `<text class="fll" x="${lx}" y="${ly}" font-size="12.5" text-anchor="middle">${esc(p.label)}</text>`;
      }
      return out;
    }
    case "group": return p.items.map(shape).join("");
    default: throw new Error(`figure part type ${p.t}`);
  }
}

export function partLabel(p) {
  if (p.label) return p.label.replace(/\n/g, " ");
  const first = p.items?.find((i) => i.label);
  return first ? first.label.replace(/\n/g, " ") : "";
}

// suffix: "" for the first copy of a figure, "--2", "--3" for later copies
export function figSvg(f, suffix = "") {
  const pid = (id) => `fig-${f.id}-${id}${suffix}`;
  const body = f.parts.map((p) => `<g class="fx${p.hot ? " hot" : ""}${p.extra ? " fx-extra" : ""}${p.cls ? ` ${p.cls}` : ""}" data-part="${p.id}" id="${pid(p.id)}">${shape(p)}</g>`).join("");
  let legend = "";
  if (f.legend) {
    const { x, y, items } = f.legend;
    legend = `<g class="fx" data-part="key" id="${pid("key")}"><text class="fzl" x="${x}" y="${y - 14}" font-size="12.5">Key</text>${items.map(([k, l], i) => {
      const lx = x + i * 160;
      return `<polyline class="s fl k-${k}" points="${lx},${y} ${lx + 34},${y}"/><text class="fsub" x="${lx + 42}" y="${y + 4}" font-size="12.5">${esc(l)}</text>`;
    }).join("")}</g>`;
  }
  const t = `fig-${f.id}${suffix}-title`, d = `fig-${f.id}${suffix}-desc`;
  return `<svg class="fig-svg" viewBox="0 0 ${f.W} ${f.H}" role="img" aria-labelledby="${t} ${d}" xmlns="http://www.w3.org/2000/svg"><title id="${t}">${esc(f.caption)}</title><desc id="${d}">${esc(f.alt)}</desc>${body}${legend}</svg>`;
}

export const allPartIds = (f) => [...f.parts.map((p) => p.id), ...(f.legend ? ["key"] : [])];
