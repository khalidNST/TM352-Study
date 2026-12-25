---
num: 5
old: 5
slug: ospf
topic: ospf
label: OSPF
en: OSPF *Concepts*
ar: مفاهيم OSPF
block: CCNA-3 · Modules 1–2
---

## الـ DR والـ BDR · DR and BDR {#o-dr keys="ospf-dr-role,ospf-priority0,ospf-force-dr,ospf-dr-fail" src="m01-ospf-concepts.pdf:p21-p22; m02-ospf-config.pdf:p23,p30-p33; exams.pdf:p23,p69,p85,p88"}

::: terms
- {#t-o-multiaccess} **Multiaccess network**: a network (like Ethernet) where many OSPF routers connect to the same link.
  ع: الشبكة متعددة الوصول: شبكة مثل Ethernet فيها كذا راوتر OSPF على نفس الخط.
- {#t-o-dr} **DR (Designated Router)**: on a multiaccess network, the router that collects and sends out the LSAs. The other routers form full adjacencies only with the DR and BDR, so there are fewer adjacencies and less LSA flooding.
  ع: الـ DR: على الشبكة متعددة الوصول، هو الراوتر اللي يجمع الـ LSAs ويوزّعها. الباقين يسوون علاقة كاملة معه ومع الـ BDR بس، فتقل العلاقات ويقل الإغراق بالرسائل.
- {#t-o-bdr} **BDR (Backup DR)**: takes over if the DR fails; then a new BDR is elected.
  ع: الـ BDR: الاحتياطي، لو طاح الـ DR يصير هو الـ DR، وبعدين ينتخبون BDR جديد.
- {#t-o-drother} **DROTHER**: a router that is neither DR nor BDR.
  ع: الـ DROTHER: أي راوتر مو DR ولا BDR.
- {#t-o-election} **DR/BDR election**: highest interface priority wins; if the priorities are equal (default 1), the highest router ID wins. Second highest = BDR.
  ع: الانتخاب: أعلى priority على المنفذ يفوز. ولو الـ priority متساوية (الافتراضي 1)، أعلى Router ID يفوز. والثاني يصير BDR.
- {#t-o-prio} **ip ospf priority**: interface command, 0 to 255. Priority 0 = the router can never be DR or BDR. Priority 255 makes it win the election.
  ع: أمر ip ospf priority على المنفذ، من 0 إلى 255. صفر يعني ما يصير DR ولا BDR أبداً، و 255 يخليه يفوز.
:::

لو عندك كذا راوتر على [[t-o-multiaccess|نفس الشبكة]] وكل واحد يكلّم الكل، الرسائل بتصير فوضى. عشان كذا OSPF ينتخب [[t-o-dr|DR]] هو اللي يجمع ويوزّع، و[[t-o-bdr|BDR]] احتياطي. [[t-o-election|الانتخاب]]: أعلى priority، ولو متساوية أعلى Router ID. ولو تبي راوتر معيّن يصير DR دايماً، ارفع [[t-o-prio|الـ priority]] حقه.

```cli
R3(config)# interface g0/0
R3(config-if)# ip ospf priority 255
```

::: q ospf-dr-role
- الـ DR يجمع الـ LSAs ويوزّعها على الشبكة متعددة الوصول.
- بدل ما كل راوتر يسوي علاقة كاملة مع الكل، يسوونها مع الـ DR والـ BDR بس، فيقل الحمل (overhead) والإغراق بالرسائل.
:::

::: q ospf-priority0
- الراوتر ما يدخل انتخاب DR/BDR على هذي الشبكة أبداً، يصير DROTHER، بس يكمل شغله كراوتر OSPF عادي.
:::

::: q ospf-force-dr
- ارفع الـ priority على منفذه لأعلى من الباقين، مثلاً ip ospf priority 255 (الافتراضي 1، والمدى 0 إلى 255).
- أو حط Router IDs يدوي وخلّه هو صاحب أعلى Router ID.
:::

::: q ospf-dr-fail
- الـ BDR يصير هو الـ DR الجديد، وبعدها ينتخبون BDR جديد.
:::

## المناطق · Single-area and multiarea {#o-areas keys="ospf-multiarea,ospf-single-multi" src="m01-ospf-concepts.pdf:p8-p9; exams.pdf:p4,p35,p69,p88,p95"}

::: terms
- {#t-o-area} **OSPF area**: a group of routers that share the same link-state information in their LSDBs.
  ع: الـ area: مجموعة راوترات عندهم نفس معلومات حالة الروابط في الـ LSDB.
- {#t-o-single} **Single-area OSPF**: all routers belong to one area.
  ع: OSPF بمنطقة وحدة: كل الراوترات في area وحدة.
- {#t-o-multi} **Multiarea OSPF**: the network is divided into many areas connected to the backbone, area 0.
  ع: OSPF بكذا منطقة: الشبكة مقسومة لمناطق، وكلها متصلة بالـ backbone اللي هي area 0.
- {#t-o-multi-adv} **Multiarea advantages**: smaller routing tables and LSDB; less CPU and memory on the routers; LSA flooding stays inside each area, so a change affects one area only; easier to scale.
  ع: مميزات تعدد المناطق: جداول توجيه و LSDB أصغر، وحمل أقل على المعالج والذاكرة، والـ LSAs تظل داخل كل منطقة فأي تغيير يأثر على منطقته بس، والشبكة تكبر بسهولة.
- {#t-o-internal} **Internal router**: a router that has all its interfaces in the same area.
  ع: الراوتر الداخلي (internal router): كل منافذه في نفس الـ area.
:::

في [[t-o-single|المنطقة الوحدة]] كل راوتر يعرف كل شي عن الشبكة، وهذا يكبر مع الشبكة. في [[t-o-multi|تعدد المناطق]] نقسّم الشبكة، فكل راوتر يعرف تفاصيل منطقته بس، وهذا يعطي [[t-o-multi-adv|المميزات]]: جداول أصغر، وحمل أقل، وأي تغيير يظل داخل منطقته.

::: q ospf-multiarea
- جداول توجيه أصغر.
- حمل أقل من تحديثات حالة الروابط (معالج وذاكرة أقل).
- أي تغيير يظل داخل منطقته، لأن إغراق الـ LSAs يوقف عند حدودها. وحدة منها تكفي للسؤال.
:::

::: q ospf-single-multi
- Single-area: كل الراوترات في منطقة وحدة.
- Multiarea: الشبكة مقسومة لمناطق، وكلها متصلة بالـ backbone اللي هي area 0.
:::

## الرسائل والجداول والحالات · Packets, databases and states {#o-packets keys="ospf-lsp,ospf-db,ospf-states" src="m01-ospf-concepts.pdf:p4-p5,p12,p16-p17; exams.pdf:p4,p23,p36"}

::: terms
- {#t-o-hello} **Hello**: discovers neighbors and builds adjacencies between them.
  ع: الـ Hello: يكتشف الجيران ويبني العلاقات معهم.
- {#t-o-dbd} **DBD (Database Description)**: checks database synchronization between routers.
  ع: الـ DBD: يتأكد إن قواعد البيانات متطابقة بين الراوترات.
- {#t-o-lsr} **LSR (Link-State Request)**: requests specific link-state records from another router.
  ع: الـ LSR: يطلب معلومات معيّنة من راوتر ثاني.
- {#t-o-lsu} **LSU (Link-State Update)**: in the exam list, but it is the packet that is not used in the table.
  ع: الـ LSU: موجود في قائمة السؤال، بس هو النوع الزايد اللي ما يُستخدم في الجدول.
- {#t-o-lsack} **LSAck**: acknowledges the other packet types.
  ع: الـ LSAck: يأكّد استلام باقي الأنواع.
- {#t-o-db} **Three databases**: link-state, forwarding and adjacency. The forwarding database creates the routing table; the adjacency database creates the neighbor table.
  ع: القواعد الثلاث: link-state و forwarding و adjacency. الـ forwarding يطلع منها جدول التوجيه، والـ adjacency يطلع منها جدول الجيران.
- {#t-o-states} **OSPF states**: Down (no Hello received) → Init (Hello received) → Two-Way → ExStart → Exchange (routers exchange DBD packets) → Loading → Full (the link-state database is fully synchronized).
  ع: الحالات بالترتيب: Down ما وصل Hello، ثم Init وصل Hello، ثم Two-Way، ثم ExStart، ثم Exchange يتبادلون DBD، ثم Loading، ثم Full قاعدة البيانات متطابقة. والسؤال جا عن أربع: Down و Init و Exchange و Full.
:::

كل رسالة لها كلمة تكشفها: [[t-o-hello|Hello]] = neighbors، [[t-o-dbd|DBD]] = synchronization، [[t-o-lsr|LSR]] = requests، [[t-o-lsack|LSAck]] = acknowledges، و[[t-o-lsu|LSU]] هو الزايد. وفي [[t-o-db|قواعد البيانات]] أهم سؤال: **جدول التوجيه يجي من forwarding database**. والجيران يمرون بـ[[t-o-states|الحالات]] من Down لين Full.

::: q ospf-lsp
- Hello: يكتشف الجيران ويبني العلاقات.
- DBD: يتأكد من تطابق قاعدة البيانات.
- LSR: يطلب معلومات معيّنة. LSAck: يأكّد الاستلام.
- انتبه: فيه نوع واحد ما يُستخدم في الجدول (في Fall 2024/2025 هو LSU).
:::

::: q ospf-db
- جدول التوجيه (routing table) ← Forwarding database.
- جدول الجيران ← Adjacency database.
:::

::: q ospf-states
- Hello وصل من الجار ← Init.
- ما وصل ولا Hello ← Down.
- قاعدة البيانات متطابقة بالكامل ← Full.
- يتبادلون DBD ← Exchange.
:::

## الـ Router ID {#o-rid keys="ospf-rid" src="m01-ospf-concepts.pdf:p18; m02-ospf-config.pdf:p5-p7; exams.pdf:p88,p95"}

::: terms
- {#t-o-rid} **Router ID**: a number written like an IP address that identifies each OSPF router. It is used in the DR election.
  ع: الـ Router ID: رقم مكتوب مثل عنوان IP، يميّز كل راوتر OSPF، ويُستخدم في انتخاب الـ DR.
- {#t-o-rid-order} **Router ID order**: 1) the router-id command; 2) else the highest IPv4 address of any loopback interface; 3) else the highest active IPv4 address of a physical interface.
  ع: ترتيب اختيار الـ Router ID: أول شي أمر router-id لو موجود، وإذا ما فيه أعلى عنوان loopback، وإذا ما فيه loopback أعلى عنوان منفذ فعلي شغّال.
- {#t-o-loopback} **Loopback interface**: a loopback address is chosen before any physical interface address, even if it is smaller.
  ع: الـ loopback: عنوانه ينختار قبل أي منفذ فعلي، حتى لو كان أصغر.
:::

[[t-o-rid-order|الترتيب]] هو كل السؤال: اليدوي أول، بعدين [[t-o-loopback|الـ loopback]] (حتى لو عنوانه أصغر من عنوان منفذ فعلي)، بعدين المنفذ الفعلي الأعلى.

::: ex
الـ DR هو الراوتر صاحب أعلى Router ID (لو الـ priority متساوية).
G0/1 190.160.20.150، G0/2 200.15.20.5، G1/1 56.15.20.200، G1/2 172.10.9.15، Lo1 15.75.70.111
ما فيه router-id يدوي، وفيه loopback ← Router ID = 15.75.70.111 (مع إن 200.15.20.5 أعلى)
:::

::: q ospf-rid
- 1) أمر router-id المكتوب يدوي (أعلى أولوية).
- 2) إذا ما فيه، أعلى عنوان على أي loopback.
- 3) إذا ما فيه loopback، أعلى عنوان على منفذ فعلي شغّال.
- مثال May 2026: الجواب 15.75.70.111 لأنه الـ loopback، حتى لو 200.15.20.5 أكبر.
:::
