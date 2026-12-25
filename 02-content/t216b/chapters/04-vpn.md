---
num: 4
old: 4
slug: vpn
topic: vpn
label: VPN
en: VPN and *IPsec*
ar: الشبكات الافتراضية الخاصة VPN و IPsec
block: CCNA-3 · Module 8
badge: مصدر: الاختبارات فقط
---

## نوعين VPN · Site-to-site vs remote access {#v-types keys="vpn-types,vpn-identify" src="exams.pdf:p11,p18,p24,p30,p37,p42,p49,p54,p62,p90,p94-p95 (no Module 8 slides)"}

::: terms
- {#t-v-vpn} **VPN (Virtual Private Network)**: a private, encrypted connection built over a public network such as the internet.
  ع: الـ VPN اتصال خاص ومشفّر نبنيه فوق شبكة عامة مثل الإنترنت.
- {#t-v-s2s} **Site-to-site VPN**: connects whole networks (for example a branch office to the head office) through VPN gateways or routers. The tunnel is set up statically, traffic is encrypted only between the gateways, and the users don't know a VPN is used.
  ع: الـ Site-to-site: يربط شبكات كاملة، مثل فرع مع المقر، عن طريق راوترات أو بوابات VPN. النفق مُعَدّ بشكل ثابت، والتشفير بين البوابات بس، والمستخدمين ما يدرون إن فيه VPN أصلاً.
- {#t-v-remote} **Remote-access VPN**: connects one user (a teleworker or mobile user) to the company network. It is made when needed, between the client and a VPN device at the network edge, using VPN client software or a web browser.
  ع: الـ Remote-access: يربط شخص واحد، مثل موظف من البيت أو مسافر، بشبكة الشركة. ينفتح وقت الحاجة بين جهازه وجهاز VPN على طرف الشبكة، ويحتاج برنامج VPN client أو المتصفح.
:::

السؤال دايماً «فرّق بينهم» أو «أي نوع هذا الوصف؟». الحل في كلمة وحدة: **شبكات كاملة** = [[t-v-s2s|site-to-site]]، **شخص واحد** = [[t-v-remote|remote access]]. وكل وصف ثاني يتبع هذي الفكرة.

::: ex
«static configuration of the tunnel» / «connects branch networks» / «users are unaware» / «hosts send TCP/IP traffic through a VPN gateway» ← Site-to-site
«individual hosts» / «VPN client software» / «teleworkers, mobile users» / «VPN server for client entry at the network edge» ← Remote access
:::

::: q vpn-types
- Site-to-site: يربط شبكات كاملة (فرع ومقر) عبر بوابات VPN، والمستخدمين ما يدرون عنه، ونستخدمه لربط الفروع.
- Remote access: يربط مستخدم واحد بالشركة من بعيد، ويحتاج برنامج VPN client أو متصفح، ونستخدمه للي يشتغلون من برّا.
- لو قال «which is better؟» ما فيه أفضل مطلق: اشرح الاثنين وقل كل واحد لوين يناسب.
:::

::: q vpn-identify
- كلمات site-to-site: ثابت (static)، فروع، المستخدم ما يدري، VPN gateway.
- كلمات remote access: أفراد (individual hosts)، client software، teleworkers.
- مثال May 2026: «users are always connected … unaware» ← Site-to-site.
:::

## فوائد VPN · VPN benefits {#v-benefits keys="vpn-benefits" src="exams.pdf:p4,p24,p29,p35,p42,p48,p49,p54,p61,p62,p90"}

::: terms
- {#t-v-cost} **Cost savings**: uses the internet instead of expensive dedicated leased lines.
  ع: توفير التكلفة: نستخدم الإنترنت بدل الخطوط المؤجرة الغالية.
- {#t-v-sec} **Security**: encryption and authentication protect the data from people who should not see it.
  ع: الأمان: التشفير والتحقق من الهوية يحمون البيانات.
- {#t-v-scal} **Scalability**: easy to add new sites and users.
  ع: التوسّع: سهل نضيف فروع ومستخدمين جدد.
- {#t-v-compat} **Compatibility**: works with broadband technologies (DSL, cable).
  ع: التوافق: يشتغل مع تقنيات الإنترنت العادية مثل DSL والكيبل.
- {#t-v-conf} **Confidentiality / integrity**: encryption gives confidentiality (nobody can read the data); hashing gives integrity (the data was not changed).
  ع: السرية والسلامة: التشفير يعطي سرية (ما أحد يقرا البيانات)، والهاش يعطي سلامة (البيانات ما تغيّرت).
:::

احفظ الأربع بالترتيب: [[t-v-cost|Cost]] و[[t-v-sec|Security]] و[[t-v-scal|Scalability]] و[[t-v-compat|Compatibility]]. وأسئلة الخيارات تحب تسأل عن [[t-v-conf|السرية والسلامة]]: «encrypting» = Confidentiality، و«hashing … not altered» = Integrity.

::: q vpn-benefits
- توفير التكلفة: الإنترنت بدل الخطوط المؤجرة.
- الأمان: تشفير وتحقق من الهوية.
- التوسّع: سهل نضيف مستخدمين وفروع.
- التوافق مع تقنيات الإنترنت العادية. السؤال يطلب واحدة أو اثنتين بس.
:::

## IPsec و GRE · IPsec, Diffie-Hellman and GRE {#v-ipsec keys="vpn-dh,vpn-remote-methods" src="exams.pdf:p9,p24,p53,p79,p94"}

::: terms
- {#t-v-dh} **Diffie-Hellman (in IPsec)**: lets two sides create the same shared secret key without sending the key over the network (secure key exchange).
  ع: الـ Diffie-Hellman داخل IPsec: يخلي الطرفين يطلعون نفس المفتاح السري بدون ما ينرسل المفتاح على الشبكة.
- {#t-v-gre} **GRE (Generic Routing Encapsulation)**: a site-to-site tunnel protocol that makes a virtual point-to-point link; it does not encrypt the traffic.
  ع: الـ GRE: بروتوكول نفق يربط موقعين كأنهم point-to-point، بس ما يشفّر الحركة.
- {#t-v-client} **Client-based VPN**: the user installs VPN client software that builds the secure tunnel.
  ع: الـ Client-based: المستخدم ينزّل برنامج VPN client هو اللي يبني النفق.
- {#t-v-clientless} **Clientless VPN**: uses a web browser (SSL VPN); nothing to install.
  ع: الـ Clientless: يستخدم المتصفح بس (SSL VPN)، ما تنزّل شي.
- {#t-v-sym} **Symmetric encryption**: the same key encrypts and decrypts.
  ع: التشفير المتماثل: نفس المفتاح يشفّر ويفك.
:::

[[t-v-dh|Diffie-Hellman]] شغله المفتاح مو البيانات: يخلي الطرفين يتفقون على مفتاح سري بدون ما يرسلونه. و[[t-v-gre|GRE]] يسوي النفق بس **ما يشفّر**، وهذا اللي تسأل عنه أسئلة الخيارات. والـ remote-access له طريقتين: [[t-v-client|ببرنامج]] أو [[t-v-clientless|بالمتصفح]].

::: q vpn-dh
- يطلّع مفتاح سري مشترك بين الطرفين بأمان، بدون ما المفتاح نفسه ينرسل على الشبكة.
:::

::: q vpn-remote-methods
- Client-based: برنامج VPN client على جهاز المستخدم يبني النفق.
- Clientless: المتصفح بس (SSL VPN)، بدون تنزيل برامج.
:::

::: trick
Q: Generic Routing Encapsulation (GRE) is a secure, site-to-site VPN tunneling protocol.
A: False: this is the incorrect statement. GRE builds a tunnel but has no encryption.

جات كـ«Which statement is incorrect about GRE?». الكلمة اللي تكشفها «secure»: [[t-v-gre|GRE]] ما يشفّر، فهو مو secure لحاله.
:::
