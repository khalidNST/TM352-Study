// LOCAL review only: each T216B SVG next to the raw exam image. Writes sources/t216b/_figures/contact.html (gitignored).
import { figures } from "../02-content/t216b/figures.mjs";
import { figSvg } from "./fig-svg.mjs";
import { writeFileSync, existsSync } from "node:fs";
const dir = new URL("../sources/t216b/_figures/", import.meta.url);
const css = new URL("../03-site/assets/css/site.css", import.meta.url).href;
const raw = { "topo-sep24": "p006-1.jpeg", "topo-jan25": "p012-1.png", "topo-sum25": "p019-1.jpeg", "topo-sep25": "p025-1.jpeg", "topo-may23": "p031-1.jpeg", "topo-sep22u": "p050-1.jpeg",
  "topo-may24": "p037-1.jpeg", "topo-jan23": "p044-1.jpeg", "topo-ge1920": "p057-1.jpeg", "topo-aug23": "p063-1.jpeg", "topo-f2122": "p071-1.jpeg", "topo-sep2223a": "p081-1.jpeg",
  "topo-sep2223b": "p084-2.jpeg", "topo-may26": "p090-1.jpeg", "acl-may23": "p033-1.jpeg", "acl-may24": "p038-1.jpeg", "acl-may24-telnet": "p040-3.jpeg", "acl-jan23": "p045-1.jpeg",
  "acl-aug23": "p065-1.jpeg", "acl-aug23k": "p067-1.jpeg", "acl-f2122": "p074-1.jpeg", "acl-sep2223": "p082-1.jpeg", "ospf-f2122ex": "p076-1.jpeg", "dr-ge1920": "p058-1.jpeg",
  "dr-f2122": "p073-1.jpeg", "dr-sep2223": "p085-1.jpeg", "dr-mock": "p097-1.png", "nat-jan25": "p013-1.jpeg", "nat-sum25": "p017-1.png", "nat-addresses-f2122": "p070-1.png",
  "wan-devices": "p053-1.jpeg", "enterprise-arch": "p096-3.jpeg" };
const rows = figures.map((f) => { const r = raw[f.id]; const ok = r && existsSync(new URL(`raw/${r}`, dir));
  return `<tr><td class="l"><b>${f.id}</b><br>${f.source}<br>${ok ? `<img src="raw/${r}">` : "<i>no raw image</i>"}</td><td class="r"><div class="fig"><div class="fig-stage">${figSvg(f)}</div></div></td></tr>`; }).join("");
writeFileSync(new URL("contact.html", dir), `<!doctype html><meta charset=utf-8><link rel=stylesheet href="${css}"><style>body{padding:16px;direction:ltr}table{border-collapse:collapse}td{vertical-align:top;border-bottom:1px solid #4A3858;padding:12px}td.l{width:560px;font:13px Inter;color:#ddd}td.l img{max-width:540px;display:block;margin:6px 0;background:#fff}td.r{width:600px}</style><table>${rows}</table>`);
console.log("wrote sources/t216b/_figures/contact.html");
