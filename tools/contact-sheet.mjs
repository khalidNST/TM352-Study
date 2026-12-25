// tools/contact-sheet.mjs — LOCAL review only: each SVG next to its course crop (sources/tm352/_figures/crop-<id>.png).
// Writes sources/tm352/_figures/contact.html (gitignored, never published). deno run --allow-read --allow-write tools/contact-sheet.mjs
import { figures } from "../02-content/figures.mjs";
import { figSvg } from "./fig-svg.mjs";
import { writeFileSync, existsSync } from "node:fs";
const dir = new URL("../sources/tm352/_figures/", import.meta.url);
const css = new URL("../03-site/assets/css/site.css", import.meta.url).href;
const crops = { openstack: ["crop-openstack.png", "crop-openstack-expanded.png"], dmz: ["fig-dmz.png"], infra: ["crop-infra.png"], aws: ["crop-aws.png"],
  "vm-containers": ["crop-vm-containers.png"], nist: ["crop-nist.png"], saas: ["crop-saas.png"], iaas: ["crop-iaas.png"], ucsb: ["crop-ucsb.png"], cordova: ["crop-cordova.png", "crop-cordova-plugin.png"] };
const rows = figures.map((f) => {
  const imgs = (crops[f.id] ?? []).filter((c) => existsSync(new URL(c, dir)));
  return `<tr><td class="l"><b>fig-${f.id}</b><br>${f.source}<br><br>${imgs.map((c) => `<img src="${c}">`).join("") || "<i>no course figure in the local sources</i>"}</td><td class="r"><div class="fig"><div class="fig-stage">${figSvg(f)}</div></div></td></tr>`;
}).join("");
writeFileSync(new URL("contact.html", dir), `<!doctype html><meta charset=utf-8><link rel=stylesheet href="${css}"><style>body{padding:16px;direction:ltr}table{border-collapse:collapse}td{vertical-align:top;border-bottom:1px solid #4A3858;padding:14px}td.l{width:640px;font:13px Inter;color:#ddd}td.l img{max-width:620px;display:block;margin:6px 0}td.r{width:600px}</style><table>${rows}</table>`);
console.log("wrote sources/tm352/_figures/contact.html");
