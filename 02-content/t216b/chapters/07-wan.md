---
num: 7
old: 7
slug: wan
topic: wan
label: WAN
en: WAN *Concepts*
ar: مفاهيم الشبكات الواسعة WAN
block: CCNA-3 · Module 7
badge: مصدر: الاختبارات فقط
---

## خطوط وتبديل WAN · WAN links and switching {#w-links keys="leased-lines,circuit-packet,p2p-mesh" src="exams.pdf:p11,p18,p36,p54,p80,p94 (no Module 7 slides)"}

::: terms
- {#t-w-leased} **Leased line**: a dedicated point-to-point line rented from a provider. Advantages: simple, high quality, high availability. Disadvantages: high cost, limited flexibility.
  ع: الخط المؤجر: خط خاص لك بين نقطتين تستأجره من المزوّد. مميزاته: بسيط، جودة عالية، ومتوفر دايماً. عيوبه: غالي، وما فيه مرونة.
- {#t-w-circuit} **Circuit-switched network**: a dedicated path is set up before the call and kept for the whole session; fixed delay and bandwidth; wasteful for bursty data. Example: the telephone network.
  ع: تبديل الدوائر: قبل ما تتكلم ينحجز لك مسار كامل ويظل محجوز لين تخلص، فالتأخير والسرعة ثابتين، بس فيه هدر لو البيانات متقطعة. مثاله شبكة التلفون.
- {#t-w-packet} **Packet-switched network**: data is cut into packets that share the links and travel on their own; efficient and scalable, but delay can change and packets can be lost. Example: the internet.
  ع: تبديل الحزم: البيانات تتقسم باكيتات تتشارك الخطوط وكل وحدة تمشي لحالها. فعّال ويتوسّع، بس التأخير يتغيّر وممكن تضيع باكيتات. مثاله الإنترنت.
- {#t-w-p2p} **Point-to-point topology**: a direct link between two sites; simple and reliable, but not scalable.
  ع: Point-to-point: خط مباشر بين موقعين، بسيط وموثوق، بس ما يتوسّع.
- {#t-w-mesh} **Full mesh topology**: every site connects to every other site; very redundant, but expensive and complex as sites grow.
  ع: Full mesh: كل موقع متصل بكل المواقع الثانية، فيه احتياط كثير، بس غالي ومعقد كل ما زادت المواقع.
:::

[[t-w-leased|الخط المؤجر]] حلو لأنه لك لحالك (جودة وتوفر)، بس هذا نفسه يخليه غالي وما فيه مرونة. والفرق بين [[t-w-circuit|الدوائر]] و[[t-w-packet|الحزم]]: الدوائر تحجز مسار كامل لك، والحزم تتشارك الطريق. ونفس الفكرة في الطوبولوجيا: [[t-w-p2p|point-to-point]] بسيط، و[[t-w-mesh|full mesh]] كل شي مربوط بكل شي.

::: q leased-lines
- ميزة: بسيط، جودة عالية، متوفر دايماً.
- عيب: التكلفة عالية، ومرونته قليلة. اكتب واحدة من كل جهة.
:::

::: q circuit-packet
- Circuit-switched: مسار مخصص ينحجز قبل الاتصال ويظل للجلسة كلها، والتأخير والسرعة ثابتين، بس فيه هدر للبيانات المتقطعة (مثل التلفون).
- Packet-switched: البيانات باكيتات تتشارك الخطوط، فعّال ويتوسّع، بس التأخير يتغيّر وممكن ضياع (مثل الإنترنت).
- التشابه: الاثنين يوصلون مرسل بمستقبل، والفرق في طريقة استخدام الموارد.
:::

::: q p2p-mesh
- Point-to-point: خط مباشر بين موقعين، بسيط وموثوق، بس ما يناسب الشبكات الكبيرة.
- Full mesh: كل موقع مربوط بكل المواقع، فيه احتياط عالي، بس غالي ومعقد مع زيادة المواقع.
:::

## أساسيات WAN · WAN basics {#w-basics keys="wan-layers,lan-vs-wan,wan-terms,wan-devices" src="exams.pdf:p5,p18,p53,p61"}

::: terms
- {#t-w-layers} **WAN layers**: WAN operations work mainly at Layer 1 (Physical) and Layer 2 (Data Link).
  ع: الـ WAN يشتغل أساساً في Layer 1 و Layer 2.
- {#t-w-lan} **LAN vs WAN**: a LAN covers a small area, connects local devices and is owned by the organization; a WAN covers a large area, connects remote sites and users, and is owned by service providers (internet, phone, cable, satellite).
  ع: الـ LAN منطقة صغيرة، يربط الأجهزة المحلية، والشركة تملكه. والـ WAN منطقة كبيرة، يربط مواقع ومستخدمين بعيدين، وتملكه شركات الاتصالات.
- {#t-w-dce} **DCE**: called circuit-terminating equipment; the devices that put data on the local loop.
  ع: الـ DCE: الأجهزة اللي تحط البيانات على الـ local loop، واسمها بعد circuit-terminating equipment.
- {#t-w-demarc} **Demarcation point**: the point in a building that separates customer equipment from service-provider equipment.
  ع: نقطة الـ demarc: النقطة في المبنى اللي تفصل أجهزة العميل عن أجهزة المزوّد.
- {#t-w-loop} **Local loop**: the copper or fiber cable from the CPE to the provider's CO.
  ع: الـ local loop: الكيبل (نحاس أو فايبر) من أجهزة العميل لمكتب المزوّد.
- {#t-w-co} **Central office (CO)**: the provider's local building that connects the CPE to the provider network.
  ع: الـ CO: مبنى المزوّد المحلي اللي يربط العميل بشبكة المزوّد.
- {#t-w-cpe} **CPE (Customer Premises Equipment)**: the devices and wiring at the customer's site.
  ع: الـ CPE: الأجهزة والأسلاك اللي عند العميل.
- {#t-w-dev} **WAN devices**: access server (many dial-up users), router, core routers (inside the provider's WAN), cable modem, broadband (DSL) modem, CSU/DSU, WAN switch.
  ع: أجهزة الـ WAN: access server للمستخدمين الكثير، والراوتر، و core routers داخل شبكة المزوّد، و cable modem، و broadband modem، و CSU/DSU، و WAN switch.
:::

الـ WAN يهتم بالتوصيل نفسه، عشان كذا يشتغل في [[t-w-layers|Layer 1 و 2]]. وعشان تحفظ المصطلحات تخيّل الطريق من بيتك للمزوّد: أجهزتك [[t-w-cpe|CPE]]، وبعدها [[t-w-demarc|نقطة الفصل]]، وبعدها [[t-w-loop|الكيبل]] لين [[t-w-co|مبنى المزوّد]]، و[[t-w-dce|الـ DCE]] هو اللي يحط البيانات على الكيبل.

::: q wan-devices
- A ← Access server (جنب المودمات والأجهزة الكثيرة).
- B ← Router (جنب الـ CSU/DSU).
- C ← Core routers (داخل سحابة الـ WAN).
- D ← Cable modem (على شبكة الكيبل).
:::

::: q wan-layers
- Layer 1 (Physical) و Layer 2 (Data Link).
:::

::: q lan-vs-wan
- المساحة: LAN منطقة صغيرة، و WAN منطقة كبيرة.
- الاستخدام: LAN يربط الأجهزة المحلية، و WAN يربط مواقع ومستخدمين بعيدين.
- الملكية: الـ LAN تملكه الشركة، والـ WAN تملكه شركات الاتصالات. رتّبها في جدول.
:::

::: q wan-terms
- يحط البيانات على الـ local loop ← DCE.
- يفصل أجهزة العميل عن المزوّد ← Demarcation point.
- الكيبل من الـ CPE إلى الـ CO ← Local loop.
- مبنى المزوّد المحلي ← Central office. (والـ CPE ما يُستخدم.)
:::
