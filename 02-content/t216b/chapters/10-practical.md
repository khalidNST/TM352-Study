---
num: 10
old: 10
slug: practical
topic: practical
label: PRACTICAL
en: Part *3*
ar: العملي: OSPF و ACL و NAT و wildcard و syslog
block: Part 3 · 24 marks (+ Part 2 practice)
practical: true
---

## كيف تنبني أسئلة الفاينل · How final questions are built {#p-build src="All 14 exam papers in exams.pdf"}

الجزء الثالث (24 درجة) سؤالين طوال، وتقريباً كل اختبار فيه نفس الشي: **إعداد OSPF على راوتر** من رسم، وبعده سؤال ثاني فيه **ACL** أو **NAT** أو **wildcard** أو **syslog**. الأسئلة تتكرر بنفس الكلمات، فلو عرفت وش تطلب كل جملة، الحل يصير نسخ.

### هيكل سؤال OSPF · The OSPF question skeleton {#p-build-ospf}

::: say
Q: OSPF was configured on all routers except R3. All the directly connected networks … were advertised.
A: R3 is the only router you configure; the other routers already advertise their networks.

هذي جملة البداية دايماً. معناها: الراوترات الثانية خلاص، وأنت تشتغل على راوتر واحد بس.
:::

::: say
Q: Determine the number of networks that are directly connected to R3 and the number of remote networks.
A: Count the networks on R3's interfaces (direct) and all the other networks in the figure (remote).

عدّ الشبكات اللي على منافذ الراوتر نفسه (حتى رابط الإنترنت)، وكل الباقي في الرسم بعيدة.
:::

::: say
Q: List all the directly connected networks (the prefix and the prefix length).
A: 172.16.0.4/30, 192.168.1.0/24, …

اكتب كل شبكة بالـ network address و /prefix، مو عنوان المنفذ.
:::

::: say
Q: Enable OSPF … the process ID is 99 – you are in a privilege mode.
A: configure terminal → router ospf 99

الجملة اللي بعد الشرطة هي المود. «User Exec» يعني enable ثم configure terminal. «privilege» يعني configure terminal. «global configuration» يعني الأمر مباشرة.
:::

::: say
Q: Configure the router ID 10.20.50.159.
A: router-id 10.20.50.159

داخل router configuration mode.
:::

::: say
Q: Advertise all the directly connected networks … Note: do not advertise the network connected to the Internet.
A: network <address> <wildcard> area 0 for each direct network, except the Internet one.

لكل شبكة مباشرة سطر network، والـ wildcard = 255.255.255.255 ناقص الـ mask. والإنترنت تنكتب في القائمة بس ما تنعلن.
:::

::: say
Q: Disable the advertisement of OSPF on the LAN (Gigabit) interfaces.
A: passive-interface g0/0 (one line per LAN interface)

الـ passive يوقف رسائل OSPF على المنفذ، والشبكة تظل معلنة.
:::

::: say
Q: Configure a default static route via the exit interface S0/0/0 / via the next hop 195.17.25.130.
A: ip route 0.0.0.0 0.0.0.0 s0/0/0 / ip route 0.0.0.0 0.0.0.0 195.17.25.130

أمر global configuration، ويكون على الراوتر اللي متصل بالإنترنت.
:::

::: say
Q: Propagate / advertise the default route to all other routers.
A: default-information originate

داخل router configuration mode، على نفس الراوتر اللي عليه الـ default route.
:::

### هيكل سؤال تصحيح الـ ACL · The ACL troubleshooting skeleton {#p-build-acl}

::: say
Q: The company wants to apply its internal policy … (a list of who may reach what).
A: This list is the truth. Compare every line of the ACL with it.

القائمة النقطية هي المطلوب. اقراها نقطة نقطة.
:::

::: say
Q: R3#show running-config … interface … ip access-group N in|out … access-list N …
A: Check the interface, the direction, the number N, and every ACE.

هنا الإعداد الحالي، والغلط مخبّى فيه: منفذ غلط، أو اتجاه غلط، أو رقم القائمة على المنفذ مو نفس رقم الأسطر، أو سطر فيه عنوان أو permit/deny غلط.
:::

::: say
Q: After applying the ACL … the administrator noticed that … Identify the problem and explain what should be done.
A: Name the one mismatch, then write the fix commands (no ip access-group … then the right line).

الجملة «noticed that» تقول لك وين المشكلة بالضبط: مين يقدر وهو ممنوع، أو مين ممنوع وهو مسموح. اكتب المشكلة بجملة، بعدين أوامر الحل.
:::

### هيكل سؤال NAT و syslog · NAT and syslog skeletons {#p-build-nat}

::: say
Q: Complete the missing parts of the configuration (ip nat pool … __A__ … list 1 pool __C__ overload … ip nat __D__).
A: pool name, first/last address, ACL network, inside/outside on the right interfaces.

كل فراغ له مكان ثابت: الفراغ بعد اسم الـ pool أول وآخر عنوان، والفراغ في access-list الشبكة الداخلية، والفراغ بعد pool نفس اسم الـ pool، وبعد ip nat يا inside يا outside حسب المنفذ.
:::

::: say
Q: NAT is not working properly … identify the problem.
A: Pool name mismatch, or inside/outside on the wrong interface (or both interfaces the same).

شيّك على شيئين بس: الاسم بعد pool في ip nat inside source لازم نفس اسم ip nat pool، ولازم منفذ inside ومنفذ ثاني outside.
:::

::: say
Q: Having received the following syslog message, determine: Facility, Severity, MNEMONIC, Message.
A: %FACILITY-SEVERITY-MNEMONIC: description

الكلمة بعد % هي الـ facility، والرقم الـ severity، والكلمة بعده الـ mnemonic، والباقي بعد النقطتين الـ description.
:::

::: cues
:::

### فهرس الإشارات · Cue index {#p-build-index src="02-content/t216b/CUES.md"}

كل إشارة جملة حقيقية من اختبار، ومعها اللي المصحح يتوقعه. الرقم = كم مرة جات.

::: cueindex
:::

## إعداد OSPF · Configure OSPF (Part 3) {#p-ospf src="m02-ospf-config.pdf:p4-p16,p51; exams.pdf (every Part 3)"}

هذا أكثر سؤال تكرر في المادة كلها: جا في 13 من 14 اختبار. الخطوات دايماً نفسها، وتحت كل خطوة السؤال المتكرر، وبعدها كل اختبار محلول مع رسمه.

### الشبكات المباشرة والبعيدة · Direct and remote networks {#p-ospf-count keys="ospf-cfg-count,ospf-cfg-list" src="m01-ospf-concepts.pdf:p3; exams.pdf"}

::: terms
- {#t-p-direct} **Directly connected network**: a network on one of the router's own interfaces (including the link to the Internet).
  ع: الشبكة المباشرة: شبكة على منفذ من منافذ الراوتر نفسه، حتى لو كانت رابط الإنترنت.
- {#t-p-remote} **Remote network**: any other network in the figure; the router learns it from its neighbors through OSPF.
  ع: الشبكة البعيدة: أي شبكة ثانية في الرسم، والراوتر يتعلّمها من جيرانه عن طريق OSPF.
- {#t-p-prefix} **Prefix and prefix length**: the network address with /n, for example 172.16.0.4/30 (not the interface address .6).
  ع: الـ prefix والطول: عنوان الشبكة مع /n، مثل 172.16.0.4/30، مو عنوان المنفذ نفسه.
:::

حط إصبعك على الراوتر وامشِ على كل خط طالع منه: كل خط [[t-p-direct|شبكة مباشرة]]. بعدين عدّ كل الشبكات الباقية في الرسم: هذي [[t-p-remote|البعيدة]]. واكتب كل وحدة بـ[[t-p-prefix|الـ prefix]].

::: q ospf-cfg-count
- المباشرة: كل شبكة على منفذ من منافذ الراوتر (اعدّ رابط الإنترنت معها).
- البعيدة: كل الشبكات الثانية في الرسم.
- اكتب الجواب بجملة: «4 directly connected networks and 5 remote networks».
:::

::: q ospf-cfg-list
- لكل منفذ اكتب عنوان الشبكة مع /prefix، مثل 172.16.0.4/30، مو عنوان المنفذ.
- لا تنسى رابط الإنترنت في القائمة، حتى لو ما راح تعلنه.
:::

### الأوامر الأساسية · The main commands {#p-ospf-cmds keys="ospf-cfg-enable,ospf-cfg-network,ospf-cfg-passive,ospf-cfg-rid" src="m02-ospf-config.pdf:p4-p16"}

::: terms
- {#t-p-modes} **IOS modes**: User EXEC (R1>), Privileged EXEC (R1#), Global config (R1(config)#), Router config (R1(config-router)#), Interface config (R1(config-if)#). enable goes from > to #; configure terminal goes from # to (config)#.
  ع: المودات: User EXEC علامته >، و Privileged علامته #، و Global config علامته (config)#، و Router config علامته (config-router)#، و Interface config علامته (config-if)#. أمر enable ينقلك من > إلى #، و configure terminal من # إلى (config)#.
- {#t-p-routerospf} **router ospf process-id**: global configuration command that starts OSPF and enters router configuration mode. The process ID (1-65535) is local to the router.
  ع: router ospf مع رقم العملية: أمر global يشغّل OSPF ويدخلك router configuration mode. ورقم العملية محلي للراوتر.
- {#t-p-network} **network address wildcard area id**: router configuration command that turns on OSPF on the interfaces in that network and advertises it.
  ع: أمر network مع العنوان والـ wildcard والـ area: يشغّل OSPF على المنافذ اللي في هذي الشبكة ويعلنها.
- {#t-p-passive} **passive-interface**: router configuration command that stops OSPF messages (Hellos) on an interface; the network is still advertised. Used on LAN interfaces with no OSPF neighbors.
  ع: passive-interface يوقف رسائل OSPF على المنفذ، والشبكة تظل معلنة. نستخدمه على منافذ الـ LAN اللي ما فيها راوترات.
- {#t-p-rid} **router-id a.b.c.d**: router configuration command that sets the router ID by hand (the recommended way).
  ع: router-id يحدد الـ Router ID بيدك، وهي الطريقة المفضلة.
:::

أول شي شيّك [[t-p-modes|المود]] في الملاحظة، وكل مود له علامة في الـ prompt. بعدين [[t-p-routerospf|router ospf]] يدخلك وضع الراوتر، وفيه تكتب [[t-p-rid|router-id]] و[[t-p-network|network]] و[[t-p-passive|passive-interface]].

```cli
R4> enable
R4# configure terminal
R4(config)# router ospf 88
R4(config-router)# router-id 190.190.190.190
R4(config-router)# network 180.20.120.0 0.0.0.63 area 0
R4(config-router)# passive-interface g0/0
```

::: q ospf-cfg-enable
- الأمر: router ospf ورقم العملية اللي في السؤال.
- قبله شيّك المود: User EXEC يعني enable ثم configure terminal، و privilege يعني configure terminal، و global يعني الأمر مباشرة.
:::

::: q ospf-cfg-network
- لكل شبكة مباشرة: network ثم عنوان الشبكة ثم الـ wildcard ثم area 0.
- الـ wildcard = 255.255.255.255 ناقص الـ subnet mask (مثلاً /30 = 0.0.0.3، و /25 = 0.0.0.127).
- لو قال «do not advertise the network connected to the Internet» لا تكتب لها network.
:::

::: q ospf-cfg-passive
- passive-interface ثم اسم منفذ الـ LAN، سطر لكل منفذ.
- الشبكة تظل معلنة، بس ما ينرسل عليها Hello.
:::

::: q ospf-cfg-rid
- router-id ثم الرقم، داخل router configuration mode.
:::

### الـ default route والـ loopback · Default route and loopback {#p-ospf-default keys="default-route,default-originate,loopback" src="m02-ospf-config.pdf:p7,p51"}

::: terms
- {#t-p-iproute} **ip route 0.0.0.0 0.0.0.0 exit-interface | next-hop**: global configuration command for the default static route, on the router connected to the Internet.
  ع: أمر الـ default route: global configuration، على الراوتر المتصل بالإنترنت، وتكتب بعده المنفذ أو الـ next hop.
- {#t-p-originate} **default-information originate**: router configuration command that sends (propagates) the default static route to the other OSPF routers.
  ع: default-information originate يخلي الراوتر ينشر الـ default route لباقي راوترات OSPF.
- {#t-p-loop} **interface loopback n + ip address**: creates a loopback interface and gives it an address (from global configuration mode).
  ع: interface loopback ثم ip address: يسوي منفذ loopback ويعطيه عنوان.
:::

ثلاث أوامر تجي آخر السؤال: [[t-p-iproute|ip route]] في global، و[[t-p-originate|default-information originate]] في router config على نفس الراوتر، و[[t-p-loop|الـ loopback]] لو طلبه.

```cli
R1(config)# ip route 0.0.0.0 0.0.0.0 g0/0
R1(config)# router ospf 10
R1(config-router)# default-information originate
R1(config-router)# exit
R1(config)# interface loopback 15
R1(config-if)# ip address 200.200.200.200 255.255.255.224
```

::: q default-route
- ip route 0.0.0.0 0.0.0.0 ثم المنفذ أو الـ next hop اللي في السؤال.
- الأمر في global configuration mode، مو router mode.
:::

::: q default-originate
- default-information originate، داخل router configuration mode، على الراوتر اللي عليه الـ default route.
:::

::: q loopback
- interface loopback ثم الرقم.
- ip address ثم العنوان والـ mask اللي في السؤال. ولو المود privilege ابدأ بـ configure terminal.
:::

### Fall SEP 2024/2025: R3 {#p-ex-sep24 src="exams.pdf:p6-p7"}

::: fig topo-sep24
:::

```cli
R3(config)# router ospf 65
R3(config-router)# router-id 180.20.5.5
R3(config-router)# exit
R3(config)# ip route 0.0.0.0 0.0.0.0 s0/0/0
R3(config)# router ospf 65
R3(config-router)# network 172.16.0.4 0.0.0.3 area 0
R3(config-router)# network 192.168.1.0 0.0.0.255 area 0
R3(config-router)# network 192.168.2.0 0.0.0.255 area 0
R3(config-router)# passive-interface g0/0
R3(config-router)# passive-interface g0/1
R3(config-router)# default-information originate
```

::: fix
Q: Fall SEP 2024/2025 key, part A: R3's Internet network is "20.20.20.0/30".
A: ⚠ تصحيح: the figure shows 200.20.20.0/30 (R3 S0/0/0 .1, Internet .2).

الرسم مكتوب فيه 200.20.20.0/30، والمفتاح نقص 0. اكتب [[t-p-prefix|الـ prefix]] زي الرسم بالضبط. والشبكة هذي ما تنعلن لأن السؤال قال «do not advertise the network connected to the Internet».
:::

### January 2025: R1 {#p-ex-jan25 src="exams.pdf:p12-p13"}

::: fig topo-jan25
:::

```cli
R1# configure terminal
R1(config)# router ospf 99
R1(config-router)# router-id 10.20.50.159
R1(config-router)# network 192.168.1.0 0.0.0.255 area 0
R1(config-router)# network 192.168.2.0 0.0.0.255 area 0
R1(config-router)# network 10.98.0.0 0.0.0.3 area 0
R1(config-router)# network 10.98.0.4 0.0.0.3 area 0
R1(config-router)# network 10.98.0.8 0.0.0.3 area 0
R1(config-router)# passive-interface g0/0
R1(config-router)# passive-interface g0/1
```

::: fix
Q: January 2025 key, part E: "Network 192.168.1.0 .0.0.255 area 0".
A: ⚠ تصحيح: network 192.168.1.0 0.0.0.255 area 0 (the wildcard lost its first 0).

غلطة كتابة: [[t-a-wild|الـ wildcard]] لازم أربع خانات، 0.0.0.255.
:::

### Summer 2025: R4 {#p-ex-sum25 src="exams.pdf:p19-p20"}

::: fig topo-sum25
:::

```cli
R4> enable
R4# configure terminal
R4(config)# router ospf 88
R4(config-router)# router-id 190.190.190.190
R4(config-router)# network 180.20.120.0 0.0.0.63 area 0
R4(config-router)# network 192.30.88.0 0.0.0.3 area 0
R4(config-router)# network 192.30.88.4 0.0.0.3 area 0
R4(config-router)# network 192.30.88.8 0.0.0.3 area 0
R4(config-router)# passive-interface g0/0
R1(config)# ip route 0.0.0.0 0.0.0.0 g0/0
R1(config-router)# default-information originate
```

آخر سطرين على R1، لأنه الراوتر المتصل بالإنترنت (G0/0 على 209.25.17.192/30).

### Fall SEP 2025/2026: R3 {#p-ex-sep25 src="exams.pdf:p25-p26"}

::: fig topo-sep25
:::

```cli
R3(config)# ip route 0.0.0.0 0.0.0.0 195.17.25.130
R3(config)# router ospf 77
R3(config-router)# network 192.168.1.0 0.0.0.255 area 0
R3(config-router)# network 192.168.2.0 0.0.0.127 area 0
R3(config-router)# network 192.168.3.0 0.0.0.63 area 0
R3(config-router)# network 172.16.5.4 0.0.0.3 area 0
R3(config-router)# passive-interface g0/0/0
R3(config-router)# passive-interface g0/0/1
R3(config-router)# passive-interface g0/1/0
R3(config-router)# default-information originate
```

::: fix
Q: Fall SEP 2025/2026 key, part c: "Ip route 0.0.0.0 0.0.0.0 195.17.25.30".
A: ⚠ تصحيح: the question gives the next hop 195.17.25.130, so: ip route 0.0.0.0 0.0.0.0 195.17.25.130.

السؤال نفسه قال 195.17.25.130، والرسم بعد: الإنترنت عنوانه .130 على 195.17.25.128/30. المفتاح نقص رقم 1.
:::

::: fix
Q: Fall SEP 2025/2026 key, parts b and d: R3's serial network is "172.16.5.0/30" and "Network 172.16.5.0 0.0.0.3 area 0".
A: ⚠ تصحيح: R3 S0/0/0 is .6 on 172.16.5.4/30, so the network is 172.16.5.4/30 and the command is network 172.16.5.4 0.0.0.3 area 0. (172.16.5.0/30 is the R1–R2 link, a remote network.)

شوف الرسم: الخط بين R3 و R1 مكتوب عليه 172.16.5.4/30، وطرف R3 هو .6. أما 172.16.5.0/30 فهي بين R1 و R2، يعني [[t-p-remote|بعيدة]] عن R3. الـ network command لازم يطابق شبكة على منفذ R3، وإلا ما يشتغل OSPF على هذا المنفذ.
:::

### May 2023: R3 {#p-ex-may23 src="exams.pdf:p31-p32"}

::: fig topo-may23
:::

```cli
R3(config)# interface loopback 3
R3(config-if)# ip address 150.30.5.100 255.255.255.224
R3(config-if)# exit
R3(config)# router ospf 37
R3(config-router)# network 10.0.0.0 0.0.0.3 area 0
R3(config-router)# network 10.0.0.4 0.0.0.3 area 0
R3(config-router)# network 200.20.10.0 0.0.0.127 area 0
R3(config-router)# network 190.20.40.0 0.0.0.255 area 0
R2(config)# ip route 0.0.0.0 0.0.0.0 g0/0
R2(config-router)# default-information originate
```

::: fix
Q: May 2023 (and August 2023): a loopback is configured but the key does not advertise it. Is the key wrong?
A: The key is acceptable. The count in part A was asked before the loopback was made, and the loopback mainly gives a stable router ID. Advertising it is optional: network 150.30.5.96 0.0.0.31 area 0 (150.30.5.100/27 is in 150.30.5.96/27).

السؤال قال «advertise all the directly connected networks»، والـ loopback بعد ما تسويه يصير شبكة مباشرة. فلو أضفت سطره ما يكون غلط، بس المفتاح ما طلبه. انتبه لو أضفته: عنوان الشبكة 150.30.5.96 مو 150.30.5.100، لأن /27 تبدأ كل 32.
:::

### SEP 2022 (updated 2025): R2 {#p-ex-sep22u src="exams.pdf:p50-p51"}

::: fig topo-sep22u
:::

```cli
R2# configure terminal
R2(config)# router ospf 157
R2(config-router)# network 10.0.0.4 0.0.0.3 area 0
R2(config-router)# network 10.0.0.8 0.0.0.3 area 0
R2(config-router)# network 170.20.5.0 0.0.0.127 area 0
R2(config-router)# passive-interface g0/0
R2(config-router)# passive-interface g0/1
R3(config-router)# exit
R3(config)# ip route 0.0.0.0 0.0.0.0 200.20.10.7
R3(config)# router ospf 157
R3(config-router)# default-information originate
```

::: fix
Q: SEP 2022 (updated 2025), part F: "On Router R3 configure a default static route … Note: you are in the router configuration mode of R3".
A: ⚠ تصحيح: ip route is a global configuration command. From router configuration mode, type exit first, then ip route 0.0.0.0 0.0.0.0 200.20.10.7.

[[t-p-iproute|ip route]] ما يشتغل داخل (config-router)#. لازم تطلع بـ exit لـ (config)# أول. وانتبه: السؤال يقول «directly connected networks to R3» وهو يقصد R2، والمفتاح ما أعلن 172.16.2.0/24 لأنها جهة الإنترنت.
:::

### May 2024: R3 {#p-ex-may24 src="exams.pdf:p37-p38"}

::: fig topo-may24
:::

```cli
R3(config)# router ospf 158
R3(config-router)# network 192.168.0.0 0.0.0.127 area 0
R3(config-router)# network 15.0.140.8 0.0.0.3 area 0
R3(config-router)# network 172.16.151.0 0.0.0.63 area 0
R3(config-router)# network 15.0.140.4 0.0.0.3 area 0
R3(config-router)# passive-interface g0/0
R3(config-router)# passive-interface g0/1
R2(config)# ip route 0.0.0.0 0.0.0.0 g0/1
R2(config-router)# default-information originate
```

::: fix
Q: May 2024, part F: the question first says R2 forgot the default route, then asks to configure it "on R4" and advertise it.
A: Use R2 for both lines: R2 has the Internet link (G0/1 on 200.200.50.0/30). The key writes ip route … G0/1 and default-information originate.

الإنترنت متصل بـ R2 بس، فالـ default route والـ originate على R2. كلمة «R4» في السؤال غلطة.
:::

### January 2023: R3 {#p-ex-jan23 src="exams.pdf:p44-p45"}

::: fig topo-jan23
:::

```cli
R3(config)# router ospf 15
R3(config-router)# router-id 5.2.4.19
R3(config-router)# network 10.0.0.4 0.0.0.3 area 0
R3(config-router)# network 10.0.0.0 0.0.0.3 area 0
R3(config-router)# network 192.16.5.0 0.0.0.255 area 0
R3(config-router)# network 172.32.1.0 0.0.0.255 area 0
R3(config-router)# passive-interface g0/0
R1(config)# ip route 0.0.0.0 0.0.0.0 g0/1
R1(config-router)# default-information originate
```

الـ passive على G0/0 بس: G0/1 متصل بالسويتش S1 ومعه R1 و R2، فلو خليته passive تنقطع العلاقة معهم على هذا الخط.

### August 2023: R1 {#p-ex-aug23 src="exams.pdf:p63-p64"}

::: fig topo-aug23
:::

```cli
R1(config)# interface loopback 15
R1(config-if)# ip address 200.200.200.200 255.255.255.224
R1(config-if)# exit
R1(config)# router ospf 195
R1(config-router)# router-id 10.20.30.40
R1(config-router)# network 192.0.1.0 0.0.0.255 area 0
R1(config-router)# network 172.16.0.0 0.0.0.3 area 0
R1(config-router)# network 172.16.0.4 0.0.0.3 area 0
R1(config-router)# network 172.16.0.12 0.0.0.3 area 0
R1(config-router)# passive-interface g0/0
```

::: fix
Q: August 2023, part A: "4 directly connected networks and 3 remote networks".
A: ⚠ راجع: the figure has 4 other networks (192.168.2.0/24, 172.16.0.8/30, 190.15.0.0/24 and the Internet link 200.168.0.0/24). The key's 3 leaves out the Internet link.

لو الراوترات الثانية أعلنت «all the directly connected networks» فرابط الإنترنت على R3 بعد يُعلن، فيصير العدد 4. اكتب 3 زي المفتاح، وأضف جملة: «plus the Internet link, if R3 advertises it».
:::

### Fall 2021/2022: R2 {#p-ex-f2122 src="exams.pdf:p71-p72"}

::: fig topo-f2122
:::

```cli
R2# configure terminal
R2(config)# interface loopback 10
R2(config-if)# ip address 15.15.15.15 255.255.255.255
R2(config-if)# exit
R2(config)# router ospf 170
R2(config-router)# router-id 5.5.5.5
R2(config-router)# exit
R2(config)# ip route 0.0.0.0 0.0.0.0 199.180.20.2
R2(config)# router ospf 170
R2(config-router)# network 192.168.3.0 0.0.0.255 area 0
R2(config-router)# network 172.16.2.0 0.0.0.255 area 0
R2(config-router)# network 10.0.0.8 0.0.0.3 area 0
R2(config-router)# passive-interface g0/1
```

الـ default route ممكن بالـ next hop (199.180.20.2) أو بالمنفذ (s0/0/1)، والاثنين صح.

### Sep 2022-2023: R2 and R1 {#p-ex-sep2223 src="exams.pdf:p81-p85"}

السؤال الأول على R2 (Figure 1):

::: fig topo-sep2223a
:::

```cli
R2(config)# interface loopback 2
R2(config-if)# ip address 199.20.5.10 255.255.255.192
R2(config-if)# exit
R2(config)# ip route 0.0.0.0 0.0.0.0 172.16.0.5
R2(config)# router ospf 99
R2(config-router)# network 190.20.12.0 0.0.0.255 area 0
R2(config-router)# network 190.20.11.0 0.0.0.255 area 0
R2(config-router)# network 190.20.10.0 0.0.0.255 area 0
R2(config-router)# network 172.16.0.4 0.0.0.3 area 0
R2(config-router)# default-information originate
```

::: fix
Q: Sep 2022-2023 (part ii F): "do not advertise the network connected to the internet" — the key advertises only the three LANs and leaves out 172.16.0.4/30.
A: ⚠ راجع: there is no Internet in this figure. 172.16.0.4/30 is the only link to R1, so without network 172.16.0.4 0.0.0.3 area 0 R1 and R2 never become OSPF neighbors.

المفتاح اعتبر الخط لـ R1 هو الإنترنت لأن الـ default route رايح لـ 172.16.0.5. بس R1 راوتر OSPF، وبدون إعلان الخط ما تنبني العلاقة بينهم، فـ R2 ما يتعلّم شبكات R1 أبداً. لو الرسم في اختبارك نفس هذا، اكتب السطر الرابع ووضّح السبب بجملة.
:::

والسؤال الثاني (part v) على R1، وبعده الـ default route على R2:

::: fig topo-sep2223b
:::

```cli
R1(config)# router ospf 201
R1(config-router)# network 192.168.10.0 0.0.0.255 area 0
R1(config-router)# network 192.168.11.0 0.0.0.255 area 0
R1(config-router)# network 209.165.200.224 0.0.0.3 area 0
R1(config-router)# passive-interface g0/0
R1(config-router)# passive-interface g0/1
R1(config-router)# router-id 2.2.2.2
R2# configure terminal
R2(config)# ip route 0.0.0.0 0.0.0.0 209.165.200.226
R2(config)# router ospf 201
R2(config-router)# default-information originate
```

### May 2026: R3 {#p-ex-may26 src="exams.pdf:p90-p91"}

::: fig topo-may26
:::

```cli
R3(config)# ip route 0.0.0.0 0.0.0.0 s0/0/1
R3(config)# router ospf 33
R3(config-router)# router-id 1.2.3.4
R3(config-router)# network 192.168.3.0 0.0.0.255 area 0
R3(config-router)# network 172.16.5.0 0.0.0.255 area 0
R3(config-router)# passive-interface g0/1
R3(config-router)# passive-interface g0/2
R3(config-router)# default-information originate
```

::: fix
Q: May 2026, part G: "Disable the advertisement of OSPF only on R3 interfaces G0/1 and G0/2."
A: ⚠ راجع: G0/2 is on the shared switch S5 with R1 and R2 (172.16.5.0/24). passive-interface g0/2 stops the Hellos there, so R3 has no OSPF neighbor and learns no routes. Write the key's answer, but know the problem.

السؤال طلب الاثنين فاكتبهم. بس [[t-p-passive|الـ passive]] على منفذ فيه راوترات ثانية يقطع العلاقة معهم، و R3 ما له طريق ثاني لـ R1 و R2. وانتبه بعد: الرسم فيه 172.16.5.0/24 و 172.16.5.0/27 مع بعض، وهذا تداخل في العناوين من الرسم نفسه.
:::

## إعداد الـ ACL · Configure an ACL {#p-acl src="m05-acl-config.pdf:p3-p5,p13-p19; exams.pdf"}

السؤال يعطيك سياسة نقطة نقطة، وأنت تحوّل كل نقطة لسطر. تحت: القواعد، وبعدها كل سؤال من الاختبارات: كل نقطة جنبها السطر اللي تطلعه.

### الـ standard ACL {#p-acl-std keys="acl-std-cfg" src="m05-acl-config.pdf:p3,p5"}

::: terms
- {#t-p-stdsyn} **Standard ACL syntax**: access-list 1-99 permit|deny source wildcard (or host x, or any).
  ع: صيغة الـ standard: access-list ورقم من 1 إلى 99، بعده permit أو deny، بعده المصدر مع الـ wildcard، أو host لجهاز واحد، أو any للكل.
- {#t-p-apply} **Apply an ACL**: interface name, then ip access-group number in|out. "traffic exiting the interface" = out; "traffic entering" = in.
  ع: الربط بالمنفذ: interface وبعده ip access-group والرقم و in أو out. «exiting» يعني out، و«entering» يعني in.
- {#t-p-order} **Order rule**: put a single host before the network it belongs to; finish with permit any (or deny any when the question says "all other traffic is denied").
  ع: قاعدة الترتيب: الجهاز الواحد قبل شبكته، وآخر شي permit any، أو deny any لو السؤال قال الباقي ممنوع.
:::

كل نقطة في السؤال = سطر. «Allow/Forbid traffic from the IP address x» يصير `host x`، و«from network x/24» يصير العنوان مع 0.0.0.255. و[[t-p-order|الترتيب]] مهم: الجهاز قبل شبكته، لأن أول تطابق يفوز. وآخر شي [[t-p-apply|الربط]].

::: q acl-std-cfg
- كل نقطة سطر: access-list ورقم، permit أو deny، والمصدر (host لجهاز، والعنوان مع الـ wildcard لشبكة).
- الجهاز قبل شبكته، وآخر سطر permit any أو deny any حسب السؤال.
- لو طلب التطبيق: interface ثم ip access-group الرقم in أو out.
:::

::: ex
طبّق الـ ACL على S0/0/0 باتجاه in لو الحركة داخلة، و out لو طالعة.
:::

::: aclb ACL 20 on R4 — January 2025
- Allow traffic from network 192.168.1.0/24 => access-list 20 permit 192.168.1.0 0.0.0.255
- Allow traffic from the IP address 192.79.3.10 => access-list 20 permit host 192.79.3.10
- Forbid traffic from the IP address 172.160.0.10 => access-list 20 deny host 172.160.0.10
- Allow traffic from network 172.160.0.0/24 => access-list 20 permit 172.160.0.0 0.0.0.255
- Deny all other traffic => access-list 20 deny any
R4(config)# interface g0/1
R4(config-if)# ip access-group 20 out
:::

::: aclb ACL 99 — Summer 2025
- Forbid traffic from the IP address 172.40.120.155 => access-list 99 deny host 172.40.120.155
- Allow traffic from the IP address 180.20.120.15 => access-list 99 permit host 180.20.120.15
- Forbid traffic from network 180.20.120.0/24 => access-list 99 deny 180.20.120.0 0.0.0.255
- Allow all other traffic => access-list 99 permit any
:::

::: aclb ACL 15 — May 2024
- Allow traffic from host 172.16.151.10 => access-list 15 permit host 172.16.151.10
- Deny traffic from network 172.16.151.0/26 => access-list 15 deny 172.16.151.0 0.0.0.63
- Deny traffic from host 192.168.0.10 => access-list 15 deny host 192.168.0.10
- Allow all other traffic => access-list 15 permit any
:::

::: aclb ACL 15 on R2 — Generally Enhanced 2019/2020
- Allow host 172.16.10.10 => access-list 15 permit host 172.16.10.10
- Forbid all other hosts from network 172.16.10.0/24 => access-list 15 deny 172.16.10.0 0.0.0.255
- Forbid network 172.16.11.0/24 => access-list 15 deny 172.16.11.0 0.0.0.255
- Allow all other networks => access-list 15 permit any
R2(config)# interface g0/1
R2(config-if)# ip access-group 15 out
:::

::: fix
Q: Generally Enhanced 2019/2020 key, 6a: the apply step is only "Ip access-group 15 out".
A: ⚠ تصحيح: ip access-group runs in interface configuration mode, so it needs interface g0/1 before it.

بدون [[t-p-apply|interface g0/1]] الأمر ما يدري على أي منفذ ينطبق. اكتب السطرين دايماً.
:::

::: aclb ACL 10 on R1 — Fall 2021/2022
- Allow traffic from host 190.20.0.10 => access-list 10 permit host 190.20.0.10
- Prevent all the other devices in network 190.20.0.0/24 => access-list 10 deny 190.20.0.0 0.0.0.255
- Prevent traffic from host 192.168.10.1 => access-list 10 deny host 192.168.10.1
- Prevent traffic from network 180.20.0.0/24 => access-list 10 deny 180.20.0.0 0.0.0.255
- Allow all other traffic => access-list 10 permit any
R1(config)# interface s0/0/1
R1(config-if)# ip access-group 10 in
:::

::: aclb ACL 10 — May 2026 (three commands)
- Deny the IP address 172.16.2.10 => access-list 10 deny host 172.16.2.10
- Allow the rest of network 172.16.2.0/24 => access-list 10 permit 172.16.2.0 0.0.0.255
- All other traffic is denied => access-list 10 deny any
:::

### الـ extended ACL {#p-acl-ext keys="acl-ext-cfg" src="m05-acl-config.pdf:p14-p16,p19"}

::: terms
- {#t-p-extsyn} **Extended ACL syntax**: access-list 100-199 permit|deny protocol source wildcard destination wildcard [eq port].
  ع: صيغة الـ extended: access-list ورقم من 100 إلى 199، بعده permit أو deny، بعده البروتوكول، بعده المصدر، بعده الوجهة، وفي الآخر البورت لو فيه.
- {#t-p-ports} **Common ports**: www (http, 80), 443 (https), ftp (21), telnet (23), smtp (25, send email), pop3 (110, receive email). Use tcp with eq; use ip when the policy is about all traffic.
  ع: البورتات المشهورة: www للويب 80، و 443 لـ https، و ftp، و telnet، و smtp لإرسال الإيميل، و pop3 لاستقباله. مع البورت تكتب tcp، ولو الكلام عن كل الحركة تكتب ip.
- {#t-p-extend} **Last line**: permit ip any any (or deny ip any any when all other traffic is denied).
  ع: آخر سطر: permit ip any any، أو deny ip any any لو الباقي ممنوع.
:::

الـ extended مثل الـ standard بس فيه [[t-p-extsyn|بروتوكول ووجهة]]. لو النقطة فيها «web» أو «email» أو «telnet» تكتب tcp مع [[t-p-ports|البورت]]، ولو «all traffic» أو «any destination» تكتب ip. و«send and receive emails» تحتاج سطرين: smtp و pop3.

::: q acl-ext-cfg
- كل نقطة سطر: access-list ورقم من 100، permit أو deny، البروتوكول (ip أو tcp)، المصدر، الوجهة، وبعدها eq والبورت لو فيه.
- web = eq www أو 80، https = eq 443، email = eq smtp و eq pop3 (سطرين).
- آخر سطر permit ip any any (أو deny)، وبعدها interface و ip access-group.
:::

::: aclb ACL 178 (complete the blanks) — Summer 2025
- Forbid host 172.16.152.10 to all networks => access-list 178 deny ip host 172.16.152.10 any
- Allow network 172.16.152.0/24 to the web server 209.200.150.45 => access-list 178 permit tcp 172.16.152.0 0.0.0.255 host 209.200.150.45 eq http
- Allow network 190.16.2.0/24 to send emails to 11.11.11.11 => access-list 178 permit tcp 190.16.2.0 0.0.0.255 host 11.11.11.11 eq smtp
- … and to receive emails => access-list 178 permit tcp 190.16.2.0 0.0.0.255 host 11.11.11.11 eq pop3
- Forbid network 160.160.160.0/24 to network 175.16.20.0/24 => access-list 178 deny ip 160.160.160.0 0.0.0.255 175.16.20.0 0.0.0.255
- Allow all other traffic => access-list 178 permit ip any any
الفراغات: A = any، B = tcp، C = permit، D = 175.16.20.0 0.0.0.255.
:::

::: fix
Q: Summer 2025, the ACL 178 line in the question: "deny ip 160.160.160.0 0.0.0.0.255 __D__".
A: ⚠ تصحيح: the wildcard is 0.0.0.255 (four octets). 0.0.0.0.255 has five.

[[t-a-wild|الـ wildcard]] أربع خانات دايماً. غلطة كتابة في ورقة السؤال نفسها.
:::

::: aclb ACL 150 on R1 — Fall SEP 2025/2026
- Deny network 192.168.9.0/24 to network 192.168.1.0/24 => access-list 150 deny ip 192.168.9.0 0.0.0.255 192.168.1.0 0.0.0.255
- Deny host 192.168.6.10 to host 192.168.3.10 => access-list 150 deny ip host 192.168.6.10 host 192.168.3.10
- Deny network 192.168.5.0/24 to any destination => access-list 150 deny ip 192.168.5.0 0.0.0.255 any
- Allow all other traffic => access-list 150 permit ip any any
R1(config)# interface s0/1/0
R1(config-if)# ip access-group 150 out
:::

::: aclb ACL 120 on R1 — August 2023
- Only host 172.16.1.10 can reach network 172.16.3.0/24 => access-list 120 permit ip host 172.16.1.10 172.16.3.0 0.0.0.255
- … the rest of 172.16.1.0/24 can't => access-list 120 deny ip 172.16.1.0 0.0.0.255 172.16.3.0 0.0.0.255
- All other networks are reachable => access-list 120 permit ip any any
R1(config)# interface g0/1
R1(config-if)# ip access-group 120 in
:::

::: aclb ACL 150 on R3 — Fall 2021/2022
- Only host 200.0.0.10 can reach Server 172.16.2.10 => access-list 150 permit ip host 200.0.0.10 host 172.16.2.10
- … and Server 172.16.1.11 => access-list 150 permit ip host 200.0.0.10 host 172.16.1.11
- The rest of 200.0.0.0/24 can't reach the servers => access-list 150 deny ip 200.0.0.0 0.0.0.255 host 172.16.1.11
- … => access-list 150 deny ip 200.0.0.0 0.0.0.255 host 172.16.2.10
- Network 192.168.1.0/24 can reach 172.16.1.0/24 and 172.16.2.0/24 => access-list 150 permit ip 192.168.1.0 0.0.0.255 172.16.1.0 0.0.0.255
- … => access-list 150 permit ip 192.168.1.0 0.0.0.255 172.16.2.0 0.0.0.255
- Network 192.168.2.0/24 can't reach them => access-list 150 deny ip 192.168.2.0 0.0.0.255 172.16.1.0 0.0.0.255
- … => access-list 150 deny ip 192.168.2.0 0.0.0.255 172.16.2.0 0.0.0.255
- All other traffic is allowed => access-list 150 permit ip any any
R3(config)# interface s0/0/1
R3(config-if)# ip access-group 150 in
:::

::: aclb ACL 100 on R1 — Sep 2022-2023
- From 192.168.2.0/24 only PC2 reaches 192.168.1.0/24 => access-list 100 permit ip host 192.168.2.10 192.168.1.0 0.0.0.255
- … => access-list 100 deny ip 192.168.2.0 0.0.0.255 192.168.1.0 0.0.0.255
- From 192.168.3.0/24 only PC3 reaches PC1 => access-list 100 permit ip host 192.168.3.10 host 192.168.1.10
- … => access-list 100 deny ip 192.168.3.0 0.0.0.255 192.168.1.0 0.0.0.255
- 192.168.4.0/24 except .10, .11, .12 reaches 192.168.1.0/24 => access-list 100 deny ip host 192.168.4.10 192.168.1.0 0.0.0.255
- … => access-list 100 deny ip host 192.168.4.11 192.168.1.0 0.0.0.255
- … => access-list 100 deny ip host 192.168.4.12 192.168.1.0 0.0.0.255
- … => access-list 100 permit ip 192.168.4.0 0.0.0.255 192.168.1.0 0.0.0.255
- All other traffic => access-list 100 permit ip any any
R1(config)# interface g0/0
R1(config-if)# ip access-group 100 out
:::

::: aclb ACL 101 on R4 — Sep 2022-2023
- Only PC4 (192.168.4.10) reaches 192.168.1.0/24 => access-list 101 permit ip host 192.168.4.10 192.168.1.0 0.0.0.255
- … => access-list 101 deny ip 192.168.4.0 0.0.0.255 192.168.1.0 0.0.0.255
- 192.168.4.0/24 reaches only server 180.20.0.10 on its network => access-list 101 permit ip 192.168.4.0 0.0.0.255 host 180.20.0.10
- … => access-list 101 deny ip 192.168.4.0 0.0.0.255 180.20.0.0 0.0.0.255
- Forbid 192.168.4.0/24 to 192.168.2.0/24 => access-list 101 deny ip 192.168.4.0 0.0.0.255 192.168.2.0 0.0.0.255
- Allow all traffic => access-list 101 permit ip any any
R4(config)# interface g0/0
R4(config-if)# ip access-group 101 in
:::

::: aclb ACL 151 on R2 (complete the blanks) — May 2026
- Allow telnet from 172.16.3.25 to server 172.16.4.3 => access-list 151 permit tcp host 172.16.3.25 host 172.16.4.3 eq telnet
- Deny network 172.16.3.0/25 to all destinations => access-list 151 deny ip 172.16.3.0 0.0.0.127 any
- Allow http from 172.16.1.0/28 to server 192.168.5.17 => access-list 151 permit tcp 172.16.1.0 0.0.0.15 host 192.168.5.17 eq http
- Allow https from 172.16.2.0/26 to all destinations => access-list 151 permit tcp 172.16.2.0 0.0.0.63 any eq 443
- Deny all other traffic => access-list 151 deny ip any any
R2(config)# interface s0/0/0
R2(config-if)# ip access-group 151 out
:::

::: fix
Q: May 2026 key, part C: "access-list 151 deny IP 172.16.3.0 0.0.0.128 any" for the network 172.16.3.0/25.
A: ⚠ تصحيح: /25 = 255.255.255.128, so the wildcard is 0.0.0.127, not 0.0.0.128.

255 − 128 = 127. الـ 0.0.0.128 مو wildcard صحيح لأن البت الواحد في النص. نفس الغلطة جت في Fall 2021/2022 (3D) مع 10.0.1.0/25.
:::

### وين تطبّق الـ ACL · Where to apply it {#p-acl-where keys="acl-where" src="m04-acl-concepts.pdf:p22-p23; exams.pdf:p67,p75,p83"}

القاعدة من ملف ACL: [[t-a-place-std|standard عند الوجهة]]، و[[t-a-place-ext|extended عند المصدر]]. وفي الجواب اكتب ثلاث أشياء: **الراوتر، المنفذ، الاتجاه**، وبعدها السبب.

::: fig acl-aug23k
:::

::: q acl-where
- Standard: الراوتر الأقرب للوجهة، المنفذ اللي يطلع للوجهة، out. السبب: يفلتر بالمصدر بس.
- Extended: الراوتر الأقرب للمصدر، المنفذ اللي تدخل منه حركة المصدر، in. السبب: يرمي الحركة بدري ويوفّر الباندويث.
- اكتب الراوتر والمنفذ والاتجاه بالأسماء، مثل «R3, G0/1, out».
:::

::: fix
Q: August 2023 key, 3A: the standard ACL is "access-list 10 …" but it is applied with "ip access-group 1 out".
A: ⚠ تصحيح: the number in ip access-group must match the ACL: ip access-group 10 out (on R3 G0/1).

الرقم على المنفذ لازم نفس رقم الأسطر، وإلا القائمة 1 (مو موجودة) تنطبق وما يصير أي فلترة. وهذا نفسه الغلط اللي جا سؤال كامل في January 2023.
:::

::: fig acl-f2122
:::

::: fig acl-sep2223
:::

::: fix
Q: Fall 2021/2022 (3B) and Sep 2022-2023 (ACL 100): the keys apply extended ACLs on the router of the destination. Doesn't that break "extended → close to the source"?
A: The keys are acceptable here, but say why. In both questions the sources sit on two or three different routers and the policy protects one destination, so one ACL near the destination replaces several ACLs near each source. The module's placement factors allow this ("easier to implement an ACL at the destination", "organizational control"); the cost is wasted bandwidth. The same paper's ACL 101 (one source network) follows the rule: R4 G0/0 in.

القاعدة [[t-a-place-ext|عند المصدر]] هي الأصل. بس السلايد يقول إن المكان يعتمد بعد على سهولة الإعداد: لو المصادر كثيرة ومتفرقة، قائمة وحدة عند الوجهة أسهل من قائمة على كل راوتر. فلو سألك «وين؟» في سؤال زي هذا، اكتب جواب المفتاح والسبب: «one ACL covers all the sources».
:::

### تصحيح الـ ACL · Troubleshoot an ACL {#p-acl-trouble keys="acl-troubleshoot" src="exams.pdf:p33,p38-p40,p45-p46,p65-p66"}

::: terms
- {#t-p-trouble} **ACL troubleshooting checklist**: 1) the right router and interface; 2) the right direction (in/out); 3) the number in ip access-group = the ACL number; 4) each ACE: order, permit/deny, addresses, wildcard, port.
  ع: قائمة الفحص: 1) الراوتر والمنفذ صح؟ 2) الاتجاه in أو out صح؟ 3) الرقم في ip access-group نفس رقم القائمة؟ 4) كل سطر: الترتيب، و permit أو deny، والعناوين، والـ wildcard، والبورت.
- {#t-p-noag} **no ip access-group n in|out**: removes the ACL from the interface before you apply the right one.
  ع: no ip access-group يشيل القائمة من المنفذ قبل ما تحط الصح.
:::

امشِ على [[t-p-trouble|قائمة الفحص]] بالترتيب، وأول غلط تلقاه غالباً هو الجواب. بعدين اكتب أوامر الحل: [[t-p-noag|شيل القديم]]، وحط الصح.

::: q acl-troubleshoot
- قارن السياسة بالـ running-config سطر سطر.
- شيّك بالترتيب: المنفذ، الاتجاه، رقم القائمة على المنفذ، وكل ACE.
- اكتب المشكلة بجملة، بعدين أوامر الحل: interface، و no ip access-group القديم، و ip access-group الصح.
:::

**May 2023: المنفذ غلط.** القائمة على G0/1 طالع تحمي 170.10.1.0/24 بس، والمطلوب الشبكتين.

::: fig acl-may23
:::

```cli
R3(config)# interface g0/1
R3(config-if)# no ip access-group 1 out
R3(config-if)# interface s0/0/0
R3(config-if)# ip access-group 1 in
```

**May 2024 (ACL 105): المنفذ والاتجاه غلط.** الشبكتين الممنوعتين متصلة بـ R2 نفسه، فما تمر من S0/2/0 داخل.

::: fig acl-may24
:::

```cli
R2(config)# interface s0/2/0
R2(config-if)# no ip access-group 105 in
R2(config-if)# interface s0/2/1
R2(config-if)# ip access-group 105 out
```

**May 2024 (ACL 130, Telnet): سطر غلط.** السطر 10 وجهته 192.168.30.12 بدل 192.168.31.12.

::: fig acl-may24-telnet
:::

```cli
R3(config)# ip access-list extended 130
R3(config-ext-nacl)# no 10
R3(config-ext-nacl)# 10 permit tcp host 192.168.11.10 host 192.168.31.12 eq telnet
```

المفتاح كتب القائمة كاملة من جديد، وهذا بعد صح. والطريقة اللي فوق من Module 5: تمسح السطر برقمه (no 10) وتكتبه من جديد.

**January 2023: رقم القائمة غلط.** المنفذ عليه 103، والأسطر تحت 105.

::: fig acl-jan23
:::

```cli
R1(config)# interface s0/0/1
R1(config-if)# no ip access-group 103 out
R1(config-if)# ip access-group 105 out
```

**August 2023 (ACL 120): سطر deny غلط.** السطر الثالث يمنع 192.0.1.0/24 كلها، والمفروض يسمح لها.

::: fig acl-aug23
:::

```cli
R3(config)# no access-list 120
R3(config)# access-list 120 permit tcp host 192.0.1.10 any eq www
R3(config)# access-list 120 permit tcp host 192.0.1.10 any eq 443
R3(config)# access-list 120 deny ip host 192.0.1.10 any
R3(config)# access-list 120 permit ip 192.0.1.0 0.0.0.255 any
R3(config)# access-list 120 permit ip host 192.168.2.10 any
R3(config)# access-list 120 deny ip 192.168.2.0 0.0.0.255 any
R3(config)# access-list 120 deny ip 190.15.0.0 0.0.0.255 any
R3(config)# access-list 120 permit ip any any
```

::: fix
Q: August 2023, question 2A: "access-list 120 permit tcp host 192.0.1.10 any eq https www", and the text says "network 190.0.1.0/24".
A: ⚠ تصحيح: one ACE takes one port, so web + https needs two ACEs (eq www and eq 443). And the network in the text is 192.0.1.0/24, as in the figure and the ACL.

ما تقدر تكتب بورتين في سطر واحد بـ eq، فالسطر الأول في الورقة غلط صيغة. والمفتاح نفسه صلّحه بسطرين. وأسطر 200.5.0.0 و 200.5.1.0 اللي أضافها المفتاح مو ضرورية، لأن permit ip any any يغطيها.
:::

## الـ wildcard · Wildcard calculation {#p-wildcard keys="wildcard-calc,mask-from-wildcard" src="m04-acl-concepts.pdf:p13; m02-ospf-config.pdf:p12; exams.pdf"}

::: terms
- {#t-p-w3} **The three lines**: Full mask 255.255.255.255 − subnet mask = wildcard. Show all three lines: the question says "include the details of the calculation".
  ع: الثلاث أسطر: 255.255.255.255 ناقص الـ subnet mask يساوي الـ wildcard. اكتب الثلاث أسطر، لأن السؤال يقول «include the details».
- {#t-p-wrev} **Reverse**: Full mask − wildcard = subnet mask.
  ع: العكس: 255.255.255.255 ناقص الـ wildcard يساوي الـ subnet mask.
:::

الطريقة نفسها في كل اختبار: [[t-p-w3|ثلاث أسطر]]، وتطرح كل خانة لحالها من 255. والآلة الحاسبة مسموحة، بس الطرح سهل بدونها. و[[t-p-wrev|العكس]] نفس الطرح.

::: q wildcard-calc
- Full mask = 255.255.255.255.
- Subnet mask = القيمة اللي في السؤال.
- Wildcard = الطرح خانة خانة (مثلاً 255.255.255.224 ← 0.0.0.31).
:::

::: q mask-from-wildcard
- Full mask = 255.255.255.255.
- Wildcard = القيمة اللي في السؤال.
- Subnet mask = الطرح (مثلاً 0.63.255.255 ← 255.192.0.0).
:::

جرّب بنفسك: اكتب أي mask أو wildcard واضغط الزر، أو اختار قيمة من الاختبارات.

::: wpractice
255.255.255.240
255.255.255.224
255.255.240.0
255.255.192.0
255.255.224.0
255.192.0.0
0.63.255.255
0.0.63.255
0.0.0.127
:::

**كل حسابات الاختبارات:** Fall SEP 2024/2025:

::: wcalc 255.255.255.240
:::

Summer 2025، و Fall SEP 2025/2026، و SEP 2022 (updated 2025):

::: wcalc 255.255.255.224
:::

May 2023 و Generally Enhanced 2019/2020:

::: wcalc 255.255.240.0
:::

August 2023:

::: wcalc 255.255.192.0
:::

Fall 2021/2022 و Training mock:

::: wcalc 255.255.224.0
:::

May 2026:

::: wcalc 255.192.0.0
:::

من wildcard إلى mask: January 2023، و Generally Enhanced 2019/2020، و Sep 2022-2023:

::: wcalc 0.63.255.255 wildcard
:::

::: wcalc 0.0.63.255 wildcard
:::

::: wcalc 0.0.0.127 wildcard
:::

::: fix
Q: Summer 2025, 2C: "Having a wildcard mask of 255.255.255.224, calculate the wildcard mask."
A: The question means a subnet mask of 255.255.255.224. The key's answer 0.0.0.31 is right.

كلمة «wildcard» الأولى غلط في السؤال. 255.255.255.224 [[t-p-w3|subnet mask]]، والـ wildcard حقه 0.0.0.31.
:::

::: fix
Q: Training mock: "wildcard for 255.255.64.0 = 0.0.192.255".
A: ⚠ تصحيح: wrong in two ways. (1) 255 − 64 = 191, so the subtraction gives 0.0.191.255, not 0.0.192.255. (2) 255.255.64.0 is not a valid subnet mask: 64 = 01000000, the 1s are not contiguous. It was most likely meant to be 255.255.192.0, whose wildcard is 0.0.63.255.

جرّب 255.255.64.0 في التمرين فوق وبيقول لك إنه مو mask صحيح. الـ mask لازم الواحدات فيه ورا بعض من اليسار، والقيم المسموحة في الخانة: 0، 128، 192، 224، 240، 248، 252، 254، 255.
:::

## الـ Syslog · Syslog message fields {#p-syslog keys="syslog-fields" src="m10-netmgmt.pdf:p35-p37; exams.pdf"}

نفس الصيغة دايماً، وشرح كل جزء في ملف إدارة الشبكة: [[t-sl-fac|facility]] بعد %، و[[t-sl-sev|severity]] الرقم، و[[t-sl-mnem|mnemonic]] بعد الرقم، و[[t-sl-desc|description]] الباقي. اضغط على أي جزء في الرسائل تحت ويقول لك وش هو، أو افتح «أظهر الإجابة».

::: q syslog-fields
- الصيغة: seq no: timestamp: %FACILITY-SEVERITY-MNEMONIC: description.
- الـ Facility الكلمة بعد %، والـ Severity الرقم (0 إلى 7)، والـ MNEMONIC الكلمة بعد الرقم، والـ Description النص بعد النقطتين.
- لو ما فيه رقم تسلسل أو وقت اكتب «No entry listed».
:::

::: syslog
Fall SEP 2024/2025 | *Feb 14 09:38:48.132: %ATA-6-DEV_FOUND: device 0x1F0
January 2025 | *Mar 1 11:52:42: %LINK-5-CHANGED: Interface GigabitEthernet0/0/0, changed state to administratively down
Summer 2025 | 09:54:39: %OSPF-5-ADJCHG: Process 159, Nbr 192.159.2.1 on Serial0/1/1 from LOADING to FULL, Loading Done
Fall SEP 2025/2026 | 00:00:10: %OSPF-5-ADJCHG: Process 96, Nbr 180.16.56.1 on Serial0/0/1 from LOADING to FULL, Loading Done
May 2023 | %HSRP-6-STATECHANGE: GigabitEthernet0/1 Grp 3 state Speak -> Standby
May 2024 | 00:07:18: %OSPF-5-ADJCHG: Process 140, Nbr 192.140.170.1 on Serial0/2/0 from FULL to DOWN, Neighbor Down: Interface down or detached
January 2023 | 00:10:43: %OSPF-5-ADJCHG: Process 17, Nbr 172.16.3.1 on Serial0/0/0 from FULL to DOWN, Neighbor Down: Interface down or detached
SEP 2022 (updated 2025) | 00:00:10: %OSPF-5-ADJCHG: Process 456, Nbr 56.105.2.1 on Serial0/0/0 from LOADING to FULL, Loading Done
August 2023 | 00:00:10: %OSPF-5-ADJCHG: Process 140, Nbr 192.168.140.10 on Serial0/1/1 from LOADING to FULL, Loading Done
Sep 2022-2023 | %DUAL-5-NBRCHANGE: IP-EIGRP 15: Neighbor 172.16.0.1 (serial0/0/1) is up: new adjacency
May 2026 | %DUAL-5-NBRCHANGE: IP-EIGRP 20: Neighbor 192.168.0.1 (Serial0/0/1) is up: new adjacency
Training mock | Jun 12 17:46:01.619: %IFMGR-7-No_IFINDEX_FILE: Unable to open nvram:/ifindex-table No such file or directory
Training mock | *000011: %SYS-5-CONFIG_I: Configured from console by console.
:::

Fall 2021/2022 جات رسالتها صورة مو واضحة في الملف، والمفتاح يعطي: Date and Time 11:16:33، Facility OSPF، Severity 5، MNEMONIC ADJCHG.

::: fix
Q: August 2023 key, syslog C: "Facility: OSPF-5", "Severity: ADJCHG (Severity level 5)".
A: ⚠ تصحيح: Facility = OSPF, Severity = 5, MNEMONIC = ADJCHG.

المفتاح خلط الأجزاء. [[t-sl-fac|الـ facility]] الكلمة بس (OSPF)، و[[t-sl-sev|الـ severity]] الرقم بس (5).
:::

::: fix
Q: January 2023 key, syslog C: Description = "Process 17, Nbr 172.16.3.1 on Serial0/0/0 from Null to DOWN: interface down or detached".
A: ⚠ تصحيح: the message in Figure 3 says "from FULL to DOWN, Neighbor Down: Interface down or detached".

انسخ [[t-sl-desc|الـ description]] من الرسالة بالحرف، مو من الذاكرة.
:::

::: fix
Q: SEP 2022 (updated 2025), syslog B: the question asks for MNEMONIC, Facility and Description; the key gives Severity instead of Description.
A: Answer what is asked: Description = Process 456, Nbr 56.105.2.1 on Serial0/0/0 from LOADING to FULL, Loading Done.

جاوب الحقول اللي في السؤال بالضبط. لو أعطيت حقل ثاني ما ياخذ درجة.
:::

## انتخاب الـ DR · DR/BDR election {#p-dr keys="dr-election" src="m02-ospf-config.pdf:p24,p30-p32; exams.pdf:p58,p73,p85,p97"}

الطريقة دايماً: 1) [[t-o-rid-order|Router ID]] لكل راوتر: اليدوي، بعدين أعلى loopback، بعدين أعلى منفذ. 2) لو الـ priority متساوية، [[t-o-election|أعلى Router ID]] يصير DR، والثاني BDR.

::: q dr-election
- لكل راوتر: Router ID = اليدوي، وإلا أعلى loopback، وإلا أعلى عنوان منفذ فعلي.
- الـ priority متساوية، فأعلى Router ID = DR، والثاني = BDR.
- قارن الأرقام خانة خانة من اليسار: 200.x أكبر من 192.x أكبر من 172.x.
:::

::: fig dr-ge1920
:::

::: fix
Q: Generally Enhanced 2019/2020, Figure 2: "three routers … over a common Ethernet network, 10.1.10.0/24".
A: The figure shows four routers (RA, RB, RC, RD) on 192.168.1.0/24, and the key answers for all four. Use the figure.

النص والرسم ما يتطابقون. الجواب على الرسم: DR = RC (192.168.10.10)، و BDR = RD (192.168.10.3).
:::

::: fig dr-f2122
:::

::: fig dr-sep2223
:::

::: fig dr-mock
:::

## إعداد وتصحيح NAT · Configure and troubleshoot NAT {#p-nat keys="nat-cfg,nat-troubleshoot" src="m06-nat.pdf:p26-p27,p37-p38; exams.pdf:p13,p17,p27,p92"}

::: terms
- {#t-p-natsteps} **Dynamic NAT / PAT steps**: 1) ip nat pool name first last netmask mask; 2) access-list n permit inside-network wildcard; 3) ip nat inside source list n pool name [overload]; 4) ip nat inside on the inside interface; 5) ip nat outside on the outside interface.
  ع: خطوات الـ dynamic NAT والـ PAT: تسوي الـ pool، بعدين ACL للشبكة الداخلية، بعدين تربطهم بأمر ip nat inside source (ومعه overload لو PAT)، بعدين inside على منفذ الداخل و outside على منفذ الإنترنت.
:::

::: ex
استخدم ip nat inside source list 1 pool NAT-POOL1 overload عشان يصير PAT.
:::

خمس خطوات [[t-p-natsteps|ثابتة]]، وكل فراغ في سؤال «complete» واحد منها. وأشهر غلطتين في سؤال التصحيح: اسم الـ pool مو نفسه، أو inside و outside على منفذ غلط.

::: q nat-cfg
- ip nat pool الاسم وأول عنوان وآخر عنوان و netmask.
- access-list الرقم permit الشبكة الداخلية مع الـ wildcard.
- ip nat inside source list الرقم pool الاسم، ومعه overload لو PAT.
- ip nat inside على منفذ الداخل، و ip nat outside على منفذ الإنترنت.
:::

::: q nat-troubleshoot
- شيّك إن الاسم في ip nat inside source نفس اسم ip nat pool.
- شيّك إن فيه منفذ inside (جهة الشبكة) ومنفذ ثاني outside (جهة الإنترنت)، مو الاثنين نفس الشي.
:::

::: fig nat-jan25
:::

**January 2025: أكمل الـ PAT.**

```cli
R2(config)# ip nat pool CONF-R2 209.165.200.226 209.165.200.240 netmask 255.255.255.224
R2(config)# access-list 1 permit 192.168.5.0 0.0.0.255
R2(config)# access-list 1 permit 192.168.16.0 0.0.0.255
R2(config)# ip nat inside source list 1 pool CONF-R2 overload
R2(config)# interface serial0/0/0
R2(config-if)# ip nat inside
R2(config-if)# exit
R2(config)# interface serial0/0/1
R2(config-if)# ip nat outside
```

الفراغات: A = 209.165.200.240، B = 192.168.16.0، C = CONF-R2، D = inside، E = outside.

::: fix
Q: January 2025 key, NAT B: "[192.16816.0]".
A: ⚠ تصحيح: 192.168.16.0 (the second LAN in Figure 2).

نقطة ضايعة في المفتاح. العنوان من الرسم: 192.168.16.0/24.
:::

**Fall SEP 2025/2026: ليش ولا مستخدم يوصل للسيرفرات؟**

```cli
R2(config)# ip nat pool POOL2 209.165.200.226 209.165.200.228 netmask 255.255.255.224
R2(config)# access-list 1 permit 192.168.0.0 0.0.255.255
R2(config)# ip nat inside source list 1 pool POOL1 overload
R2(config)# interface serial0/0/0
R2(config-if)# ip nat inside
R2(config-if)# interface serial0/0/0
R2(config-if)# ip nat outside
```

المشكلتين: الـ pool اسمه POOL2 بس الأمر يستخدم POOL1، و S0/0/0 انكتب inside و outside مع بعض. الحل: `ip nat inside source list 1 pool POOL2 overload`، و `ip nat outside` على S0/0/1.

::: fix
Q: Fall SEP 2025/2026 key, 2d: "the NAT pool is configured with the name POOL2, but the NAT command refers to POOL".
A: ⚠ تصحيح: the NAT command refers to POOL1 (the exhibit says "pool POOL1 overload"); the pool is named POOL2.

الفكرة في المفتاح صح (الاسم مو نفسه)، بس الاسم اللي كتبه غلط. انسخ الأسماء من الإعداد بالحرف.
:::

::: fig nat-sum25
:::

**Summer 2025: الاثنين outside.** الحل:

```cli
R2(config)# interface serial0/1/0
R2(config-if)# ip nat inside
```

**May 2026: أكمل الـ dynamic NAT.**

```cli
R2(config)# ip nat pool Admin 199.15.17.10 199.15.17.25 netmask 255.255.255.128
R2(config)# access-list 5 permit 172.16.5.0 0.0.0.255
R2(config)# ip nat inside source list 5 pool Admin
R2(config)# interface serial 0/0/0
R2(config-if)# ip nat inside
R2(config-if)# interface serial 0/0/1
R2(config-if)# ip nat outside
```

ما فيه overload لأنه dynamic NAT، مو PAT.

## OSPF بكذا منطقة · Multiarea and troubleshooting {#p-multiarea keys="ospf-areas-cfg,ospf-troubleshoot" src="m01-ospf-concepts.pdf:p8-p9; exams.pdf:p57-p58,p76-p77"}

::: fig topo-ge1920
:::

```cli
R3# configure terminal
R3(config)# router ospf 15
R3(config-router)# router-id 17.15.10.10
R3(config-router)# network 172.16.10.8 0.0.0.3 area 0
R3(config-router)# network 192.168.0.0 0.0.0.255 area 20
R3(config-router)# network 172.16.5.0 0.0.0.255 area 15
R3(config-router)# passive-interface g0/0
R3(config-router)# passive-interface g0/1
R3(config-router)# default-information originate
```

::: q ospf-areas-cfg
- R3 متصل بثلاث مناطق: Area 0 و Area 15 و Area 20.
- كل network ياخذ رقم منطقة شبكته: 172.16.10.8 area 0، و 172.16.5.0 area 15، و 192.168.0.0 area 20.
:::

::: fig ospf-f2122ex
:::

::: q ospf-troubleshoot
- 10.0.1.0/25 و 10.0.2.0/25: على R3 انعلنت في area 50 بدل area 0 (والـ wildcard لازم 0.0.0.127 مو 0.0.0.128).
- 192.168.2.0/24: R4 ما أعلنها، وأعلن 192.168.20.0 بدالها.
:::

::: fix
Q: Fall 2021/2022 (3D): the key gives only "advertised in area 50 instead of area 0" for 10.0.1.0/25 and 10.0.2.0/25.
A: ⚠ تصحيح: there is a second problem in the same lines: the wildcard 0.0.0.128 is wrong for a /25; it must be 0.0.0.127.

255 − 128 = 127. وحتى لو صلّحت الـ area، الـ wildcard الغلط يخلي الأمر ما يطابق المنفذ صح. اكتب المشكلتين.
:::

## أخطاء مفاتيح الإجابة · Answer-key corrections {#p-errors src="All papers; checked against each figure"}

كل غلطة لقيناها في مفاتيح الإجابة وصلّحناها في مكانها فوق. «⚠ تصحيح» يعني المفتاح غلط والصح مكتوب، و«⚠ راجع» يعني فيه قراءتين وكتبنا الاثنين.

| Paper | Part | In the key | Correct | Where |
|---|---|---|---|---|
| January 2025 | 3E | 192.168.1.0 .0.0.255 | 0.0.0.255 | OSPF R1 |
| January 2025 | NAT B | 192.16816.0 | 192.168.16.0 | NAT |
| Summer 2025 | 2C | "wildcard mask of 255.255.255.224" | subnet mask; 0.0.0.31 is right | wildcard |
| Summer 2025 | 2B (D) | 0.0.0.0.255 | 0.0.0.255 | extended ACL |
| Fall SEP 2025/2026 | 3c | 195.17.25.30 | ip route 0.0.0.0 0.0.0.0 195.17.25.130 | OSPF R3 |
| Fall SEP 2025/2026 | 3b, 3d | 172.16.5.0/30 on R3 | 172.16.5.4/30 (network 172.16.5.4 0.0.0.3) | OSPF R3 |
| Fall SEP 2025/2026 | 2d | refers to "POOL" | the command uses POOL1; the pool is POOL2 | NAT |
| Fall SEP 2024/2025 | 3A | 20.20.20.0/30 | 200.20.20.0/30 | OSPF R3 |
| August 2023 | syslog C | Facility OSPF-5, Severity ADJCHG | OSPF, 5, ADJCHG | syslog |
| August 2023 | 3A | ip access-group 1 out (ACL 10) | ip access-group 10 out | ACL where |
| August 2023 | 2A | network 190.0.1.0/24; eq https www | 192.0.1.0/24; two ACEs (www, 443) | ACL trouble |
| August 2023 | 3A count | 3 remote networks | ⚠ 4 if the Internet link is counted | OSPF R1 |
| January 2023 | syslog C | "from Null to DOWN" | "from FULL to DOWN, Neighbor Down" | syslog |
| Generally Enhanced 2019/2020 | 6a | ip access-group 15 out only | interface g0/1 first | standard ACL |
| Generally Enhanced 2019/2020 | fig 2 | "three routers, 10.1.10.0/24" | four routers on 192.168.1.0/24 | DR |
| Fall 2021/2022 | 3D | area 50 only | also wildcard 0.0.0.128 → 0.0.0.127 | multiarea |
| May 2026 | 2C | 172.16.3.0 0.0.0.128 | 0.0.0.127 | extended ACL |
| May 2026 | 3G | passive g0/2 | ⚠ G0/2 is a shared OSPF link | OSPF R3 |
| Training mock | wildcard | 255.255.64.0 → 0.0.192.255 | 255 − 64 = 191; not a valid mask (meant 255.255.192.0 → 0.0.63.255) | wildcard |
| May 2024 | video | "tolerate latency up to 400 ms → No" | ⚠ slide: no more than 400 ms | QoS |
| May 2024 | 3F | "on R4" | R2 (the Internet router) | OSPF R3 |
| SEP 2022 (updated 2025) | 3F | ip route in router configuration mode | global configuration (exit first) | OSPF R2 |
| SEP 2022 (updated 2025) | syslog B | gives Severity | Description was asked | syslog |
| Sep 2022-2023 | ii F | 172.16.0.4/30 not advertised | ⚠ no Internet in the figure: advertise it | OSPF R2 |
| January 2025 | MCQ 6 | three options with the same ACE | not ambiguous: seq 5 (before ACE 10) | ACL wildcard |
