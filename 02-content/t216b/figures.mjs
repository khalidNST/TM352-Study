// 02-content/t216b/figures.mjs — T216B exam figures, redrawn as original SVG (no scans).
// Topologies are built with small helpers: routers, links (network + interface labels), LANs to PCs,
// switched LANs, Internet clouds. OSPF topologies get a practice mode ("hl"): the target router, then each
// directly connected network one by one, then the remote networks, then each network command next to its network.
// Raw page crops for checking stay in sources/t216b/_figures/raw (gitignored).

const R = (id, x, y, label = id) => ({ id, t: "router", x, y, label });
const txt = (x, y, label, tc = "ft f-if", fs = 11, o = {}) => ({ id: null, t: "text", x, y, label, tc, fs, ...o });
function unit(a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; }
// a point-to-point link between two routers (or a router and a cloud)
function link(id, a, b, net, o = {}) {
  const [ux, uy] = unit(a, b), side = o.side ?? 1, px = -uy * side, py = ux * side;
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const items = [{ id: null, t: "line", pts: [a, b], kind: o.kind ?? "serial" },
    txt(o.lx ?? mx + px * 22, o.ly ?? my + py * 22 + 4, net, "ft f-net", 11.5)];
  const off = o.off ?? 30;
  if (o.ia) items.push(txt(a[0] + ux * off - px * 13, a[1] + uy * off - py * 13 + 4, o.ia));
  if (o.ib) items.push(txt(b[0] - ux * off + px * 9, b[1] - uy * off + py * 9 + 4, o.ib));
  return { id, t: "group", items, m: [net, ...(o.m ?? [])] };
}
// a LAN from a router interface to a PC (or server)
function lan(id, a, b, net, o = {}) {
  const [ux, uy] = unit(a, b), side = o.side ?? 1, px = -uy * side, py = ux * side;
  const items = [{ id: null, t: "line", pts: [a, b], kind: "lan" }, { id: null, t: o.server ? "server" : "pc", x: b[0], y: b[1], label: o.pc ?? "" },
    txt(o.lx ?? (a[0] + b[0]) / 2 + px * 14, o.ly ?? (a[1] + b[1]) / 2 + py * 14 + 4, net, "ft f-net", 11.5)];
  if (o.ia) items.push(txt(a[0] + ux * 30 + px * -11, a[1] + uy * 30 + py * -11 + 4, o.ia));
  return { id, t: "group", items, m: [net] };
}
// a switched LAN shared by several routers: ends = [[x, y, iface], ...]
function swlan(id, s, ends, net, o = {}) {
  const items = [{ id: null, t: "sw", x: s[0], y: s[1], label: o.sw ?? "" }];
  for (const [x, y, ifc] of ends) {
    items.push({ id: null, t: "line", pts: [[x, y], s], kind: "plain" });
    if (ifc) { const [ux, uy] = unit([x, y], s); items.push(txt(x + ux * 30 - uy * 10, y + uy * 30 + ux * 10 + 4, ifc)); }
  }
  for (const [x, y, lab] of o.pcs ?? []) items.push({ id: null, t: "line", pts: [s, [x, y]], kind: "plain" }, { id: null, t: "pc", x, y, label: lab });
  items.push(txt(o.lx ?? s[0], o.ly ?? s[1] + 32, net, "ft f-net", 11.5));
  return { id, t: "group", items, m: [net] };
}
const inet = (id, x, y, w = 92, h = 46) => ({ id, t: "cloud", x: x - w / 2, y: y - h / 2, w, h, label: "Internet" });

// OSPF practice figure: builds the parts, steps, labels, walk and minimum from one description
function ospf(f) {
  const nets = Object.fromEntries(f.parts.filter((p) => p.m).map((p) => [p.id, p.m[0]]));
  const cmds = f.cmds ?? {};
  const cmdIds = f.direct.filter((n) => cmds[n]);
  const panelY = f.H + 8;
  const parts = [...f.parts];
  if (cmdIds.length) {
    parts.push({ id: "cmdbox", t: "zone", x: 8, y: panelY, w: f.W - 16, h: 34 + cmdIds.length * 18, label: `${f.target}(config-router)#` });
    cmdIds.forEach((n, i) => parts.push({ id: `cmd-${n}`, t: "text", x: 22, y: panelY + 38 + i * 18, label: cmds[n], tc: "ft f-cmd", fs: 12, anchor: "start" }));
  }
  for (const n of f.noAdv ?? []) { const p = f.parts.find((x) => x.id === n); const t = p.items.find((x) => x.tc === "ft f-net"); parts.push({ id: `no-${n}`, t: "text", x: t.x, y: t.y + 15, label: "don't advertise", tc: "ft f-no", fs: 11 }); }
  const H = cmdIds.length ? panelY + 42 + cmdIds.length * 18 : f.H;
  const D = f.direct.length, RM = f.remote.length;
  const steps = [[[f.target], `الراوتر المطلوب: ${f.target}. ركّز على المنافذ اللي طالعة منه بس.`]];
  f.direct.forEach((n, i) => steps.push([[f.target, n], `شبكة مباشرة ${i + 1} من ${D}: ${nets[n]}${(f.noAdv ?? []).includes(n) ? " (هذي حق الإنترنت)" : ""}.`]));
  if (RM) steps.push([[...f.remote], `الشبكات البعيدة: ${RM}. هذي كل الشبكات الثانية في الرسم، و ${f.target} يتعلّمها من جيرانه.`]);
  cmdIds.forEach((n) => steps.push([["cmdbox", `cmd-${n}`, n], `أمر الإعلان لهذي الشبكة: ${cmds[n]}`]));
  for (const n of f.noAdv ?? []) steps.push([[n, `no-${n}`], `${nets[n]} متصلة بالإنترنت: تكتبها في القائمة، بس ما تكتب لها network لو السؤال قال «do not advertise».`]);
  const ids = (list) => list.map((n) => `[[@${n}|${nets[n]}]]`).join("، ");
  return {
    mode: "hl", ...f, W: f.W, H, parts,
    alt: f.alt ?? `${f.caption}. Router ${f.target} has ${D} directly connected networks (${f.direct.map((n) => nets[n]).join(", ")}) and ${RM} remote networks (${f.remote.map((n) => nets[n]).join(", ")}).`,
    walk: [
      `[[@${f.target}|${f.target}]] متصل مباشرة بـ ${D} شبكات: ${ids(f.direct)}.`,
      RM ? `والشبكات البعيدة ${RM}: ${ids(f.remote)}.` : `ما فيه شبكات بعيدة في هذا الرسم.`,
      ...(f.walkMore ?? []),
    ],
    steps: [...steps, ...(f.stepsMore ?? [])],
    labels: [...f.direct.map((n) => `${nets[n]} (direct)`), `${RM} remote networks`, ...(f.labelsMore ?? [])],
    min: [[f.target, ...f.direct, ...cmdIds.map((n) => `cmd-${n}`), ...(cmdIds.length ? ["cmdbox"] : [])], `الحد الأدنى: تعدّ ${D} مباشرة و ${RM} بعيدة، وتكتب ${cmdIds.length} أوامر network بالـ wildcard الصح.`],
  };
}

const SRC = (p) => `exams.pdf p.${p} (exam figure)`;

// ------------------------------------------------------------------ OSPF topologies
const sep24 = ospf({
  id: "topo-sep24", at: "p-ex-sep24", caption: "Fall SEP 2024/2025, Figure 1: configure OSPF on R3", source: SRC(6), W: 520, H: 250, target: "R3",
  for: [["ospf-cfg-list", "SEP24"], ["ospf-cfg-network", "SEP24"]],
  parts: [R("R2", 60, 90), R("R1", 190, 90), R("R3", 330, 90), inet("inet", 462, 40),
    link("n-r2r1", [77, 90], [173, 90], "172.16.0.0/30", { ia: "S0/0/0", ib: "S0/0/0", side: -1 }),
    link("n-r1r3", [207, 90], [313, 90], "172.16.0.4/30", { ia: "S0/0/1", ib: "S0/0/1", side: -1 }),
    link("n-inet", [345, 82], [430, 48], "200.20.20.0/30", { ia: "S0/0/0", side: 1, lx: 405, ly: 84 }),
    lan("n-pc1", [60, 107], [60, 205], "10.0.0.0/24", { pc: "PC1", ia: "G0/0", lx: 108, ly: 160 }),
    lan("n-lan1", [322, 105], [262, 205], "192.168.1.0/24", { pc: "PC2", ia: "G0/0", lx: 240, ly: 160 }),
    lan("n-lan2", [340, 105], [400, 205], "192.168.2.0/24", { pc: "PC3", ia: "G0/1", lx: 430, ly: 160 })],
  direct: ["n-r1r3", "n-inet", "n-lan1", "n-lan2"], remote: ["n-r2r1", "n-pc1"], noAdv: ["n-inet"],
  cmds: { "n-r1r3": "network 172.16.0.4 0.0.0.3 area 0", "n-lan1": "network 192.168.1.0 0.0.0.255 area 0", "n-lan2": "network 192.168.2.0 0.0.0.255 area 0" },
});
const jan25 = ospf({
  id: "topo-jan25", at: "p-ex-jan25", caption: "January 2025, Figure 1: configure OSPF on R1", source: SRC(12), W: 520, H: 290, target: "R1",
  for: [["ospf-cfg-count", "JAN25"], ["ospf-cfg-list", "JAN25"], ["ospf-cfg-enable", "JAN25"], ["ospf-cfg-network", "JAN25"]],
  parts: [R("R1", 260, 60), R("R2", 110, 170), R("R3", 260, 165), R("R4", 410, 170),
    lan("n-a", [243, 60], [120, 40], "192.168.1.0/24", { pc: "PC4", ia: "G0/0", lx: 170, ly: 30 }),
    lan("n-b", [277, 60], [400, 40], "192.168.2.0/24", { pc: "PC5", ia: "G0/1", lx: 350, ly: 30 }),
    link("n-c", [248, 73], [122, 157], "10.98.0.0/30", { ia: "S0/0/0", ib: "S0/0/0", lx: 150, ly: 112 }),
    link("n-d", [260, 77], [260, 148], "10.98.0.4/30", { ia: "S0/0/1", ib: "S0/0/0", lx: 300, ly: 118 }),
    link("n-e", [272, 73], [398, 157], "10.98.0.8/30", { ia: "S0/1/0", ib: "S0/0/0", lx: 372, ly: 112 }),
    lan("n-f", [93, 170], [30, 210], "192.79.3.0/24", { pc: "PC2", ia: "G0/1", lx: 52, ly: 162 }),
    swlan("n-g", [260, 245], [[118, 185, "G0/0"], [260, 182, "G0/0"], [402, 185, "G0/0"]], "172.16.0.0/24", { sw: "S1", pcs: [[330, 262, "PC1"]], lx: 180, ly: 268 }),
    lan("n-h", [427, 170], [490, 215], "192.50.4.0/24", { pc: "PC3", ia: "G0/1", lx: 470, ly: 158 })],
  direct: ["n-a", "n-b", "n-c", "n-d", "n-e"], remote: ["n-f", "n-g", "n-h"],
  cmds: { "n-a": "network 192.168.1.0 0.0.0.255 area 0", "n-b": "network 192.168.2.0 0.0.0.255 area 0", "n-c": "network 10.98.0.0 0.0.0.3 area 0", "n-d": "network 10.98.0.4 0.0.0.3 area 0", "n-e": "network 10.98.0.8 0.0.0.3 area 0" },
});
const sum25 = ospf({
  id: "topo-sum25", at: "p-ex-sum25", caption: "Summer 2025, Figure 1: configure OSPF on R4", source: SRC(19), W: 520, H: 290, target: "R4",
  for: [["ospf-cfg-count", "SUM25"], ["ospf-cfg-list", "SUM25"], ["ospf-cfg-enable", "SUM25"], ["ospf-cfg-network", "SUM25"]],
  parts: [R("R4", 250, 50), R("R2", 90, 160), R("R1", 250, 160), R("R3", 410, 160), inet("inet", 110, 255),
    swlan("n-a", [370, 40], [[267, 46, "G0/0"]], "180.20.120.0/26", { sw: "S1", pcs: [[460, 30, "D3-D5"]], lx: 400, ly: 18 }),
    link("n-b", [236, 61], [104, 149], "192.30.88.0/30", { ia: "S0/0/0", ib: "S0/0/0", lx: 140, ly: 96 }),
    link("n-c", [250, 67], [250, 143], "192.30.88.4/30", { ia: "S0/0/1", ib: "S0/0/1", lx: 292, ly: 108 }),
    link("n-d", [264, 61], [396, 149], "192.30.88.8/30", { ia: "S0/1/0", ib: "S0/0/1", lx: 370, ly: 96 }),
    link("n-e", [107, 160], [233, 160], "192.30.88.12/30", { ia: "S0/0/1", ib: "S0/0/0", side: 1, lx: 170, ly: 182 }),
    link("n-f", [267, 160], [393, 160], "192.30.88.16/30", { ia: "S0/1/0", ib: "S0/0/0", side: 1, lx: 330, ly: 182 }),
    lan("n-g", [73, 160], [22, 200], "172.40.120.0/24", { pc: "D1", ia: "G0/0", lx: 40, ly: 140 }),
    lan("n-h", [427, 160], [490, 205], "172.41.120.0/25", { pc: "D2", ia: "G0/1", lx: 470, ly: 140 }),
    link("n-i", [250, 177], [150, 245], "209.25.17.192/30", { ia: "G0/0", kind: "plain", lx: 236, ly: 230 })],
  direct: ["n-a", "n-b", "n-c", "n-d"], remote: ["n-e", "n-f", "n-g", "n-h", "n-i"],
  cmds: { "n-a": "network 180.20.120.0 0.0.0.63 area 0", "n-b": "network 192.30.88.0 0.0.0.3 area 0", "n-c": "network 192.30.88.4 0.0.0.3 area 0", "n-d": "network 192.30.88.8 0.0.0.3 area 0" },
});
const sep25 = ospf({
  id: "topo-sep25", at: "p-ex-sep25", caption: "Fall SEP 2025/2026, Figure 1: configure OSPF on R3 (and the extended ACL on R1)", source: SRC(25), W: 520, H: 300, target: "R3",
  for: [["ospf-cfg-count", "SEP25"], ["ospf-cfg-list", "SEP25"], ["ospf-cfg-network", "SEP25"], ["acl-ext-cfg", "SEP25"]],
  parts: [R("R3", 300, 70), R("R1", 170, 200), R("R2", 400, 210), inet("inet", 470, 60),
    lan("n-a", [284, 62], [150, 25], "192.168.1.0/24", { pc: "", ia: "G0/0/0", lx: 200, ly: 22 }),
    lan("n-b", [283, 70], [120, 70], "192.168.2.0/25", { pc: "", ia: "G0/0/1", lx: 175, ly: 62 }),
    lan("n-c", [285, 78], [140, 115], "192.168.3.0/26", { pc: "", ia: "G0/1/0", lx: 190, ly: 112 }),
    link("n-d", [317, 70], [424, 62], "195.17.25.128/30", { ia: ".129 S0/1/1", ib: ".130", lx: 372, ly: 52 }),
    link("n-e", [291, 85], [179, 185], "172.16.5.4/30", { ia: ".6 S0/0/0", ib: ".5 S0/1/0", lx: 268, ly: 140 }),
    link("n-f", [187, 202], [383, 210], "172.16.5.0/30", { ia: ".1 S0/1/1", ib: ".2 S0/0/1", side: 1, lx: 290, ly: 228 }),
    lan("n-g", [155, 192], [40, 150], "192.168.5.0/24", { pc: "", ia: "G0/0/0", lx: 70, ly: 182 }),
    lan("n-h", [153, 200], [30, 215], "192.168.6.0/26", { pc: "", ia: "G0/0/1", lx: 70, ly: 230 }),
    lan("n-i", [158, 213], [60, 268], "192.168.7.0/28", { pc: "", ia: "G0/1/0", lx: 140, ly: 262 }),
    lan("n-j", [416, 203], [500, 165], "192.168.8.0/24", { pc: "", ia: "G0/1/0", lx: 470, ly: 195 }),
    lan("n-k", [414, 220], [490, 270], "192.168.9.0/24", { pc: "", ia: "G0/0/1", lx: 420, ly: 268 })],
  direct: ["n-a", "n-b", "n-c", "n-d", "n-e"], remote: ["n-f", "n-g", "n-h", "n-i", "n-j", "n-k"], noAdv: ["n-d"],
  cmds: { "n-a": "network 192.168.1.0 0.0.0.255 area 0", "n-b": "network 192.168.2.0 0.0.0.127 area 0", "n-c": "network 192.168.3.0 0.0.0.63 area 0", "n-e": "network 172.16.5.4 0.0.0.3 area 0" },
  labelsMore: ["Corrected: R3's serial network is 172.16.5.4/30, not 172.16.5.0/30"],
});
const may23Parts = () => [R("R3", 260, 50), R("R1", 130, 150), R("R2", 390, 150), inet("inet", 480, 230),
  lan("n-a", [243, 50], [80, 30], "190.20.40.0/24", { pc: "PC3", ia: "G0/0", lx: 160, ly: 26 }),
  lan("n-b", [277, 50], [440, 30], "200.20.10.0/25", { pc: "PC2", ia: "G0/1", lx: 360, ly: 26 }),
  link("n-c", [248, 63], [142, 137], "10.0.0.0/30", { ia: "S0/0/0", ib: "S0/0/0", lx: 160, ly: 94 }),
  link("n-d", [272, 63], [378, 137], "10.0.0.4/30", { ia: "S0/0/1", ib: "S0/0/0", lx: 360, ly: 94 }),
  link("n-e", [147, 150], [373, 150], "10.0.0.8/30", { ia: "S0/0/1", ib: "S0/0/1", side: -1 }),
  lan("n-f", [113, 150], [30, 150], "172.16.1.0/24", { pc: "PC1", ia: "G0/1", lx: 70, ly: 132 }),
  link("n-g", [404, 160], [462, 215], "172.16.2.0/24", { ia: "G0/0", kind: "lan", lx: 470, ly: 188 }),
  swlan("n-h", [260, 235], [[140, 165, "G0/0"], [380, 165, "G0/1"]], "170.20.5.0/25", { pcs: [[150, 265, "PC5"], [370, 265, "PC6"]] })];
const may23 = ospf({
  id: "topo-may23", at: "p-ex-may23", caption: "May 2023, Figure 1: configure OSPF on R3", source: SRC(31), W: 520, H: 290, target: "R3",
  for: [["ospf-cfg-count", "MAY23"], ["ospf-cfg-list", "MAY23"]],
  parts: may23Parts(), direct: ["n-a", "n-b", "n-c", "n-d"], remote: ["n-e", "n-f", "n-g", "n-h"],
  cmds: { "n-c": "network 10.0.0.0 0.0.0.3 area 0", "n-d": "network 10.0.0.4 0.0.0.3 area 0", "n-b": "network 200.20.10.0 0.0.0.127 area 0", "n-a": "network 190.20.40.0 0.0.0.255 area 0" },
});
const sep22u = ospf({
  id: "topo-sep22u", at: "p-ex-sep22u", caption: "SEP 2022 (updated 2025), Figure 1: configure OSPF on R2", source: SRC(50), W: 520, H: 290, target: "R2",
  for: [["ospf-cfg-count", "SEP22U"], ["ospf-cfg-list", "SEP22U"], ["ospf-cfg-enable", "SEP22U"]],
  parts: may23Parts(), direct: ["n-d", "n-e", "n-g", "n-h"], remote: ["n-a", "n-b", "n-c", "n-f"], noAdv: ["n-g"],
  cmds: { "n-d": "network 10.0.0.4 0.0.0.3 area 0", "n-e": "network 10.0.0.8 0.0.0.3 area 0", "n-h": "network 170.20.5.0 0.0.0.127 area 0" },
});
const may24 = ospf({
  id: "topo-may24", at: "p-ex-may24", caption: "May 2024, Figure 1: configure OSPF on R3", source: SRC(37), W: 520, H: 250, target: "R3",
  for: [["ospf-cfg-enable", "MAY24"], ["ospf-cfg-network", "MAY24"]],
  parts: [R("R1", 70, 120), R("R2", 200, 120), R("R3", 330, 120), R("R4", 460, 120), inet("inet", 200, 28),
    lan("n-a", [62, 105], [30, 40], "172.16.150.0/26", { pc: "PC5", ia: "G0/0", lx: 90, ly: 58 }),
    lan("n-b", [56, 130], [22, 205], "192.168.3.0/25", { pc: "PC6", ia: "G0/2", lx: 30, ly: 160 }),
    lan("n-c", [80, 135], [120, 210], "192.168.2.0/25", { pc: "PC4", ia: "G0/1", lx: 130, ly: 172 }),
    link("n-d", [87, 120], [183, 120], "15.0.140.0/30", { ia: "S0/1/1", ib: "S0/2/0", side: -1 }),
    link("n-e", [200, 103], [200, 50], "200.200.50.0/30", { ia: "G0/1", kind: "lan", lx: 252, ly: 78 }),
    lan("n-f", [205, 137], [230, 210], "192.168.1.0/25", { pc: "PC3", ia: "G0/0", lx: 250, ly: 172 }),
    link("n-g", [217, 120], [313, 120], "15.0.140.4/30", { ia: "S0/2/1", ib: "S0/0/0", side: -1 }),
    lan("n-h", [338, 105], [370, 40], "172.16.151.0/26", { pc: "PC2", ia: "G0/1", lx: 400, ly: 70 }),
    lan("n-i", [340, 135], [390, 210], "192.168.0.0/25", { pc: "PC1", ia: "G0/0", lx: 400, ly: 175 }),
    link("n-j", [347, 120], [443, 120], "15.0.140.8/30", { ia: "S0/0/1", ib: "S0/3/0", side: -1 }),
    lan("n-k", [468, 105], [490, 40], "172.16.152.0/26", { pc: "PC8", ia: "G0/0", lx: 470, ly: 30 })],
  direct: ["n-g", "n-h", "n-i", "n-j"], remote: ["n-a", "n-b", "n-c", "n-d", "n-e", "n-f", "n-k"],
  cmds: { "n-i": "network 192.168.0.0 0.0.0.127 area 0", "n-j": "network 15.0.140.8 0.0.0.3 area 0", "n-h": "network 172.16.151.0 0.0.0.63 area 0", "n-g": "network 15.0.140.4 0.0.0.3 area 0" },
});
const jan23 = ospf({
  id: "topo-jan23", at: "p-ex-jan23", caption: "January 2023, Figure 1: configure OSPF on R3", source: SRC(44), W: 520, H: 270, target: "R3",
  for: [["ospf-cfg-enable", "JAN23"], ["ospf-cfg-network", "JAN23"]],
  parts: [R("R3", 260, 50), R("R1", 120, 140), R("R2", 410, 165), inet("inet", 50, 95),
    lan("n-a", [277, 50], [440, 35], "172.32.1.0/24", { pc: "PC3", ia: "G0/0", lx: 360, ly: 28 }),
    link("n-b", [246, 61], [134, 129], "10.0.0.0/30", { ia: "S0/0/0", ib: "S0/0/0", lx: 160, ly: 82 }),
    link("n-c", [274, 61], [397, 152], "10.0.0.4/30", { ia: "S0/0/1", ib: "S0/0/1", lx: 370, ly: 92 }),
    swlan("n-d", [260, 215], [[132, 153, "G0/0"], [260, 67, "G0/1"], [394, 172, "G0/1"]], "192.16.5.0/24", { sw: "S1", pcs: [[190, 250, "PCA"], [330, 250, "PCB"]], lx: 330, ly: 205 }),
    link("n-e", [103, 136], [75, 112], "15.5.70.0/25", { ia: "", kind: "lan", lx: 60, ly: 140 }),
    lan("n-f", [427, 165], [495, 165], "160.168.3.0/24", { pc: "PC2", ia: "G0/0", lx: 470, ly: 148 })],
  direct: ["n-a", "n-b", "n-c", "n-d"], remote: ["n-e", "n-f"],
  cmds: { "n-c": "network 10.0.0.4 0.0.0.3 area 0", "n-b": "network 10.0.0.0 0.0.0.3 area 0", "n-d": "network 192.16.5.0 0.0.0.255 area 0", "n-a": "network 172.32.1.0 0.0.0.255 area 0" },
});
const ge1920 = ospf({
  id: "topo-ge1920", at: "p-multiarea", caption: "Generally Enhanced 2019/2020, Figure 1: multiarea OSPF on R3", source: SRC(57), W: 520, H: 280, target: "R3",
  for: [["ospf-cfg-list", "GE1920"], ["ospf-cfg-enable", "GE1920"], ["ospf-cfg-network", "GE1920"], ["ospf-areas-cfg", "GE1920"]],
  parts: [{ id: "a0", t: "zone", x: 10, y: 8, w: 500, h: 160, label: "Area 0" }, { id: "a1", t: "zone", x: 10, y: 178, w: 220, h: 94, label: "Area 1" },
    { id: "a15", t: "zone", x: 290, y: 178, w: 106, h: 94, label: "Area 15" }, { id: "a20", t: "zone", x: 404, y: 178, w: 106, h: 94, label: "Area 20" },
    R("R2", 260, 60), R("R1", 120, 140), R("R3", 400, 140),
    lan("n-r2", [260, 43], [260, 15], "10.1.1.0/24", { pc: "", ia: "", lx: 320, ly: 24 }),
    link("n-r1r2", [134, 129], [246, 71], "172.16.10.4/30", { ia: ".1 S0/0/0", ib: ".2 S0/0/0", lx: 160, ly: 88 }),
    link("n-r2r3", [274, 71], [386, 129], "172.16.10.8/30", { ia: ".5 S0/0/1", ib: ".6 S0/0/1", lx: 360, ly: 88 }),
    lan("n-r1a", [110, 154], [60, 235], "10.10.10.0/24", { pc: "", ia: "G0/0", lx: 52, ly: 262 }),
    lan("n-r1b", [130, 154], [180, 235], "10.10.20.0/24", { pc: "", ia: "G0/1", lx: 180, ly: 262 }),
    lan("n-r3a", [392, 155], [340, 230], "172.16.5.0/24", { pc: "", ia: "G0/0", lx: 343, ly: 258 }),
    lan("n-r3b", [408, 155], [460, 230], "192.168.0.0/24", { pc: "", ia: "G0/1", lx: 460, ly: 258 })],
  direct: ["n-r2r3", "n-r3a", "n-r3b"], remote: ["n-r2", "n-r1r2", "n-r1a", "n-r1b"],
  cmds: { "n-r2r3": "network 172.16.10.8 0.0.0.3 area 0", "n-r3b": "network 192.168.0.0 0.0.0.255 area 20", "n-r3a": "network 172.16.5.0 0.0.0.255 area 15" },
  labelsMore: ["Areas of R3: 0, 15, 20"],
  stepsMore: [[["a0", "a15", "a20", "R3"], "R3 له منافذ في ثلاث مناطق: Area 0 و Area 15 و Area 20. فكل network يكتب رقم منطقته."]],
});
const aug23Parts = () => [R("R1", 130, 60), R("R2", 390, 60), R("R4", 110, 200), R("R3", 380, 200), inet("inet", 478, 250),
  lan("n-a", [113, 60], [30, 60], "192.0.1.0/24", { pc: "PC1", ia: "G0/0", lx: 70, ly: 42 }),
  link("n-b", [147, 60], [373, 60], "172.16.0.4/30", { ia: "S0/1/1", ib: "S0/0/0", side: -1 }),
  link("n-c", [128, 77], [112, 183], "172.16.0.0/30", { ia: "S0/0/01", ib: "S0/0/0", lx: 72, ly: 132 }),
  link("n-d", [143, 71], [367, 189], "172.16.0.12/30", { ia: "S0/1/1", ib: "S0/0/0", lx: 250, ly: 112 }),
  lan("n-e", [407, 60], [490, 60], "192.168.2.0/24", { pc: "PC2", ia: "G0/0", lx: 450, ly: 42 }),
  link("n-f", [390, 77], [381, 183], "172.16.0.8/30", { ia: "S0/0/1", ib: "S0/0/1", lx: 430, ly: 132 }),
  swlan("n-g", [245, 235], [[126, 207, "G0/0"], [364, 207, "G0/1"]], "190.15.0.0/24", { sw: "Switch", pcs: [[245, 272, "PC3"]], lx: 245, ly: 216 }),
  link("n-h", [397, 205], [445, 240], "200.168.0.0/24", { ia: "S0/0/0", kind: "lan", lx: 470, ly: 214 })];
const aug23 = ospf({
  id: "topo-aug23", at: "p-ex-aug23", caption: "August 2023, Figure 1: configure OSPF on R1", source: SRC(63), W: 520, H: 290, target: "R1",
  for: [["ospf-cfg-enable", "AUG23"], ["ospf-cfg-network", "AUG23"], ["ospf-cfg-passive", "AUG23"]],
  parts: aug23Parts(), direct: ["n-a", "n-b", "n-c", "n-d"], remote: ["n-e", "n-f", "n-g", "n-h"],
  cmds: { "n-a": "network 192.0.1.0 0.0.0.255 area 0", "n-c": "network 172.16.0.0 0.0.0.3 area 0", "n-b": "network 172.16.0.4 0.0.0.3 area 0", "n-d": "network 172.16.0.12 0.0.0.3 area 0" },
  labelsMore: ["Key: 3 remote (it leaves out the Internet link 200.168.0.0/24)"],
});
const f2122 = ospf({
  id: "topo-f2122", at: "p-ex-f2122", caption: "Fall 2021/2022, Figure 1: configure OSPF on R2", source: SRC(71), W: 520, H: 270, target: "R2",
  for: [["ospf-cfg-enable", "F2122"], ["ospf-cfg-passive", "F2122"]],
  parts: [{ id: "a0", t: "zone", x: 8, y: 8, w: 420, h: 254, label: "Area 0" }, R("R1", 250, 45), R("R4", 70, 150), R("R3", 250, 160), R("R2", 380, 150), inet("inet", 470, 95),
    link("n-a", [236, 55], [84, 139], "10.0.0.0/30", { ia: ".2 S0/0/0", ib: ".1 S0/0/0", lx: 120, ly: 82 }),
    link("n-b", [250, 62], [250, 143], "10.0.0.4/30", { ia: ".5 S0/1/0", ib: ".6 S0/1/0", lx: 205, ly: 110 }),
    link("n-c", [265, 54], [366, 139], "10.0.0.8/30", { ia: ".9 S0/0/1", ib: ".10 S0/1/0", lx: 355, ly: 82 }),
    link("n-d", [87, 152], [233, 160], "172.16.0.0/24", { ia: ".1 S0/0/1", ib: ".2 S0/0/0", side: 1, lx: 150, ly: 178 }),
    link("n-e", [267, 159], [363, 151], "172.16.2.0/24", { ia: ".1 S0/0/1", ib: ".2 S0/0/0", side: 1, lx: 315, ly: 178 }),
    lan("n-f", [70, 167], [70, 235], "192.168.1.0/24", { pc: "PC1", ia: "G0/0", lx: 125, ly: 218 }),
    lan("n-g", [250, 177], [250, 235], "192.168.2.0/24", { pc: "PC2", ia: "G0/1", lx: 305, ly: 218 }),
    lan("n-h", [380, 167], [380, 235], "192.168.3.0/24", { pc: "PC3", ia: "G0/1", lx: 330, ly: 250 }),
    link("n-i", [396, 145], [446, 108], "199.180.20.0/30", { ia: ".1 S0/0/1", ib: ".2", lx: 470, ly: 140 })],
  direct: ["n-c", "n-e", "n-h", "n-i"], remote: ["n-a", "n-b", "n-d", "n-f", "n-g"], noAdv: ["n-i"],
  cmds: { "n-h": "network 192.168.3.0 0.0.0.255 area 0", "n-e": "network 172.16.2.0 0.0.0.255 area 0", "n-c": "network 10.0.0.8 0.0.0.3 area 0" },
});
const sep2223a = ospf({
  id: "topo-sep2223a", at: "p-ex-sep2223", caption: "Sep 2022-2023, Figure 1: configure OSPF on R2", source: SRC(81), W: 520, H: 240, target: "R2",
  for: [["ospf-cfg-enable", "SEP2223"]],
  parts: [R("R1", 140, 120), R("R2", 360, 120),
    lan("n-a", [126, 110], [40, 50], "192.168.10.0/24", { pc: "PC", ia: "G0/0", lx: 110, ly: 50 }),
    lan("n-b", [126, 130], [40, 195], "192.168.11.0/24", { pc: "PC", ia: "G0/1", lx: 110, ly: 200 }),
    link("n-c", [157, 120], [343, 120], "172.16.0.4/30", { ia: "S0/0/0", ib: "S0/0/1", side: 1 }),
    lan("n-d", [360, 103], [360, 30], "190.20.10.0/24", { pc: "PC", ia: "G0/0", lx: 430, ly: 50 }),
    lan("n-e", [377, 120], [490, 120], "190.20.11.0/24", { pc: "PC", ia: "G0/1", lx: 450, ly: 102 }),
    lan("n-f", [360, 137], [360, 205], "190.20.12.0/24", { pc: "PC", ia: "G0/2", lx: 430, ly: 190 })],
  direct: ["n-c", "n-d", "n-e", "n-f"], remote: ["n-a", "n-b"],
  cmds: { "n-d": "network 190.20.10.0 0.0.0.255 area 0", "n-e": "network 190.20.11.0 0.0.0.255 area 0", "n-f": "network 190.20.12.0 0.0.0.255 area 0", "n-c": "network 172.16.0.4 0.0.0.3 area 0" },
  labelsMore: ["⚠ There is no Internet in this figure: 172.16.0.4/30 must be advertised"],
});
const sep2223b = ospf({
  id: "topo-sep2223b", at: "p-ex-sep2223", caption: "Sep 2022-2023, Figure (part v): configure OSPF on R1", source: SRC(84), W: 520, H: 220, target: "R1",
  for: [["ospf-cfg-network", "SEP2223"]],
  parts: [R("R1", 150, 110), R("R2", 360, 110), inet("inet", 450, 32),
    lan("n-a", [134, 102], [40, 50], "192.168.10.0/24", { pc: "PC1", ia: "G0/0", lx: 110, ly: 50 }),
    lan("n-b", [134, 118], [40, 175], "192.168.11.0/24", { pc: "PC2", ia: "G0/1", lx: 110, ly: 180 }),
    link("n-c", [167, 110], [343, 110], "209.165.200.224/30", { ia: ".225 S0/0/0", ib: ".226", side: 1 }),
    lan("n-d", [376, 102], [480, 80], "10.1.1.0/24", { pc: "PC3", ia: "G0/0", lx: 440, ly: 110 }),
    lan("n-e", [374, 120], [470, 175], "10.1.2.0/24", { pc: "PC4", ia: "G0/1", lx: 400, ly: 172 }),
    link("n-x", [368, 95], [420, 48], "", { kind: "plain" })],
  direct: ["n-a", "n-b", "n-c"], remote: ["n-d", "n-e"],
  cmds: { "n-a": "network 192.168.10.0 0.0.0.255 area 0", "n-b": "network 192.168.11.0 0.0.0.255 area 0", "n-c": "network 209.165.200.224 0.0.0.3 area 0" },
});
const may26 = ospf({
  id: "topo-may26", at: "p-ex-may26", caption: "May 2026, Figure 1: configure OSPF on R3", source: SRC(90), W: 520, H: 280, target: "R3",
  for: [["ospf-cfg-enable", "MAY26"], ["ospf-cfg-network", "MAY26"]],
  parts: [R("R2", 260, 50), R("R1", 110, 160), R("R3", 410, 165), inet("inet", 470, 70),
    swlan("n-a", [140, 40], [[243, 46, "G0/0"]], "192.168.1.0/30", { sw: "S1", pcs: [[50, 40, "PC1"]], lx: 140, ly: 22 }),
    swlan("n-b", [380, 25], [[277, 44, "G0/2"]], "192.168.2.0/30", { sw: "S2", pcs: [[480, 22, "PC2"]], lx: 400, ly: 50 }),
    link("n-c", [248, 63], [122, 147], "10.0.0.12/30", { ia: "S0/0/0", ib: "", lx: 165, ly: 92 }),
    swlan("n-d", [260, 205], [[124, 172, "G0/1"], [262, 67, "G0/1"], [394, 172, "G0/2"]], "172.16.5.0/24", { sw: "S5", pcs: [[200, 255, "PC5"]], lx: 300, ly: 140 }),
    swlan("n-e", [40, 120], [[93, 155, "G0/0"]], "172.16.4.0/26", { sw: "S4", pcs: [[40, 82, "PC4"]], lx: 50, ly: 152 }),
    swlan("n-f", [60, 240], [[100, 175, "G0/2"]], "172.16.5.0/27", { sw: "S3", pcs: [[20, 270, "PC3"]], lx: 110, ly: 266 }),
    link("n-g", [424, 155], [455, 92], "189.15.0.0/30", { ia: "S0/0/1", lx: 500, ly: 125 }),
    swlan("n-h", [460, 235], [[420, 180, "G0/1"]], "192.168.3.0/24", { sw: "S6", pcs: [[500, 262, ""]], lx: 430, ly: 268 })],
  direct: ["n-d", "n-h", "n-g"], remote: ["n-a", "n-b", "n-c", "n-e", "n-f"], noAdv: ["n-g"],
  cmds: { "n-h": "network 192.168.3.0 0.0.0.255 area 0", "n-d": "network 172.16.5.0 0.0.0.255 area 0" },
  labelsMore: ["⚠ G0/2 is on the shared S5 segment with R1 and R2"],
});

// ------------------------------------------------------------------ ACL figures (troubleshooting and placement)
function acl(f) {
  return { W: 520, ...f, alt: f.alt ?? f.caption, labels: f.labels, min: f.min, walk: f.walk, steps: f.steps };
}
const may23acl = acl({
  id: "acl-may23", at: "p-acl-trouble", caption: "May 2023, Figure 3: ACL 1 on R3 — wrong interface", source: SRC(33), H: 230,
  for: [["acl-troubleshoot", "MAY23"]],
  parts: [R("R1", 90, 120), R("R2", 260, 120), R("R3", 430, 120),
    lan("src1", [76, 110], [30, 40], "190.20.5.0/24", { pc: "PC1", ia: "G0/0", lx: 90, ly: 50 }),
    lan("src2", [76, 130], [30, 200], "190.20.6.0/24", { pc: "PC2", ia: "G0/1", lx: 90, ly: 205 }),
    link("n-r1r2", [107, 120], [243, 120], "172.16.0.0/30", { ia: "S0/0/0", ib: "S0/0/0", side: -1 }),
    lan("src3", [260, 103], [260, 35], "200.5.0.0/24", { pc: "PC6", ia: "G0/0", lx: 320, ly: 50 }),
    lan("n-r2b", [260, 137], [260, 205], "200.5.1.0/24", { pc: "PC3", ia: "G0/1", lx: 320, ly: 200 }),
    link("n-r2r3", [277, 120], [413, 120], "172.16.0.4/30", { ia: "S0/0/1", ib: "S0/0/0", side: -1 }),
    lan("dst1", [444, 110], [490, 40], "170.10.0.0/24", { pc: "Server1", server: true, ia: "G0/0", lx: 430, ly: 50 }),
    lan("dst2", [444, 130], [490, 200], "170.10.1.0/24", { pc: "Server2", server: true, ia: "G0/1", lx: 430, ly: 210 }),
    { id: "wrong", t: "text", x: 470, y: 158, label: "ACL 1 out ✗", tc: "ft f-no", fs: 11.5, extra: true },
    { id: "right", t: "text", x: 380, y: 96, label: "ACL 1 in ✓", tc: "ft f-cmd", fs: 11.5, extra: true }],
  walk: ["القائمة تمنع [[@src1|PC1]] و PC2 وشبكة [[@src3|200.5.0.0/24]] من الوصول للشبكتين [[@dst1|170.10.0.0/24]] و[[@dst2|170.10.1.0/24]].", "انطبقت على G0/1 طالع، فتحمي [[@dst2|170.10.1.0/24]] بس. الحل: [[@right|S0/0/0 داخل]] على R3، لأن كل الحركة للشبكتين تدخل من هنا."],
  steps: [[["src1", "src2", "src3"], "المصادر الممنوعة: PC1 و PC2 وشبكة 200.5.0.0/24."], [["dst1", "dst2", "R3"], "الوجهة: الشبكتين على R3. القائمة standard، فمكانها قريب من الوجهة يعني R3."],
    [["wrong", "dst2"], "الغلط: على G0/1 out، فتحمي 170.10.1.0/24 بس، و 170.10.0.0/24 تظل مفتوحة."], [["right", "n-r2r3"], "الصح: على S0/0/0 in، لأن الحركة للشبكتين كلها تدخل R3 من هنا."]],
  labels: ["Wrong: G0/1 out (protects one network)", "Right: S0/0/0 in on R3"], min: [["R3", "wrong", "right"], "اكتب: المنفذ غلط، والحل no ip access-group 1 out على G0/1 و ip access-group 1 in على S0/0/0."],
});
const may24acl = acl({
  id: "acl-may24", at: "p-acl-trouble", caption: "May 2024, Figure 2: ACL 105 on R2 — wrong interface and direction", source: SRC(38), H: 240,
  for: [["acl-troubleshoot", "MAY24"]],
  parts: [R("R1", 80, 120), R("R2", 210, 120), R("R3", 340, 120), R("R4", 465, 120), inet("inet", 340, 28),
    lan("n-r1a", [70, 105], [30, 40], "192.168.2.0/25", { pc: "PC7", ia: "G0/1", lx: 95, ly: 55 }),
    lan("n-r1b", [66, 130], [25, 205], "192.168.3.0/25", { pc: "PC6", ia: "G0/2", lx: 90, ly: 200 }),
    link("n-r1r2", [97, 120], [193, 120], "15.0.140.0/30", { ia: "S0/1/1", ib: "S0/2/0", side: -1 }),
    lan("src1", [205, 104], [180, 40], "172.16.150.0/26", { pc: "PC5", ia: "G0/1", lx: 230, ly: 55 }),
    swlan("src2", [210, 200], [[210, 137, "G0/0"]], "192.168.1.0/25", { sw: "S1", pcs: [[150, 225, "PC3"], [270, 225, "PC4"]], lx: 150, ly: 180 }),
    link("n-r2r3", [227, 120], [323, 120], "15.0.140.4/30", { ia: "S0/2/1", ib: "S0/0/0", side: -1 }),
    link("n-inet", [340, 103], [340, 50], "200.200.50.0/30", { ia: "G1/0", kind: "lan", lx: 392, ly: 78 }),
    lan("dst1", [350, 106], [400, 45], "172.16.151.0/26", { pc: "PC2", ia: "G0/1", lx: 440, ly: 60 }),
    lan("dst2", [350, 134], [400, 205], "192.168.0.0/25", { pc: "PC1", ia: "G0/0", lx: 430, ly: 175 }),
    link("n-r3r4", [357, 120], [448, 120], "15.0.140.8/30", { ia: "S0/0/1", ib: "S0/3/0", side: -1 }),
    lan("n-r4", [470, 105], [490, 45], "172.16.152.0/26", { pc: "PC8", ia: "G0/0", lx: 480, ly: 30 }),
    { id: "wrong", t: "text", x: 170, y: 150, label: "105 in ✗", tc: "ft f-no", fs: 11.5, extra: true },
    { id: "right", t: "text", x: 270, y: 150, label: "105 out ✓", tc: "ft f-cmd", fs: 11.5, extra: true }],
  walk: ["الشبكتين [[@src1|172.16.150.0/26]] و[[@src2|192.168.1.0/25]] متصلة بـ R2 مباشرة، فحركتها ما تمر من S0/2/0 داخل أبداً.", "عشان كذا القائمة على [[@wrong|S0/2/0 in]] ما تفحصها. الحل: [[@right|S0/2/1 out]]، لأن كل الحركة الرايحة لشبكات R3 تطلع من هنا."],
  steps: [[["src1", "src2"], "الشبكتين اللي المفروض تنمنع متصلة بـ R2 نفسه."], [["wrong", "n-r1r2"], "القائمة على S0/2/0 داخل: هذي تفحص الحركة الجاية من R1 بس."],
    [["right", "n-r2r3", "dst1", "dst2"], "الصح: S0/2/1 طالع، لأن كل الحركة لشبكات R3 تطلع من هنا."]],
  labels: ["Wrong: S0/2/0 in (only traffic from R1)", "Right: S0/2/1 out on R2"], min: [["R2", "wrong", "right"], "اكتب: المنفذ والاتجاه غلط، والحل interface s0/2/1 ثم ip access-group 105 out."],
});
const may24tel = acl({
  id: "acl-may24-telnet", at: "p-acl-trouble", caption: "May 2024, Exhibit A: ACL 130 and Telnet", source: SRC(40), H: 230,
  for: [["acl-troubleshoot", "MAY24"]],
  parts: [R("R2", 260, 40), R("R1", 130, 110), R("R3", 390, 110),
    link("n-r1r2", [143, 99], [246, 51], "", { ia: "S0/0/0", ib: "S0/0/0" }), link("n-r2r3", [274, 51], [377, 99], "", { ia: "S0/0/1", ib: "S0/0/1" }),
    lan("src", [138, 125], [190, 200], "192.168.11.0/24", { pc: "PC2 .11.10", ia: "G0/1", lx: 215, ly: 160 }),
    lan("n-r1a", [122, 125], [70, 200], "192.168.10.0/24", { pc: "PC1 .10.10", ia: "G0/0", lx: 50, ly: 160 }),
    lan("bad", [382, 125], [330, 200], "192.168.30.0/24", { pc: "PC3 .30.12", ia: "G0/0", lx: 300, ly: 160 }),
    lan("good", [398, 125], [450, 200], "192.168.31.0/24", { pc: "Server .31.12", server: true, ia: "G0/1", lx: 480, ly: 160 })],
  walk: ["السطر الأول يسمح لـ [[@src|192.168.11.10]] يسوي Telnet لـ [[@bad|192.168.30.12]]، والمفروض [[@good|192.168.31.12]]."],
  steps: [[["src"], "المصدر: 192.168.11.10."], [["bad"], "السطر 10 كاتب الوجهة 192.168.30.12 بالغلط."], [["good"], "الوجهة الصح 192.168.31.12، فنصحح السطر 10."]],
  labels: ["ACE 10 has the wrong destination (30.12 instead of 31.12)"], min: [["src", "good"], "اكتب: السطر الأول وجهته غلط، وصححه لـ host 192.168.31.12."],
});
const jan23acl = acl({
  id: "acl-jan23", at: "p-acl-trouble", caption: "January 2023, Figure 2: ACL on R1 S0/0/1 — wrong ACL number", source: SRC(45), H: 230,
  for: [["acl-troubleshoot", "JAN23"]],
  parts: [R("R3", 260, 40), R("R1", 150, 140), R("R2", 370, 140), inet("inet", 470, 140),
    lan("n-r3a", [243, 40], [130, 30], "190.20.40.0/24", { pc: "PC3", ia: "G0/0", lx: 160, ly: 18 }),
    lan("n-r3b", [277, 40], [400, 30], "190.20.78.0/26", { pc: "PC2", ia: "G0/1", lx: 360, ly: 18 }),
    link("n-r1r3", [158, 125], [251, 55], "192.168.1.0/30", { ia: "S0/0/0", ib: "S0/0/0", lx: 160, ly: 82 }),
    lan("src1", [133, 140], [40, 140], "172.16.1.0/24", { pc: "PC1", ia: "G0/1", lx: 80, ly: 122 }),
    swlan("src2", [190, 205], [[158, 155, "G0/0"]], "170.20.5.0/25", { pcs: [[110, 215, "PC5"], [280, 215, "PC6"]], lx: 250, ly: 196 }),
    link("n-r1r2", [167, 140], [353, 140], "192.168.1.4/30", { ia: "S0/0/1", ib: "S0/0/1", side: -1 }),
    link("n-inet", [387, 140], [425, 140], "205.17.20.0/26", { ia: "", kind: "lan", lx: 470, ly: 172 }),
    { id: "wrong", t: "text", x: 230, y: 160, label: "access-group 103 ✗", tc: "ft f-no", fs: 11, extra: true },
    { id: "right", t: "text", x: 300, y: 122, label: "access-group 105 ✓", tc: "ft f-cmd", fs: 11, extra: true }],
  walk: ["القائمة المكتوبة رقمها 105، بس المنفذ [[@n-r1r2|S0/0/1]] مربوط بـ [[@wrong|103]]. القائمة 103 مو موجودة، فما فيه أي فلترة، والحل [[@right|105]]."],
  steps: [[["n-r1r2", "R1"], "القائمة على R1، المنفذ S0/0/1 الطالع للإنترنت."], [["wrong"], "المنفذ يستخدم ACL 103، والأسطر مكتوبة تحت 105."], [["right"], "الحل: no ip access-group 103 out ثم ip access-group 105 out."]],
  labels: ["Wrong ACL number on the interface (103 vs 105)"], min: [["wrong", "right"], "اكتب: رقم القائمة غلط على المنفذ، وصححه لـ 105."],
});
const aug23acl = { ...aug23, id: "acl-aug23", mode: undefined, at: "p-acl-trouble", caption: "August 2023, Figure 2: ACL 120 on R3 S0/0/0 (to the Internet)", for: [["acl-troubleshoot", "AUG23"]],
  parts: aug23Parts(), H: 290, alt: "Same topology as Figure 1. ACL 120 is applied outbound on R3 S0/0/0 toward the Internet.",
  walk: ["القائمة على R3 طالع للإنترنت. المشكلة في سطر يمنع شبكة [[@n-a|192.0.1.0/24]] كلها، والمفروض يسمح لها (ما عدا قيود PC1 قبله)."],
  steps: [[["n-a"], "الشبكة اللي انمنعت بالغلط: 192.0.1.0/24 (PC1 فيها)."], [["n-h", "R3"], "القائمة على R3 S0/0/0 طالع للإنترنت."]],
  labels: ["The deny for 192.0.1.0/24 must be a permit"], min: [["n-a", "n-h"], "اكتب: السطر deny ip 192.0.1.0 0.0.0.255 any غلط، يصير permit."] };
const aug23k = acl({
  id: "acl-aug23k", at: "p-acl-where", caption: "August 2023, Figure K: where to apply the standard and the extended ACL", source: SRC(67), H: 210,
  for: [["acl-where", "AUG23"], ["acl-std-cfg", "AUG23"], ["acl-ext-cfg", "AUG23"]],
  parts: [R("R1", 100, 120), R("R2", 260, 45), R("R3", 420, 120),
    swlan("n-sw", [260, 120], [[117, 120, "G0/0 .1"], [260, 62, "G0/0 .2"], [403, 120, "G0/0 .3"]], "192.168.1.0/28", { lx: 260, ly: 150 }),
    lan("src", [100, 103], [100, 30], "172.16.1.0/24", { pc: "", ia: "G0/1", lx: 40, ly: 45 }),
    lan("n-r1b", [100, 137], [100, 195], "192.168.10.0/24", { pc: "", ia: "G0/2", lx: 170, ly: 190 }),
    lan("n-r2", [277, 45], [380, 25], "172.16.2.0/24", { pc: "", ia: "G0/1", lx: 340, ly: 50 }),
    lan("dst", [420, 103], [420, 30], "172.16.3.0/24", { pc: "", ia: "G0/1", lx: 480, ly: 45 }),
    lan("n-r3b", [420, 137], [420, 195], "192.168.11.0/24", { pc: "", ia: "G0/2", lx: 350, ly: 190 }),
    { id: "std", t: "text", x: 470, y: 90, label: "standard: G0/1 out", tc: "ft f-cmd", fs: 11, extra: true },
    { id: "ext", t: "text", x: 40, y: 90, label: "extended: G0/1 in", tc: "ft f-cmd", fs: 11, extra: true }],
  walk: ["المصدر [[@src|172.16.1.0/24]] على R1، والوجهة [[@dst|172.16.3.0/24]] على R3.", "الـ standard عند الوجهة: [[@std|R3 G0/1 out]]. والـ extended عند المصدر: [[@ext|R1 G0/1 in]]."],
  steps: [[["src"], "المصدر: 172.16.1.0/24 على R1 G0/1."], [["dst"], "الوجهة: 172.16.3.0/24 على R3 G0/1."], [["std", "R3"], "Standard ← قريب من الوجهة: R3، G0/1، out."], [["ext", "R1"], "Extended ← قريب من المصدر: R1، G0/1، in."]],
  labels: ["Standard: R3 G0/1 out", "Extended: R1 G0/1 in"], min: [["std", "ext"], "اكتب الراوتر والمنفذ والاتجاه، والسبب بجملة."],
});
const f2122acl = acl({
  id: "acl-f2122", at: "p-acl-where", caption: "Fall 2021/2022, Figure 4: the extended ACL 150 on R3", source: SRC(74), H: 230,
  for: [["acl-where", "F2122"], ["acl-ext-cfg", "F2122"]],
  parts: [R("R2", 260, 50), R("R1", 120, 140), R("R3", 400, 140),
    lan("src1", [277, 50], [450, 40], "200.0.0.0/24", { pc: "PC6 .10", ia: "G0/0", lx: 380, ly: 30 }),
    link("n-r1r2", [134, 129], [246, 61], "10.0.0.0/30", { ia: "S0/0/0", ib: "S0/0/0", lx: 150, ly: 86 }),
    link("n-r2r3", [274, 61], [386, 129], "10.0.0.4/30", { ia: "S0/0/1", ib: "S0/0/1", lx: 370, ly: 86 }),
    lan("src2", [110, 154], [50, 210], "192.168.1.0/24", { pc: "PC1", ia: "G0/0", lx: 40, ly: 170 }),
    lan("src3", [130, 154], [190, 210], "192.168.2.0/24", { pc: "PC2 PC3", ia: "G0/1", lx: 215, ly: 170 }),
    lan("dst1", [390, 154], [330, 210], "172.16.1.0/24", { pc: "Server2 .1.11", server: true, ia: "G0/0", lx: 320, ly: 165 }),
    lan("dst2", [410, 154], [470, 210], "172.16.2.0/24", { pc: "Server1 .2.10", server: true, ia: "G0/1", lx: 480, ly: 165 }),
    { id: "here", t: "text", x: 400, y: 110, label: "ACL 150 in", tc: "ft f-cmd", fs: 11, extra: true }],
  walk: ["المصادر من راوترين ([[@src1|200.0.0.0/24]] على R2، و[[@src2|192.168.1.0/24]] و[[@src3|192.168.2.0/24]] على R1)، والوجهتين على R3.", "الحل في المفتاح: قائمة وحدة على [[@here|R3 S0/0/1 in]]، لأن كل الحركة للشبكتين تدخل R3 من هنا."],
  steps: [[["src1", "src2", "src3"], "المصادر على راوترين مختلفين."], [["dst1", "dst2"], "الوجهتين على R3."], [["here", "n-r2r3"], "قائمة وحدة على R3 S0/0/1 in تغطي كل المصادر."]],
  labels: ["Key: R3, S0/0/1, in"], min: [["here"], "اكتب R3 و S0/0/1 و in، والسبب."],
});
const sep2223acl = acl({
  id: "acl-sep2223", at: "p-acl-where", caption: "Sep 2022-2023: the extended ACLs 100 (R1) and 101 (R4)", source: SRC(82), H: 230,
  for: [["acl-where", "SEP2223"], ["acl-ext-cfg", "SEP2223"]],
  parts: [R("R1", 260, 45), R("R2", 80, 150), R("R3", 230, 150), R("R4", 380, 150), R("R5", 480, 150),
    lan("dst", [243, 45], [130, 30], "192.168.1.0/24", { pc: "PC1 .1.10", ia: "G0/0", lx: 170, ly: 18 }),
    link("n-a", [248, 58], [93, 138], "172.16.0.0/30", { ia: "S0/0/1", ib: "S0/0/1", lx: 130, ly: 88 }),
    link("n-b", [257, 62], [233, 133], "172.16.0.4/30", { ia: "S0/0/0", ib: "S0/0/0", lx: 205, ly: 98 }),
    link("n-c", [273, 57], [367, 138], "172.16.0.8/30", { ia: "S0/1/0", ib: "S0/1/0", lx: 345, ly: 88 }),
    link("n-d", [97, 150], [213, 150], "172.16.0.12/30", { ia: "", ib: "", side: -1 }),
    link("n-e", [247, 150], [363, 150], "172.16.0.16/30", { ia: "", ib: "", side: -1 }),
    link("n-f", [397, 150], [463, 150], "172.16.0.20/30", { ia: "", ib: "", side: 1 }),
    lan("s2", [80, 167], [80, 215], "192.168.2.0/24", { pc: "PC2", ia: "G0/0", lx: 140, ly: 205 }),
    lan("s3", [230, 167], [230, 215], "192.168.3.0/24", { pc: "PC3", ia: "G0/0", lx: 290, ly: 205 }),
    lan("s4", [380, 167], [380, 215], "192.168.4.0/24", { pc: "PC4", ia: "G0/0", lx: 320, ly: 225 }),
    lan("srv", [480, 167], [480, 215], "180.20.0.0/24", { pc: "Server .0.10", server: true, ia: "G0/0", lx: 460, ly: 120 }),
    { id: "a100", t: "text", x: 330, y: 30, label: "ACL 100: R1 G0/0 out", tc: "ft f-cmd", fs: 11, extra: true },
    { id: "a101", t: "text", x: 420, y: 195, label: "ACL 101: R4 G0/0 in", tc: "ft f-cmd", fs: 11, extra: true }],
  walk: ["القائمة 100 تحمي [[@dst|192.168.1.0/24]] من مصادر على ثلاث راوترات، فانحطت عند الوجهة: [[@a100|R1 G0/0 out]].", "والقائمة 101 مصدرها [[@s4|192.168.4.0/24]] بس، فانحطت عند المصدر: [[@a101|R4 G0/0 in]]."],
  steps: [[["s2", "s3", "s4"], "مصادر القائمة 100 على ثلاث راوترات مختلفة."], [["a100", "dst"], "عشان قائمة وحدة تغطيهم، انحطت عند الوجهة R1 G0/0 out."], [["a101", "s4"], "القائمة 101 مصدرها شبكة وحدة، فانحطت عند المصدر R4 G0/0 in (القاعدة)."]],
  labels: ["ACL 100: R1 G0/0 out (near the destination)", "ACL 101: R4 G0/0 in (near the source)"], min: [["a100", "a101"], "اكتب الراوتر والمنفذ والاتجاه لكل قائمة."],
});
const f2122ex = acl({
  id: "ospf-f2122ex", at: "p-multiarea", caption: "Fall 2021/2022, Exhibit 2: why some networks are missing (show ip protocols)", source: SRC(76), H: 230,
  for: [["ospf-troubleshoot", "F2122"]],
  parts: [R("R1", 110, 60), R("R2", 410, 60), R("R3", 110, 175), R("R4", 410, 175),
    link("n-12", [127, 60], [393, 60], "120.0.0.0/30", { ia: ".1 S0/0/0", ib: ".2 S0/0/0", side: -1 }),
    link("n-24", [410, 77], [410, 158], "120.0.0.4/30", { ia: ".5", ib: ".6", lx: 455, ly: 120 }),
    link("n-34", [127, 175], [393, 175], "120.0.0.8/30", { ia: ".10 S0/0/0", ib: ".9 S0/0/0", side: 1 }),
    link("n-13", [110, 77], [110, 158], "120.0.0.12/30", { ia: ".14", ib: ".13", lx: 65, ly: 120 }),
    lan("lo1", [93, 55], [20, 30], "190.30.1.0/24", { pc: "", ia: "Lo1", lx: 40, ly: 18 }),
    lan("lo2", [93, 65], [20, 95], "190.30.2.0/24", { pc: "", ia: "Lo2", lx: 40, ly: 110 }),
    lan("lo3", [427, 55], [500, 30], "200.0.1.0/24", { pc: "", ia: "Lo3", lx: 480, ly: 18 }),
    lan("lo4", [427, 65], [500, 95], "200.0.2.0/24", { pc: "", ia: "Lo4", lx: 480, ly: 110 }),
    lan("bad1", [93, 170], [20, 145], "10.0.1.0/25", { pc: "", ia: "G0/0", lx: 40, ly: 140 }),
    lan("bad2", [93, 180], [20, 210], "10.0.2.0/25", { pc: "", ia: "G0/1", lx: 40, ly: 225 }),
    lan("ok4", [427, 170], [500, 145], "192.168.1.0/24", { pc: "", ia: "G0/0", lx: 480, ly: 140 }),
    lan("bad3", [427, 180], [500, 210], "192.168.2.0/24", { pc: "", ia: "G0/1", lx: 480, ly: 225 }),
    { id: "why1", t: "text", x: 200, y: 205, label: "R3: area 50 + 0.0.0.128 ✗", tc: "ft f-no", fs: 11, extra: true },
    { id: "why2", t: "text", x: 330, y: 140, label: "R4: 192.168.20.0 ✗", tc: "ft f-no", fs: 11, extra: true }],
  walk: ["[[@bad1|10.0.1.0/25]] و[[@bad2|10.0.2.0/25]] على R3 انكتبت في area 50 بدل area 0، و[[@why1|بالـ wildcard 0.0.0.128]] بدل 0.0.0.127.", "و[[@bad3|192.168.2.0/24]] على R4 ما انعلنت: R4 أعلن [[@why2|192.168.20.0]] بالغلط."],
  steps: [[["bad1", "bad2", "bad3"], "الشبكات اللي ما تطلع عند بعض الراوترات."], [["why1", "R3"], "R3: area 50 بدل 0، والـ wildcard لـ /25 لازم 0.0.0.127."], [["why2", "R4"], "R4: كتب 192.168.20.0 بدل 192.168.2.0."]],
  labels: ["R3: wrong area (50) and wrong wildcard (0.0.0.128)", "R4: 192.168.2.0 not advertised (192.168.20.0 instead)"], min: [["why1", "why2"], "اكتب سبب كل شبكة بجملة."],
});

// ------------------------------------------------------------------ DR/BDR election
function dr(f) {
  return { W: 520, ...f, alt: f.alt ?? `${f.caption}. ${f.rids.map(([r, v]) => `${r} router ID ${v}`).join(", ")}. DR ${f.dr}, BDR ${f.bdr}.`,
    walk: [`كل الـ priority متساوية، فالـ DR صاحب أعلى Router ID: [[@${f.dr}|${f.dr}]]، والـ BDR الثاني: [[@${f.bdr}|${f.bdr}]].`, ...f.rids.map(([r, v, why]) => `[[@${r}|${r}]]: ${v} (${why}).`)],
    steps: [...f.rids.map(([r, v, why]) => [[r, `rid-${r}`], `${r}: Router ID = ${v}، ${why}.`]), [["drl", "bdrl", f.dr, f.bdr], `أعلى Router ID = ${f.dr} يصير DR، والثاني ${f.bdr} يصير BDR.`]],
    labels: [...f.rids.map(([r, v]) => `${r}: ${v}`), `DR ${f.dr}`, `BDR ${f.bdr}`], min: [[f.dr, f.bdr, "drl", "bdrl", ...f.rids.map(([r]) => `rid-${r}`)], "اكتب Router ID لكل راوتر، بعدين DR و BDR."] };
}
const ridTag = (r, x, y, v) => ({ id: `rid-${r}`, t: "text", x, y, label: `RID ${v}`, tc: "ft f-cmd", fs: 11.5, extra: true });
const drGe = dr({
  id: "dr-ge1920", at: "p-dr", caption: "Generally Enhanced 2019/2020, Figure 2: DR/BDR on 192.168.1.0/24", source: SRC(58), H: 240, for: [["dr-election", "GE1920"]],
  parts: [{ id: "bus", t: "line", pts: [[30, 120], [490, 120]], kind: "plain" }, txt(470, 110, "192.168.1.0/24", "ft f-net", 11.5),
    R("RA", 140, 60), txt(140, 25, "Lo0 10.10.10.10/32 · G0/1 200.20.20.1", "ft f-if", 10.5), txt(190, 96, "G0/0 192.168.1.2"), { id: null, t: "line", pts: [[140, 77], [140, 120]] },
    R("RB", 380, 60), txt(380, 25, "RID 172.16.16.16 (configured)", "ft f-if", 10.5), txt(430, 96, "G0/1 192.168.1.1"), { id: null, t: "line", pts: [[380, 77], [380, 120]] },
    R("RC", 120, 180), txt(120, 225, "Lo0 192.168.10.10/32 · G0/0 10.10.13.1", "ft f-if", 10.5), txt(170, 145, "G0/1 192.168.1.4"), { id: null, t: "line", pts: [[120, 120], [120, 163]] },
    R("RD", 360, 180), txt(360, 225, "Lo0 192.168.10.3/32 · G0/1 172.16.5.10", "ft f-if", 10.5), txt(410, 145, "G0/0 192.168.1.3"), { id: null, t: "line", pts: [[360, 120], [360, 163]] },
    ridTag("RA", 60, 60, "10.10.10.10"), ridTag("RB", 465, 60, "172.16.16.16"), ridTag("RC", 40, 180, "192.168.10.10"), ridTag("RD", 460, 180, "192.168.10.3"),
    { id: "drl", t: "text", x: 120, y: 160, label: "DR", tc: "ft f-cmd", fs: 13, extra: true }, { id: "bdrl", t: "text", x: 360, y: 160, label: "BDR", tc: "ft f-cmd", fs: 13, extra: true }],
  rids: [["RA", "10.10.10.10", "loopback"], ["RB", "172.16.16.16", "router-id configured"], ["RC", "192.168.10.10", "loopback"], ["RD", "192.168.10.3", "loopback"]], dr: "RC", bdr: "RD",
});
const drF = dr({
  id: "dr-f2122", at: "p-dr", caption: "Fall 2021/2022, Figure 3: DR/BDR on 200.200.200.0/24", source: SRC(73), H: 220, for: [["dr-election", "F2122"]],
  parts: [{ id: "bus", t: "line", pts: [[30, 130], [490, 130]], kind: "plain" }, txt(260, 150, "200.200.200.0/24", "ft f-net", 11.5),
    R("R1", 100, 80), txt(100, 45, "RID 20.20.20.20 · G0/1 172.16.0.1 · G0/2 172.16.2.1", "ft f-if", 10.5), txt(150, 110, "G0/0 .2"), { id: null, t: "line", pts: [[100, 97], [100, 130]] },
    R("R2", 260, 60), txt(260, 25, "G0/0 172.16.5.1 · G0/1 190.20.10.15", "ft f-if", 10.5), txt(320, 100, "G0/1 200.200.200.1"), { id: null, t: "line", pts: [[260, 77], [260, 130]] },
    R("R3", 420, 80), txt(420, 45, "RID 5.5.5.5 · Lo 1.1.1.1 · Lo2 2.2.2.2 · Lo3 3.3.3.3", "ft f-if", 10.5), txt(470, 110, "G0/0 .3"), { id: null, t: "line", pts: [[420, 97], [420, 130]] },
    ridTag("R1", 100, 185, "20.20.20.20"), ridTag("R2", 260, 185, "200.200.200.1"), ridTag("R3", 420, 185, "5.5.5.5"),
    { id: "drl", t: "text", x: 260, y: 205, label: "R2 = DR", tc: "ft f-cmd", fs: 13, extra: true }, { id: "bdrl", t: "text", x: 100, y: 205, label: "R1 = BDR", tc: "ft f-cmd", fs: 13, extra: true }],
  rids: [["R1", "20.20.20.20", "router-id configured"], ["R2", "200.200.200.1", "no router-id and no loopback: highest physical address"], ["R3", "5.5.5.5", "router-id configured (it beats the loopbacks)"]], dr: "R2", bdr: "R1",
});
const drS = dr({
  id: "dr-sep2223", at: "p-dr", caption: "Sep 2022-2023, Figure 2: DR/BDR on 192.168.1.0/28", source: SRC(85), H: 220, for: [["dr-election", "SEP2223"]],
  parts: [{ id: "bus", t: "line", pts: [[30, 130], [490, 130]], kind: "plain" }, txt(260, 150, "192.168.1.0/28", "ft f-net", 11.5),
    R("R1", 100, 80), txt(100, 45, "Lo0 192.168.10.1/32 · G0/1 172.16.1.1", "ft f-if", 10.5), txt(150, 110, "G0/0 .1"), { id: null, t: "line", pts: [[100, 97], [100, 130]] },
    R("R2", 260, 60), txt(260, 25, "G0/1 172.16.2.1", "ft f-if", 10.5), txt(310, 100, "G0/0 .2"), { id: null, t: "line", pts: [[260, 77], [260, 130]] },
    R("R3", 420, 80), txt(420, 45, "RID 3.3.3.3 · Lo0 192.168.10.3/32 · G0/1 172.16.3.1", "ft f-if", 10.5), txt(470, 110, "G0/0 .3"), { id: null, t: "line", pts: [[420, 97], [420, 130]] },
    ridTag("R1", 100, 185, "192.168.10.1"), ridTag("R2", 260, 185, "192.168.1.2"), ridTag("R3", 420, 185, "3.3.3.3"),
    { id: "drl", t: "text", x: 100, y: 205, label: "R1 = DR", tc: "ft f-cmd", fs: 13, extra: true }, { id: "bdrl", t: "text", x: 260, y: 205, label: "R2 = BDR", tc: "ft f-cmd", fs: 13, extra: true }],
  rids: [["R1", "192.168.10.1", "loopback"], ["R2", "192.168.1.2", "highest physical address"], ["R3", "3.3.3.3", "router-id configured"]], dr: "R1", bdr: "R2",
});
const drM = dr({
  id: "dr-mock", at: "p-dr", caption: "Training mock, Figure 5: DR/BDR on 172.1.0.0/24 (five routers)", source: SRC(97), H: 260, for: [["dr-election", "MOCK"]],
  parts: [{ id: "bus", t: "line", pts: [[30, 130], [490, 130]], kind: "plain" }, txt(470, 120, "172.1.0.0/24", "ft f-net", 11.5),
    R("R1", 80, 70), txt(80, 30, "Lo2 200.200.200.1 · Lo1 172.200.200.1", "ft f-if", 10.5), { id: null, t: "line", pts: [[80, 87], [80, 130]] },
    R("R2", 260, 60), txt(260, 22, "G0/0 192.168.1.1 · G0/1 15.0.10.1", "ft f-if", 10.5), { id: null, t: "line", pts: [[260, 77], [260, 130]] },
    R("R3", 440, 70), txt(440, 30, "RID 1.1.1.1 · Lo1 10.1.1.1", "ft f-if", 10.5), { id: null, t: "line", pts: [[440, 87], [440, 130]] },
    R("R4", 340, 195), txt(340, 240, "Lo2 172.16.0.1 · Lo1 20.1.1.1", "ft f-if", 10.5), { id: null, t: "line", pts: [[340, 130], [340, 178]] },
    R("R5", 160, 195), txt(160, 240, "RID 200.200.200.150", "ft f-if", 10.5), { id: null, t: "line", pts: [[160, 130], [160, 178]] },
    ridTag("R1", 80, 108, "200.200.200.1"), ridTag("R2", 315, 108, "192.168.1.1"), ridTag("R3", 440, 108, "1.1.1.1"), ridTag("R4", 410, 195, "172.16.0.1"), ridTag("R5", 70, 195, "200.200.200.150"),
    { id: "drl", t: "text", x: 160, y: 160, label: "DR", tc: "ft f-cmd", fs: 13, extra: true }, { id: "bdrl", t: "text", x: 115, y: 70, label: "BDR", tc: "ft f-cmd", fs: 13, extra: true }],
  rids: [["R1", "200.200.200.1", "highest loopback"], ["R2", "192.168.1.1", "highest physical address"], ["R3", "1.1.1.1", "router-id configured"], ["R4", "172.16.0.1", "highest loopback"], ["R5", "200.200.200.150", "router-id configured"]], dr: "R5", bdr: "R1",
});

// ------------------------------------------------------------------ NAT figures
const natParts = (inside, outside, l1, l2, srvs) => [R("R1", 150, 100), R("R2", 300, 100), inet("inet", 410, 100, 80, 44), { id: "split", t: "line", pts: [[300, 20], [300, 190]], kind: "dash" },
  txt(220, 22, "Inside network", "fsub", 11.5), txt(380, 22, "Outside network", "fsub", 11.5),
  lan("lan1", [136, 92], [40, 50], l1[0], { pc: l1[1], lx: 70, ly: 38 }), lan("lan2", [136, 108], [40, 160], l2[0], { pc: l2[1], lx: 70, ly: 185 }),
  link("n-in", [167, 100], [283, 100], "", { ia: "", ib: inside, side: -1 }), link("n-out", [317, 100], [370, 100], outside.net, { ia: outside.ifc, lx: 345, ly: 132, kind: "serial" }),
  ...srvs.map(([id, x, y, lab], i) => ({ id, t: "group", items: [{ id: null, t: "line", pts: [[450, 100], [x, y]], kind: "plain" }, { id: null, t: "server", x, y, label: lab }] }))];
const natJan = {
  id: "nat-jan25", at: "p-nat", caption: "January 2025 and Fall SEP 2025/2026, Figure 2: PAT on the border router R2", source: SRC(13) + " and p.27", W: 520, H: 210,
  for: [["nat-cfg", "JAN25"], ["nat-troubleshoot", "SEP25"]],
  parts: natParts("S0/0/0", { net: "209.165.200.224/27", ifc: "S0/0/1 .225" }, ["192.168.5.0/24", "192.168.5.10"], ["192.168.16.0/24", "192.168.16.10"], [["swr1", 490, 60, "Swr1 200.0.50.1"], ["swr2", 490, 150, "Swr2 200.0.51.1"]]),
  alt: "Two LANs 192.168.5.0/24 and 192.168.16.0/24 behind R1; R2 is the border router: S0/0/0 is inside, S0/0/1 (.225, 209.165.200.224/27) is outside toward the Internet with servers Swr1 200.0.50.1 and Swr2 200.0.51.1.",
  walk: ["الشبكتين [[@lan1|192.168.5.0/24]] و[[@lan2|192.168.16.0/24]] هي اللي تترجم (ip nat inside source list).", "على R2: [[@n-in|S0/0/0]] هو inside، و[[@n-out|S0/0/1]] هو outside جهة الإنترنت."],
  steps: [[["lan1", "lan2"], "العناوين الداخلية اللي تترجم: الـ ACL تسمح بالشبكتين."], [["n-in", "R2"], "S0/0/0 جهة الداخل: ip nat inside."], [["n-out", "inet"], "S0/0/1 جهة الإنترنت: ip nat outside."], [["swr1", "swr2"], "السيرفرات برّا: عناوينها outside global."]],
  labels: ["Inside: S0/0/0", "Outside: S0/0/1", "ACL permits 192.168.5.0/24 and 192.168.16.0/24"], min: [["n-in", "n-out", "lan1", "lan2"], "اعرف مين inside ومين outside، والباقي أوامر."],
};
const natSum = {
  id: "nat-sum25", at: "p-nat", caption: "Summer 2025, Figure B: dynamic NAT on R2 (one-to-one)", source: SRC(17), W: 520, H: 210, for: [["nat-troubleshoot", "SUM25"]],
  parts: natParts("S0/1/0", { net: "", ifc: "S0/1/1" }, ["192.168.10.0/24", "192.168.10.10"], ["192.168.11.0/24", "192.168.11.10"], [["srv", 490, 100, "Server 209.165.200.254"]]),
  alt: "LANs 192.168.10.0/24 and 192.168.11.0/24 behind R1; R2 S0/1/0 faces the inside and S0/1/1 faces the Internet and the server 209.165.200.254.",
  walk: ["في الإعداد الغلط الاثنين [[@n-in|S0/1/0]] و[[@n-out|S0/1/1]] عليهم ip nat outside. الصح: S0/1/0 يصير inside."],
  steps: [[["n-in"], "S0/1/0 جهة الشبكة الداخلية: لازم ip nat inside (كان outside بالغلط)."], [["n-out"], "S0/1/1 جهة الإنترنت: ip nat outside."]],
  labels: ["S0/1/0 must be ip nat inside"], min: [["n-in", "n-out"], "اكتب: الاثنين outside، والحل ip nat inside على S0/1/0."],
};
const natAddr = {
  id: "nat-addresses-f2122", at: "n-terms", caption: "Fall 2021/2022: the four NAT address types (points 1–4)", source: SRC(70), W: 520, H: 170, for: [["nat-addresses", "F2122"]],
  parts: [{ id: "pc", t: "pc", x: 50, y: 70, label: "PC1 192.168.10.10" }, R("R2", 170, 70), R("ISP", 300, 70), inet("inet", 390, 70, 80, 40), { id: "srv", t: "server", x: 480, y: 70, label: "Web 209.165.201.1" },
    { id: null, t: "line", pts: [[62, 70], [153, 70]], kind: "plain" }, { id: null, t: "line", pts: [[187, 70], [283, 70]], kind: "serial" }, { id: null, t: "line", pts: [[317, 70], [350, 70]], kind: "plain" }, { id: null, t: "line", pts: [[430, 70], [471, 70]], kind: "plain" },
    txt(235, 55, "209.165.200.226", "ft f-net", 11.5),
    { id: "p1", t: "box", x: 70, y: 115, w: 34, h: 26, label: "1", fs: 13 }, { id: "p2", t: "box", x: 215, y: 115, w: 34, h: 26, label: "2", fs: 13 },
    { id: "p3", t: "box", x: 430, y: 115, w: 34, h: 26, label: "3", fs: 13 }, { id: "p4", t: "box", x: 476, y: 115, w: 34, h: 26, label: "4", fs: 13 },
    { id: "a1", t: "text", x: 87, y: 160, label: "inside local", tc: "ft f-cmd", fs: 11, extra: true }, { id: "a2", t: "text", x: 232, y: 160, label: "inside global", tc: "ft f-cmd", fs: 11, extra: true },
    { id: "a3", t: "text", x: 400, y: 160, label: "outside global", tc: "ft f-cmd", fs: 11, extra: true }, { id: "a4", t: "text", x: 490, y: 160, label: "outside local", tc: "ft f-cmd", fs: 11, extra: true }],
  alt: "PC1 192.168.10.10 (1) – R2 – 209.165.200.226 (2) – ISP – Internet – (3) – web server 209.165.201.1 (4).",
  walk: ["[[@p1|1]] عنوان PC1 من الداخل = inside local، و[[@p2|2]] عنوانه بعد الترجمة = inside global.", "[[@p3|3]] و[[@p4|4]] عنوان السيرفر، والمفتاح: 3 outside global و 4 outside local (نفس العنوان)."],
  steps: [[["p1", "a1", "pc"], "1: عنوان PC1 كما نشوفه من الداخل ← inside local."], [["p2", "a2", "R2"], "2: عنوان PC1 بعد NAT كما يشوفه اللي برّا ← inside global."], [["p3", "a3"], "3: عنوان السيرفر من برّا ← outside global."], [["p4", "a4", "srv"], "4: عنوان السيرفر من الداخل ← outside local (نفس الرقم)."]],
  labels: ["1 inside local", "2 inside global", "3 outside global", "4 outside local"], min: [["p1", "p2", "p3", "p4", "a1", "a2", "a3", "a4"], "اكتب الأربع بالترتيب."],
};

// ------------------------------------------------------------------ WAN devices and the enterprise architecture
const wanDev = {
  id: "wan-devices", at: "w-basics", keys: ["wan-devices"], caption: "Generally Enhanced 2019/2020, Figure A: WAN devices", source: SRC(53), W: 520, H: 250,
  parts: [{ id: "lanpcs", t: "group", items: [{ id: null, t: "pc", x: 30, y: 40 }, { id: null, t: "pc", x: 30, y: 80 }, { id: null, t: "pc", x: 30, y: 120 }] },
    { id: "A", t: "box", x: 80, y: 66, w: 66, h: 30, label: "A", fs: 13 }, { id: "aname", t: "text", x: 113, y: 54, label: "access server", tc: "ft f-cmd", fs: 11, extra: true },
    { id: "wan", t: "cloud", x: 170, y: 30, w: 170, h: 100, label: "" }, { id: "C", t: "box", x: 225, y: 66, w: 60, h: 30, label: "C", fs: 13 }, { id: "cname", t: "text", x: 255, y: 112, label: "core routers", tc: "ft f-cmd", fs: 11, extra: true },
    { id: "wsw", t: "box", x: 350, y: 70, w: 60, h: 22, label: "WAN switch", fs: 10.5 }, { id: "csu", t: "box", x: 420, y: 70, w: 50, h: 22, label: "CSU/DSU", fs: 10.5 },
    { id: "B", t: "box", x: 478, y: 66, w: 34, h: 30, label: "B", fs: 13 }, { id: "bname", t: "text", x: 495, y: 54, label: "router", tc: "ft f-cmd", fs: 11, extra: true },
    { id: "pstn", t: "cloud", x: 150, y: 150, w: 90, h: 44, label: "PSTN" }, { id: "bbm", t: "box", x: 150, y: 210, w: 90, h: 26, label: "Broadband modem", fs: 10.5 },
    { id: "cable", t: "cloud", x: 290, y: 150, w: 90, h: 44, label: "Cable network" }, { id: "D", t: "box", x: 320, y: 210, w: 34, h: 26, label: "D", fs: 13 }, { id: "dname", t: "text", x: 400, y: 228, label: "cable modem", tc: "ft f-cmd", fs: 11, extra: true },
    { id: "links", t: "line", segs: [[[42, 80], [80, 80]], [[146, 80], [180, 80]], [[330, 80], [350, 80]], [[410, 81], [420, 81]], [[470, 81], [478, 81]], [[195, 120], [195, 150]], [[195, 194], [195, 210]], [[325, 120], [335, 150]], [[335, 194], [337, 210]]], kind: "plain" }],
  alt: "WAN devices: PCs connect to A (access server) and into the WAN cloud with C (core routers); a WAN switch and CSU/DSU lead to B (router); the PSTN connects through a broadband modem; the cable network connects through D (cable modem).",
  walk: ["[[@A|A]] جنب أجهزة كثيرة تتصل بالـ WAN، فهو access server.", "[[@C|C]] داخل سحابة الـ WAN، فهي core routers. و[[@B|B]] بعد الـ CSU/DSU، فهو router. و[[@D|D]] على [[@cable|شبكة الكيبل]]، فهو cable modem."],
  steps: [[["A", "aname", "lanpcs"], "A: access server (يجمع اتصالات كثيرة)."], [["C", "cname", "wan"], "C: core routers داخل شبكة الـ WAN."], [["B", "bname", "csu", "wsw"], "B: router بعد الـ CSU/DSU."], [["D", "dname", "cable"], "D: cable modem على شبكة الكيبل."]],
  labels: ["A access server", "B router", "C core routers", "D cable modem"], min: [["A", "B", "C", "D", "aname", "bname", "cname", "dname"], "اكتب الحرف والجهاز."],
};
const arch = {
  id: "enterprise-arch", at: "x-design", keys: ["enterprise-arch"], caption: "Training mock: the Cisco Enterprise Architecture (modules 1–6)", source: SRC(96), W: 520, H: 270,
  parts: [{ id: "campus", t: "zone", x: 8, y: 8, w: 150, h: 254, label: "Enterprise campus" }, { id: "edge", t: "zone", x: 168, y: 8, w: 130, h: 254, label: "Enterprise edge" },
    { id: "spe", t: "zone", x: 308, y: 8, w: 96, h: 254, label: "SP edge" }, { id: "remote", t: "zone", x: 412, y: 8, w: 100, h: 254, label: "Remote" },
    { id: "m1", t: "box", x: 20, y: 36, w: 126, h: 40, label: "1 Building access", fs: 11.5 }, { id: "m2", t: "box", x: 20, y: 86, w: 126, h: 40, label: "2 Building distribution", fs: 11 },
    { id: "core", t: "box", x: 20, y: 136, w: 126, h: 36, label: "Campus core", fs: 11.5, tone: "soft" }, { id: "m3", t: "box", x: 20, y: 182, w: 126, h: 46, label: "3 Server farm &\ndata center", fs: 11 },
    { id: "ecom", t: "box", x: 178, y: 36, w: 110, h: 40, label: "E-commerce", fs: 11.5, tone: "soft" }, { id: "m4", t: "box", x: 178, y: 86, w: 110, h: 46, label: "4 Internet\nconnectivity", fs: 11 },
    { id: "m5", t: "box", x: 178, y: 142, w: 110, h: 46, label: "5 Remote\naccess & VPN", fs: 11 }, { id: "m6", t: "box", x: 178, y: 198, w: 110, h: 46, label: "6 WAN\nsite-to-site", fs: 11 },
    { id: "isps", t: "box", x: 318, y: 36, w: 76, h: 100, label: "ISP A\nISP B\nPSTN", fs: 11, tone: "soft" }, { id: "fr", t: "box", x: 318, y: 198, w: 76, h: 46, label: "Frame Relay,\nATM, MAN", fs: 10, tone: "soft" },
    { id: "rem", t: "box", x: 422, y: 36, w: 80, h: 208, label: "Branch\nTeleworker\nData center", fs: 11, tone: "soft" }],
  alt: "Cisco Enterprise Architecture: enterprise campus (1 building access, 2 building distribution, campus core, 3 server farm and data center), enterprise edge (e-commerce, 4 internet connectivity, 5 remote access and VPN, 6 WAN site-to-site), service-provider edge and remote sites.",
  walk: ["داخل الحرم: [[@m1|1]] building access، و[[@m2|2]] building distribution، و[[@m3|3]] server farm.", "في الحافة: [[@m4|4]] internet connectivity، و[[@m5|5]] remote access & VPN، و[[@m6|6]] WAN site-to-site."],
  steps: [[["campus", "m1", "m2", "core", "m3"], "الحرم: 1 access، 2 distribution، core، 3 server farm."], [["edge", "ecom", "m4", "m5", "m6"], "الحافة: 4 internet، 5 VPN، 6 WAN."], [["spe", "isps", "fr", "remote", "rem"], "حافة المزوّد والمواقع البعيدة."]],
  labels: ["1 Building access", "2 Building distribution", "3 Server farm & data center", "4 Internet connectivity", "5 Remote access & VPN", "6 WAN site-to-site"],
  min: [["m1", "m2", "m3", "m4", "m5", "m6"], "اكتب الرقم والاسم لكل وحدة."],
};

export const figures = [sep24, jan25, sum25, sep25, may23, sep22u, may24, jan23, ge1920, aug23, f2122, sep2223a, sep2223b, may26,
  may23acl, may24acl, may24tel, jan23acl, aug23acl, aug23k, f2122acl, sep2223acl, f2122ex, drGe, drF, drS, drM, natJan, natSum, natAddr, wanDev, arch];
export const reviewDrawings = [];
export const figNotes = [
  "Every exam figure is redrawn as an original SVG from the exam compilation; the raw images are in `sources/t216b/_figures/raw/` (local only).",
  "OSPF topologies have a practice mode: the target router, its directly connected networks one by one, the remote networks, then each network command next to its network; the Internet link is marked “don't advertise” when the question says so.",
  "Corrected in the figures: Fall SEP 2025/2026 R3 uses 172.16.5.4/30 (the key wrote 172.16.5.0/30).",
  "The Sep 2022-2023 (part ii) and May 2026 figures carry a ⚠ note where the question wording conflicts with the topology.",
];
