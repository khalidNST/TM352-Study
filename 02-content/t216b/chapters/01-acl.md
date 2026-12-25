---
num: 1
old: 1
slug: acl
topic: acl
label: ACL
en: Access Control *Lists*
ar: قوائم التحكم بالوصول (ACL)
block: CCNA-3 · Modules 4–5
---

## نوعين ACL · Standard vs extended {#a-types keys="acl-std-ext,acl-layer,acl-ranges" src="m04-acl-concepts.pdf:p5,p19-p20; exams.pdf:p10,p18,p23,p49,p80,p89"}

::: terms
- {#t-a-std} **Standard ACL**: permits or denies packets using only the source IPv4 address. It filters at Layer 3.
  ع: الـ Standard ACL يقرر يسمح أو يمنع بناءً على عنوان المصدر بس، ويشتغل في Layer 3.
- {#t-a-ext} **Extended ACL**: permits or denies using the source and destination address, the protocol (ip, tcp, udp, icmp) and the TCP/UDP port. It filters at Layer 3 and Layer 4.
  ع: الـ Extended ACL يشوف المصدر والوجهة والبروتوكول ورقم البورت، فيشتغل في Layer 3 و Layer 4 ويعطيك تحكم أدق.
- {#t-a-filter} **Packet filtering**: the router checks each packet against the ACL and forwards it or drops it. It works at Layer 3 and Layer 4.
  ع: فلترة الباكيتات: الراوتر يقارن كل باكيت بالقائمة ويقرر يمرره أو يرميه، وهذا يصير في Layer 3 و Layer 4.
- {#t-a-num} **ACL numbers**: standard 1-99 and 1300-1999; extended 100-199 and 2000-2699.
  ع: أرقام الـ ACL: الـ standard من 1 إلى 99 ومن 1300 إلى 1999، والـ extended من 100 إلى 199 ومن 2000 إلى 2699.
- {#t-a-named} **Named ACL**: an ACL with a name instead of a number (ip access-list standard|extended NAME). It is the preferred way, because the name says what the ACL is for.
  ع: الـ Named ACL قائمة لها اسم بدل رقم، وهي الطريقة المفضلة لأن الاسم يوضح وش شغلها.
:::

الفرق كله في **وش يشوف** الراوتر. الـ [[t-a-std|standard]] يشوف المصدر بس، فهو يشتغل في Layer 3. والـ [[t-a-ext|extended]] يشوف المصدر والوجهة والبروتوكول والبورت، فهو يشتغل في Layer 3 و Layer 4. والـ [[t-a-filter|packet filtering]] بشكل عام يصير في Layer 3 و Layer 4. وتعرف النوع من [[t-a-num|الرقم]]: من 1 إلى 99 standard، ومن 100 إلى 199 extended.

::: ex
access-list 10 permit 192.168.1.0 0.0.0.255 ← standard: مصدر بس
access-list 110 permit tcp 192.168.1.0 0.0.0.255 host 10.1.1.5 eq www ← extended: مصدر + وجهة + بروتوكول + بورت
:::

::: q acl-std-ext
- الـ standard يقرر بعنوان المصدر بس.
- الـ extended يقرر بالمصدر والوجهة والبروتوكول وأرقام البورت، فهو أدق.
- ولو سألك «ليش الـ extended أحسن أحياناً؟» قل: لأنه يقدر يمنع نوع حركة معيّن رايح لوجهة معيّنة، مو كل حركة المصدر.
:::

::: q acl-layer
- الـ standard يشتغل في Layer 3 لأنه يشوف عنوان IP المصدر بس.
- والـ packet filtering بشكل عام (مع الـ extended) يشتغل في Layer 3 و Layer 4، لأن البورتات في Layer 4.
:::

::: q acl-ranges
- الـ extended: من 100 إلى 199، ومن 2000 إلى 2699.
- واحفظ معها الـ standard: من 1 إلى 99، ومن 1300 إلى 1999.
:::

::: trick
Q: Standard ACLs specify the source and destination addresses.
A: False. A standard ACL uses the source address only; the destination is used only by an extended ACL.

هذي الجملة جات كـ«incorrect statement» في اختيار من متعدد. الكلمة اللي تكشفها «destination»: الـ [[t-a-std|standard]] ما يعرف الوجهة أبداً.
:::

## وش هي الـ ACL · What an ACL is {#a-what keys="acl-what,acl-uses" src="m04-acl-concepts.pdf:p3-p4,p6; exams.pdf:p5,p30,p36,p49,p54,p61"}

::: terms
- {#t-a-acl} **ACL (Access Control List)**: a list of IOS commands (permit or deny statements) that filters packets using information in the packet header.
  ع: الـ ACL قائمة أوامر في الراوتر، كل سطر فيها يسمح أو يمنع، والراوتر يقرر على الباكيت من معلومات الهيدر حقه.
- {#t-a-ace} **ACE (access control entry)**: one permit or deny line in an ACL. Also called an ACL statement.
  ع: الـ ACE سطر واحد في القائمة، يا permit يا deny، ونسميه بعد ACL statement.
- {#t-a-order} **Top-down, first match**: the router checks the ACEs in order from the top; at the first match it permits or denies and stops checking.
  ع: من فوق لتحت وأول تطابق: الراوتر يبدأ من أول سطر، وأول سطر يطابق ينفّذه ويوقف، وما يكمل الباقي.
- {#t-a-inout} **Inbound / outbound**: an inbound ACL filters packets as they enter the interface (before routing); an outbound ACL filters packets as they leave (after routing).
  ع: الـ inbound يفلتر الباكيت وهو داخل للمنفذ قبل التوجيه، والـ outbound يفلتره وهو طالع بعد التوجيه.
- {#t-a-uses} **Uses of ACLs**: limit traffic to make the network faster, control traffic flow, give basic security, filter by traffic type, allow or block hosts from services, and give priority to some traffic.
  ع: استخدامات الـ ACL: نقلل الحركة عشان الشبكة تصير أسرع، ونتحكم بمسار الحركة، ونعطي حماية بسيطة، ونفلتر حسب نوع الحركة، ونسمح أو نمنع أجهزة من خدمات، ونعطي أولوية لحركة معيّنة.
:::

الـ [[t-a-acl|ACL]] مجرد قائمة أسطر، وكل سطر اسمه [[t-a-ace|ACE]]. الراوتر يقرا القائمة [[t-a-order|من فوق لتحت]]، وأول سطر يطابق الباكيت هو اللي يتنفّذ. عشان كذا **ترتيب الأسطر مهم**: السطر الخاص (جهاز واحد) لازم يجي قبل السطر العام (الشبكة كلها). والقائمة ما تشتغل إلا لما تربطها بمنفذ و[[t-a-inout|اتجاه]].

::: q acl-what
- الـ ACL قائمة أسطر permit أو deny، وكل سطر اسمه ACE.
- الراوتر يقارن هيدر كل باكيت بالأسطر من فوق لتحت، وأول سطر يطابق يقرر: يمرره أو يرميه. هذا اسمه packet filtering.
:::

::: q acl-uses
- يكفيك واحد، بس احفظ ثلاث: نقلل الحركة عشان الأداء، ونتحكم بالحركة، ونعطي حماية بسيطة (نسمح أو نمنع أجهزة أو خدمات).
:::

## الـ deny المخفي · The implicit deny {#a-implicit keys="acl-permit,acl-nomatch" src="m04-acl-concepts.pdf:p7; exams.pdf:p5,p36,p42,p55,p80,p89"}

::: terms
- {#t-a-implicit} **Implicit deny**: a hidden deny any at the end of every ACL. Any packet that matches no ACE is dropped.
  ع: الـ implicit deny سطر deny any مخفي في آخر كل قائمة. أي باكيت ما طابق ولا سطر ينرمي.
- {#t-a-onepermit} **At least one permit**: because of the implicit deny, an ACL with no permit blocks all traffic.
  ع: لازم يكون فيه permit واحد على الأقل، لأن بدونه الـ implicit deny يمنع كل شي.
:::

كل قائمة في آخرها سطر ما تشوفه: [[t-a-implicit|deny any]]. يعني لو كتبت أسطر deny بس، كل الحركة بتنمنع. عشان كذا [[t-a-onepermit|لازم permit واحد على الأقل]]، وغالباً تختم بـ `permit any` لو تبي الباقي يمر.

::: q acl-permit
- في آخر كل ACL فيه deny any مخفي (implicit deny).
- فلو ما فيه ولا permit، كل الحركة تنمنع، فلازم permit واحد على الأقل.
:::

::: q acl-nomatch
- الباكيت ينرمي (dropped)، بسبب الـ implicit deny اللي في آخر القائمة.
:::

## وين نحط الـ ACL · Where to place an ACL {#a-place keys="acl-placement" src="m04-acl-concepts.pdf:p22-p23; exams.pdf:p5,p23,p43,p55,p61,p80"}

::: terms
- {#t-a-place-std} **Standard ACL placement**: as close to the destination as possible. It checks only the source, so near the source it could block that source from every network.
  ع: الـ standard نحطه قريب من الوجهة، لأنه يشوف المصدر بس، ولو حطيناه عند المصدر ممكن يمنع المصدر من كل الشبكات مو بس الوجهة المقصودة.
- {#t-a-place-ext} **Extended ACL placement**: as close to the source as possible, so unwanted traffic is dropped early and doesn't use bandwidth and router resources across the network.
  ع: الـ extended نحطه قريب من المصدر، عشان الحركة اللي ما نبيها تنرمي من البداية وما تاكل باندويث وموارد الراوترات في الطريق.
:::

القاعدة بجملة: [[t-a-place-std|standard عند الوجهة]]، و[[t-a-place-ext|extended عند المصدر]]. السبب للـ standard إنه ما يعرف الوجهة، فلو حطيته عند المصدر بيمنع المصدر من كل مكان. والسبب للـ extended إنه يعرف الوجهة بالضبط، فنقدر نرمي الحركة من أول راوتر ونوفّر الباندويث.

::: q acl-placement
- الـ standard: قريب من الوجهة، لأنه يفلتر بالمصدر بس، ولو كان قريب من المصدر ممكن يمنع أكثر من اللازم.
- الـ extended: قريب من المصدر، عشان يرمي الحركة غير المطلوبة بدري ويوفّر الباندويث وموارد الراوترات.
- لو السؤال قال «Explain why» اكتب السبب دايماً، عليه نص الدرجة.
:::

## قواعد وعدد الـ ACL · Rules and limits {#a-rules keys="acl-rules,acl-max" src="m04-acl-concepts.pdf:p7,p16; exams.pdf:p10,p55"}

::: terms
- {#t-a-rules} **Three rules**: one ACL per interface, per direction, per protocol; ACEs are processed top-down and the first match wins; an implicit deny is at the end.
  ع: القواعد الثلاث: ACL وحدة لكل منفذ ولكل اتجاه ولكل بروتوكول، والأسطر تتقرا من فوق لتحت وأول تطابق يفوز، وفي الآخر deny مخفي.
- {#t-a-max} **ACLs per interface**: a dual-stack interface can have 4 ACLs: IPv4 in, IPv4 out, IPv6 in, IPv6 out.
  ع: المنفذ اللي يشغّل IPv4 و IPv6 ياخذ لين 4 قوائم: IPv4 داخل وطالع، و IPv6 داخل وطالع.
:::

[[t-a-rules|القاعدة الأولى]] هي اللي تحل سؤال العدد: لكل منفذ قائمة لكل اتجاه (in و out) لكل بروتوكول (IPv4 و IPv6). يعني [[t-a-max|4 قوائم لكل منفذ]]، وتضرب في عدد المنافذ.

::: ex
3 interfaces × 2 directions × 2 protocols = 12 ACLs
:::

::: q acl-rules
- ACL وحدة لكل منفذ، لكل اتجاه، لكل بروتوكول.
- الأسطر تتقرا من فوق لتحت، وأول سطر يطابق هو اللي يتنفّذ.
- في آخر كل قائمة deny any مخفي.
:::

::: q acl-max
- كل منفذ: اتجاهين × بروتوكولين = 4 قوائم.
- 3 منافذ × 2 × 2 = 12 قائمة. اكتب الضرب نفسه في الورقة.
:::

## الـ wildcard و host و any · Wildcard masks {#a-wildcard src="m04-acl-concepts.pdf:p9-p14; m02-ospf-config.pdf:p12; exams.pdf:p9"}

::: terms
- {#t-a-wild} **Wildcard mask**: 32 bits like a subnet mask, but reversed: bit 0 = match this bit, bit 1 = ignore it.
  ع: الـ wildcard mask مثل الـ subnet mask بس بالعكس: الصفر يعني «طابق هذا البت»، والواحد يعني «تجاهله».
- {#t-a-wcalc} **Wildcard shortcut**: wildcard = 255.255.255.255 − subnet mask. For /24: 255.255.255.255 − 255.255.255.0 = 0.0.0.255.
  ع: الطريقة السريعة: اطرح الـ subnet mask من 255.255.255.255، كل خانة لحالها. مثلاً /24 يطلع 0.0.0.255.
- {#t-a-host} **host**: the keyword for wildcard 0.0.0.0 (match one address). host 192.168.1.1 = 192.168.1.1 0.0.0.0.
  ع: كلمة host بدل wildcard 0.0.0.0، يعني جهاز واحد بالضبط.
- {#t-a-any} **any**: the keyword for wildcard 255.255.255.255 (match every address).
  ع: كلمة any بدل 255.255.255.255، يعني كل العناوين.
:::

الـ [[t-a-wild|wildcard]] هو اللي يحدد كم عنوان يطابق السطر. ما تحتاج تحوّل للـ binary في الاختبار: استخدم [[t-a-wcalc|الطرح من 255]]. ولجهاز واحد اكتب [[t-a-host|host]]، ولكل العناوين اكتب [[t-a-any|any]]. الحساب الكامل بالخطوات وتمرين تجربه بنفسك تلقاه في الملف العملي.

::: ex
الـ wildcard هو 0.0.0.255 للشبكة /24
/30 → 255.255.255.252 → wildcard 0.0.0.3
/26 → 255.255.255.192 → wildcard 0.0.0.63
/20 → 255.255.240.0 → wildcard 0.0.15.255
:::

::: trick
Q: An ACL already has "10 permit 172.23.0.0 0.0.255.255" and "20 deny any". Which ACE denies 172.23.16.0/20: "5 deny …", "15 deny …" or "30 deny …" with 0.0.15.255?
A: 5 deny 172.23.16.0 0.0.15.255. The deny must come before ACE 10, because ACE 10 already permits all of 172.23.0.0/16.

ثلاث خيارات فيها نفس السطر بأرقام تسلسل مختلفة، فيبان السؤال غامض. بس هو مو غامض: السطر 10 يسمح بالشبكة كلها، و[[t-a-order|أول تطابق يفوز]]، فلو حطيت الـ deny برقم 15 أو 30 ما راح يوصل له أي باكيت. لازم رقم أصغر من 10، يعني 5. ولاحظ إن /20 يعطي wildcard 0.0.15.255 مو 0.0.255.255.
:::
