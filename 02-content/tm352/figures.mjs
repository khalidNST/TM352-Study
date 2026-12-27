// 02-content/figures.mjs — the diagrams of the site, redrawn as original SVG (no scans).
// Each figure is drawn from parts. tools/build.mjs turns them into inline SVG, puts them at
// every question in `keys` (::: q), at `::: fig <id>` markers and at essays/exams with fig=<id>,
// and writes 02-content/DIAGRAMS.md.
//
// Part types: box, zone (dashed area), cloud, db (cylinder), actor (person), line, text, group.
// Every part has an id; the SVG element gets id="fig-<figure>-<part>".
// line: pts [[x,y],...] or segs [[[x,y],...],...]; arrow "end" | "start" | "both"; kind mgmt | vm | net | dash | life.
// m: extra words that tie an English answer line to this part (the label is always used).
// Arabic text: [[@part|label]] is a reference to a part of the same figure.

const box = (id, x, y, w, h, label, o = {}) => ({ id, t: "box", x, y, w, h, label, ...o });
const zone = (id, x, y, w, h, label, o = {}) => ({ id, t: "zone", x, y, w, h, label, ...o });
const cloud = (id, x, y, w, h, label, o = {}) => ({ id, t: "cloud", x, y, w, h, label, ...o });
const db = (id, x, y, w, h, label, o = {}) => ({ id, t: "db", x, y, w, h, label, ...o });
const actor = (id, x, y, label, o = {}) => ({ id, t: "actor", x, y, label, ...o });
const line = (id, pts, o = {}) => ({ id, t: "line", pts, ...o });
const segs = (id, s, o = {}) => ({ id, t: "line", segs: s, ...o });
const text = (id, x, y, label, o = {}) => ({ id, t: "text", x, y, label, ...o });
const group = (id, items, o = {}) => ({ id, t: "group", items, ...o });

// A sequence diagram: actors with lifelines, then rows of messages and notes.
function seq({ actors, rows, top = 82, gap = 50 }) {
  const x = Object.fromEntries(actors.map((a) => [a.id, a.x]));
  let y = top;
  const parts = [];
  const placed = rows.map((r) => {
    const h = r.h ?? 34;
    const yy = y;
    y += r.t === "msg" ? gap : Math.max(gap, h + 16);
    return { ...r, y: yy, h };
  });
  const H = y + 4;
  for (const a of actors) {
    parts.push(group(a.id, [box(null, a.x - 85, 10, 170, 48, a.label, { tone: "act" }), line(null, [[a.x, 58], [a.x, H - 8]], { kind: "life" })], { m: a.m }));
  }
  for (const r of placed) {
    if (r.t === "msg") parts.push(line(r.id, [[x[r.from], r.y], [x[r.to], r.y]], { arrow: "end", label: r.label, ly: r.y - 9, m: r.m }));
    else {
      const w = r.w ?? (r.span ? 400 : 220);
      const cx = r.span ? (actors[0].x + actors.at(-1).x) / 2 : x[r.at];
      parts.push(box(r.id, cx - w / 2, r.y - 17, w, r.h, r.label, { tone: "note", m: r.m }));
    }
  }
  return { parts, H };
}

const basicSeq = seq({
  actors: [{ id: "client", x: 120, label: "Client\n(browser)" }, { id: "server", x: 400, label: "Web server" }],
  rows: [
    { t: "msg", id: "req", from: "client", to: "server", label: "1  GET restricted URI", m: ["requests the restricted", "restricted uri"] },
    { t: "msg", id: "r401", from: "server", to: "client", label: "2  401 Unauthorized", m: ["401"] },
    { t: "note", id: "enter", at: "client", label: "3  User enters\nusername + password", h: 44, m: ["user enters"] },
    { t: "msg", id: "resend", from: "client", to: "server", label: "4  GET + Authorization: Basic (Base64)", m: ["resends", "base64"] },
    { t: "note", id: "check", at: "server", label: "5  Server checks\nthe credentials", h: 44, m: ["checks them"] },
    { t: "msg", id: "result", from: "server", to: "client", label: "5  Access granted (or 401 again)", m: ["access granted"] },
  ],
});

const digestSeq = seq({
  actors: [{ id: "client", x: 120, label: "Client\n(browser)" }, { id: "server", x: 400, label: "Web server" }],
  rows: [
    { t: "msg", id: "req", from: "client", to: "server", label: "1  Request restricted resource", m: ["requests a restricted"] },
    { t: "msg", id: "nonce", from: "server", to: "client", label: "2  Unauthorised + nonce", m: ["nonce"] },
    { t: "note", id: "hash", at: "client", label: "3  MD5 hash of username,\npassword, nonce, URI", h: 44, m: ["md5"] },
    { t: "msg", id: "send", from: "client", to: "server", label: "4  Username + MD5 hash (no password)", m: ["user name"] },
    { t: "note", id: "compare", at: "server", label: "5  Same hash with stored\npassword + nonce; compare", h: 44, m: ["computes the same hash", "compares"] },
    { t: "msg", id: "result", from: "server", to: "client", label: "6  Match: granted · no match: denied", m: ["match"] },
  ],
});

const caSeq = seq({
  actors: [{ id: "owner", x: 120, label: "Web server\n(the company)" }, { id: "ca", x: 400, label: "Certificate\nAuthority (CA)", m: ["ca"] }],
  rows: [
    { t: "note", id: "keys", at: "owner", label: "1  Generate key pair\n(private + public)", h: 44, m: ["key pair"] },
    { t: "note", id: "csr", at: "owner", label: "2  Create CSR (public key\n+ company/domain details)", h: 44, m: ["csr"] },
    { t: "msg", id: "submit", from: "owner", to: "ca", label: "3  Submit the CSR", m: ["submit"] },
    { t: "note", id: "verify", at: "ca", label: "4  Verify identity\nand domain", h: 44, m: ["verifies"] },
    { t: "note", id: "sign", at: "ca", label: "5  Sign with the CA's\nprivate key", h: 44, m: ["signs"] },
    { t: "msg", id: "issue", from: "ca", to: "owner", label: "5  Signed certificate", m: ["issues"] },
    { t: "note", id: "install", at: "owner", label: "6  Install it on the server,\nenable HTTPS", h: 44, m: ["install", "https"] },
  ],
});

const dhSeq = seq({
  actors: [{ id: "sender", x: 120, label: "Sender\nsecret = 3", m: ["sender"] }, { id: "receiver", x: 400, label: "Receiver\nsecret = 5", m: ["receiver"] }],
  rows: [
    { t: "note", id: "shared", span: true, label: "Both agree on the shared value 2 (public)", m: ["shared value", "x = 2"] },
    { t: "msg", id: "pubA", from: "sender", to: "receiver", label: "A = 2^3 = 8", m: ["A = 2^3"] },
    { t: "msg", id: "pubB", from: "receiver", to: "sender", label: "B = 2^5 = 32", m: ["B = 2^5"] },
    { t: "note", id: "key", span: true, label: "Sender: 32^3 = 32768 · Receiver: 8^5 = 32768\nthe same key K (K never travels)", h: 44, m: ["same key k", "diffie"] },
    { t: "note", id: "enc", at: "sender", label: "c = (p + K) mod 144697", m: ["c = (p"] },
    { t: "msg", id: "cipher", from: "sender", to: "receiver", label: "Ciphertext c" },
    { t: "note", id: "dec", at: "receiver", label: "p = (c − K) mod 144697", m: ["p = (c", "144697"] },
  ],
});

export const figures = [
  // ------------------------------------------------------------------ design
  {
    id: "openstack", at: "d-openstack", keys: ["essay-openstack-nodes", "essay-openstack-arch"],
    caption: "OpenStack cloud architecture (the myshop.co.uk example)",
    alt: "OpenStack cloud: a controller node and a network node connected to the internet through a firewall and router; three compute nodes running VM1 Web, VM2 Web and VM3 Database; an images store and block storage; a management network and a VM traffic network; local and global DNS and NTP servers and the user outside.",
    source: "Block 2 Part 2 slides p.9 (and the expanded view p.10); 2-2 slides p.12-p.14",
    terms: ["Nova (compute)", "Neutron (networking)", "Glance (images)", "Swift and Cinder (storage)", "Horizon dashboard"],
    W: 520, H: 724,
    parts: [
      actor("user", 40, 14, "User"),
      cloud("internet", 185, 14, 150, 72, "Internet"),
      box("gntp", 10, 104, 128, 46, "Global NTP\nserver", { tone: "ext" }),
      box("gdns", 382, 104, 128, 46, "Global DNS\nserver", { tone: "ext" }),
      segs("links", [[[62, 44], [190, 48]], [[110, 104], [205, 74]], [[410, 104], [318, 74]], [[40, 14], [40, 4], [446, 4], [446, 104]]], { kindBy: [null, null, null, "dash"] }),
      line("edge", [[10, 172], [510, 172]], { kind: "dash" }),
      box("router", 200, 186, 120, 34, "Router"),
      box("firewall", 200, 240, 120, 34, "Firewall"),
      segs("lan", [[[260, 86], [260, 186]], [[260, 220], [260, 240]], [[260, 274], [260, 300]], [[74, 300], [446, 300]], [[74, 300], [74, 316]], [[446, 300], [446, 316]], [[175, 300], [175, 392]], [[355, 300], [355, 392]]], { kind: "net", m: ["internet", "two networks"] }),
      box("ldns", 10, 316, 128, 46, "Local DNS\nserver", { tone: "ext" }),
      box("lntp", 382, 316, 128, 46, "Local NTP\nserver", { tone: "ext" }),
      zone("cloud", 16, 378, 488, 296, "OpenStack cloud", { lpos: "br" }),
      box("controller", 110, 392, 130, 40, "Controller node", { hot: true, m: ["controller"] }),
      box("network", 290, 392, 130, 40, "Network node", { hot: true, m: ["network node", "ip address", "routing"] }),
      segs("mgmt", [[[175, 432], [175, 450]], [[112, 450], [310, 450]], [[310, 432], [310, 450]], [[112, 450], [112, 596]], [[94, 517], [112, 517]], [[112, 596], [425, 596]], [[185, 574], [185, 596]], [[305, 574], [305, 596]], [[425, 574], [425, 596]], [[265, 596], [265, 612]]], { kind: "mgmt", m: ["management", "two networks"] }),
      segs("vmnet", [[[400, 432], [400, 482]], [[185, 482], [425, 482]], [[185, 482], [185, 496]], [[305, 482], [305, 496]], [[425, 482], [425, 496]]], { kind: "vm", m: ["vm traffic", "two networks"] }),
      group("compute", [
        box(null, 130, 496, 110, 78, "Compute node", { ly: 514 }), box(null, 144, 526, 82, 38, "VM1\nWeb", { tone: "vm" }),
        box(null, 250, 496, 110, 78, "Compute node", { ly: 514 }), box(null, 264, 526, 82, 38, "VM2\nWeb", { tone: "vm" }),
        box(null, 370, 496, 110, 78, "Compute node", { ly: 514 }), box(null, 384, 526, 82, 38, "VM3\nDatabase", { tone: "vm" }),
      ], { m: ["compute", "hosts the vms"] }),
      db("images", 26, 490, 68, 56, "Images", { m: ["image"] }),
      db("storage", 222, 612, 86, 52, "Storage", { m: ["storage"] }),
    ],
    legend: { x: 24, y: 700, items: [["mgmt", "Management"], ["vm", "VM traffic"], ["net", "Internet"]] },
    walk: [
      "الـ [[@controller|Controller node]] هو المدير: فيه الخدمات الأساسية والـ APIs والـ dashboard، ومنه تطلع أوامر تشغيل الـ VMs.",
      "الـ [[@network|Network node]] يدير الشبكة: يعطي كل VM عنوان IP، ويوجّه الحركة بين الـ VMs وبينها وبين الإنترنت.",
      "الـ [[@compute|Compute nodes]] هي الأجهزة اللي تشغّل الـ VMs (مثال الكتاب: VM1 و VM2 للويب و VM3 لقاعدة البيانات). لما يبي الـ Controller يشغّل VM، الـ compute node يحمّل الصورة من [[@images|Images]] ويعطي الـ VM تخزين مؤقت (ephemeral).",
      "[[@storage|Storage]] هو التخزين الدائم اللي تستخدمه الـ VMs.",
      "فيه شبكتين داخل السحابة: [[@mgmt|Management]] تربط كل العقد ببعض للإدارة، و[[@vmnet|VM traffic]] تربط الـ compute nodes بالـ Network node. والخط البرتقالي في الكتاب هو [[@lan|Internet]] اللي يدخل من [[@router|Router]] و[[@firewall|Firewall]].",
      "برّا السحابة: [[@ldns|Local DNS]] و[[@lntp|Local NTP]] داخل الشبكة، و[[@gdns|Global DNS]] و[[@gntp|Global NTP]] على [[@internet|الإنترنت]]، و[[@user|المستخدم]] يوصل من الإنترنت.",
    ],
    steps: [
      [["cloud", "controller"], "ارسم مستطيل كبير اسمه OpenStack cloud، وداخله فوق مربع Controller node. هو أهم عقدة لأنه يدير الباقي."],
      [["network"], "جنبه مربع Network node. السؤال يطلب دوره، فاكتب اسمه واضح."],
      [["compute"], "تحتهم ثلاث مربعات Compute node، وداخل كل واحد VM صغير. الكتاب: VM1 Web و VM2 Web و VM3 Database."],
      [["vmnet"], "خط VM traffic من الـ Network node لكل compute node. ارسمه متقطع عشان يتميّز."],
      [["images", "storage"], "أسطوانة Images على اليسار (منها تنحمّل صور الـ VMs)، وأسطوانة Storage تحت."],
      [["mgmt"], "خط Management يربط الـ Controller والـ Network والـ compute nodes والـ Images والـ Storage."],
      [["lan", "router", "firewall", "internet"], "فوق السحابة: Firewall ثم Router ثم Internet، وخط الإنترنت ينزل للـ Controller والـ Network node."],
      [["ldns", "lntp", "gdns", "gntp", "user", "links", "edge"], "لو عندك وقت: Local DNS و Local NTP جنب الـ firewall، و Global DNS و Global NTP والمستخدم عند الإنترنت."],
      [["key"], "آخر شي مفتاح الخطوط: Management و VM traffic و Internet. المصحح يبي يشوف الشبكتين مميزتين."],
    ],
    labels: ["Controller node", "Network node", "Compute node (×3) with VMs", "Images", "Storage", "Management network", "VM traffic network", "Internet (router + firewall)"],
    min: [["cloud", "controller", "network", "compute", "images", "storage", "mgmt", "vmnet", "internet", "lan"], "الحد الأدنى: Controller و Network و compute nodes و Images و Storage، والشبكتين (Management و VM traffic)، وخط للإنترنت. هذا اللي يطلبه مفتاح الإجابة."],
  },
  {
    id: "dmz", at: "d-infra", keys: ["essay-dmz"],
    caption: "The demilitarised zone (DMZ) between two firewalls",
    alt: "The internet connects to an exterior firewall; behind it the DMZ holds the web server and the email server; an interior firewall separates the DMZ from the intranet with the database, print and file servers.",
    source: "Block 2 Part 2 slides p.6 (2-2 slides p.8-p.9)",
    W: 520, H: 470,
    parts: [
      cloud("internet", 185, 8, 150, 66, "Internet"),
      box("extfw", 170, 98, 180, 38, "Exterior firewall", { hot: true, m: ["exterior"] }),
      zone("dmzone", 20, 160, 480, 112, "Demilitarised zone (DMZ)", { hot: true, m: ["dmz", "between two firewalls", "network area"] }),
      box("web", 70, 196, 150, 50, "Web server", { m: ["web server", "public services"] }),
      box("mail", 300, 196, 150, 50, "Email server", { m: ["public services"] }),
      segs("links", [[[260, 74], [260, 98]], [[260, 136], [260, 300]], [[145, 180], [375, 180]], [[145, 180], [145, 196]], [[375, 180], [375, 196]], [[260, 338], [260, 372]], [[110, 372], [410, 372]], [[110, 372], [110, 384]], [[260, 372], [260, 384]], [[410, 372], [410, 384]]]),
      box("intfw", 170, 300, 180, 38, "Interior firewall", { hot: true, m: ["interior"] }),
      zone("intranet", 20, 356, 480, 104, "Intranet", { lpos: "br", m: ["intranet"] }),
      box("dbs", 40, 384, 140, 50, "Database\nserver"),
      box("print", 190, 384, 140, 50, "Print server"),
      box("file", 340, 384, 140, 50, "File server"),
    ],
    walk: [
      "الـ [[@extfw|Exterior firewall]] يحمي الشبكة كلها من [[@internet|الإنترنت]].",
      "المنطقة اللي بين الجدارين هي [[@dmzone|الـ DMZ]]، وفيها الخدمات اللي لازم الناس توصل لها من برّا: [[@web|Web server]] و[[@mail|Email server]].",
      "الـ [[@intfw|Interior firewall]] يحمي [[@intranet|الـ intranet]]، يعني الأجهزة الداخلية مثل [[@dbs|Database server]] و[[@print|Print server]] و[[@file|File server]]. فلو انخترق سيرفر الويب، باقي جدار ثاني قبل البيانات.",
    ],
    steps: [
      [["internet"], "ابدأ من فوق: سحابة Internet."],
      [["extfw"], "تحتها أول جدار: Exterior firewall. يحمي الشبكة كلها."],
      [["dmzone", "web", "mail"], "تحته منطقة مكتوب عليها DMZ، وداخلها السيرفرات العامة: Web server و Email server."],
      [["intfw"], "تحت الـ DMZ الجدار الثاني: Interior firewall."],
      [["intranet", "dbs", "print", "file"], "آخر شي الـ Intranet وفيه Database server و Print server و File server."],
      [["links"], "اربط كل شي بخطوط من فوق لتحت: الإنترنت ← الجدار الخارجي ← الـ DMZ ← الجدار الداخلي ← الـ intranet."],
    ],
    labels: ["Internet", "Exterior firewall", "DMZ", "Web server (public service)", "Interior firewall", "Intranet / database"],
    min: [["internet", "extfw", "dmzone", "web", "intfw", "intranet", "dbs", "links"], "الحد الأدنى: جدارين، والـ DMZ بينهم وفيها Web server، وتحت الـ intranet مع قاعدة البيانات. والرسم لحاله ياخذ درجتين من خمس، فاكتب الشرح معه."],
  },
  {
    id: "infra", at: "d-infra", keys: ["essay-infra-design"],
    caption: "Traditional infrastructure design (myshop.co.uk) with the DMZ marked",
    alt: "The user reaches the internet; global NTP and DNS servers sit on the internet. Inside: router/NAT, exterior firewall, local DNS and NTP servers, a load balancer and three web servers in the DMZ, an interior firewall and the database with its storage in the intranet.",
    source: "Block 2 Part 2 slides p.2 (2-2 slides p.4); DMZ and intranet labels from p.6",
    W: 520, H: 760,
    parts: [
      actor("user", 40, 14, "User"),
      cloud("internet", 185, 14, 150, 72, "Internet"),
      box("gntp", 10, 104, 128, 46, "Global NTP\nserver", { tone: "ext" }),
      box("gdns", 382, 104, 128, 46, "Global DNS\nserver", { tone: "ext" }),
      segs("outer", [[[62, 44], [190, 48]], [[110, 104], [205, 74]], [[410, 104], [318, 74]], [[40, 14], [40, 4], [446, 4], [446, 104]], [[10, 172], [510, 172]]], { kindBy: [null, null, null, "dash", "dash"] }),
      box("router", 190, 186, 140, 34, "Router / NAT"),
      box("extfw", 180, 240, 160, 34, "Exterior firewall", { hot: true, m: ["exterior firewall", "firewall"] }),
      box("ldns", 10, 310, 128, 46, "Local DNS\nserver", { hot: true, m: ["dns"] }),
      box("lntp", 382, 310, 128, 46, "Local NTP\nserver", { tone: "ext" }),
      zone("dmzone", 20, 376, 480, 186, "DMZ", { hot: true, m: ["dmz"] }),
      box("lb", 195, 396, 130, 40, "Load balancer"),
      group("web", [box(null, 40, 486, 130, 48, "Web server"), box(null, 195, 486, 130, 48, "Web server"), box(null, 350, 486, 130, 48, "Web server")], { m: ["web servers"] }),
      box("intfw", 180, 590, 160, 34, "Interior firewall", { hot: true, m: ["interior firewall"] }),
      zone("intranet", 20, 640, 480, 104, "Intranet", { lpos: "br", m: ["intranet"] }),
      box("dbs", 130, 666, 120, 46, "Database", { m: ["database"] }),
      db("dbdisk", 300, 660, 80, 56, "Data"),
      segs("links", [[[260, 86], [260, 186]], [[260, 220], [260, 240]], [[260, 274], [260, 396]], [[74, 300], [446, 300]], [[74, 300], [74, 310]], [[446, 300], [446, 310]], [[260, 436], [260, 462]], [[105, 462], [415, 462]], [[105, 462], [105, 486]], [[415, 462], [415, 486]], [[260, 462], [260, 486]], [[105, 534], [105, 548]], [[260, 534], [260, 548]], [[415, 534], [415, 548]], [[105, 548], [415, 548]], [[260, 548], [260, 590]], [[260, 624], [260, 650], [190, 650], [190, 666]], [[250, 689], [300, 689]]], { m: ["connection"] }),
    ],
    walk: [
      "الطلب يدخل من [[@internet|الإنترنت]] إلى [[@router|Router / NAT]]، وبعده [[@extfw|Exterior firewall]].",
      "[[@ldns|Local DNS server]] (والسؤال يطلبه بالاسم) و[[@lntp|Local NTP]] متصلين بنفس الخط بعد الجدار.",
      "داخل [[@dmzone|الـ DMZ]]: [[@lb|Load balancer]] يوزّع الطلبات على [[@web|Web servers]].",
      "بعدها [[@intfw|Interior firewall]]، ووراه [[@intranet|الـ intranet]] فيه [[@dbs|Database]] مع [[@dbdisk|التخزين]].",
      "و[[@links|الخطوط]] نفسها عليها ربع الدرجة تقريباً: لا تنسى توصل كل مكوّن.",
    ],
    steps: [
      [["internet", "router"], "فوق: Internet، وتحته Router / NAT."],
      [["extfw"], "بعده Exterior firewall."],
      [["ldns", "lntp"], "خط أفقي بعد الجدار، عليه Local DNS server (مطلوب في السؤال) و Local NTP server."],
      [["dmzone", "lb", "web"], "منطقة DMZ: فيها Load balancer وتحته ثلاث Web servers."],
      [["intfw"], "تحت الـ DMZ: Interior firewall."],
      [["intranet", "dbs", "dbdisk"], "آخر شي Intranet فيه Database ومعه التخزين."],
      [["links"], "ارسم كل الخطوط بين المكونات. ربع الدرجة على التوصيلات."],
      [["user", "gntp", "gdns", "outer"], "إضافة من الكتاب: المستخدم و Global DNS و Global NTP على الإنترنت."],
    ],
    labels: ["Internet", "Router / NAT", "Exterior firewall", "Local DNS server", "DMZ with load balancer + web servers", "Interior firewall", "Intranet with database", "All connections drawn"],
    min: [["internet", "router", "extfw", "ldns", "dmzone", "lb", "web", "intfw", "intranet", "dbs", "links"], "الحد الأدنى: Internet ← Router ← Exterior firewall ← DMZ (load balancer + web servers) ← Interior firewall ← Intranet مع Database، و Local DNS على الخط، وكل الخطوط مرسومة."],
  },
  {
    id: "aws", at: "d-aws", keys: ["essay-aws-openstack"],
    caption: "The AWS architecture: Route 53, CloudFront, S3 and a VPC across two availability zones",
    alt: "Internet to Amazon Route 53 to Amazon CloudFront. CloudFront also reads from Amazon S3. Inside the region, a VPC holds an elastic load balancer (ELB) and two availability zones, each with an Amazon EC2 web server in an auto-scaling group, an Amazon RDS master in zone A and an RDS standby in zone B.",
    source: "Block 2 Part 2 slides p.18-p.29 (the same figure on every AWS slide)",
    W: 520, H: 600,
    parts: [
      cloud("internet", 190, 6, 140, 62, "Internet"),
      box("r53", 195, 84, 130, 44, "Amazon\nRoute 53", { hot: true, m: ["route 53", "dns", "networking"] }),
      box("cf", 195, 144, 130, 44, "Amazon\nCloudFront", { hot: true, m: ["cloudfront"] }),
      zone("region", 10, 206, 500, 386, "Region", { lpos: "br" }),
      box("s3", 392, 236, 104, 40, "Amazon S3", { hot: true, m: ["s3", "storage"] }),
      zone("vpc", 22, 222, 356, 352, "VPC", { lpos: "bl", m: ["vpc"] }),
      box("elb", 222, 240, 76, 32, "ELB", { r: 16, m: ["elb", "load balanc"] }),
      zone("aza", 34, 290, 162, 244, "Availability zone A", { lpos: "b" }),
      zone("azb", 204, 290, 162, 244, "Availability zone B", { lpos: "b" }),
      zone("asg", 44, 316, 312, 80, "", { tone: "soft" }),
      text("asgl", 200, 346, "Auto-scaling\nweb servers", { small: true }),
      box("ec2a", 54, 330, 98, 50, "Amazon\nEC2", { hot: true, m: ["ec2", "computing"] }),
      box("ec2b", 248, 330, 98, 50, "Amazon\nEC2"),
      box("rdsm", 54, 444, 98, 50, "Amazon RDS\nmaster", { m: ["rds"] }),
      box("rdss", 248, 444, 98, 50, "Amazon RDS\nstandby"),
      segs("links", [[[260, 68], [260, 84]], [[260, 128], [260, 144]], [[260, 188], [260, 240]], [[325, 166], [444, 166], [444, 236]], [[222, 256], [103, 256], [103, 330]], [[298, 256], [297, 256], [297, 330]], [[103, 380], [103, 444]], [[297, 380], [297, 414], [103, 414]]]),
      line("sync", [[152, 469], [248, 469]], { arrow: "end" }),
    ],
    walk: [
      "الطلب يدخل من [[@internet|الإنترنت]] إلى [[@r53|Route 53]]، وهي خدمة DNS حق Amazon (تقابل Neutron في الشبكات عند OpenStack حسب الجواب).",
      "[[@cf|CloudFront]] يوصل المحتوى من طرف شبكة AWS، والمحتوى الثابت ينخزن في [[@s3|S3]] (يقابل Swift و Cinder في التخزين).",
      "كل الحل داخل [[@vpc|VPC]] في [[@region|Region]]. الـ [[@elb|ELB]] يوزّع الطلبات على [[@ec2a|EC2]] (يقابل Nova في الحوسبة) في منطقتين: [[@aza|Zone A]] و[[@azb|Zone B]]، وعددها يزيد وينقص تلقائياً ([[@asg|auto scaling]]).",
      "قاعدة البيانات [[@rdsm|RDS master]]، ونسخة منها [[@rdss|standby]] في المنطقة الثانية تتحدّث معها ([[@sync|السهم]])، فلو طاحت منطقة تكمّل الثانية.",
    ],
    steps: [
      [["internet", "r53"], "فوق: Internet، وتحته Amazon Route 53 (الـ DNS)."],
      [["cf", "s3"], "بعده CloudFront، وجنبه Amazon S3 للمحتوى الثابت."],
      [["region", "vpc"], "مستطيل Region، وداخله مستطيل VPC."],
      [["elb"], "داخل الـ VPC فوق: ELB."],
      [["aza", "azb"], "منطقتين جنب بعض: Availability zone A و B."],
      [["asg", "asgl", "ec2a", "ec2b"], "في كل منطقة EC2 web server، وحولهم إطار auto-scaling."],
      [["rdsm", "rdss", "sync"], "تحت: RDS master في A، و RDS standby في B، وسهم من الـ master للـ standby."],
      [["links"], "اربط: Route 53 ← CloudFront ← ELB ← EC2 ← RDS، و CloudFront ← S3."],
    ],
    labels: ["Route 53 (DNS)", "CloudFront", "S3", "VPC inside a Region", "ELB", "EC2 in two availability zones", "RDS master + standby"],
    min: [["internet", "r53", "cf", "s3", "vpc", "elb", "ec2a", "ec2b", "rdsm", "links"], "الحد الأدنى للمقارنة: EC2 للحوسبة، و Route 53 للشبكة، و S3 للتخزين، داخل VPC مع ELB. والسؤال نفسه مقارنة كتابية، فالرسم يدعم الجدول بس."],
  },
  // ------------------------------------------------------------------ models
  {
    id: "vm-containers", at: "c-containers", keys: ["essay-vm-containers"],
    caption: "Virtual machines vs containers (layered model)",
    alt: "Left: VM model. Each VM image holds an app, its Bin/Libs and its own guest OS, above a hypervisor, host OS and server. Right: container model. Containers hold apps; the two App A containers share one Bin/Libs; a container manager runs on the host OS and server, with no guest OS.",
    source: "Block 2 Part 1 slides p.32 (Figure 11; 2-1 slides p.31)",
    W: 520, H: 300,
    parts: [
      zone("vmimg", 32, 8, 222, 142, "", { tone: "soft" }),
      text("vmimgl", 18, 80, "VM image", { rot: true, small: true }),
      group("vmapps", [box(null, 40, 16, 66, 56, "App A", { tone: "app" }), box(null, 112, 16, 66, 56, "App A", { tone: "app" }), box(null, 184, 16, 66, 56, "App B", { tone: "app" })], { m: ["app"] }),
      group("vmlibs", [box(null, 40, 78, 66, 30, "Bin/Libs", { tone: "app", fs: 12 }), box(null, 112, 78, 66, 30, "Bin/Libs", { tone: "app", fs: 12 }), box(null, 184, 78, 66, 30, "Bin/Libs", { tone: "app", fs: 12 })]),
      group("guest", [box(null, 40, 114, 66, 30, "Guest OS", { tone: "os", fs: 12 }), box(null, 112, 114, 66, 30, "Guest OS", { tone: "os", fs: 12 }), box(null, 184, 114, 66, 30, "Guest OS", { tone: "os", fs: 12 })], { hot: true, m: ["guest os"] }),
      box("hyp", 10, 158, 244, 32, "Hypervisor", { m: ["vm"] }),
      box("vhost", 10, 196, 244, 32, "Host OS", { tone: "os" }),
      box("vserver", 10, 234, 244, 32, "Server", { tone: "hw" }),
      text("vml", 132, 290, "Virtual machines", { strong: true }),
      line("sep", [[262, 6], [262, 280]], { kind: "dash" }),
      zone("cimg", 270, 44, 222, 106, "", { tone: "soft" }),
      text("cimgl", 504, 98, "Container image", { rot: true, small: true }),
      group("capps", [box(null, 276, 52, 66, 56, "App A", { tone: "app" }), box(null, 348, 52, 66, 56, "App A", { tone: "app" }), box(null, 420, 52, 66, 56, "App B", { tone: "app" })]),
      group("clibs", [box(null, 276, 114, 138, 30, "Bin/Libs (shared)", { tone: "app", fs: 12 }), box(null, 420, 114, 66, 30, "Bin/Libs", { tone: "app", fs: 12 })], { hot: true, m: ["share bin/libs", "bin/libs"] }),
      box("cmgr", 270, 158, 240, 32, "Container manager", { hot: true, m: ["container"] }),
      box("chost", 270, 196, 240, 32, "Host OS", { tone: "os", m: ["host os"] }),
      box("cserver", 270, 234, 240, 32, "Server", { tone: "hw" }),
      text("cl", 390, 290, "Containers", { strong: true }),
    ],
    walk: [
      "في الـ VMs كل تطبيق معه [[@guest|Guest OS]] خاص فيه، حتى لو تطبيقين نفس الشي (App A مرتين). وتحتهم [[@hyp|Hypervisor]] ثم [[@vhost|Host OS]] ثم [[@vserver|Server]].",
      "في الحاويات ما فيه guest OS: [[@cmgr|Container manager]] يشتغل على [[@chost|Host OS]] نفسه.",
      "والحاويتين اللي يشغلون نفس التطبيق (App A) يتشاركون [[@clibs|Bin/Libs]] وحدة، فالحاوية أخف وأسرع.",
    ],
    steps: [
      [["vserver", "vhost", "cserver", "chost"], "ارسم عمودين. تحت كل عمود Server وفوقه Host OS."],
      [["hyp", "cmgr", "sep"], "فوق Host OS: Hypervisor على اليسار، و Container manager على اليمين."],
      [["guest"], "يسار فقط: Guest OS لكل VM. هذي أهم نقطة في الفرق."],
      [["vmlibs", "vmapps", "vmimg", "vmimgl"], "فوقها Bin/Libs ثم التطبيق: App A و App A و App B."],
      [["clibs", "capps", "cimg", "cimgl"], "يمين: التطبيقات على Bin/Libs مباشرة، والتطبيقين المتشابهين على Bin/Libs مشتركة."],
      [["vml", "cl"], "اكتب تحت كل عمود اسمه: Virtual machines و Containers."],
    ],
    labels: ["Server + Host OS (both)", "Hypervisor (VMs)", "Guest OS per VM", "Container manager", "No guest OS for containers", "Shared Bin/Libs for the same app"],
    min: [["vserver", "vhost", "hyp", "guest", "vmapps", "cserver", "chost", "cmgr", "clibs", "capps", "sep"], "الحد الأدنى: عمودين، يسار فيه Guest OS لكل VM فوق Hypervisor، ويمين بدون Guest OS مع Bin/Libs مشتركة فوق Container manager."],
  },
  {
    id: "nist", at: "c-service", keys: ["essay-service-models"],
    caption: "The NIST service model: three services over one physical layer",
    alt: "The abstraction layer holds Applications (SaaS), inside it Software (PaaS), inside it Infrastructure (IaaS). Under a dashed line, the physical layer: server, storage and network.",
    source: "Block 2 Part 1 slides p.14 (Service models of the cloud)",
    W: 520, H: 250,
    parts: [
      text("abs", 70, 78, "Abstraction\nlayer", { strong: true }),
      text("phys", 70, 198, "Physical\nlayer", { strong: true }),
      line("sep", [[10, 150], [510, 150]], { kind: "dash" }),
      box("saas", 150, 12, 356, 132, "Applications (SaaS)", { tone: "app", ly: 32, m: ["saas"] }),
      box("paas", 192, 48, 314, 96, "Software (PaaS)", { tone: "os", ly: 68, m: ["paas"] }),
      box("iaas", 234, 86, 272, 52, "Infrastructure (IaaS)", { tone: "hw", m: ["iaas"] }),
      box("hw", 150, 160, 356, 74, "Server, storage & network", { m: ["physical"] }),
    ],
    walk: [
      "الـ NIST فيه طبقتين بس: [[@abs|Abstraction layer]] فوق و[[@phys|Physical layer]] تحت الخط المتقطع.",
      "داخل الطبقة العليا ثلاث خدمات فوق بعض: [[@saas|SaaS]] تطبيق جاهز (Gmail)، و[[@paas|PaaS]] منصة تبني عليها تطبيقك (Google App Engine)، و[[@iaas|IaaS]] سيرفرات وتخزين وشبكات (Amazon EC2).",
      "وتحت الخط [[@hw|Server, storage & network]] وهي الأجهزة الفعلية.",
    ],
    steps: [
      [["sep", "abs", "phys"], "خط متقطع في النص. فوقه اكتب Abstraction layer، وتحته Physical layer."],
      [["hw"], "تحت الخط مستطيل: Server, storage & network."],
      [["saas"], "فوق الخط مستطيل كبير: Applications (SaaS)."],
      [["paas"], "داخله أصغر: Software (PaaS)."],
      [["iaas"], "وداخله الأصغر: Infrastructure (IaaS)، فوق الأجهزة مباشرة."],
    ],
    labels: ["Abstraction layer", "Applications (SaaS)", "Software (PaaS)", "Infrastructure (IaaS)", "Physical layer: server, storage & network"],
    min: [["sep", "abs", "phys", "hw", "saas", "paas", "iaas"], "الرسم صغير أصلاً: الثلاث خدمات فوق الخط، والأجهزة تحته. ومع كل خدمة مثال: Gmail و Google App Engine و Amazon EC2."],
  },
  {
    id: "saas", at: "c-service", keys: [],
    caption: "SaaS layers, from the tenants down to the hardware",
    alt: "Three tenants share one application. Each tenant has its own app data. Under them: one middleware, one operating system and one hardware layer, all run by the provider.",
    source: "Block 2 Part 1 slides p.11 (SaaS)",
    W: 520, H: 320,
    parts: [
      group("tenants", [box(null, 20, 10, 140, 40, "Tenant"), box(null, 190, 10, 140, 40, "Tenant"), box(null, 360, 10, 140, 40, "Tenant")], { m: ["tenant"] }),
      segs("links", [[[90, 50], [90, 96]], [[260, 50], [260, 96]], [[430, 50], [430, 96]]]),
      zone("prov", 10, 80, 500, 230, "", { tone: "soft" }),
      box("app", 30, 96, 460, 34, "Application (shared)", { tone: "app", hot: true, m: ["application"] }),
      group("data", [box(null, 30, 138, 146, 34, "App Data", { tone: "app" }), box(null, 187, 138, 146, 34, "App Data", { tone: "app" }), box(null, 344, 138, 146, 34, "App Data", { tone: "app" })], { hot: true, m: ["app data"] }),
      box("mw", 30, 180, 460, 34, "Middleware", { tone: "os" }),
      box("os", 30, 222, 460, 34, "Operating System", { tone: "os" }),
      box("hw", 30, 264, 460, 34, "Hardware", { tone: "hw" }),
    ],
    walk: [
      "في SaaS كل [[@tenants|Tenant]] (عميل) يستخدم نفس [[@app|التطبيق]] الوحيد، مثل Gmail.",
      "اللي يخص كل عميل هو [[@data|App Data]] حقه بس.",
      "وكل اللي تحت ([[@mw|Middleware]] و[[@os|Operating System]] و[[@hw|Hardware]]) مشترك ويديره المزوّد، والعميل ما يدير شي.",
    ],
    steps: [
      [["tenants"], "فوق: ثلاث مربعات Tenant."],
      [["app", "links", "prov"], "تحتهم مستطيل واحد عريض: Application، وكل tenant ينزل له خط."],
      [["data"], "تحته ثلاث App Data، وحدة لكل tenant."],
      [["mw", "os", "hw"], "وتحت: Middleware ثم Operating System ثم Hardware، كل وحدة عريضة ومشتركة."],
    ],
    labels: ["Tenants", "One shared application", "App data per tenant", "Middleware", "Operating system", "Hardware"],
    min: [["tenants", "links", "app", "data", "mw", "os", "hw"], "الحد الأدنى: tenants فوق، وتطبيق واحد مشترك، و App Data لكل واحد، وتحت Middleware و OS و Hardware."],
  },
  {
    id: "iaas", at: "c-service", keys: [],
    caption: "IaaS layers, from the tenants down to the hardware",
    alt: "Three tenants, each with its own application, app data and middleware. Under them one shared operating system and one shared hardware layer, as drawn in the course slide.",
    source: "Block 2 Part 1 slides p.13 (IaaS)",
    W: 520, H: 330,
    parts: [
      group("tenants", [box(null, 20, 10, 140, 40, "Tenant"), box(null, 190, 10, 140, 40, "Tenant"), box(null, 360, 10, 140, 40, "Tenant")], { m: ["tenant"] }),
      segs("links", [[[90, 50], [90, 96]], [[260, 50], [260, 96]], [[430, 50], [430, 96]]]),
      zone("prov", 10, 80, 500, 244, "", { tone: "soft" }),
      group("apps", [box(null, 26, 96, 150, 34, "Application", { tone: "app" }), box(null, 185, 96, 150, 34, "Application", { tone: "app" }), box(null, 344, 96, 150, 34, "Application", { tone: "app" })], { hot: true, m: ["application"] }),
      group("data", [box(null, 26, 138, 150, 34, "App Data", { tone: "app" }), box(null, 185, 138, 150, 34, "App Data", { tone: "app" }), box(null, 344, 138, 150, 34, "App Data", { tone: "app" })]),
      group("mw", [box(null, 26, 180, 150, 34, "Middleware", { tone: "app" }), box(null, 185, 180, 150, 34, "Middleware", { tone: "app" }), box(null, 344, 180, 150, 34, "Middleware", { tone: "app" })], { hot: true, m: ["middleware"] }),
      box("os", 26, 228, 468, 36, "Operating System", { tone: "os" }),
      box("hw", 26, 274, 468, 36, "Hardware", { tone: "hw" }),
    ],
    walk: [
      "في IaaS كل [[@tenants|Tenant]] عنده [[@apps|تطبيقه]] و[[@data|بياناته]] و[[@mw|Middleware]] خاص فيه، وهو اللي يركّبها ويديرها.",
      "والمزوّد يعطيه البنية: [[@os|Operating System]] و[[@hw|Hardware]] (هكذا مرسومة في سلايد الكورس، مشتركة تحت الكل). مثال: Amazon EC2.",
    ],
    steps: [
      [["tenants"], "فوق: ثلاث مربعات Tenant."],
      [["apps", "links", "prov"], "تحت كل tenant عمود خاص فيه، أوله Application."],
      [["data", "mw"], "كمّل العمود: App Data ثم Middleware. هذي كلها حق العميل."],
      [["os", "hw"], "تحت الأعمدة: Operating System ثم Hardware عريضة ومشتركة."],
    ],
    labels: ["Tenants", "Application per tenant", "App data per tenant", "Middleware per tenant", "Operating system", "Hardware"],
    min: [["tenants", "links", "apps", "data", "mw", "os", "hw"], "الحد الأدنى: tenants، وتحت كل واحد Application و App Data و Middleware، وتحت الكل OS و Hardware. الفرق عن SaaS إن كل عميل عنده نسخته."],
  },
  {
    id: "ucsb", at: "c-ucsb", keys: ["essay-ucsb-nist"],
    caption: "The UCSB+IBM cloud model: five layers",
    alt: "Abstraction layer: cloud applications (SaaS), cloud software environments (PaaS), and cloud software infrastructures made of computational resources (IaaS), storage (DaaS) and communications (CaaS). Physical layer, under a dashed line: software kernels and middleware, and firmware/hardware (HaaS).",
    source: "2-1 slides p.14 (UCSB and IBM cloud model)",
    W: 520, H: 326,
    parts: [
      text("abs", 62, 110, "Abstraction\nlayer", { strong: true }),
      text("phys", 62, 276, "Physical\nlayer", { strong: true }),
      line("sep", [[10, 228], [510, 228]], { kind: "dash" }),
      box("saas", 130, 12, 380, 34, "Cloud applications (SaaS)", { tone: "app", m: ["saas"] }),
      box("paas", 130, 54, 380, 34, "Cloud software environments (PaaS)", { tone: "app", m: ["paas"] }),
      box("infra", 130, 96, 380, 124, "Cloud software infrastructures", { tone: "os", ly: 114 }),
      box("iaas", 140, 128, 116, 82, "Computational\nresources\n(IaaS)", { tone: "hw", fs: 12.5, m: ["iaas"] }),
      box("daas", 262, 128, 116, 82, "Storage\n(DaaS)", { tone: "hw", fs: 12.5, hot: true, m: ["daas"] }),
      box("caas", 384, 128, 116, 82, "Communications\n(CaaS)", { tone: "hw", fs: 12.5, hot: true, m: ["caas"] }),
      box("kernel", 130, 236, 380, 34, "Software kernels and middleware", { hot: true, m: ["software kernels", "splits"] }),
      box("haas", 130, 278, 380, 34, "Firmware / Hardware (HaaS)", { hot: true, m: ["haas", "hardware"] }),
    ],
    walk: [
      "الـ UCSB+IBM فيه خمس طبقات: [[@saas|Cloud applications (SaaS)]]، و[[@paas|Cloud software environments (PaaS)]]، و[[@infra|Cloud software infrastructures]]، و[[@kernel|Software kernels]]، و[[@haas|Firmware/Hardware]].",
      "طبقة البنية مقسومة لثلاث خدمات: [[@iaas|IaaS]] للحوسبة، و[[@daas|DaaS]] للتخزين، و[[@caas|CaaS]] للاتصالات. فالخدمات خمس: SaaS و PaaS و IaaS و DaaS و CaaS (وفوقها HaaS للأجهزة).",
      "والفرق عن NIST: الطبقة الفيزيائية انقسمت لاثنين، [[@kernel|البرمجيات اللي تدير الأجهزة]] و[[@haas|الأجهزة نفسها]].",
    ],
    steps: [
      [["sep", "abs", "phys"], "خط متقطع تحت النص: فوقه Abstraction layer وتحته Physical layer."],
      [["saas", "paas"], "فوق: Cloud applications (SaaS)، وتحتها Cloud software environments (PaaS)."],
      [["infra", "iaas", "daas", "caas"], "تحتهم Cloud software infrastructures، وداخلها ثلاث مربعات: IaaS و DaaS و CaaS."],
      [["kernel", "haas"], "تحت الخط: Software kernels and middleware، ثم Firmware/Hardware (HaaS)."],
    ],
    labels: ["SaaS", "PaaS", "IaaS + DaaS + CaaS", "Software kernels and middleware", "Firmware/Hardware (HaaS)", "Abstraction vs physical layer"],
    min: [["sep", "saas", "paas", "infra", "iaas", "daas", "caas", "kernel", "haas"], "الحد الأدنى: الخمس طبقات بالترتيب، ومربعات IaaS و DaaS و CaaS. وقارن بجملة: NIST ثلاث خدمات وطبقة فيزيائية وحدة."],
  },
  // ------------------------------------------------------------------ mobile
  {
    id: "cordova", at: "m-cordova", keys: [],
    caption: "A Cordova hybrid app: the web view container, plug-ins and the device",
    alt: "Inside the device, the Cordova wrapper (a web view container) holds a mini-browser running HTML5, CSS3 and JavaScript. Calls go down through Cordova plug-ins (JavaScript API to native call) to native code and the hardware.",
    source: "Block 3 Part 2 slides p.10 (web view figure); the plug-in layer from p.11-p.13",
    W: 520, H: 500,
    parts: [
      zone("device", 90, 10, 340, 480, "Device", { r: 36, lpos: "t" }),
      box("wrapper", 116, 46, 288, 236, "Cordova wrapper (web view container)", { tone: "soft", ly: 66, hot: true, m: ["web view"] }),
      zone("mini", 146, 84, 228, 186, "Mini-browser", { lpos: "b" }),
      box("html", 190, 104, 140, 32, "HTML5", { tone: "app" }),
      box("css", 190, 144, 140, 32, "CSS3", { tone: "app" }),
      box("js", 190, 184, 140, 32, "JavaScript", { tone: "app", hot: true, m: ["javascript library", "javascript"] }),
      box("plugin", 116, 306, 288, 48, "Plug-ins: JavaScript API →\nnative API call", { hot: true, m: ["plug-in", "translates", "two parts"] }),
      box("native", 116, 376, 288, 38, "Native code", { m: ["native"] }),
      box("hw", 116, 436, 288, 38, "Hardware (camera, GPS …)", { tone: "hw" }),
      segs("calls", [[[200, 282], [200, 306]], [[320, 282], [320, 306]], [[260, 354], [260, 376]], [[260, 414], [260, 436]]], { arrowAll: true }),
    ],
    walk: [
      "Cordova يحط كود الويب داخل [[@wrapper|web view container]]، وهي نافذة متصفح داخل التطبيق بدون قوائم المتصفح ([[@mini|mini-browser]]).",
      "الكود نفسه [[@html|HTML5]] و[[@css|CSS3]] و[[@js|JavaScript]]، ونفس الكود لكل المنصات.",
      "لما الـ JavaScript يبي شي من الجهاز (مثل الكاميرا) يستدعي [[@plugin|Cordova JavaScript API]]: جزء مكتبة JavaScript تطلب، وجزء يترجم الطلب لـ[[@native|استدعاء native]] (Java أو Objective-C)، وبعدها يوصل [[@hw|للجهاز]].",
    ],
    steps: [
      [["device"], "ارسم جوال كبير، واكتب Device."],
      [["wrapper"], "داخله فوق مستطيل: Cordova wrapper (web view container)."],
      [["mini", "html", "css", "js"], "داخله الـ mini-browser وفيه HTML5 و CSS3 و JavaScript."],
      [["plugin", "calls"], "تحته Plug-ins: هنا الـ JavaScript API يتحوّل لاستدعاء native."],
      [["native", "hw"], "تحت: Native code ثم Hardware، مع أسهم من فوق لتحت."],
    ],
    labels: ["Device", "Web view container (Cordova wrapper)", "HTML5 / CSS3 / JavaScript", "Plug-ins (JavaScript API)", "Native code", "Hardware"],
    min: [["device", "wrapper", "js", "plugin", "native", "hw", "calls"], "الحد الأدنى: web view فيه JavaScript، تحته plug-in، تحته native ثم hardware، بأسهم. والجملة المهمة: المطوّر يكتب JavaScript بس."],
  },
  // ------------------------------------------------------------------ web
  {
    id: "mvc", at: "wb-mvc", keys: [],
    caption: "The Model–View–Controller (MVC) pattern",
    alt: "The user gives input to the Controller. The Controller updates the Model (data and business logic) and selects the View. The View shows the content to the user.",
    source: "No course figure in the local sources; drawn from the site's MVC definitions (T/F p.1-p.2, Review q1, q47)",
    W: 520, H: 290,
    parts: [
      actor("user", 50, 108, "User"),
      box("view", 160, 30, 150, 62, "View", { sub: "shows the content", m: ["view", "displays"] }),
      box("controller", 160, 196, 150, 62, "Controller", { sub: "handles user input", hot: true, m: ["controller", "handles user input"] }),
      box("model", 364, 112, 146, 62, "Model", { sub: "data + business logic", m: ["model", "data and logic"] }),
      line("input", [[72, 152], [160, 214]], { arrow: "end", label: "input", lx: 96, ly: 200 }),
      line("display", [[160, 60], [72, 120]], { arrow: "end", label: "display", lx: 96, ly: 76 }),
      line("update", [[310, 214], [364, 166]], { arrow: "both", label: "update / read", lx: 372, ly: 216 }),
      line("select", [[235, 196], [235, 92]], { arrow: "end", label: "select view", lx: 268, ly: 148 }),
    ],
    walk: [
      "[[@user|المستخدم]] يرسل المدخلات ([[@input|input]]) للـ [[@controller|Controller]].",
      "الـ Controller ينظّم التفاعل: يحدّث أو يقرأ [[@model|Model]] ([[@update|update]])، ويختار [[@view|View]] ([[@select|select]]).",
      "الـ Model فيه البيانات ومنطق العمل (business logic)، مو الـ Controller. والـ View بس [[@display|يعرض]] المحتوى للمستخدم.",
    ],
    steps: [
      [["model"], "مربع Model، واكتب تحته: data + business logic."],
      [["view"], "مربع View: يعرض المحتوى."],
      [["controller"], "مربع Controller: يستقبل المدخلات."],
      [["user", "input", "display"], "المستخدم: سهم input للـ Controller، وسهم display من الـ View له."],
      [["update", "select"], "أسهم الـ Controller: للـ Model (update) وللـ View (select view)."],
    ],
    labels: ["Model: data + business logic", "View: shows content", "Controller: user input", "Arrows between them"],
    min: [["model", "view", "controller", "update", "select", "input"], "الحد الأدنى: ثلاث مربعات بجملة تحت كل واحد، والـ Controller في النص بين الـ Model والـ View."],
  },
  {
    id: "soap", at: "p-soap", keys: ["soap-complete"],
    caption: "SOAP request and response messages (areaOfCircle)",
    alt: "Two SOAP messages. Request: S:Envelope holding an empty SOAP-ENV:Header and an S:Body with ns2:areaOfCircle containing radius 2.0. Response: S:Envelope, SOAP-ENV:Header and S:Body with ns2:areaOfCircleResponse containing return 12.56. The client sends the request to the web service, which sends back the response.",
    source: "TM352-Mock Exam p.4 (Table 3.1, SOAP request and response messages)",
    W: 520, H: 388,
    parts: [
      text("reqt", 130, 16, "Request", { strong: true }),
      text("rest", 390, 16, "Response", { strong: true }),
      zone("env", 10, 28, 240, 252, "S:Envelope", { m: ["envelope"] }),
      zone("env2", 270, 28, 240, 252, "S:Envelope"),
      group("header", [box(null, 24, 56, 212, 30, "SOAP-ENV:Header", { tone: "soft", fs: 12.5 }), box(null, 284, 56, 212, 30, "SOAP-ENV:Header", { tone: "soft", fs: 12.5 })]),
      group("body", [zone(null, 24, 98, 212, 168, "S:Body"), zone(null, 284, 98, 212, 168, "S:Body")], { m: ["body"] }),
      box("op", 36, 126, 188, 126, "ns2:areaOfCircle", { ly: 146, fs: 12.5, hot: true, m: ["closing tag", "opening tag"] }),
      box("radius", 52, 178, 156, 44, "radius = 2.0", { tone: "app", fs: 12.5 }),
      box("opr", 294, 126, 196, 126, "ns2:areaOfCircleResponse", { ly: 146, fs: 12, hot: true, m: ["response", "opnameresponse"] }),
      box("ret", 312, 178, 160, 44, "return = 12.56", { tone: "app", fs: 12.5, hot: true, m: ["return"] }),
      box("client", 10, 312, 140, 40, "Client"),
      box("service", 370, 312, 140, 40, "Web service"),
      line("send", [[150, 324], [370, 324]], { arrow: "end", label: "SOAP request", ly: 316 }),
      line("reply", [[370, 344], [150, 344]], { arrow: "end", label: "SOAP response", ly: 368 }),
    ],
    walk: [
      "كل رسالة SOAP داخل [[@env|S:Envelope]]، وفيها [[@header|Header]] (هنا فاضي) و[[@body|S:Body]].",
      "في الطلب، الـ Body فيه عنصر اسمه [[@op|اسم العملية]] (ns2:areaOfCircle) وداخله [[@radius|radius]]. وسؤال الورقة فيه غلطة: الوسم يتقفل باسم ثاني، فلازم يتقفل بنفس الاسم.",
      "في الرد، العنصر [[@opr|اسم العملية + Response]]، والنتيجة داخل [[@ret|return]]: 3.14 × 2.0² = 12.56.",
      "[[@client|العميل]] يرسل [[@send|الطلب]] للخدمة، و[[@service|الخدمة]] ترد [[@reply|بالرد]].",
    ],
    steps: [
      [["env", "env2", "reqt", "rest"], "رسالتين جنب بعض: Request و Response، كل وحدة داخل S:Envelope."],
      [["header", "body"], "داخل كل وحدة: SOAP-ENV:Header، وتحته S:Body."],
      [["op", "radius"], "في الطلب: ns2:areaOfCircle وداخله radius = 2.0."],
      [["opr", "ret"], "في الرد: ns2:areaOfCircleResponse وداخله return = 12.56."],
      [["client", "service", "send", "reply"], "تحت: Client و Web service، وسهم للطلب وسهم للرد."],
    ],
    labels: ["S:Envelope", "Header", "S:Body", "Operation element (same open/close name)", "operation + Response", "return value"],
    min: [["env2", "body", "opr", "ret"], "في الاختبار المطلوب الكود مو الرسم. اكتب: ns2:areaOfCircleResponse وداخله return = 12.56، وصلّح وسم الإغلاق في الطلب."],
  },
  // ------------------------------------------------------------------ security
  {
    id: "ds", at: "s-hash", keys: ["essay-ds-steps", "essay-pk-ds"],
    caption: "Digital signature: signing at the sender, verifying at the receiver",
    alt: "Sender: the message is hashed into a digest, the digest is encrypted with the sender's private key to make the signature, and the message plus signature are sent. Receiver: decrypts the signature with the sender's public key, hashes the received message again, and compares the two digests. Same means intact and from the sender; different means tampered with or not from the sender.",
    source: "No course figure in the local sources; drawn from the answer keys (Summer 20/21, Spring 21/22, Fall 25/26) and Review q8",
    W: 520, H: 360,
    parts: [
      zone("sender", 10, 10, 236, 340, "Sender", { lpos: "t", m: ["sender"] }),
      zone("receiver", 274, 10, 236, 340, "Receiver", { lpos: "t", m: ["receiver"] }),
      box("msg", 28, 40, 200, 36, "Message"),
      box("hash", 28, 98, 200, 36, "Hash function → digest", { hot: true, m: ["hash the message", "digest"] }),
      box("enc", 28, 156, 200, 46, "Encrypt the digest with\nthe sender's PRIVATE key", { hot: true, m: ["private key", "encrypts with the private"] }),
      box("sig", 28, 224, 200, 46, "Send: message +\nsignature", { m: ["send", "encrypted digest"] }),
      segs("sflow", [[[128, 76], [128, 98]], [[128, 134], [128, 156]], [[128, 202], [128, 224]]], { arrowAll: true }),
      line("transfer", [[228, 247], [260, 247], [260, 58], [292, 58]], { arrow: "end" }),
      box("recv", 292, 40, 200, 36, "Message + signature"),
      box("dec", 292, 98, 200, 46, "Decrypt the signature with\nthe sender's PUBLIC key", { hot: true, m: ["public key", "decrypt"] }),
      box("rehash", 292, 166, 200, 36, "Hash the message again", { m: ["again"] }),
      box("cmp", 292, 224, 200, 46, "Compare the two\ndigests", { hot: true, m: ["compare"] }),
      box("result", 292, 290, 200, 48, "Same: intact, from sender\nDifferent: tampered", { tone: "note", fs: 12.5, m: ["different", "tampered"] }),
      segs("rflow", [[[392, 76], [392, 98]], [[392, 144], [392, 166]], [[392, 202], [392, 224]], [[392, 270], [392, 290]]], { arrowAll: true }),
    ],
    walk: [
      "عند [[@sender|المرسل]]: يحسب [[@hash|هاش الرسالة]]، ويشفّره [[@enc|بمفتاحه الخاص]]، وهذا هو التوقيع، ويرسل [[@sig|الرسالة مع التوقيع]].",
      "عند [[@receiver|المستقبل]]: [[@dec|يفك التوقيع بالمفتاح العام حق المرسل]] فيطلع الهاش الأصلي، و[[@rehash|يحسب هاش جديد]] للرسالة اللي وصلته.",
      "بعدها [[@cmp|يقارن]] الهاشين: متطابقين يعني الرسالة سليمة ومن المرسل، ومختلفين يعني [[@result|تعدّلت أو مو منه]].",
    ],
    steps: [
      [["sender", "receiver"], "عمودين: Sender يسار و Receiver يمين. السؤال يطلب تفصل الخطوات."],
      [["msg", "hash", "sflow"], "عند المرسل: Message ← Hash function ← digest."],
      [["enc"], "الـ digest يتشفّر بالمفتاح الخاص حق المرسل. هذي الكلمة اللي يدوّر عليها المصحح."],
      [["sig", "transfer"], "يرسل الرسالة + التوقيع للمستقبل."],
      [["recv", "dec"], "عند المستقبل: يفك التوقيع بالمفتاح العام حق المرسل."],
      [["rehash", "cmp", "result", "rflow"], "يحسب هاش جديد ويقارن: متطابق = سليمة ومن المرسل."],
    ],
    labels: ["Hash → digest (sender)", "Encrypt digest with sender's private key", "Send message + signature", "Decrypt with sender's public key", "Hash again + compare", "Result: intact / tampered"],
    min: [["sender", "receiver", "hash", "enc", "sig", "dec", "cmp", "transfer"], "الحد الأدنى: Sender: hash ← encrypt بالخاص ← send. Receiver: decrypt بالعام ← hash again ← compare."],
  },
  {
    id: "keys", at: "s-keys", keys: ["essay-sym-confidentiality", "essay-sym-vs-asym"],
    caption: "Symmetric vs asymmetric encryption for confidentiality",
    alt: "Symmetric: plaintext is encrypted with a shared secret key into ciphertext and decrypted with the same key. Disadvantage: the key is hard to exchange. Asymmetric: plaintext is encrypted with the receiver's public key and decrypted with the receiver's private key. Disadvantage: more time and processing.",
    source: "No course figure in the local sources; drawn from the answer keys (Summer 21/22, Final Q/A p.2-p.3) and Review q10",
    W: 520, H: 330,
    parts: [
      zone("sym", 10, 10, 500, 150, "Symmetric: one shared secret key", { lpos: "t", hot: true, m: ["symmetric", "one key", "shared secret"] }),
      group("symchain", [box(null, 20, 40, 86, 40, "Plaintext"), box(null, 118, 40, 86, 40, "Encrypt", { tone: "app" }), box(null, 216, 40, 88, 40, "Ciphertext"), box(null, 316, 40, 86, 40, "Decrypt", { tone: "app" }), box(null, 414, 40, 86, 40, "Plaintext")], { m: ["plaintext", "ciphertext", "algorithm"] }),
      segs("symflow", [[[106, 60], [118, 60]], [[204, 60], [216, 60]], [[304, 60], [316, 60]], [[402, 60], [414, 60]]], { arrowAll: true }),
      group("symkey", [box(null, 112, 96, 98, 34, "Secret key K", { tone: "note", fs: 12.5 }), box(null, 310, 96, 98, 34, "Same key K", { tone: "note", fs: 12.5 })], { hot: true, m: ["same key", "secret key"] }),
      segs("symkl", [[[161, 96], [161, 80]], [[359, 96], [359, 80]]], { arrowAll: true }),
      text("symcon", 260, 150, "Disadvantage: the key is hard to exchange safely", { small: true, m: ["hard to exchange"] }),
      zone("asym", 10, 170, 500, 150, "Asymmetric: a related key pair", { lpos: "t", m: ["asymmetric", "two related"] }),
      group("asymchain", [box(null, 20, 200, 86, 40, "Plaintext"), box(null, 118, 200, 86, 40, "Encrypt", { tone: "app" }), box(null, 216, 200, 88, 40, "Ciphertext"), box(null, 316, 200, 86, 40, "Decrypt", { tone: "app" }), box(null, 414, 200, 86, 40, "Plaintext")]),
      segs("asymflow", [[[106, 220], [118, 220]], [[204, 220], [216, 220]], [[304, 220], [316, 220]], [[402, 220], [414, 220]]], { arrowAll: true }),
      group("asymkey", [box(null, 106, 254, 110, 40, "Receiver's\npublic key", { tone: "note", fs: 12 }), box(null, 304, 254, 110, 40, "Receiver's\nprivate key", { tone: "note", fs: 12 })], { hot: true, m: ["public", "private"] }),
      segs("asymkl", [[[161, 254], [161, 240]], [[359, 254], [359, 240]]], { arrowAll: true }),
      text("asymcon", 260, 310, "Disadvantage: more time and processing", { small: true, m: ["more time"] }),
      text("sl", 54, 29, "Sender", { small: true }),
      text("rl", 462, 29, "Receiver", { small: true }),
    ],
    walk: [
      "[[@sym|المتماثل]]: المرسل ياخذ [[@symchain|النص]] ويشفّره بخوارزمية التشفير و[[@symkey|المفتاح السري المشترك]]، فيطلع ciphertext، والمستقبل يفكه بنفس المفتاح. عيبه [[@symcon|صعوبة تبادل المفتاح]].",
      "[[@asym|غير المتماثل]]: للسرية المرسل يشفّر بـ[[@asymkey|المفتاح العام حق المستقبل]]، وما يفك إلا المفتاح الخاص حق المستقبل. عيبه [[@asymcon|وقت ومعالجة أكثر]].",
    ],
    steps: [
      [["sym", "symchain", "symflow", "sl", "rl"], "سطر أول: Plaintext ← Encrypt ← Ciphertext ← Decrypt ← Plaintext. المرسل يسار والمستقبل يمين."],
      [["symkey", "symkl"], "تحت Encrypt و Decrypt نفس المفتاح K. هذا هو المتماثل."],
      [["symcon"], "اكتب العيب: صعوبة تبادل المفتاح."],
      [["asym", "asymchain", "asymflow"], "سطر ثاني بنفس السلسلة للمتماثل غير."],
      [["asymkey", "asymkl", "asymcon"], "المفاتيح: العام حق المستقبل للتشفير، والخاص حقه للفك. والعيب: وقت ومعالجة أكثر."],
    ],
    labels: ["Plaintext → encrypt → ciphertext → decrypt → plaintext", "Symmetric: same secret key both sides", "Asymmetric: receiver's public / private key", "Disadvantage of each"],
    min: [["sym", "symchain", "symflow", "symkey", "symkl"], "سؤال Omar و Ahmed (المتماثل) يكفيه السطر الأول: Plaintext + Encrypt + المفتاح السري ← Ciphertext ← Decrypt بنفس المفتاح ← Plaintext."],
  },
  {
    id: "basic", at: "s-auth", keys: ["essay-basic-steps"],
    caption: "Basic authentication: request, 401, credentials, check",
    alt: "Sequence between client and web server: 1 the client requests a restricted URI; 2 the server replies 401 Unauthorized; 3 the user enters username and password; 4 the client resends the request with the Base64 credentials in the Authorization header; 5 the server checks them and grants access or replies 401 again.",
    source: "No course figure in the local sources; drawn from the Mock 24/25 answer key and the Final Q/A answer p.2",
    W: 520, H: basicSeq.H, parts: basicSeq.parts,
    walk: [
      "[[@client|العميل]] [[@req|يطلب الرابط المحمي]]، و[[@server|السيرفر]] يرد [[@r401|401 Unauthorized]].",
      "[[@enter|المستخدم يدخل]] اسمه وكلمة المرور، والعميل [[@resend|يعيد الطلب]] ومعه البيانات بترميز Base64 في هيدر Authorization.",
      "السيرفر [[@check|يتحقق]]: صحيحة [[@result|يدخل]]، غلط يرد 401 مرة ثانية.",
    ],
    steps: [
      [["client", "server"], "مربعين فوق: Client و Web server، ومن كل واحد خط عمودي متقطع للأسفل."],
      [["req"], "سهم 1 من العميل: طلب الرابط المحمي."],
      [["r401"], "سهم 2 راجع: 401 Unauthorized."],
      [["enter"], "خطوة 3 عند العميل: المستخدم يدخل البيانات."],
      [["resend"], "سهم 4: نفس الطلب ومعه Authorization: Basic بترميز Base64."],
      [["check", "result"], "خطوة 5: السيرفر يتحقق ويرد بالدخول أو 401."],
    ],
    labels: ["Request restricted URI", "401 Unauthorized", "User enters credentials", "Resend with Base64 Authorization header", "Server checks: access or 401"],
    min: [["client", "server", "req", "r401", "resend", "result"], "الحد الأدنى: أربع أسهم بالترتيب: طلب، 401، طلب مع Base64، رد. وكل سهم عليه رقم."],
  },
  {
    id: "digest", at: "s-auth", keys: ["essay-digest-steps"],
    caption: "Digest authentication: the nonce and the MD5 hash",
    alt: "Sequence between client and web server: 1 request for a restricted resource; 2 the server replies unauthorised with a nonce; 3 the client computes an MD5 hash of username, password, nonce and URI; 4 it sends the username and the hash, never the password; 5 the server computes the same hash with the stored password and nonce and compares; 6 match grants access, no match denies it.",
    source: "No course figure in the local sources; drawn from the Spring 21/22 answer key and Review q77",
    W: 520, H: digestSeq.H, parts: digestSeq.parts,
    walk: [
      "[[@client|العميل]] [[@req|يطلب مورد محمي]]، و[[@server|السيرفر]] يرد unauthorised ومعه [[@nonce|nonce]].",
      "العميل [[@hash|يحسب هاش MD5]] للاسم وكلمة المرور والـ nonce والرابط، و[[@send|يرسل الاسم مع الهاش]] بس، بدون كلمة المرور.",
      "السيرفر [[@compare|يحسب نفس الهاش]] بكلمة المرور المخزنة عنده ونفس الـ nonce، ويقارن: [[@result|متطابق يدخل، مختلف ينرفض]].",
    ],
    steps: [
      [["client", "server"], "مربعين: Client و Web server مع الخطوط العمودية."],
      [["req", "nonce"], "سهم الطلب، ورد السيرفر: unauthorised + nonce."],
      [["hash"], "عند العميل: MD5 hash للبيانات مع الـ nonce."],
      [["send"], "سهم: username + hash. اكتب جنبه: no password."],
      [["compare", "result"], "السيرفر يحسب نفس الهاش ويقارن، ويرد بالقبول أو الرفض."],
    ],
    labels: ["Request", "Unauthorised + nonce", "MD5(username, password, nonce, URI)", "Send username + hash, no password", "Server recomputes and compares"],
    min: [["client", "server", "nonce", "hash", "send", "compare"], "الحد الأدنى: nonce من السيرفر، MD5 عند العميل، الاسم + الهاش للسيرفر، والسيرفر يقارن. والفكرة: كلمة المرور ما تمشي."],
  },
  {
    id: "ca", at: "s-ca", keys: ["essay-ca-steps"],
    caption: "Obtaining a CA-signed certificate for a web server",
    alt: "Sequence between the company's web server and a Certificate Authority: 1 generate a key pair; 2 create a CSR with the public key and company and domain details; 3 submit the CSR to the CA; 4 the CA verifies the identity and domain; 5 the CA signs with its private key and returns the signed certificate; 6 install the certificate on the server and enable HTTPS.",
    source: "No course figure in the local sources; drawn from the Mock 24/25 and Mock 25/26 answer keys and Review q71, q75, q79",
    W: 520, H: caSeq.H, parts: caSeq.parts,
    walk: [
      "[[@owner|صاحب السيرفر]] [[@keys|يولّد زوج مفاتيح]]، و[[@csr|يسوي CSR]] فيه المفتاح العام وبيانات الشركة والدومين.",
      "[[@submit|يرسل الـ CSR]] للـ [[@ca|CA]]، والـ CA [[@verify|يتأكد من الهوية والدومين]].",
      "الـ CA [[@sign|يوقّع بمفتاحه الخاص]] و[[@issue|يرجّع الشهادة]]، وصاحب السيرفر [[@install|يركّبها ويفعّل HTTPS]].",
    ],
    steps: [
      [["owner", "ca"], "مربعين: Web server و Certificate Authority مع الخطوط العمودية."],
      [["keys", "csr"], "عند السيرفر: 1 زوج مفاتيح، 2 CSR."],
      [["submit"], "سهم 3: الـ CSR للـ CA."],
      [["verify", "sign"], "عند الـ CA: 4 يتحقق، 5 يوقّع بمفتاحه الخاص."],
      [["issue", "install"], "سهم الشهادة راجع، و 6 تركيبها وتفعيل HTTPS."],
    ],
    labels: ["Key pair", "CSR (public key + details)", "Submit to CA", "CA verifies identity/domain", "CA signs + issues", "Install + enable HTTPS"],
    min: [["owner", "ca", "keys", "csr", "submit", "verify", "issue", "install"], "الحد الأدنى: الست خطوات بالترتيب ومرقّمة. الرسم يرتّبها لك، بس الدرجة على الخطوات نفسها."],
  },
  {
    id: "dh", at: "s-dh", keys: ["essay-caesar-dh"],
    caption: "Diffie–Hellman key agreement, then Caesar encryption with the key K",
    alt: "Sequence between sender (secret 3) and receiver (secret 5): both agree on the shared public value 2; the sender sends A = 2^3 = 8 and the receiver sends B = 2^5 = 32; the sender computes 32^3 and the receiver 8^5, and both get the same key K = 32768, which never travels; the sender encrypts c = (p + K) mod 144697 and sends the ciphertext; the receiver decrypts p = (c − K) mod 144697.",
    source: "No course figure in the local sources; drawn from the Mock 25/26 question and the calculation in Final Part 10",
    W: 520, H: dhSeq.H, parts: dhSeq.parts,
    walk: [
      "[[@sender|المرسل]] سره 3 و[[@receiver|المستقبل]] سره 5، و[[@shared|القيمة المشتركة 2]] معروفة للكل.",
      "المرسل يرسل [[@pubA|2³ = 8]]، والمستقبل يرد بـ [[@pubB|2⁵ = 32]]. وبعدين كل واحد يرفع اللي وصله لسرّه ويطلع [[@key|نفس المفتاح K = 32768]] بدون ما ينرسل.",
      "المرسل [[@enc|يشفّر]] بـ Caesar على 144697 حرف و[[@cipher|يرسل]]، والمستقبل [[@dec|يفك]] بطرح K.",
    ],
    steps: [
      [["sender", "receiver"], "مربعين: Sender (سره 3) و Receiver (سره 5)."],
      [["shared"], "فوق بينهم: القيمة المشتركة 2."],
      [["pubA", "pubB"], "سهمين متعاكسين: A = 2^3 = 8 و B = 2^5 = 32."],
      [["key"], "الاثنين يطلعون K = 32768 (‏32^3 و 8^5). اكتب: K never travels."],
      [["enc", "cipher", "dec"], "التشفير c = (p + K) mod 144697، وسهم الـ ciphertext، والفك p = (c − K) mod 144697."],
    ],
    labels: ["Secrets 3 and 5, shared value 2", "A = 2^3 = 8, B = 2^5 = 32", "K = 32^3 = 8^5 = 32768 on both sides", "c = (p + K) mod 144697", "p = (c − K) mod 144697"],
    min: [["sender", "receiver", "pubA", "pubB", "key", "enc", "dec"], "الحد الأدنى: تبادل القيم العامة، نفس K عند الاثنين، ومعادلتي Caesar على 144697 (مو 26)."],
  },
];

// Review questions that ask for a drawing but have no exam key (they get fig= on their ::: essay block).
export const reviewDrawings = [
  { fig: "nist", q: "Review q36: the NIST service model … draw a diagram that shows different layers." },
  { fig: "saas", q: "Review q37: SaaS … draw a diagram that shows different layers, starting from the tenant down to the hardware." },
  { fig: "iaas", q: "Review q38: IaaS … draw a diagram that shows the different layers, starting from the tenant down to the hardware." },
];

// Notes printed at the end of DIAGRAMS.md
export const figNotes = [
  "Figures marked “no course figure in the local sources” (security sequences, MVC, SOAP) follow the steps of the answer keys; only Block 2 and Block 3 slides are in `sources/tm352/`.",
  "`fig-infra` adds the DMZ and intranet labels from the DMZ slide (p.6) to the traditional design (p.2), because the exam question asks for a DMZ.",
  "`fig-cordova` adds the plug-in layer described on Block 3 Part 2 p.11-p.13 to the web view figure on p.10.",
  "`fig-dh` uses the calculation published in Final Part 7 and Part 10 (no modulus in the exponentiation).",
];
