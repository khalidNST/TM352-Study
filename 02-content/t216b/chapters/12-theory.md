---
num: 12
old: 12
slug: theory
topic: theory
label: ALL THEORY
en: All *Theory*
ar: كل النظري من الاختبارات السابقة: السؤال بنصه
block: Part 1 + Part 2 · 14 papers
theory: true
---

## كيف تستخدم هذا الملف · How to use {#th-intro src="exams.pdf:p3-p100"}

هنا **كل الأسئلة النظرية** من ملف الاختبارات السابقة، في مكان واحد. كل سؤال مرتب كذا: السؤال بالإنجليزي بالحرف زي ما هو في الاختبار وتحته ترجمته، وبعده جواب إنجليزي مختصر يكفي للدرجة وتحته ترجمته، وبعدهم الشرح بالعربي.

- لو السؤال جا بأكثر من صيغة، تلقى كل الصيغ فوق بعض، وجنب كل وحدة اسم الاختبار.
- الأخطاء الإملائية في بعض الأسئلة تركناها زي ما هي، عشان تعرف السؤال لو شفته.
- الأوامر والحسابات (إعداد OSPF و ACL و NAT، والـ wildcard، وقراءة رسالة syslog) مو هنا، مكانها ملف العملي.

## الـ ACL · Access Control Lists {#th-acl src="exams.pdf:p4-p95"}

::: tq @a-what
Q SEP24: What is an ACL?
Q MAY23,MAY24: What is an Access Control List (ACL)?
Q GE1920: What is an ACL (Access Control List)?
q: ما هي قائمة التحكم بالوصول (ACL)؟
A: A list of permit/deny rules (ACEs) that filters packets by source/destination IP, protocol or port.
a: قائمة قواعد سماح ومنع (ACEs) تفلتر الـ packets حسب عنوان المصدر أو الوجهة أو البروتوكول أو البورت.
- الـ ACL قائمة أسطر في الراوتر، كل سطر فيها يا permit (اسمح) يا deny (امنع)، والسطر الواحد اسمه ACE.
- الراوتر يقارن كل packet بالأسطر من فوق لتحت، وأول سطر يطابق هو اللي يتنفّذ.
- يقدر يفلتر على حسب: source IP (عنوان المصدر)، destination IP (الوجهة)، protocol (البروتوكول)، port number (رقم البورت).
- الهدف منه: traffic filtering (فلترة الحركة)، و security (الأمان)، والتحكم في مين يوصل للشبكة.
:::

::: tq @a-what
Q MAY23,SEP22U,AUG23: Mention one of the uses of an ACL.
q: اذكر أحد استخدامات الـ ACL.
A: Control access to a part of the network by permitting or denying traffic.
a: التحكم في الوصول لجزء من الشبكة، بالسماح للحركة أو منعها.
- أشهر استخدام: تمنع ناس معيّنين من الوصول لجزء من الشبكة، وتسمح لغيرهم.
- مثال: قسم الطلاب ما يقدر يدخل على سيرفر الدرجات، والإدارة تقدر.
- تقدر تكتب بعد: improve security (زيادة الأمان)، أو improve performance (تحسين الأداء) لأن الحركة اللي ما نبيها تنمنع.
:::

::: tq @a-implicit
Q SEP24: Why there should be at least one permit statement in an ACL?
Q MAY24,JAN23,SEP2223: Explain why there should be at least one permit statement in an ACL.
Q GE1920: Why should there be at list one permit statement in and an ACL?
q: اشرح ليش لازم يكون فيه سطر permit واحد على الأقل في الـ ACL.
A: Every ACL ends with an implicit deny all, so without a permit all traffic is blocked.
a: لأن كل ACL تنتهي بمنع مخفي للكل (implicit deny all)، فبدون permit كل الحركة تنمنع.
- في آخر كل ACL فيه سطر مخفي ما تشوفه اسمه implicit deny: يمنع أي شي ما طابق الأسطر اللي قبله.
- فلو كتبت أسطر deny بس، كل الحركة بتنمنع، حتى اللي ما قصدت تمنعها.
- الحل: تحط على الأقل سطر permit واحد، مثل permit any، عشان الباقي يمر.
:::

::: tq @a-implicit
Q MAY26: What will happen to the packet if there is no match with any ACEs statement in the access control list (ACL)? (1 mark)
q: وش يصير للـ packet لو ما طابق أي سطر (ACE) في قائمة الـ ACL؟
A: It is dropped by the implicit deny at the end of the ACL.
a: ينرمي بسبب المنع المخفي (implicit deny) في آخر الـ ACL.
- الـ packet يمر على كل الأسطر (ACEs) من فوق لتحت، ولو ما طابق ولا سطر يوصل للسطر المخفي implicit deny.
- هذا السطر يرميه (dropped)، يعني ما يوصل لوجهته.
:::

::: tq @a-place
Q SEP24: Where should a standard ACL be placed? Explain Why?
q: وين نحط الـ standard ACL؟ واشرح ليش.
A: Close to the destination, because it filters by source IP only; near the source it could block other traffic by mistake.
a: قريب من الوجهة، لأنه يفلتر بعنوان المصدر بس. ولو كان قريب من المصدر ممكن يمنع حركة ثانية بالغلط.
- الـ standard ACL يشوف source IP (عنوان المصدر) بس، وما يعرف وين رايح الـ packet.
- لو حطيته قريب من المصدر، بيمنع هذا الجهاز من كل الشبكات، مو بس من الشبكة اللي تبيها.
- عشان كذا نحطه close to the destination (قريب من الوجهة)، فيمنع الوصول لهذي الوجهة بس.
:::

::: tq @a-place
Q SEP25: Where should an extended ACL be placed? Explain. (2 marks)
q: وين نحط الـ extended ACL؟ اشرح.
Q JAN23: An Extended ACL should be placed as close as possible to the source of the traffic; explain the reason behind this.
q: الـ extended ACL لازم يكون أقرب ما يمكن لمصدر الحركة، اشرح السبب.
Q AUG23: Where in general should an Extended ACL be placed?
q: وين نحط الـ extended ACL بشكل عام؟
Q SEP2223: If an extended ACL needs to be configured, where in general should we place this list.
q: لو احتجنا نعد extended ACL، وين نحطها بشكل عام؟
A: As close as possible to the source, so unwanted traffic is blocked early and does not waste bandwidth and router resources.
a: أقرب ما يمكن للمصدر، عشان الحركة الغلط تنمنع بدري وما تضيّع الـ bandwidth وموارد الراوتر.
- الـ extended ACL يعرف المصدر والوجهة والبروتوكول والبورت، فهو دقيق وما يمنع شي بالغلط.
- لأنه دقيق، نحطه close to the source (قريب من المصدر)، فالحركة الممنوعة تنرمي من البداية.
- الفايدة: ما تمشي في الشبكة على الفاضي، فنوفّر bandwidth وموارد الراوتر (CPU و RAM).
:::

::: tq @a-place
Q GE1920: Every Access Control List should be placed where it has the greatest impact on efficiency. Explain where extended and standard ACLs should be places. You should include the reason(s) behind this.
q: كل ACL لازم تنحط في المكان اللي تكون فيه أكثر كفاءة. اشرح وين نحط الـ extended والـ standard، واذكر السبب.
A: Standard ACL: close to the destination, because it filters by source IP only and could block too much near the source. // Extended ACL: close to the source, because it filters by source, destination and port, so it drops unwanted traffic early and saves bandwidth.
a: الـ standard: قريب من الوجهة، لأنه يفلتر بعنوان المصدر بس وممكن يمنع أكثر من اللازم لو قرّبته من المصدر. // الـ extended: قريب من المصدر، لأنه يفلتر بالمصدر والوجهة والبورت، فيرمي الحركة الغلط بدري ويوفّر الـ bandwidth.
- الـ Standard ACL قريب من الوجهة: لأنه يفلتر بالمصدر بس، ولو قرّبته من المصدر ممكن يمنع حركة ما تبي تمنعها.
- الـ Extended ACL قريب من المصدر: لأنه يفلتر بالمصدر والوجهة والبورت، فيرمي الحركة الغلط بدري ويوفّر bandwidth.
- تحفظها كذا: standard ← destination، و extended ← source.
:::

::: tq @a-types
Q JAN25: There are two types of Access Control Lists (ACLs): standard ACL and extended ACL; briefly discuss each of these 2 types. (2 marks)
q: فيه نوعين من الـ ACL: standard و extended، تكلم باختصار عن كل نوع.
Q SUM25: What is the difference between a standard Access Control List and an extended Access control List?
q: وش الفرق بين الـ standard ACL والـ extended ACL؟
Q SEP22U: Explain the difference between a Standard ACL (Access Control List) and an Extended ACL.
q: اشرح الفرق بين الـ standard ACL والـ extended ACL.
Q MAY26: What is the difference between a standard ACL and an extended ACL? (2 marks)
q: وش الفرق بين الـ standard ACL والـ extended ACL؟
A: Standard ACL: permits or denies packets based on the source IPv4 address only. // Extended ACL: based on source and destination IPv4 address, protocol, and TCP/UDP port numbers.
a: الـ standard: يسمح أو يمنع حسب عنوان المصدر بس. // الـ extended: حسب عنوان المصدر والوجهة، والبروتوكول، وأرقام بورتات TCP و UDP.
- الـ Standard ACL: يقرر من source IPv4 address (عنوان المصدر) بس. أرقامه من 1 إلى 99، ويشتغل في Layer 3.
- الـ Extended ACL: يقرر من source IP و destination IP و protocol و port numbers. أرقامه من 100 إلى 199 ومن 2000 إلى 2699، ويشتغل في Layer 3 و Layer 4.
- يعني الـ extended أدق: تقدر تمنع الويب بس وتسمح بالباقي، والـ standard ما يقدر.
:::

::: tq @a-types
Q AUG23: Why in some cases it is better to use an Extended ACL (Access Control List)?
q: ليش في بعض الحالات الأفضل نستخدم extended ACL؟
A: Because it filters by source and destination IP, protocol and port, so it gives more granular control.
a: لأنه يفلتر بعنوان المصدر والوجهة والبروتوكول والبورت، فيعطي تحكم أدق.
- لأن الـ extended يعطيك granular control (تحكم أدق): تحدد من مين، ولمين، وأي بروتوكول، وأي بورت.
- مثال: تمنع جهاز من Telnet على سيرفر معيّن، وتخليه يفتح صفحة الويب عادي.
:::

::: tq @a-types
Q SUM25: At which layers of the OSI reference models does a standard Access Control List operates?
Q SEP25: At which layer(s) of the OSI reference model does the standard ACL list operates? (2 marks)
q: في أي طبقة من طبقات OSI يشتغل الـ standard ACL؟
A: Layer 3 (Network layer), because it filters by source IP address only.
a: الطبقة الثالثة (Network layer)، لأنه يفلتر بعنوان IP المصدر بس.
- لأن الـ standard يشوف source IP address بس، وعناوين IP موجودة في Layer 3 (Network layer).
- انتبه: لو سألك عن الـ extended، الجواب Layer 3 و Layer 4، لأنه يشوف البورتات بعد.
:::

::: tq @a-types
Q SEP2223: At which layer(s) does packet filtering work.
q: في أي طبقة (أو طبقات) يشتغل الـ packet filtering؟
A: Layer 3 (Network) and Layer 4 (Transport).
a: الطبقة الثالثة (Network) والرابعة (Transport).
- الـ packet filtering يعني الراوتر يفحص الـ packet ويقرر يمرره أو يرميه.
- في Layer 3 يشوف عناوين IP، وفي Layer 4 يشوف أرقام البورتات (TCP و UDP).
:::

::: tq @a-types
Q MAY26: In Cisco IOS, what number ranges are used to identify extended ACLs? (1 mark)
q: في نظام Cisco IOS، وش الأرقام المستخدمة للـ extended ACL؟
A: 100–199 and 2000–2699.
a: من 100 إلى 199، ومن 2000 إلى 2699.
- رقم الـ ACL يعلّم الراوتر نوعها.
- الـ Extended: من 100 إلى 199، ومن 2000 إلى 2699. والـ Standard: من 1 إلى 99.
:::

::: tq @a-rules
Q GE1920: There are three rules for applying ACLs; mention these 3 rules.
q: فيه ثلاث قواعد لتطبيق الـ ACL، اذكرها.
A: 1) Only one ACL per interface, per direction, per protocol. // 2) Processed top-down; the first match is applied. // 3) An implicit deny all is at the end.
a: 1) ACL وحدة بس لكل منفذ ولكل اتجاه ولكل بروتوكول. // 2) تنقرا من فوق لتحت، وأول تطابق يتنفّذ. // 3) في آخرها منع مخفي للكل.
- القاعدة 1: على كل interface (منفذ)، ولكل direction (اتجاه in أو out)، ولكل protocol (IPv4 أو IPv6)، تحط ACL وحدة بس.
- القاعدة 2: الراوتر يقرا top-down (من فوق لتحت)، وأول سطر يطابق (first match) ينفّذه ويوقف.
- القاعدة 3: في النهاية فيه implicit deny all مخفي، يمنع أي شي ما طابق.
:::

::: tq @a-rules
Q JAN25: Determine the maximum number of ACLs that can be applied on a router with 3 interfaces using 2 protocols (IPv4 and IPv6). (2 marks)
q: حدد أكبر عدد ACLs نقدر نطبّقه على راوتر فيه 3 منافذ ويستخدم بروتوكولين (IPv4 و IPv6).
A: 2 directions × 3 interfaces × 2 protocols = 12 ACLs.
a: اتجاهين × 3 منافذ × بروتوكولين = 12.
- اضرب ثلاث أشياء: عدد المنافذ (interfaces) × الاتجاهات (directions: in و out، دايماً 2) × البروتوكولات (protocols).
- هنا: 3 × 2 × 2 = 12. ولو تغيّر عدد المنافذ غيّر الرقم الأول بس.
:::

### أسئلة الخيارات: ACL · ACL choice questions {#th-acl-mcq}

::: tm mcq-std-layer
q: الـ standard ACL يفلتر في __________.
a: الطبقة الثالثة.
- الـ standard ACL يشوف source IP بس، والـ IP في Layer 3.
- أما Layers 3 and 4 فهذا جواب الـ extended، لأنه يشوف البورتات.
:::

::: tm mcq-ext-layer
q: الـ extended ACL يفلتر في __________.
a: الطبقتين الثالثة والرابعة.
- الـ extended ACL يشوف عناوين IP (وهذي Layer 3) وأرقام بورتات TCP و UDP (وهذي Layer 4).
:::

::: tm mcq-std-incorrect
q: أي جملة من التالي غلط عن الـ standard ACL؟
a: الـ standard ACL يحدد عنوان المصدر والوجهة.
o: نقدر ننشئه برقم أو باسم. | أرقامه من 1 إلى 99. | لازم ينحط أقرب ما يمكن للوجهة. | يحدد عنوان المصدر والوجهة.
- السؤال يبي الجملة الغلط (incorrect). الـ standard يحدد source address بس، وما يعرف الـ destination.
- باقي الجمل صح: تقدر تسويه برقم أو اسم، وأرقامه من 1 إلى 99، ونحطه قريب من الوجهة.
:::

::: tm mcq-ace-seq
q: ACL لازم تمنع الحركة من الشبكة 172.23.16.0/20. أي سطر (ACE) صحيح؟
X: 10 permit 172.23.0.0, wildcard bits 0.0.255.255 · 20 deny any
a: السطر رقم 5: يمنع 172.23.16.0 بـ wildcard يساوي 0.0.15.255.
- أول شي الـ wildcard: الشبكة /20 يعني wildcard = 0.0.15.255، فالخيار اللي فيه 0.0.255.255 غلط.
- ثاني شي رقم السطر: القائمة فيها السطر 10 يسمح للشبكة الكبيرة 172.23.0.0. لازم الـ deny يجي قبله، يعني رقمه أصغر من 10.
- لو رقمه 15 أو 30 بيجي بعد الـ permit، والراوتر ياخذ أول تطابق، فما راح يشتغل.
:::

## أمن الشبكات · Network security {#th-security src="exams.pdf:p5-p89"}

::: tq @s-attacks
Q SEP24: For each of the following questions, identify the correct type of Network Attack. // Types of Network Attacks: [Reconnaissance – Access – DoS - Social Engineering] // Note: not all the types of Network attack will be used
q: لكل سؤال من التالي، حدد نوع هجوم الشبكة الصحيح. الأنواع: استطلاع، وصول، تعطيل خدمة (DoS)، هندسة اجتماعية. ملاحظة: ما راح تستخدم كل الأنواع.
T: A. What type of attack is tailgating? => Social Engineering
t: وش نوع هجوم الـ tailgating (الدخول ورا موظف)؟ = هندسة اجتماعية
T: B. What type of attack is a password attack? => Access
t: وش نوع هجوم كلمة المرور؟ = هجوم وصول
T: C. What type of attack is port scanning? => Reconnaissance
t: وش نوع هجوم فحص البورتات؟ = استطلاع
T: D. What type of attack is man-in-the-middle? => Access
t: وش نوع هجوم الرجل في الوسط؟ = هجوم وصول
- الـ tailgating: واحد يدخل المبنى ورا موظف بدون تصريح. خدع إنسان، فهو Social Engineering (هندسة اجتماعية).
- الـ password attack: يحاول يعرف كلمة المرور عشان يدخل، فهو Access (هجوم وصول).
- الـ port scanning: يفحص البورتات المفتوحة ويجمع معلومات، فهو Reconnaissance (استطلاع).
- الـ man-in-the-middle: يحط نفسه بين الطرفين ويقرا بياناتهم، فهو Access.
- أما DoS فما انستخدم هنا، ومعناه تعطيل الخدمة.
:::

::: tq @s-attacks
Q MAY23: For every description used, identify the appropriate type of attack. // Types of attacks: [Reconnaissance Attack - Access Attack - DoS Attack - Social Engineering Attack]
q: لكل وصف، حدد نوع الهجوم المناسب. الأنواع: استطلاع، وصول، تعطيل خدمة (DoS)، هندسة اجتماعية.
T: A threat actor initiates a ping sweep of the target network => Reconnaissance attack
t: المهاجم يبدأ ping sweep على الشبكة المستهدفة. = هجوم استطلاع
T: This is where a threat actor inconspicuously looks over someone’s shoulder to steal their passwords or other information. => Social Engineering Attack
t: المهاجم يطالع من فوق كتف شخص بدون ما ينتبه، عشان يسرق كلمة المرور أو معلومات ثانية. = هندسة اجتماعية
- الـ ping sweep يعرف أي الأجهزة شغالة، يعني جمع معلومات ← Reconnaissance (استطلاع).
- looks over someone’s shoulder اسمها shoulder surfing: يخدع إنسان مو جهاز ← Social Engineering.
- الـ Access (دخول على حساب أو بيانات) والـ DoS (تعطيل الخدمة) ما انستخدموا هنا.
:::

::: tq @s-attacks
Q SEP22U: For every description used, identify the appropriate type of attack. // Types of attacks: [Reconnaissance attack - Access attack - DoS attack - Social Engineering Attack]
q: لكل وصف، حدد نوع الهجوم المناسب. الأنواع: استطلاع، وصول، تعطيل خدمة (DoS)، هندسة اجتماعية.
T: A threat actor pretends to need personal or financial data to confirm the identity of the recipient. => Social Engineering attack
t: المهاجم يتظاهر إنه يحتاج بيانات شخصية أو مالية عشان يتأكد من هوية الشخص. = هندسة اجتماعية
T: The threat actor sends an enormous quantity of data at a rate that the network, host, or application cannot handle. This causes transmission and response times to slow down. => DoS attack
t: المهاجم يرسل كمية ضخمة من البيانات بسرعة ما تتحملها الشبكة أو الجهاز أو التطبيق، فيصير الإرسال والرد بطيء. = هجوم تعطيل الخدمة (DoS)
- pretends to need personal data (يتظاهر إنه يحتاج بياناتك) اسمها pretexting ← Social Engineering.
- enormous quantity of data (كمية بيانات ضخمة) تغرق الشبكة وتبطّئها ← DoS.
:::

::: tq @s-attacks
Q AUG23: A network is susceptible to different types of attacks: For every description used identify the appropriate type of attack. // Types of attacks: Reconnaissance attack - DoS attack - Social Engineering Attack - Access attack
q: الشبكة معرّضة لأنواع مختلفة من الهجمات. لكل وصف، حدد نوع الهجوم المناسب: استطلاع، تعطيل خدمة (DoS)، هندسة اجتماعية، وصول.
T: threat actor initiates a port scan of active IP addresses => Reconnaissance attack
t: المهاجم يبدأ فحص بورتات (port scan) لعناوين IP الشغالة. = هجوم استطلاع
T: A threat actor sends fraudulent email which is disguised as being from a legitimate, trusted source to trick the recipient into installing malware on their device, or to share personal or financial information. => Social Engineering Attack
t: المهاجم يرسل إيميل مزوّر شكله من جهة موثوقة، عشان يخدع الشخص ويخليه يثبّت برنامج خبيث أو يعطي معلومات شخصية أو مالية. = هندسة اجتماعية
- الـ port scan يعرف البورتات المفتوحة، يعني جمع معلومات ← Reconnaissance.
- fraudulent email (إيميل مزوّر) اسمها phishing، وكلمة trick معناها يخدع ← Social Engineering.
:::

::: tq @s-attacks
Q SUM25: Access Attack is one of the network attacks; explain it
q: هجوم الوصول (Access Attack) واحد من هجمات الشبكة، اشرحه.
Q AUG23: Explain what Access attack is.
q: اشرح وش هو هجوم الوصول.
Q MAY26: What is the purpose of access attacks? (1 mark)
q: وش الهدف من هجمات الوصول؟
A: It exploits known vulnerabilities in authentication, FTP and web services to gain unauthorized access to accounts, systems or sensitive data, or to escalate privileges.
a: يستغل نقاط ضعف معروفة في تسجيل الدخول و FTP وخدمات الويب، عشان يدخل بدون إذن على الحسابات أو الأنظمة أو البيانات الحساسة، أو يرفع صلاحياته.
- المهاجم يستغل vulnerabilities (نقاط ضعف معروفة) في authentication (تسجيل الدخول) و FTP و web services.
- هدفه: retrieve data (ياخذ بيانات)، أو gain access (يدخل على النظام)، أو escalate privileges (يرفع صلاحياته لين يصير administrator).
- من أمثلته: password attack و man-in-the-middle.
:::

::: tq @s-attacks
Q JAN23: Explain what Reconnaissance Attack is.
q: اشرح وش هو هجوم الاستطلاع.
Q SEP22U: A network is susceptible to different types of attacks: // o Reconnaissance Attacks // o Access Attacks // o DoS Attacks // Explain what a Reconnaissance Attack is.
q: الشبكة معرّضة لأنواع مختلفة من الهجمات: استطلاع، وصول، تعطيل خدمة. اشرح وش هو هجوم الاستطلاع.
A: The attacker gathers information about a target network (IP addresses, open ports, services, vulnerabilities) with tools such as ping sweeps and port scans, before launching an attack.
a: المهاجم يجمع معلومات عن الشبكة المستهدفة (العناوين، البورتات المفتوحة، الخدمات، نقاط الضعف) بأدوات مثل ping sweep و port scan، قبل ما يهجم.
- الـ reconnaissance معناه استطلاع: المهاجم يجمع معلومات قبل ما يهجم.
- وش يجمع: IP addresses (العناوين)، open ports (البورتات المفتوحة)، running services (الخدمات الشغالة)، و vulnerabilities (نقاط الضعف).
- الأدوات: ping sweep يعرف أي الأجهزة شغالة، و port scan يعرف أي البورتات مفتوحة.
:::

::: tq @s-attacks
Q MAY26: Why is reconnaissance attack important for threat actors? (1 mark)
q: ليش هجوم الاستطلاع مهم للمهاجمين؟
A: It helps them gather information and identify the target's weaknesses, to plan further attacks.
a: يساعدهم يجمعون معلومات ويعرفون نقاط ضعف الهدف، عشان يخططون للهجوم الجاي.
- الـ threat actor هو المهاجم. قبل ما يهجم لازم يعرف وش موجود ووين الضعف.
- فالاستطلاع هو الخطوة الأولى: معلومات أكثر = هجوم أنجح بعدين.
:::

::: tq @s-attacks
Q MAY23: A network is susceptible to different types of attacks: // • Reconnaissance Attacks // • Access Attacks // • DoS Attacks // Explain what DoS attack is.
q: الشبكة معرّضة لأنواع مختلفة من الهجمات: استطلاع، وصول، تعطيل خدمة. اشرح وش هو هجوم الـ DoS.
Q SEP2223: Networks are susceptible to different types of attacks: DOS Attack is one of them. Discuss this type of attack.
q: الشبكات معرّضة لأنواع مختلفة من الهجمات، وهجوم الـ DoS واحد منها. تكلم عن هذا النوع.
A: A DoS (Denial of Service) attack makes a service unavailable to legitimate users by flooding it with traffic or sending data that crashes it. It is a major risk because it interrupts communication, costs time and money, and is simple to conduct.
a: هجوم الـ DoS (حرمان من الخدمة) يخلي الخدمة ما تتوفر للمستخدمين الحقيقيين، يا بإغراقها بالحركة أو ببيانات تطيّحها. وهو خطر كبير لأنه يقطع الاتصال، ويضيّع وقت وفلوس، وتنفيذه سهل.
- الـ DoS اختصار Denial of Service، يعني حرمان من الخدمة.
- له طريقتين: flood (يغرق السيرفر بكمية بيانات كبيرة)، أو يرسل data that triggers crashes (بيانات تطيّح النظام).
- النتيجة: legitimate users (المستخدمين الحقيقيين) ما يقدرون يوصلون للخدمة، والشركة تخسر وقت وفلوس.
- هو خطر كبير لأنه سهل، حتى unskilled threat actor (مهاجم ما عنده خبرة) يقدر يسويه.
:::

::: tq @s-attacks
Q JAN25: Explain Social Engineering Attack (2 marks)
q: اشرح هجوم الهندسة الاجتماعية.
A: An access attack that manipulates people into performing actions or divulging confidential information. It can be done in person, by telephone or over the internet.
a: هجوم وصول يتلاعب بالناس عشان يسوون شي معيّن أو يعطون معلومات سرية. ويصير وجهاً لوجه، أو بالتلفون، أو عبر الإنترنت.
- المهاجم هنا ما يخترق الجهاز، يخدع الإنسان نفسه (manipulate individuals).
- يبي منه: يسوي شي، مثل يفتح ملف، أو يعطيه confidential information (معلومات سرية) مثل كلمة المرور.
- يصير in-person (وجهاً لوجه)، أو telephone (بالجوال)، أو internet (إيميل مثلاً).
- هو نوع من الـ access attack.
:::

::: tq @s-floods
Q MAY23: Explain how the TCP SYN Flood attack works.
q: اشرح كيف يشتغل هجوم TCP SYN Flood.
A: The attacker sends many SYN requests but never completes the TCP three-way handshake. The server keeps waiting, its resources are exhausted, and it cannot serve legitimate users (DoS).
a: المهاجم يرسل طلبات SYN كثيرة وما يكمّل الـ three-way handshake أبداً. السيرفر يبقى ينتظر لين تخلص موارده، فما يقدر يخدم المستخدمين الحقيقيين (DoS).
- الاتصال الطبيعي في TCP ثلاث خطوات (three-way handshake): SYN، بعدها SYN-ACK، بعدها ACK.
- المهاجم يرسل SYN كثير، والسيرفر يرد على كل واحد وينتظر الـ ACK، بس المهاجم ما يرسله أبداً.
- كل اتصال ناقص ياخذ من resources (موارد السيرفر) لين تخلص، فما يقدر يخدم المستخدمين الحقيقيين. وهذا DoS.
:::

::: tq @s-floods
Q JAN23: Explain how the UDP flood attack work.
Q SEP22U: Explain how the UDP Flood Attack works.
q: اشرح كيف يشتغل هجوم UDP Flood.
A: The attacker sends a huge number of UDP packets to random ports. The target checks each port and replies with ICMP Destination Unreachable, which exhausts its CPU, memory and bandwidth until the service is unavailable (DoS).
a: المهاجم يرسل عدد ضخم من UDP packets على بورتات عشوائية. الجهاز يفحص كل بورت ويرد بـ ICMP Destination Unreachable، وهذا يستهلك الـ CPU والذاكرة والـ bandwidth لين تتعطل الخدمة (DoS).
- المهاجم يرسل عدد ضخم من UDP packets على random ports (بورتات عشوائية).
- الجهاز يفحص كل بورت: فيه برنامج يسمع هنا؟ غالباً لا، فيرد برسالة ICMP Destination Unreachable.
- الفحص والرد على كل packet يستهلك CPU و memory و bandwidth، لين الخدمة توقف. وهذا DoS.
- الفرق عن SYN flood: هنا ما فيه handshake، لأن UDP ما يسوي اتصال قبل الإرسال.
:::

::: tq @s-hackers
Q MAY24: Hacker is a common term used to describe a threat actor; explain the difference between Gray Hat Hackers and Black Hat Hackers.
q: كلمة هكر تُستخدم لوصف المهاجم. اشرح الفرق بين هكر القبعة الرمادية وهكر القبعة السوداء.
A: Gray hat: exploits vulnerabilities without permission but without malicious intent, often to show weaknesses. // Black hat: exploits vulnerabilities with malicious intent, such as stealing data or damaging systems.
a: الرمادية: يستغل الثغرات بدون إذن بس بدون نية سيئة، وغالباً عشان يوضح الضعف. // السوداء: يستغل الثغرات بنية سيئة، مثل سرقة البيانات أو تخريب الأنظمة.
- الـ Gray Hat (القبعة الرمادية): يخترق without permission (بدون إذن)، بس نيته مو شر، يبي يوضح الضعف.
- الـ Black Hat (القبعة السوداء): مجرم، يخترق with malicious intent (بنية سيئة): يسرق بيانات أو يخرّب.
- التشابه: الاثنين يدخلون بدون إذن. الفرق في النية.
:::

::: tq @s-hackers
Q JAN23: What is the difference between a white hat hacker and a black hat hacker
Q F2122: Explain the difference between White Hat Hackers and Black Hat Hackers.
q: وش الفرق بين هكر القبعة البيضاء وهكر القبعة السوداء؟
A: White hat: ethical hacker who legally tests systems and reports vulnerabilities so they can be fixed. // Black hat: criminal who breaks into systems illegally for personal gain or to cause damage.
a: البيضاء: هكر أخلاقي يفحص الأنظمة بشكل قانوني ويبلّغ عن الثغرات عشان تنصلح. // السوداء: مجرم يخترق الأنظمة بشكل غير قانوني عشان مصلحته أو عشان يخرّب.
- الـ White Hat (القبعة البيضاء): ethical hacker (هكر أخلاقي)، يفحص الأنظمة بإذن وبشكل legal (قانوني)، ويبلّغ عن الضعف عشان ينصلح قبل أحد يستغله.
- الـ Black Hat (القبعة السوداء): unethical criminal (مجرم)، يخترق عشان personal gain (مصلحته) أو عشان يخرّب.
:::

::: tq @s-hackers
Q SEP25: Which type of hackers do the following description refers to? (2 marks) // “These are ethical hackers who use their programming skills for good, ethical, and legal purposes. Security vulnerabilities are reported to the organization or the vendor before vulnerabilities can be exploited.”
q: أي نوع من الهكرز يقصده هذا الوصف؟ «هكرز أخلاقيين يستخدمون مهاراتهم البرمجية لأغراض طيبة وأخلاقية وقانونية، ويبلّغون المؤسسة أو الشركة المصنّعة عن الثغرات قبل ما أحد يستغلها.»
A: White hat hackers (ethical hackers).
a: هكرز القبعة البيضاء (الهكرز الأخلاقيين).
- الكلمات اللي كشفت الجواب: ethical (أخلاقي)، legal (قانوني)، و reported (يبلّغ عن الضعف).
- لو كان الوصف personal gain أو malicious كان الجواب Black Hat.
:::

::: tq @s-terms
Q JAN25: Match the security terms to their corresponding descriptions; not all the terms will be used. (2 marks) // Security terms: [assets – Exploit – Threat – Risk – Vulnerability]
q: وصّل مصطلحات الأمن بالوصف المناسب، وما راح تستخدم كل المصطلحات. المصطلحات: أصول، استغلال، تهديد، مخاطرة، ثغرة.
T: A. Mechanism that takes advantage of a vulnerability => Exploit
t: آلية تستغل ثغرة. = استغلال
T: B. Potential danger to assets or data => Threat
t: خطر محتمل على الأصول أو البيانات. = تهديد
T: C. Likelihood of a threat exploiting a vulnerability => Risk
t: احتمال إن تهديد يستغل ثغرة. = مخاطرة
T: D. Anything of value to an organization => Assets
t: أي شي له قيمة عند المؤسسة. = أصول
- الـ Exploit: الطريقة أو الأداة اللي تستغل الضعف، مثل إنك تفتح باب مكسور.
- الـ Threat: الخطر نفسه، مثل وجود حرامي في الحي.
- الـ Risk: كلمته المفتاحية likelihood يعني احتمال.
- الـ Assets: ناس، أجهزة، موارد، بيانات.
- الـ Vulnerability ما انستخدمت هنا، ومعناها ضعف في النظام.
:::

::: tq @s-terms
Q SEP2223: Match each description to its corresponding security term. [Assets – Threat - Exploit – Mitigation -Vulnerability]
q: وصّل كل وصف بمصطلح الأمن المناسب. [أصول، تهديد، استغلال، تخفيف، ثغرة]
T: is anything of value to the organization. It includes people, equipment, resources and data => Assets
t: أي شي له قيمة عند المؤسسة، ويشمل الناس والأجهزة والموارد والبيانات. = أصول
T: is a weakness in a system or its design that could be exploited by a threat => Vulnerability
t: ضعف في النظام أو تصميمه ممكن يستغله تهديد. = ثغرة
T: is potential danger to a company’s assets, data or network functionality => Threat
t: خطر محتمل على أصول الشركة أو بياناتها أو عمل الشبكة. = تهديد
T: is a mechanism that takes advantage of a vulnerability => Exploit
t: آلية تستغل ثغرة. = استغلال
T: is the counter measure that reduces the vulnerability or severity of a potential threat or risk. => Mitigation
t: إجراء مضاد يقلل الثغرة أو شدة تهديد أو مخاطرة محتملة. = تخفيف
- كلمات تحفظها: value ← Asset، و weakness ← Vulnerability، و danger ← Threat.
- و mechanism ← Exploit، و counter measure ← Mitigation.
- مثال يجمعهم: عندك بيت (asset)، وبابه مكسور (vulnerability)، وفيه حرامي (threat)، ودخل من الباب (exploit)، وأنت صلّحت القفل (mitigation).
:::

::: tq @s-terms
Q MAY26: Match the security terms to their appropriate description. (Not all the terms will be used). (2 marks) // Security terms: [Risk – Vulnerability – Threat – Asset – Exploit – Mitigation]
q: وصّل مصطلحات الأمن بالوصف المناسب، وما راح تستخدم كل المصطلحات. المصطلحات: مخاطرة، ثغرة، تهديد، أصل، استغلال، تخفيف.
T: ________ is a potential danger to a company’s assets, data, or network functionality. => Threat
t: ________ هو خطر محتمل على أصول الشركة أو بياناتها أو عمل الشبكة. = تهديد
T: ________ is a weakness in a system, or its design, that could be exploited by a threat. => Vulnerability
t: ________ هو ضعف في النظام أو تصميمه ممكن يستغله تهديد. = ثغرة
T: ________ is the counter-measure that reduces the likelihood or severity of a potential threat or risk. => Mitigation
t: ________ هو الإجراء المضاد اللي يقلل احتمال أو شدة تهديد أو مخاطرة. = تخفيف
T: ________ is a mechanism that takes advantage of a vulnerability. => Exploit
t: ________ هو آلية تستغل ثغرة. = استغلال
- نفس كلمات المفتاح: danger ← Threat، و weakness ← Vulnerability، و counter-measure ← Mitigation، و mechanism ← Exploit.
- لا يخدعك وجود كلمة likelihood في وصف الـ Mitigation: كلمة reduces (يقلل) هي اللي تحسم.
- الـ Risk (احتمال) والـ Asset (شي له قيمة) ما انستخدموا.
:::

::: tq @s-malware
Q SUM25: There are different types of malwares that hackers use to gain access to end devices like: // [Viruses – Trojan Horse - Worm - Rootkit - Ransomware] // For each description identify the appropriate type of malware
q: فيه أنواع مختلفة من البرامج الخبيثة يستخدمها الهكرز عشان يدخلون على الأجهزة، مثل: Virus و Trojan Horse و Worm و Rootkit و Ransomware. لكل وصف، حدد النوع المناسب.
T: This type of malware is used by threat actors to gain administrator account-level access to a computer. => Rootkit
t: يستخدمه المهاجم عشان ياخذ صلاحية مدير الجهاز (administrator). = Rootkit
T: This type of malware enables unauthorized remote access => Trojan Horse
t: يسمح بالدخول عن بعد بدون إذن. = حصان طروادة
T: This type of malware is a self-replicating program that propagates automatically without user actions by exploiting vulnerabilities in legitimate software. => Worm
t: برنامج ينسخ نفسه وينتشر تلقائي بدون ما المستخدم يسوي شي، ويستغل ثغرات في برامج عادية. = دودة
T: This type of malware attacks the OS interpreter which is used to execute scripts. => Viruses
t: يهاجم الـ interpreter حق نظام التشغيل اللي يشغّل الـ scripts. = فيروسات
- الـ Rootkit: يعطي المهاجم صلاحية administrator (مدير الجهاز).
- الـ Trojan Horse (حصان طروادة): شكله برنامج عادي، بس يفتح remote access (دخول عن بعد) للمهاجم.
- الـ Worm (دودة): self-replicating (ينسخ نفسه) وينتشر لحاله بدون ما المستخدم يسوي شي.
- الـ Virus (فيروس): النوع هذا يهاجم الـ interpreter اللي يشغّل الـ scripts.
- الـ Ransomware: يقفل جهازك ويطلب فلوس، وما انستخدم في هذا السؤال.
:::

::: tq @s-other
Q SEP25: What is data exfiltration? (2 marks)
q: وش هو تهريب البيانات (data exfiltration)؟
A: The unauthorized transfer of data from a network or system to an external destination, often by attackers or malware.
a: نقل البيانات بدون إذن من الشبكة أو النظام إلى جهة خارجية، وغالباً يسويه مهاجمين أو برنامج خبيث.
- الـ data exfiltration يعني تهريب البيانات: بيانات تطلع من الشبكة لبرّا بدون إذن (unauthorized).
- يسويها attackers (مهاجمين) أو malware (برنامج خبيث).
:::

::: tq @s-other
Q GE1920: Layer 2 need to be protected from attacks; mention 2 types of layers 2 attacks
q: الطبقة الثانية لازم تنحمي من الهجمات. اذكر نوعين من هجمات Layer 2.
A: 1) MAC address flooding (CAM table overflow). // 2) ARP spoofing / ARP poisoning.
a: 1) إغراق عناوين MAC (امتلاء جدول CAM). // 2) تزوير الـ ARP.
- الـ MAC Address Flooding: المهاجم يرسل عناوين MAC وهمية كثيرة لين جدول السويتش (CAM table) يمتلي، ويسمّونه CAM table overflow.
- الـ ARP Spoofing أو ARP Poisoning: المهاجم يرسل ARP مزوّر ويقول «أنا الـ gateway»، فالحركة تمر عليه.
:::

### أسئلة الخيارات: الأمن · Security choice questions {#th-security-mcq}

::: tm mcq-ping-sweep
q: وش هو الـ ping sweep؟
a: طريقة فحص للشبكة توضح أي الأجهزة شغالة في مجموعة عناوين IP.
o: فحص لأرقام بورتات TCP و UDP على جهاز عشان يعرف الخدمات اللي تسمع. | فحص للشبكة يوضح الأجهزة الشغالة في مجموعة عناوين IP. | بروتوكول سؤال وجواب يعطي معلومات عن الدومين وعناوينه. | برنامج يلقط كل الـ packets اللي تنرسل في الـ LAN.
- الـ ping sweep يرسل ping لمجموعة عناوين IP، واللي يرد يعني جهاز شغال (live host).
- الخيار الأول (يفحص TCP و UDP ports) هذا port scan، والأخير (يلقط كل الـ packets) هذا packet sniffer.
:::

::: tm mcq-icmp-recon
q: ________ يُستخدم لهجمات الاستطلاع والفحص على الشبكة.
a: طلب ICMP echo ورده (يعني أمر ping).
- أمر ping يستخدم ICMP echo request (السؤال) و echo reply (الرد).
- المهاجم يستخدمه يعرف أي الأجهزة شغالة، وهذا reconnaissance و scanning.
:::

::: tm mcq-social-phone
q: مستخدم جاه اتصال من شخص يدّعي إنه من خدمات الـ IT، ويطلب منه يأكد اسم المستخدم وكلمة المرور لأغراض التدقيق. أي تهديد أمني يمثّله هذا الاتصال؟
a: هندسة اجتماعية.
- اتصال من واحد يدّعي إنه من الـ IT ويطلب username و password: هذي خدعة لإنسان، يعني Social engineering.
- الـ DDoS إغراق بحركة من أجهزة كثيرة، والـ keylogging تسجيل ضغطات الكيبورد، والـ spam رسائل مزعجة.
:::

::: tm mcq-trojan
q: أي برنامج خبيث ما ينسخ نفسه، وغالباً فيه كود خبيث شكله شي ثاني، مثل تطبيق أو ملف عادي؟
a: حصان طروادة.
- non-self-replicating يعني ما ينسخ نفسه، وشكله legitimate application (برنامج عادي): هذا Trojan Horse.
- الـ Worm عكسه لأنه ينسخ نفسه، والـ Spyware يتجسس عليك، والـ Adware يعرض إعلانات.
:::

::: tm mcq-ransomware
q: أي برنامج خبيث يمنع الدخول على الجهاز المصاب ويطلب دفع فلوس عشان يشيل المنع؟
a: برنامج الفدية.
- denies access (يمنعك من جهازك) و demands payment (يطلب فلوس): هذا Ransomware، وكلمة ransom معناها فدية.
- الـ Spyware يتجسس، والـ Rootkit يعطي المهاجم صلاحية المدير، والـ Virus يصيب الملفات والبرامج.
:::

## الـ NAT · Network Address Translation {#th-nat src="exams.pdf:p6-p89"}

::: tq @n-what
Q MAY23: What is the primary use of Network Address Translation (NAT)?
q: وش الاستخدام الأساسي للـ NAT؟
Q JAN23: What is the primary use of NAT?
q: وش الاستخدام الأساسي للـ NAT؟
Q JAN23: What is the main role of NAT?
q: وش الدور الرئيسي للـ NAT؟
Q SEP2223: What’s the use of NAT?
q: وش فايدة الـ NAT؟
A: It translates private IP addresses to public IP addresses so internal hosts can access the internet; this conserves public IPv4 addresses and hides internal addresses.
a: يترجم العناوين الخاصة إلى عامة عشان الأجهزة الداخلية تدخل الإنترنت، وهذا يوفّر عناوين IPv4 العامة ويخفي العناوين الداخلية.
- الـ private IP (عنوان خاص) يشتغل داخل الشبكة بس، والـ public IP (عنوان عام) هو اللي يشتغل على الإنترنت.
- الـ NAT يترجم الخاص إلى عام، فالأجهزة الداخلية تقدر تدخل الإنترنت.
- أهم فايدة: conserve public IPv4 (يوفّر العناوين العامة)، لأن أجهزة كثيرة تتشارك عنوان واحد.
- فايدة ثانية: hides internal addresses (يخفي العناوين الداخلية)، وهذا يزيد الأمان شوي.
:::

::: tq @n-what
Q SEP22U: What is a Subnet?
q: وش هي الشبكة الفرعية (Subnet)؟
A: A segment of a network created by dividing an IP address range using a subnet mask, to improve organization and efficiency.
a: جزء من الشبكة ينتج من تقسيم مجموعة عناوين IP باستخدام subnet mask، عشان التنظيم والكفاءة.
- الـ subnet شبكة فرعية: تاخذ شبكة كبيرة وتقسمها أجزاء أصغر باستخدام subnet mask.
- الفايدة: organization (تنظيم أحسن) و efficiency (كفاءة أعلى).
:::

::: tq @n-types
Q SEP24,F2122: There are three types of Network Address Translation “NAT”; list two
q: فيه ثلاث أنواع من الـ NAT، اذكر نوعين.
Q SEP2223: There are 3 different types of NAT. list of them
q: فيه ثلاث أنواع مختلفة من الـ NAT، اذكرها.
A: 1) Static NAT. 2) Dynamic NAT. 3) PAT (Port Address Translation / NAT overload).
a: 1) ثابت (Static) // 2) ديناميكي (Dynamic) // 3) ترجمة بالبورتات (PAT أو NAT overload).
- الـ Static NAT: one-to-one ثابت، كل عنوان خاص له عنوان عام ما يتغير.
- الـ Dynamic NAT: فيه pool (مجموعة عناوين عامة)، واللي يجي أول ياخذ أول (first-come, first-served).
- الـ PAT أو NAT overload: many-to-one، أجهزة كثيرة على عنوان عام واحد، ونفرّق بينهم بـ port numbers.
:::

::: tq @n-types
Q JAN25: Discuss the following two types of Network Address Translation: Dynamic NAT and PAT. (2 marks)
q: تكلم عن هذين النوعين من الـ NAT: الـ Dynamic NAT والـ PAT.
Q JAN23: There are three types of Network Address Translation "NAT" (Static NAT, Dynamic NAT, and Port Address Translation (or NAT overload)). Explain the difference between Dynamic NAT and Port Address Translation.
q: فيه ثلاث أنواع من الـ NAT: الـ Static والـ Dynamic والـ PAT (أو NAT overload). اشرح الفرق بين الـ Dynamic NAT والـ PAT.
A: Dynamic NAT: one-to-one; assigns addresses from a pool of public IPs, first-come first-served. // PAT (NAT overload): many-to-one; many private IPs share one or a few public IPs, and port numbers identify each session.
a: الـ Dynamic NAT: واحد لواحد، يعطي عناوين من مجموعة عناوين عامة، واللي يجي أول ياخذ أول. // الـ PAT: كثير لواحد، عناوين خاصة كثيرة تتشارك عنوان عام واحد أو كم عنوان، وأرقام البورتات تميّز كل اتصال.
- الـ Dynamic NAT: كل جهاز ياخذ عنوان عام كامل من الـ pool. لو خلصت العناوين، الجهاز الجديد ينتظر.
- الـ PAT: كل الأجهزة تطلع بنفس العنوان العام، والراوتر يميّز كل اتصال بـ source port number.
- الفرق باختصار: Dynamic = one-to-one، و PAT = many-to-one.
:::

::: tq @n-types
Q MAY23: Compare the following two types of NAT: Static NAT and Dynamic NAT.
q: قارن بين هذين النوعين من الـ NAT: الـ Static NAT والـ Dynamic NAT.
A: Static NAT: fixed one-to-one mapping between a private IP and a public IP. // Dynamic NAT: maps private IPs to a pool of public IPs, assigned as needed.
a: الـ Static: ربط ثابت واحد لواحد بين عنوان خاص وعنوان عام. // الـ Dynamic: يربط العناوين الخاصة بمجموعة عناوين عامة، ويعطيها وقت الحاجة.
- الـ Static NAT: الربط ثابت وتكتبه بيدك، ومناسب للسيرفرات لأن عنوانها لازم ما يتغير.
- الـ Dynamic NAT: الربط مؤقت، الراوتر يعطي عنوان من الـ pool وقت الحاجة. مناسب للأجهزة العادية.
:::

::: tq @n-types
Q SEP22U: Compare the following two types of NAT: Static NAT and Port Address Translation (NAT overload).
q: قارن بين هذين النوعين من الـ NAT: الـ Static NAT والـ PAT (NAT overload).
A: Static NAT: maps one private IP to one public IP. // PAT (NAT overload): maps many private IPs to one public IP, using different port numbers.
a: الـ Static: عنوان خاص واحد لعنوان عام واحد. // الـ PAT: عناوين خاصة كثيرة لعنوان عام واحد، بأرقام بورتات مختلفة.
- الـ Static NAT: one-to-one، كل جهاز ياخذ عنوان عام كامل لحاله، فما يوفّر عناوين.
- الـ PAT: many-to-one، يوفّر العناوين كثير، ويفرّق بين الأجهزة بـ port numbers.
:::

::: tq @n-types
Q AUG23: What is Port Address Translation (PAT)?
q: وش هو الـ PAT (Port Address Translation)؟
A: Many private IPs share one public IP by using different port numbers.
a: عناوين خاصة كثيرة تتشارك عنوان عام واحد باستخدام أرقام بورتات مختلفة.
- اسمه الثاني NAT overload، وهو اللي موجود في راوتر بيتك: كل الأجهزة تطلع بعنوان عام واحد.
- الراوتر يعطي كل اتصال port number مختلف، فلما يرجع الرد يعرف لأي جهاز يوصّله.
:::

::: tq @n-types
Q JAN25: Where is Static NAT useful?
q: وين يفيد الـ Static NAT؟
A: For web servers or devices that must have a consistent address accessible from the internet, such as a company web server.
a: مع سيرفرات الويب أو الأجهزة اللي لازم عنوانها ثابت وينوصل له من الإنترنت، مثل سيرفر موقع الشركة.
- السيرفر لازم الناس تلقاه على نفس العنوان دايماً (consistent address).
- لو عنوانه العام يتغير، ما أحد يقدر يوصل للموقع. عشان كذا نستخدم Static NAT.
:::

::: tq @n-types
Q MAY24: There are three types of Network Address Translation (NAT): Static NAT, Dynamic NAT, and PAT (Port Address Translation). // Which NAT type is the most appropriate for the following scenario: // "The administrator has designed its network so that the PCs in the internal network are assigned IP addresses from DHCP servers, and the packets that are sent to the Internet are translated through a NAT-enabled router. As the PCs send packets through the router to the Internet, the router will populate the translation table from a single IPv4 address or a few IPv4 addresses."
q: فيه ثلاث أنواع من الـ NAT: الـ Static والـ Dynamic والـ PAT. أي نوع هو الأنسب لهذا السيناريو: «المدير صمّم الشبكة بحيث أجهزة الشبكة الداخلية تاخذ عناوينها من سيرفرات DHCP، والـ packets اللي تروح للإنترنت تنترجم عن طريق راوتر فيه NAT. ولما الأجهزة ترسل للإنترنت، الراوتر يعبّي جدول الترجمة من عنوان IPv4 واحد أو كم عنوان.»
A: PAT (NAT overload): many internal hosts share one or a few public IPs, using port numbers.
a: الـ PAT (NAT overload): أجهزة داخلية كثيرة تتشارك عنوان عام واحد أو كم عنوان، باستخدام أرقام البورتات.
- الكلمة اللي كشفت الجواب: a single IPv4 address or a few (عنوان واحد أو كم عنوان) وعليها أجهزة كثيرة.
- أجهزة كثيرة + عنوان عام واحد = PAT، والتفريق بينها بالـ ports.
:::

::: tq @n-types
Q MAY26: A company has 50 PCs connected to a LAN using private IP addressing. Given that a new fiber optic connection has been installed, the network administrator has determined that all the PCs can be connected to the internet at the same time. What type of NAT should be used? (1 mark)
q: شركة عندها 50 جهاز متصلة بـ LAN وتستخدم عناوين IP خاصة. تركّب خط فايبر جديد، ومدير الشبكة قرر إن كل الأجهزة تقدر تتصل بالإنترنت في نفس الوقت. أي نوع NAT لازم نستخدم؟
A: PAT (NAT overload): all 50 PCs share one public IP address, with different port numbers.
a: الـ PAT (NAT overload): الـ 50 جهاز كلها تتشارك عنوان عام واحد، بأرقام بورتات مختلفة.
- 50 جهاز يبون الإنترنت at the same time (في نفس الوقت).
- الـ PAT يخليهم كلهم يستخدمون عنوان عام واحد مع port numbers مختلفة.
- لو استخدمنا Static أو Dynamic بنحتاج 50 عنوان عام، وهذا غالي.
:::

::: tq @n-terms
Q MAY24: NAT includes four different types of addresses: // Inside local address - Inside global address - Outside local address - Outside global address // For each description, match its corresponding NAT address type:
q: الـ NAT فيه أربع أنواع عناوين: داخلي محلي، داخلي عام، خارجي محلي، خارجي عام. لكل وصف، وصّل نوع العنوان المناسب.
T: A. The address of the destination as seen from the outside network => Outside global address
t: عنوان الوجهة زي ما ينشاف من الشبكة الخارجية. = خارجي عام
T: B. The address of the source as seen from inside the network => Inside local address
t: عنوان المصدر زي ما ينشاف من داخل الشبكة. = داخلي محلي
T: C. The address of the destination as seen from the inside network => Outside local address
t: عنوان الوجهة زي ما ينشاف من الشبكة الداخلية. = خارجي محلي
T: D. The address of the source as seen from the outside network => Inside global address
t: عنوان المصدر زي ما ينشاف من الشبكة الخارجية. = داخلي عام
- الكلمة الأولى تقول عنوان مين: Inside = جهازك (source)، و Outside = السيرفر (destination).
- الكلمة الثانية تقول مين يشوفه: local = من داخل الشبكة، و global = من برّا.
- مثال: inside local هو العنوان الخاص حق جهازك، و inside global هو العنوان العام اللي يطلع فيه للإنترنت.
:::

::: tq @n-terms
Q F2122: PC1 is communicating with the web server through a NAT-enable router (R2). Fill the empty fields with its corresponding type of NAT address (mentioned here after)
q: الجهاز PC1 يتواصل مع سيرفر الويب عن طريق راوتر فيه NAT (اسمه R2). عبّ الفراغات بنوع عنوان الـ NAT المناسب (المذكورة تحت).
F: nat-addresses-f2122
T: Inside Local => (1)
t: داخلي محلي = رقم 1
T: Outside Local => (4)
t: خارجي محلي = رقم 4
T: Inside global => (2)
t: داخلي عام = رقم 2
T: Outside global => (3)
t: خارجي عام = رقم 3
- رقم 1 جنب PC1 قبل الراوتر: عنوانه الخاص، يعني Inside Local.
- رقم 2 بعد الراوتر R2: نفس PC1 بس بعنوانه العام، يعني Inside global.
- رقم 3 و 4 عند السيرفر: عنوانه من برّا Outside global، وعنوانه زي ما يشوفه PC1 من جوا Outside Local.
:::

::: tq @n-pros
Q SEP24: Mention one advantage and one disadvantage of NAT.
q: اذكر ميزة وعيب للـ NAT.
Q AUG23: Mention one advantage of NAT
q: اذكر ميزة للـ NAT.
Q AUG23: Mention one disadvantage of NAT
q: اذكر عيب للـ NAT.
Q MAY26: Mention one disadvantage of NAT. (1 mark)
q: اذكر عيب للـ NAT.
A: Advantage: it conserves public IPv4 addresses. // Disadvantage: it increases forwarding delay (or: end-to-end traceability is lost).
a: الميزة: يوفّر عناوين IPv4 العامة. // العيب: يزيد تأخير التمرير (أو: نفقد إمكانية تتبّع الاتصال من الطرف للطرف).
- المميزات (advantages): conserves public IPs (يوفّر العناوين العامة)، و hides internal addresses (يخفي العناوين الداخلية).
- العيوب (disadvantages): increases delay (يزيد التأخير) لأن الراوتر يعدّل الهيدر لكل packet.
- و end-to-end traceability is lost: ما تقدر تتبّع الـ packet للجهاز الأصلي، لأن عنوانه تغيّر.
- و some applications fail: بعض التطبيقات تتعطل لأنها تحتاج العنوان الأصلي.
- اكتب وحدة بس من كل نوع، على قد ما يطلب السؤال.
:::

### أسئلة الخيارات: NAT · NAT choice questions {#th-nat-mcq}

::: tm mcq-static-nat
q: أي ترجمة عناوين يسويها الـ static NAT؟
a: عنوان inside local ينترجم إلى عنوان inside global محدد.
- الـ static NAT يحوّل inside local (العنوان الخاص حق جهازك) إلى inside global (العنوان العام حق نفس الجهاز).
- انتبه: الجهاز نفسه ما تغيّر، فالكلمة inside تبقى في الطرفين، واللي يتغيّر local إلى global.
:::

::: tm mcq-nat-two
q: أي جملتين توصف بدقة ميزة أو عيب عند استخدام NAT لـ IPv4 في الشبكة؟ (اختر اثنين)
a: الثانية: يسبب مشاكل لبعض التطبيقات اللي تحتاج اتصال من الطرف للطرف. والرابعة: يبطّئ خلصان عناوين IPv4.
o: يضيف خاصية التحقق من الهوية لـ IPv4. | يسبب مشاكل لبعض التطبيقات اللي تحتاج اتصال من الطرف للطرف. | يأثر سلبياً على أداء السويتش. | يقدم حل يبطّئ خلصان عناوين IPv4. | يحسّن معالجة الـ packets. | يخلي جداول التوجيه فيها معلومات أكثر.
- الجملة b عيب: NAT يسبب مشاكل لتطبيقات تحتاج end-to-end connectivity (اتصال مباشر بين الطرفين).
- الجملة d ميزة: يبطّئ IPv4 address depletion (خلصان عناوين IPv4).
- الباقي غلط: NAT ما يضيف authentication، ولا يحسّن packet handling، ولا يزيد routing tables.
:::

## الـ VPN و IPsec · VPN and IPsec {#th-vpn src="exams.pdf:p11-p95"}

::: tq @v-types
Q SUM25: What is the difference between remote-access VPN and site-to-site VPN
q: وش الفرق بين الـ remote-access VPN والـ site-to-site VPN؟
Q MAY23: Discuss the two types of VPN: Site-to-Site VPN and Remote Access VPN.
q: تكلم عن نوعين الـ VPN: الـ Site-to-Site والـ Remote Access.
Q GE1920: There are two types of VPN Access: Site-to-site VPNs and Remote-access VPNs. Briefly explain each type.
q: فيه نوعين من الـ VPN: الـ Site-to-site والـ Remote-access. اشرح باختصار كل نوع.
Q MOCK: There are two types of VPN networks: // i. Site to site // ii. Remote access // What is the difference between these two types?
q: فيه نوعين من شبكات الـ VPN: الـ Site to site والـ Remote access. وش الفرق بينهم؟
A: Site-to-site VPN: connects entire networks (branch to headquarters) over the internet through VPN gateways; users are unaware of it. // Remote-access VPN: connects individual or mobile users securely to the company network, using VPN client software or a browser.
a: الـ site-to-site: يربط شبكات كاملة (فرع مع المركز الرئيسي) عبر الإنترنت عن طريق VPN gateways، والمستخدمين ما يدرون عنه. // الـ remote-access: يربط مستخدمين أفراد أو متنقلين بشبكة الشركة بأمان، ببرنامج VPN أو متصفح.
- الـ Site-to-Site VPN: يربط entire networks (شبكات كاملة)، مثل فرع مع المركز الرئيسي.
- الإعداد فيه على الراوترات (VPN gateways)، والمستخدم ما يحس بشي (transparent).
- الـ Remote-Access VPN: يربط individual user (شخص واحد) من بيته أو من جواله بشبكة الشركة.
- المستخدم يحتاج VPN client software (برنامج) أو browser (متصفح).
:::

::: tq @v-types
Q JAN25: Explain what is meant by site-to-site VPN (2 marks)
q: اشرح وش المقصود بالـ site-to-site VPN.
Q SEP25: What is the purpose of site-to-site VPNs? (2 marks)
q: وش الهدف من الـ site-to-site VPN؟
A: It securely connects multiple networks (such as branch offices) over the internet. The VPN is configured on the routers, and clients are unaware that their data is encrypted.
a: يربط كذا شبكة (مثل الفروع) بأمان عبر الإنترنت. الإعداد يكون على الراوترات، والأجهزة ما تدري إن بياناتها مشفّرة.
- يربط فروع الشركة عبر الإنترنت كأنها same private network (شبكة خاصة وحدة).
- التشفير يصير بين الراوترات (VPN gateways)، والأجهزة ما تدري إن بياناتها مشفّرة (clients are unaware).
:::

::: tq @v-types
Q SEP22U: Which of the following two types of VPN (Site to Site VPN and Remote Access VPN) is better?
q: أي نوع من هذين النوعين من الـ VPN أفضل: الـ Site to Site أو الـ Remote Access؟
A: It depends on the need. // Site-to-site: better for connecting whole networks; traffic is encrypted between VPN gateways and hosts don't know about it. // Remote-access: better for individual users; it is created dynamically between a client and a VPN device.
a: على حسب الحاجة. // الـ site-to-site: أفضل لربط شبكات كاملة، والتشفير بين الـ gateways، والأجهزة ما تدري عنه. // الـ remote-access: أفضل للمستخدمين الأفراد، وينشأ وقت الحاجة بين جهاز المستخدم وجهاز الـ VPN.
- مفتاح الإجابة ما اختار واحد، شرح الاثنين بس. فاكتب كل واحد متى يكون مناسب.
- الـ Site-to-Site: ينتهي على VPN gateways، والتشفير بينها بس، والأجهزة الداخلية ما تدري عنه.
- الـ Remote Access: dynamically created (ينشأ وقت الحاجة) بين جهاز المستخدم وجهاز الـ VPN في الشركة.
:::

::: tq @v-types
Q AUG23: There are two types of VPNs: Site to Site VPN and Remote Access VPN. for each type mention the best scenario where it could be used.
q: فيه نوعين من الـ VPN: الـ Site to Site والـ Remote Access. لكل نوع، اذكر أفضل سيناريو نستخدمه فيه.
A: Site-to-site VPN: connecting branch offices to headquarters securely. // Remote access VPN: individual users working remotely who connect securely to the company network.
a: الـ site-to-site: ربط الفروع بالمركز الرئيسي بأمان. // الـ remote access: مستخدمين يشتغلون عن بعد ويتصلون بشبكة الشركة بأمان.
- الـ Site-to-Site: شركة عندها فرع في الرياض وفرع في جدة وتبي تربطهم دايماً.
- الـ Remote Access: موظف يشتغل من البيت أو مسافر ويبي يدخل على ملفات الشركة.
:::

::: tq @v-types
Q MAY24: For each description, identify the VPN type (Remote Access VPN or Site-to-Site VPN).
q: لكل وصف، حدد نوع الـ VPN: الـ Remote Access أو الـ Site-to-Site.
T: A. It requires static configuration of the VPN tunnel. => Site-to-Site VPN
t: يحتاج إعداد ثابت لنفق الـ VPN. = بين المواقع
T: B. It is used to connect individual hosts securely to a company network over the Internet. => Remote Access VPN
t: يُستخدم لربط أجهزة أفراد بأمان بشبكة الشركة عبر الإنترنت. = وصول عن بعد
T: C. It may require VPN client software on hosts. => Remote Access VPN
t: ممكن يحتاج برنامج VPN على الأجهزة. = وصول عن بعد
T: D. It requires hosts to send TCP/IP traffic through a VPN gateway. => Site-to-Site VPN
t: الأجهزة لازم ترسل حركة TCP/IP عن طريق VPN gateway. = بين المواقع
- كلمات تدل على Site-to-Site: static configuration (إعداد ثابت)، و VPN gateway (الراوتر هو اللي يشفّر).
- كلمات تدل على Remote Access: individual hosts (أجهزة أفراد)، و client software (برنامج على الجهاز).
:::

::: tq @v-types
Q MOCK: Identify each of the below VPN statements as either Site-to-Site VPN or Remote Access VPN Note: answers should be copied to the answer booklet
q: حدد كل جملة من الجمل تحت: هل هي Site-to-Site VPN أو Remote Access VPN. ملاحظة: الأجوبة تنكتب في دفتر الإجابة.
T: VPN type used for most teleworkers, mobile users, and consumer-to-business network traffic. => Remote Access
t: نوع الـ VPN المستخدم لأغلب الموظفين عن بعد والمستخدمين المتنقلين وحركة العميل للشركة. = وصول عن بعد
T: Connects branch networks together => Site to Site
t: يربط شبكات الفروع ببعض. = بين المواقع
T: Supported by a VPN server for client entry at the network edge => Remote Access
t: يدعمه سيرفر VPN عند حافة الشبكة عشان يدخل منه المستخدم. = وصول عن بعد
- teleworkers (موظفين عن بعد) و mobile users (متنقلين) و client كلها أفراد ← Remote Access.
- branch networks (شبكات الفروع) يعني شبكات كاملة ← Site-to-Site.
:::

::: tq @v-types
Q MAY26: Which type of VPN is being used in the following scenario: users are always connected to the main branch and are unaware that a VPN is being used. (1 mark)
q: أي نوع VPN مستخدم في هذا السيناريو: المستخدمين متصلين دايماً بالفرع الرئيسي وما يدرون إن فيه VPN.
A: Site-to-site VPN.
a: الـ Site-to-site VPN.
- كلمتين كشفت الجواب: always connected (متصلين دايماً) و unaware (ما يدرون إن فيه VPN).
- في الـ Remote Access المستخدم يشغّل البرنامج بنفسه، فأكيد يدري.
:::

::: tq @v-benefits
Q SEP25: List two benefits of using VPN? (2 marks)
q: اذكر فايدتين لاستخدام الـ VPN.
Q MAY23: Mention one benefit of VPN.
q: اذكر فايدة وحدة للـ VPN.
Q SEP22U: Mention one benefit of VPN
q: اذكر فايدة وحدة للـ VPN.
Q GE1920: List two benefits of VPN
q: اذكر فايدتين للـ VPN.
Q AUG23: What is the use of using VPN
q: وش فايدة استخدام الـ VPN؟
Q MAY26: List two advantages of VPN. (1 mark)
q: اذكر ميزتين للـ VPN.
A: 1) Security: encrypts data over public networks. // 2) Cost savings: uses the internet instead of expensive leased lines. // (Also: scalability, compatibility with broadband technology.)
a: 1) الأمان: يشفّر البيانات على الشبكات العامة. // 2) التوفير: يستخدم الإنترنت بدل الخطوط المستأجرة الغالية. // (وبعد: قابلية التوسع، والتوافق مع تقنيات الـ broadband.)
- الـ Cost savings (توفير): نستخدم الإنترنت بدل leased lines الغالية.
- الـ Security (أمان): encryption (تشفير) و authentication (تحقق من الهوية) يحمون البيانات.
- الـ Scalability (قابلية التوسع): تضيف مستخدمين جدد بسهولة عن طريق الإنترنت.
- الـ Compatibility (توافق): يشتغل مع broadband technology، يعني أي إنترنت عادي.
:::

::: tq @v-ipsec
Q SEP25: What is the role of Diffie-Hellman in IPsec? (2 marks)
q: وش دور Diffie-Hellman في الـ IPsec؟
A: It is used to securely generate a shared secret key between two parties without transmitting the key over the network.
a: ينشئ مفتاح سري مشترك بين طرفين بأمان، بدون ما يرسل المفتاح على الشبكة.
- الطرفين يحتاجون نفس المفتاح السري (shared secret key) عشان يشفّرون.
- لو أرسلوا المفتاح نفسه ممكن أحد يسرقه. فـ Diffie-Hellman يخلي كل طرف يحسب المفتاح عنده، ويطلع نفس الرقم عند الاثنين.
:::

::: tq @v-ipsec
Q MOCK: What are the two primary methods for deploying remote access VPN.
q: وش الطريقتين الأساسيتين لتطبيق الـ remote access VPN؟
A: 1) Client-based VPN: software on the user's device creates the secure tunnel. // 2) Clientless VPN: uses a web browser (SSL), with no software to install.
a: 1) ببرنامج (Client-based): برنامج على جهاز المستخدم يسوي النفق الآمن. // 2) بدون برنامج (Clientless): من المتصفح (SSL) بدون تثبيت شي.
- الـ Client-based: تنزّل برنامج VPN على جهازك وهو يسوي secure tunnel (نفق آمن).
- الـ Clientless: ما تنزّل شي، تدخل من web browser (المتصفح) باستخدام SSL.
:::

### أسئلة الخيارات: VPN · VPN choice questions {#th-vpn-mcq}

::: tm mcq-remote-vpn
q: أي جملة توصف الـ remote access VPN؟
a: يُستخدم لربط أجهزة أفراد بأمان بشبكة الشركة عبر الإنترنت.
o: يحتاج إعداد ثابت لنفق الـ VPN. | يحتاج إن الجهاز يرسل حركة TCP/IP عن طريق VPN gateway. | يُستخدم لربط أجهزة أفراد بأمان بشبكة الشركة عبر الإنترنت. | يربط شبكات كاملة ببعض.
- الـ remote access يربط individual hosts (أجهزة أفراد) بشبكة الشركة عبر الإنترنت.
- الثلاث الباقية (static configuration، و VPN gateway، و entire networks) كلها وصف site-to-site.
:::

::: tm mcq-vpn-branch
q: وش التقنية المنصوح فيها على شبكة WAN عامة لما فرع يتصل بمقر الشركة؟
a: الـ VPN.
- public WAN infrastructure يعني شبكة عامة مثل الإنترنت، وعشان نربط الفرع بأمان نستخدم VPN.
- الـ ISDN والـ ATM تقنيات WAN قديمة، والـ Wi-Fi ما يربط فروع بأمان.
:::

::: tm mcq-vpn-security
q: أي فايدة من فوايد الـ VPN تستخدم تشفير متقدم وبروتوكولات تحقق عشان تحمي البيانات من الوصول غير المصرّح؟
a: الأمان.
- encryption (تشفير) و authentication (تحقق من الهوية) = فايدة Security.
- الـ Cost saving توفير، والـ Scalability سهولة التوسع، والـ Compatibility التوافق مع broadband.
:::

::: tm mcq-confidentiality
q: __________ يستخدم خوارزميات تشفير عشان يمنع المجرمين من قراءة محتوى الـ packet. (وفي صيغة ثانية: أي هدف من أهداف الاتصال الآمن يتحقق بتشفير البيانات؟)
a: السرية.
- الـ Confidentiality (السرية): encryption يخلي ما أحد يقدر يقرا البيانات غير صاحبها.
- الـ Integrity (السلامة): hashing يتأكد إن البيانات ما تغيّرت. والـ Authentication: يتأكد من هوية المرسل. والـ Availability: الخدمة متوفرة دايماً.
- تحفظها: encryption ← Confidentiality، و hashing ← Integrity.
:::

::: tm mcq-integrity
q: __________ يستخدم خوارزميات hashing عشان يضمن إن الـ packets ما تغيّرت بين المصدر والوجهة.
a: سلامة البيانات.
- كلمة hashing وكلمة not been altered (ما تغيّرت) = Integrity.
- لو كانت الكلمة encryption كان الجواب Confidentiality.
:::

::: tm mcq-gre
q: أي بروتوكول ينشئ اتصال وهمي point-to-point عشان ينقل حركة غير مشفّرة بين راوترات سيسكو؟
a: الـ GRE.
- الـ GRE يسوي virtual point-to-point (نفق وهمي) بين راوترات سيسكو، بس unencrypted (بدون تشفير).
- الـ IPsec هو اللي يشفّر، والـ IKE يتفق على المفاتيح، والـ OSPF بروتوكول توجيه ما له علاقة.
:::

::: tm mcq-gre-incorrect
q: أي جملة غلط عن الـ GRE؟
a: الجملة اللي تقول إن الـ GRE بروتوكول نفق site-to-site «آمن».
o: الـ GRE بروتوكول نفق VPN آمن من نوع site-to-site. | الـ GRE ما يحفظ حالة الاتصال (stateless). | يدعم تغليف أي بروتوكول Layer 3. | هيدر الـ GRE مع هيدر IP حق النفق يضيف 24 بايت على الأقل.
- السؤال يبي الجملة الغلط. GRE ما يشفّر، فكلمة secure هي الغلط.
- الجمل الصح: stateless (ما يحفظ حالة الاتصال)، ويدعم أي بروتوكول Layer 3، ويضيف 24 bytes على الأقل.
:::

::: tm mcq-symmetric
q: أي طريقة تشفير تستخدم نفس المفتاح للتشفير وفك التشفير؟
a: التشفير المتماثل.
- الـ Symmetric (متماثل): same key، نفس المفتاح يشفّر ويفك.
- الـ Asymmetric (غير متماثل): مفتاحين مختلفين. والـ Triple DES مثال على خوارزمية متماثلة، بس السؤال يسأل عن اسم الطريقة.
:::

## الـ OSPF · OSPF concepts {#th-ospf src="exams.pdf:p4-p95"}

::: tq @o-areas
Q SEP24: List one advantage of Multi-areas OSPF
q: اذكر ميزة وحدة للـ Multi-area OSPF.
Q MAY24: Multi-area OSPF has many advantages over Single-area OSPF; mention one of these advantages.
q: الـ Multi-area OSPF له مميزات كثيرة عن الـ Single-area، اذكر وحدة منها.
Q F2122: Mention one purpose of having Multi-areas OSPF
q: اذكر هدف واحد من استخدام الـ Multi-area OSPF.
Q MOCK: Discuss some of the advantages of multiple area OSPF over single area OSPF The hierarchical-topology possibilities of multiarea OSPF have these advantages?
q: تكلم عن بعض مميزات الـ OSPF متعدد المناطق مقارنة بالمنطقة الوحدة. وش المميزات اللي يعطيها التصميم الهرمي للـ multiarea OSPF؟
A: It reduces the size of the routing table and LSDB, which improves scalability. // (Also: LSA flooding stays inside each area, faster convergence, less CPU and memory use.)
a: يصغّر جدول التوجيه وقاعدة البيانات LSDB، فالشبكة تتوسع أسهل. // (وبعد: رسائل الـ LSA تبقى داخل كل area، واستقرار أسرع، واستهلاك أقل للـ CPU والذاكرة.)
- الـ Smaller routing tables و LSDB: كل راوتر يحفظ تفاصيل الـ area حقته بس، فالجداول أصغر.
- الـ Limits LSA flooding: رسائل التحديث LSA ما تطلع برّا الـ area.
- الـ Improved convergence: لو صار تغيير يتأثر جزء واحد، فالشبكة ترجع تستقر أسرع.
- الـ Less CPU and memory: شغل أقل على الراوترات.
- الـ Hierarchical design (تصميم هرمي): يسمح بـ summarization (تلخيص المسارات) بين الـ areas.
:::

::: tq @o-areas
Q MAY26: What is the difference between single-area OSPF and multiarea OSPF? (1 mark)
q: وش الفرق بين الـ single-area OSPF والـ multiarea OSPF؟
A: Single-area: all routers belong to one area. Multiarea: the network is divided into multiple areas connected to the backbone, Area 0.
a: الـ single-area: كل الراوترات في منطقة وحدة. الـ multiarea: الشبكة مقسمة كذا منطقة متصلة بالعمود الفقري Area 0.
- الـ Single-area: كل الراوترات في area وحدة، ومناسب للشبكات الصغيرة.
- الـ Multiarea: الشبكة مقسمة كذا area، وكلها لازم تتصل بـ area 0، واسمها backbone area (العمود الفقري).
:::

::: tq @o-packets
Q SEP24: Identify which OSPF Link State Packet “LSP” correspond to each definition. // OSPF LSP packets: [Hello - Database Description (DBD) - Link-State Request (LSR) - Link-State Update (LSU) - Link-State Acknowledgment (LSAck)] // Note: one of the LSP packet will not be used.
q: حدد أي OSPF packet يناسب كل تعريف. الأنواع: Hello و DBD و LSR و LSU و LSAck. ملاحظة: واحد منها ما راح تستخدمه.
T: A. Acknowledges the other packet types. => LSAck
t: يأكد استلام باقي الأنواع. = تأكيد الاستلام
T: B. Checks for database synchronization between routers. => DBD
t: يتأكد إن قواعد البيانات متطابقة بين الراوترات. = وصف قاعدة البيانات
T: C. Requests specific link-state records from router to router => LSR
t: يطلب سجلات link-state محددة من راوتر لراوتر. = طلب
T: D. Discovers neighbors and builds adjacencies between them. => Hello
t: يكتشف الجيران ويبني العلاقة بينهم. = رسالة ترحيب
- الـ Hello: يكتشف neighbors (الجيران) ويبني العلاقة معهم (adjacency).
- الـ DBD: ملخص قاعدة البيانات، يتأكدون فيه إن عندهم نفس المعلومات (synchronization).
- الـ LSR: طلب، يعني «ارسل لي هذي المعلومة».
- الـ LSU: الرد اللي فيه المعلومة نفسها، وهو اللي ما انستخدم في السؤال.
- الـ LSAck: تأكيد استلام، يعني «وصلتني».
:::

::: tq @o-packets
Q SEP25: OSPF message is used to create and maintain three OSPF databases: // • Link-state database // • Forwarding database // • Adjacency database // Each of these three databases is used to create a table. Identify which database is used to create:
q: رسائل الـ OSPF تُستخدم لإنشاء وصيانة ثلاث قواعد بيانات: Link-state و Forwarding و Adjacency. كل وحدة منها تنشئ جدول. حدد أي قاعدة بيانات تُستخدم لإنشاء:
T: The routing table => Forwarding Database
t: جدول التوجيه = قاعدة بيانات التمرير
T: Neighbor table & adjacency database => Adjacency database
t: جدول الجيران وقاعدة بيانات الجوار = قاعدة بيانات الجوار
- الـ Adjacency database تطلع منها neighbor table: قائمة الراوترات الجيران.
- الـ Link-state database (LSDB) تطلع منها topology table: خريطة الشبكة كاملة.
- الـ Forwarding database تطلع منها routing table: أحسن الطرق لكل شبكة.
:::

::: tq @o-packets
Q MAY24: OSPF progresses through different states while attempting to reach convergence: // Down State - Init State - Two-Way State - ExStart State - Exchange State - Loading State - Full State // For each description, match its corresponding state.
q: الـ OSPF يمر بحالات مختلفة لين يوصل للاستقرار: Down، Init، Two-Way، ExStart، Exchange، Loading، Full. لكل وصف، وصّل الحالة المناسبة.
T: A. Hello packets are received from the neighbor => Init State
t: وصلت Hello packets من الجار. = بداية
T: B. No Hello packets are received => Down State
t: ما وصل أي Hello packet. = طافي
T: C. The link-state database of the router is fully synchronized => Full State
t: قاعدة بيانات link-state حق الراوتر متطابقة بالكامل. = اكتمال
T: D. Routers exchange DBD packets => Exchange State
t: الراوترات تتبادل DBD packets. = تبادل
- الترتيب من البداية للنهاية: Down، Init، Two-Way، ExStart، Exchange، Loading، Full.
- الـ Down: ما وصل ولا Hello. والـ Init: وصل Hello من الجار.
- الـ Two-Way: الاثنين شافوا بعض. والـ ExStart: يتفقون مين يبدأ التبادل.
- الـ Exchange: يتبادلون DBD. والـ Loading: يطلبون المعلومات الناقصة.
- الـ Full: قاعدة البيانات متطابقة تماماً (fully synchronized)، وهذي الحالة اللي نبيها.
:::

::: tq @o-dr
Q SEP25: On multiaccess networks, OSPF elects a DR. What is its role? (1 mark)
q: في شبكات الـ multiaccess، الـ OSPF ينتخب DR. وش دوره؟
Q MAY26: In a multiaccess network, the OSPF elects a DR. What is the purpose of the DR? (1 mark)
q: في شبكة multiaccess، الـ OSPF ينتخب DR. وش الهدف من الـ DR؟
A: The DR is the central point for exchanging LSAs; it reduces the number of adjacencies and the OSPF overhead.
a: الـ DR نقطة مركزية لتبادل الـ LSAs، فيقلل عدد العلاقات بين الراوترات ويقلل حمل الـ OSPF.
- الـ multiaccess network يعني راوترات كثيرة على نفس الشبكة، مثل Ethernet.
- لو كل راوتر سوى علاقة مع كل راوتر، بتصير adjacencies كثيرة ورسائل LSA كثيرة.
- الـ DR (Designated Router) مثل عريف الفصل: الكل يرسل له، وهو يوزّع على الباقين. فيقل الـ overhead.
:::

::: tq @o-dr
Q SEP25: What happens if an OSPF interface priority is set to 0?
q: وش يصير لو قيمة الـ priority لمنفذ OSPF صارت 0؟
A: The router does not participate in the DR/BDR election; it works as a normal OSPF router (DROTHER).
a: الراوتر ما يشارك في انتخاب الـ DR والـ BDR، ويبقى DROTHER، بس يشغّل OSPF عادي.
- الـ priority يحدد مين يفوز في انتخاب الـ DR: الأعلى يفوز.
- القيمة 0 معناها «ما أبي أشارك في الانتخاب»، فالراوتر يصير DROTHER.
- لكن OSPF شغال فيه عادي ويوجّه الحركة.
:::

::: tq @o-dr
Q F2122: In a multiaccess network, OSPF elect a DR and a BDR. Explain how we can make sure that a specific router always becomes the DR
q: في شبكة multiaccess، الـ OSPF ينتخب DR و BDR. اشرح كيف نضمن إن راوتر معيّن يصير دايماً الـ DR.
Q SEP2223: Explain how we can make sure that, during the election process, router R3 is always the DR? // Note: all the routers have the same priority
q: اشرح كيف نضمن إن الراوتر R3 يكون دايماً الـ DR وقت الانتخاب. ملاحظة: كل الراوترات لها نفس الـ priority.
A: Configure the highest OSPF priority on its interface (default 1, range 0–255; use 255). // Or manually configure the router IDs so that it has the highest router ID.
a: نحط أعلى OSPF priority على منفذه (الافتراضي 1، والمدى من 0 إلى 255، فنستخدم 255). // أو نكتب الـ router ID يدوي بحيث يكون عنده أعلى واحد.
- الطريقة 1: highest OSPF priority. القيمة من 0 إلى 255، والافتراضي 1، فحط 255 على منفذ الراوتر اللي تبيه.
- الطريقة 2: highest router ID. لو الـ priority متساوي عند الكل، الفوز لصاحب أعلى router ID، فاكتبه يدوي.
- تذكّر: priority 0 معناها ما يصير DR أبداً.
:::

::: tq @o-dr
Q MAY26: In a multiaccess network, what will happen if the DR fails? (1 mark)
q: في شبكة multiaccess، وش يصير لو الـ DR تعطّل؟
A: The BDR becomes the new DR, and a new BDR is elected.
a: الـ BDR يصير الـ DR الجديد، وينتخبون BDR جديد.
- الـ BDR (Backup Designated Router) هو الاحتياطي، جاهز ياخذ مكان الـ DR على طول.
- بعدها يصير انتخاب جديد عشان نختار BDR بداله.
:::

::: tq @o-rid
Q MAY26: A router has four physical interfaces and one loopback interface. Each of these interfaces has been assigned an IP address as follows: // • G0/1: 190.160.20.150 // • G0/2: 200.15.20.5 // • G1/1: 56.15.20.200 // • G1/2: 172.10.9.15 // • Lo1: 15.75.70.111 // What will be the Router ID of this router? (1 mark)
q: راوتر عنده أربع منافذ فعلية ومنفذ loopback واحد، وكل منفذ له عنوان IP مثل ما هو مكتوب فوق. وش بيكون الـ Router ID حق هذا الراوتر؟
A: 15.75.70.111, because the loopback address is chosen before any physical interface address.
a: العنوان 15.75.70.111، لأن عنوان الـ loopback ينختار قبل عناوين المنافذ الفعلية.
- الراوتر يشوف الـ loopback قبل المنافذ العادية، حتى لو رقمه أصغر.
- لا يخدعك 200.15.20.5: هو أعلى رقم، بس على physical interface، فما ينحسب طالما فيه loopback.
- لو كان فيه router-id مكتوب يدوي، كان هو الجواب.
:::

::: tq @o-rid
Q MOCK: There are three ways to determine router ID. List these three ways and place them in term of priority (from the most important to the least important)
q: فيه ثلاث طرق لتحديد الـ router ID. اذكرها ورتّبها حسب الأولوية (من الأهم إلى الأقل أهمية).
A: 1) Manually configured router ID. // 2) Highest IP address on any loopback interface. // 3) Highest IP address on any active physical interface.
a: 1) الـ router ID المكتوب يدوي. // 2) أعلى عنوان IP على أي منفذ loopback. // 3) أعلى عنوان IP على أي منفذ فعلي شغال.
- أول شي Manually configured: لو كتبت أمر router-id، ياخذه وخلاص.
- لو ما كتبته، ياخذ highest loopback IP (أعلى عنوان loopback).
- لو ما فيه loopback، ياخذ highest active physical IP (أعلى عنوان على منفذ شغال).
:::

### أسئلة الخيارات: OSPF · OSPF choice questions {#th-ospf-mcq}

::: tm mcq-internal-router
q: أي نوع من راوترات الـ OSPF يناسب هذا التعريف: «راوتر كل منافذه في نفس المنطقة»؟
a: راوتر داخلي.
- الـ Internal router: كل منافذه في نفس الـ area.
- الـ Backbone router: عنده منفذ في area 0. والـ Area border router: يربط بين areas مختلفة.
- الـ Autonomous System Boundary Router (ASBR): يربط OSPF بشبكة خارجية.
:::

## إدارة الشبكة · Network management {#th-netmgmt src="exams.pdf:p43-p94"}

::: tq @nm-cdp
Q JAN23: What is the main purpose of the CDP protocol?
q: وش الهدف الرئيسي من بروتوكول الـ CDP؟
Q GE1920: What is the purpose of the CDP protocol (Cisco Discovery Protocol)?
q: وش الهدف من بروتوكول الـ CDP؟
Q AUG23: Explain the benefit of using the CDP (Cisco Discovery Protocol) protocol on Cisco switches and routers.
q: اشرح فايدة استخدام بروتوكول الـ CDP على سويتشات وراوترات سيسكو.
Q F2122: Explain the purpose behind the CDP protocol (Cisco Discovery Protocol).
q: اشرح الهدف من بروتوكول الـ CDP.
A: It discovers directly connected Cisco devices and shares information such as device ID, IP address, interface and capabilities. It helps in troubleshooting and network mapping.
a: يكتشف أجهزة سيسكو المتصلة مباشرة ويتبادل معلومات مثل اسم الجهاز وعنوان IP والمنفذ والقدرات. ويفيد في حل المشاكل ورسم خريطة الشبكة.
- الـ CDP اختصار Cisco Discovery Protocol، وهو proprietary، يعني حق سيسكو بس.
- يكتشف directly connected devices (الأجهزة المتصلة مباشرة): راوترات، سويتشات، جوالات IP.
- المعلومات اللي يجيبها: device ID (اسم الجهاز)، IP address، interface (المنفذ)، platform (الموديل)، capabilities (وش يقدر يسوي).
- يفيد في troubleshooting (حل المشاكل) ورسم خريطة الشبكة (network mapping).
:::

::: tq @nm-cdp
Q JAN23: At which Layer of the OSI reference model does CDP operates?
q: في أي طبقة من طبقات OSI يشتغل الـ CDP؟
A: Layer 2 (Data Link layer).
a: الطبقة الثانية (Data Link).
- يشتغل في Data Link Layer، يعني ما يحتاج عناوين IP عشان يكتشف جاره.
:::

::: tq @nm-cdp
Q AUG23: What is the command that should be used to disable CDP on an interface?
q: وش الأمر اللي نستخدمه عشان نوقف الـ CDP على منفذ؟
A: no cdp enable
a: الأمر no cdp enable (داخل إعدادات المنفذ).
- تكتبه وأنت داخل المنفذ (interface configuration mode)، فيوقف CDP على هذا المنفذ بس.
:::

::: tq @nm-cdp
Q F2122: What is the security vulnerability of the CDP protocol and what can we do to solve this issue?
q: وش الثغرة الأمنية في بروتوكول الـ CDP، ووش نقدر نسوي عشان نحلها؟
A: Vulnerability: attackers can use CDP to gather sensitive information (IP, OS, version, topology). // Solution: disable CDP on interfaces facing untrusted networks and enable it only where it is needed.
a: الثغرة: المهاجم يقدر يستخدم الـ CDP يجمع معلومات حساسة (العنوان، نظام التشغيل، الإصدار، شكل الشبكة). // الحل: نوقف الـ CDP على المنافذ اللي باتجاه شبكات غير موثوقة، ونشغّله بس وين ما نحتاجه.
- المشكلة: CDP يعلن معلومات الجهاز لأي أحد متصل: IP، ونظام التشغيل (OS)، والإصدار (version)، وشكل الشبكة (topology).
- المهاجم يستفيد منها ويعرف وين الضعف.
- الحل: توقفه على المنافذ اللي على الإنترنت أو على المستخدمين، بأمر no cdp enable، وتخليه بس وين ما تحتاجه.
:::

::: tq @nm-cdp
Q JAN23: Why is the LLDP protocol preferred over the CDP protocol?
q: ليش بروتوكول الـ LLDP مفضّل على الـ CDP؟
A: Because LLDP is an open standard (IEEE 802.1AB) that works with multiple vendors, while CDP is Cisco-proprietary.
a: لأن الـ LLDP معيار مفتوح (IEEE 802.1AB) يشتغل مع كذا شركة، والـ CDP حق سيسكو بس.
- الـ LLDP معياره IEEE 802.1AB، وهو open standard (مفتوح)، فيشتغل مع أجهزة كل الشركات.
- الـ CDP حق سيسكو بس (Cisco-proprietary)، فما ينفع لو عندك أجهزة من شركات ثانية.
:::

::: tq @nm-cdp
Q GE1920: Compare CDP and LLDP in terms of purpose, operation, and deployment considerations in multi-vendor environments.
q: قارن بين الـ CDP والـ LLDP من ناحية الهدف وطريقة العمل واعتبارات التطبيق في بيئة فيها أجهزة من شركات مختلفة.
A: Purpose: both discover neighbors and share device details (model, IP, interface). // Operation: CDP works only on Cisco devices; LLDP is an open standard (IEEE 802.1AB) supported by all vendors. // Deployment: CDP for Cisco-only networks; LLDP for multi-vendor networks.
a: الهدف: الاثنين يكتشفون الجيران ويتبادلون معلومات الأجهزة (الموديل، العنوان، المنفذ). // طريقة العمل: الـ CDP على أجهزة سيسكو بس، والـ LLDP معيار مفتوح تدعمه كل الشركات. // التطبيق: الـ CDP لشبكة كلها سيسكو، والـ LLDP لشبكة من شركات مختلفة.
- الـ Purpose (الهدف): نفس الشي، اكتشاف الأجهزة الجيران ومعلوماتها (الموديل، IP، المنفذ).
- الـ Operation (التشغيل): CDP على أجهزة سيسكو بس، و LLDP على أجهزة كل الشركات.
- الـ Deployment (وين نستخدمه): شبكة كلها سيسكو ← CDP يكفي. شبكة multi-vendor (شركات مختلفة) ← LLDP.
:::

::: tq @nm-snmp
Q GE1920: Discuss how SNMP enhances proactive network management. Include the role of MIBs, polling, traps, and typical use-cases in enterprise networks.
q: تكلم كيف الـ SNMP يحسّن الإدارة الاستباقية للشبكة. اذكر دور الـ MIBs والـ polling والـ traps، وأشهر الاستخدامات في شبكات الشركات.
A: MIBs define what can be monitored (interfaces, CPU, temperature). // Polling collects data periodically for trends and capacity planning. // Traps send real-time alerts when thresholds are exceeded, so problems are handled early. // Use-cases: uptime monitoring, detecting link failures, long-term performance trends.
a: الـ MIBs تحدد وش نقدر نراقب (المنافذ، الـ CPU، الحرارة). // الـ polling يجمع البيانات كل فترة لمتابعة التغيّر وتخطيط السعة. // الـ traps ترسل تنبيه فوري لو تعدّى شي الحد، فنحل المشكلة بدري. // الاستخدامات: مراقبة إن الجهاز شغال، واكتشاف الخطوط الطايحة، ومتابعة الأداء على المدى الطويل.
- الـ proactive يعني نكتشف المشكلة قبل ما تكبر.
- الـ MIB: قاعدة بيانات تحدد وش نقدر نراقب، مثل المنافذ والـ CPU والحرارة.
- الـ Polling: المدير يسأل الجهاز كل فترة ويجمع بيانات، تفيد في trends (متابعة التغيّر) و capacity planning (التخطيط).
- الـ Traps: الجهاز يرسل تنبيه من نفسه فوراً لو صار شي غير طبيعي.
- الاستخدامات: uptime monitoring (نتأكد إن الجهاز شغال)، و link failures (الخطوط اللي طاحت)، وتحليل الأداء.
:::

::: tq @nm-snmp
Q MOCK: What is the purpose of SNMP?
q: وش الهدف من الـ SNMP؟
A: To monitor, manage and configure network devices by exchanging management information.
a: مراقبة أجهزة الشبكة وإدارتها وإعدادها عن طريق تبادل معلومات الإدارة.
- الـ SNMP اختصار Simple Network Management Protocol.
- من مكان واحد تقدر monitor (تراقب)، و manage (تدير)، و configure (تعدّل إعدادات) أجهزة الشبكة.
:::

::: tq @nm-snmp
Q MOCK: SNMP system consist of three elements; list them
q: نظام الـ SNMP يتكون من ثلاث عناصر، اذكرها.
A: 1) SNMP manager. 2) SNMP agent. 3) Management Information Base (MIB).
a: 1) المدير (manager) // 2) الوكيل (agent) // 3) قاعدة معلومات الإدارة (MIB).
- الـ SNMP Manager: النظام المركزي اللي يطلب المعلومات ويستقبلها.
- الـ SNMP Agent: برنامج على كل راوتر أو سويتش، يجمع المعلومات ويرسلها للمدير.
- الـ MIB (Management Information Base): قاعدة البيانات اللي فيها معلومات الجهاز.
:::

::: tq @nm-syslog
Q GE1920: Describe how centralized logging using Syslog improves network visibility. Explain how different severity levels influence incident response.
q: اوصف كيف التسجيل المركزي باستخدام الـ Syslog يحسّن رؤية الشبكة. واشرح كيف مستويات الخطورة المختلفة تأثر على الاستجابة للحوادث.
A: Centralized Syslog collects logs from all devices in one place, giving a unified view and making events easier to correlate. // Severity levels set priority: 0–2 critical (act immediately), 3–5 errors/warnings (investigate soon), 6–7 informational/debug (analysis). This speeds up incident response.
a: الـ Syslog المركزي يجمع السجلات من كل الأجهزة في مكان واحد، فتشوف الصورة كاملة وتربط الأحداث بسهولة. // مستويات الخطورة تحدد الأولوية: من 0 إلى 2 حرج (تتصرف فوراً)، من 3 إلى 5 أخطاء وتحذيرات (تشوفها قريب)، من 6 إلى 7 معلومات و debug (للتحليل). وهذا يسرّع الاستجابة.
- الـ Centralized logging: كل الأجهزة ترسل سجلاتها لسيرفر واحد، فتشوف كل الأحداث مع بعض وتربط بينها.
- الـ Severity (درجة الخطورة) من 0 إلى 7، وكل ما قل الرقم زادت الخطورة.
- من 0 إلى 2: طوارئ، تتصرف على طول (immediate action).
- من 3 إلى 5: أخطاء وتحذيرات، تشوفها قريب (investigate soon).
- من 6 إلى 7: معلومات و debug، تفيد في التحليل بس.
:::

::: tq @nm-baseline
Q GE1920: Explain the importance of establishing a Network Baseline. How can the absence of a baseline lead to poor decision-making in network optimization and troubleshooting?
q: اشرح أهمية إنشاء Network Baseline. وكيف غيابه يسبب قرارات سيئة في تحسين الشبكة وحل مشاكلها؟
A: A baseline defines normal performance (utilization, delay, CPU, errors). // Without it there is no reference, so troubleshooting becomes guesswork, it is harder to isolate faults, and wrong decisions are made (such as unnecessary hardware upgrades).
a: الـ baseline يحدد الأداء الطبيعي (نسبة الاستخدام، التأخير، الـ CPU، الأخطاء). // بدونه ما فيه مرجع تقارن فيه، فحل المشاكل يصير تخمين، ويطول تحديد العطل، وتطلع قرارات غلط (مثل ترقية أجهزة بدون داعي).
- الـ Network Baseline: قياس الشبكة وهي طبيعية: utilization (نسبة الاستخدام)، delay (التأخير)، CPU، errors (الأخطاء).
- لما تصير مشكلة تقارن بالـ baseline وتعرف وش اللي تغيّر.
- بدونها: guesswork (تخمين)، وممكن تشتري أجهزة وأنت ما تحتاجها، وتطوّل لين تلقى المشكلة.
:::

::: tq @nm-baseline
Q GE1920: Using a real-world scenario, explain how network monitoring tools help detect early signs of congestion before it escalates into an outage.
q: باستخدام سيناريو واقعي، اشرح كيف أدوات مراقبة الشبكة تساعد في اكتشاف علامات الازدحام المبكرة قبل ما تتطور إلى انقطاع.
A: Monitoring tools (such as PRTG or SolarWinds) track interface utilization continuously. If an uplink reaches 85–90% during peak hours, an alert is triggered before delay or packet loss affects users. // Admins can then add bandwidth, enable QoS or load-balance the links, preventing an outage.
a: أدوات المراقبة (مثل PRTG أو SolarWinds) تتابع استخدام المنافذ باستمرار. لو خط الـ uplink وصل 85–90% وقت الذروة، يطلع تنبيه قبل ما المستخدمين يلاحظون بطء أو فقد. // بعدها المدير يزيد الـ bandwidth أو يفعّل QoS أو يوزّع الحمل، فيمنع الانقطاع.
- أدوات المراقبة (مثل PRTG و SolarWinds) تتابع interface utilization (نسبة استخدام المنفذ) طول الوقت.
- المثال: خط يوصل 85–90% وقت الذروة (peak hours)، فالأداة ترسل alert قبل ما المستخدم يحس ببطء.
- الحل: expand bandwidth (تزيد السرعة)، أو QoS (تعطي الأولوية للمهم)، أو load-balance (توزّع الحمل على كذا خط).
:::

::: tq @nm-baseline
Q GE1920: Why is proper network documentation critical for effective network administration? Describe the essential components that must be included.
q: ليش التوثيق الصحيح للشبكة مهم جداً لإدارتها بفعالية؟ اوصف المكونات الأساسية اللي لازم تكون فيه.
A: Good documentation gives fast troubleshooting, consistent configuration, easy onboarding and efficient change management. // Components: 1) physical and logical topology diagrams, 2) IP addressing plan, 3) device configurations and software versions, 4) VLANs, routing and security policies, 5) change history and baseline performance.
a: التوثيق الجيد يعطيك حل مشاكل أسرع، وإعدادات موحّدة، وتأهيل أسهل للموظف الجديد، وإدارة تغييرات أفضل. // المكونات: // 1) رسومات الشبكة الفعلية والمنطقية // 2) خطة عناوين IP // 3) إعدادات الأجهزة وإصدارات البرامج // 4) الـ VLANs والتوجيه وسياسات الأمان // 5) سجل التغييرات والأداء الطبيعي.
- ليش مهمة: fast troubleshooting (حل أسرع)، و consistent configuration (إعدادات موحّدة)، و easy onboarding (الموظف الجديد يفهم بسرعة).
- المكونات: physical و logical topology (رسم الشبكة الفعلي والمنطقي)، و IP addressing plan (خطة العناوين).
- و device configurations و software versions (إعدادات الأجهزة وإصداراتها)، و VLANs و routing و security policies.
- و change history (سجل التغييرات) و baseline performance (الأداء الطبيعي).
:::

### أسئلة الخيارات: إدارة الشبكة · Management choice questions {#th-netmgmt-mcq}

::: tm mcq-mib
q: وش وظيفة عنصر الـ MIB كجزء من نظام إدارة الشبكة؟
a: يخزّن بيانات عن الجهاز.
o: يخزّن بيانات عن الجهاز. | يجمع البيانات من الـ SNMP agents. | يغيّر الإعدادات على الـ SNMP agents. | يرسل ويسترجع معلومات إدارة الشبكة.
- الـ MIB قاعدة بيانات: store data about a device (تخزن بيانات الجهاز).
- اللي يجمع البيانات من الـ agents ويغيّر إعداداتهم هو الـ SNMP manager، مو الـ MIB.
:::

::: tm mcq-snmp-trap
q: أي بروتوكول أو خدمة نقدر نعدّه يرسل رسائل بدون طلب، عشان ينبّه مدير الشبكة عن حدث مثل ارتفاع كبير في استخدام الـ CPU على راوتر؟
a: الـ SNMP.
- unsolicited messages (رسائل بدون طلب) = SNMP trap: الجهاز ينبّه المدير من نفسه لو الـ CPU ارتفع مثلاً.
- الـ NTP لضبط الوقت، والـ NetFlow لتحليل الحركة، والـ Syslog لتسجيل الأحداث. ومفتاح الإجابة اختار SNMP.
:::

::: tm mcq-cdp-detail
q: وش المعلومة اللي نقدر نجيبها عن الجهاز الجار من أمر show cdp neighbors detail وما نلقاها في أمر show cdp neighbors؟
a: عنوان IP حق الجار.
o: قدرات الراوتر. | عنوان IP حق الجار. | اسم الجهاز الجار. | موديل الجهاز الجار.
- أمر show cdp neighbors يعطيك: hostname (اسم الجهاز)، و capability (نوعه)، و platform (الموديل).
- لما تضيف detail يزيد عليها IP address حق الجار. وهذا الفرق المطلوب.
:::

## الـ WAN · WAN concepts {#th-wan src="exams.pdf:p5-p94"}

::: tq @w-basics
Q SEP24: At which layer of the OSI reference Model does WAN operates?
q: في أي طبقة من طبقات OSI يشتغل الـ WAN؟
Q GE1920: The WAN operates at different layer(s) of the OSI reference, mention these layers.
q: الـ WAN يشتغل في طبقات مختلفة من OSI، اذكر هذي الطبقات.
A: Layer 1 (Physical) and Layer 2 (Data Link).
a: الطبقة الأولى (Physical) والثانية (Data Link).
- الـ Physical layer: الكيابل والإشارات اللي تنقل البيانات.
- الـ Data Link layer: كيف البيانات تتغلّف في frames وتمشي على الخط.
:::

::: tq @w-basics
Q SEP24: Identify which WAN term correspond to each definition // WAN Terms: [Demarcation point - Local Loop - Central office (CO)- Customer Premises Equipment (CPE) - Data Communications Equipment (DCE)] // Note: not all the terms will be used
q: حدد أي مصطلح WAN يناسب كل تعريف. المصطلحات: نقطة الفصل، الحلقة المحلية، المكتب المركزي (CO)، أجهزة العميل (CPE)، أجهزة اتصال البيانات (DCE). ملاحظة: ما راح تستخدم كل المصطلحات.
T: A. Called circuit-terminating equipment. It consists of devices that put data on the local loop => DCE
t: اسمها أجهزة إنهاء الدائرة، وهي الأجهزة اللي تحط البيانات على الـ local loop. = أجهزة اتصال البيانات
T: B. This is a point established in a building to separate customer equipment from service provider equipment. => Demarcation Point
t: نقطة في المبنى تفصل أجهزة العميل عن أجهزة مزوّد الخدمة. = نقطة الفصل
T: C. The actual copper or fiber cable that connects the CPE to the CO of the service provider. => Local Loop
t: كيبل النحاس أو الفايبر الفعلي اللي يربط الـ CPE بالـ CO حق مزوّد الخدمة. = الحلقة المحلية
T: D. The local service provider facility or building that connects the CPE to the provider network => Central Office
t: مبنى مزوّد الخدمة المحلي اللي يربط الـ CPE بشبكة المزوّد. = المكتب المركزي
- الـ CPE (Customer Premises Equipment): أجهزتك أنت كزبون، وهو اللي ما انستخدم في السؤال.
- الـ Demarcation point: الحد الفاصل بين أجهزتك وأجهزة الشركة، ومن بعده المسؤولية على الشركة.
- الـ Local loop: الكيبل نفسه (نحاس أو فايبر) من مكانك لمبنى الشركة.
- الـ Central office (CO): مبنى شركة الاتصالات القريب منك.
- الـ DCE: الجهاز اللي يحط البيانات على الـ local loop.
:::

::: tq @w-basics
Q GE1920: Match the WAN devices to their appropriate place in figure A // WAN devices
q: وصّل أجهزة الـ WAN بمكانها المناسب في الشكل A.
F: wan-devices
T: 1. Core Routers => (C)
t: الراوترات الأساسية = المكان C
T: 2. Access Server => (A)
t: سيرفر الوصول = المكان A
T: 3. Router => (B)
t: الراوتر = المكان B
T: 4. Cable Modem => (D)
t: مودم الكيبل = المكان D
- الـ Core routers: راوترات قوية وسط شبكة الـ WAN.
- الـ Access server: يستقبل اتصالات مستخدمين كثيرين (dial-in).
- الـ Router: يربط شبكتك الداخلية بالـ WAN.
- الـ Cable modem: يوصلك بالإنترنت عن طريق شبكة الكيبل.
:::

::: tq @w-basics
Q SUM25: Mention two differences between LANs and WANs
q: اذكر فرقين بين الـ LAN والـ WAN.
A: 1) LANs cover a small geographic area; WANs cover large geographic areas. // 2) LANs are owned by an organization or home user; WANs are owned by service providers.
a: 1) الـ LAN تغطي مساحة صغيرة، والـ WAN تغطي مساحات كبيرة. // 2) الـ LAN تملكها مؤسسة أو صاحب البيت، والـ WAN تملكها شركات الاتصالات.
- المساحة: LAN في small geographic area (مبنى أو بيت)، و WAN في large areas (مدن ودول).
- وش يربط: LAN يربط local computers (أجهزة قريبة)، و WAN يربط remote sites (مواقع بعيدة).
- الملكية: LAN تملكه الشركة أو صاحب البيت، و WAN تملكه شركات الاتصالات (service providers).
:::

::: tq @w-links
Q JAN25: List one advantage and one disadvantage of leased lines. (2 marks)
Q SUM25: Mention one advantage and one disadvantage of Leased Lines.
Q MAY24: Mention one advantage and one disadvantage of Leased Lines.
q: اذكر ميزة وعيب للخطوط المستأجرة (leased lines).
A: Advantage: high quality (or simplicity, availability). // Disadvantage: high cost (or limited flexibility).
a: الميزة: جودة عالية (أو البساطة، أو التوفر الدايم). // العيب: تكلفة عالية (أو مرونة محدودة).
- الـ leased line خط مستأجر خاص فيك، محجوز لك 24 ساعة.
- المميزات: simplicity (بسيط)، و quality (جودة عالية)، و availability (متوفر دايماً).
- العيوب: cost (غالي)، و limited flexibility (سرعته ثابتة وما تتغير بسهولة).
:::

::: tq @w-links
Q GE1920: Compare and contrast Circuit-switched network and Packet-switched network.
q: قارن بين شبكة الـ Circuit-switched وشبكة الـ Packet-switched.
Q MOCK: Explain the differences and similarities between Circuit Switched network and Packet Switched network.
q: اشرح الفروقات والتشابهات بين شبكة الـ Circuit Switched وشبكة الـ Packet Switched.
A: Circuit-switched: a dedicated path is established first, and bandwidth is reserved for the whole session; fixed delay (telephone network). // Packet-switched: data is split into packets sent independently over shared links; efficient, but delay is variable and packets may be lost (the internet). // Similarity: both provide communication between a sender and a receiver.
a: الـ circuit-switched: ينشئ مسار خاص أول، ويحجز الـ bandwidth طول الاتصال، والتأخير ثابت (شبكة الهاتف). // الـ packet-switched: البيانات تتقسم packets وكل وحدة تنرسل لحالها على خطوط مشتركة؛ أكفأ، بس التأخير يتغيّر وممكن يضيع packets (الإنترنت). // التشابه: الاثنين يوصلون مرسل مع مستقبل.
- الـ Circuit-switched: يحجز dedicated path (مسار خاص) قبل ما يبدأ الاتصال، ويبقى لك لين تخلص. السرعة والتأخير ثابتين، بس يضيع المسار لو ما ترسل شي. مثاله: شبكة الهاتف القديمة.
- الـ Packet-switched: البيانات تتقسم packets، وكل وحدة تمشي لحالها على خطوط مشتركة (shared). أكفأ وأوفر، بس التأخير يتغير وممكن يضيع packet. مثاله: الإنترنت.
- التشابه (similarity): الاثنين يوصلون sender (مرسل) مع receiver (مستقبل).
:::

::: tq @w-links
Q SEP2223: WAN are implemented using logical topology designs: point to point topology and fully mesh topology are two of them. Discuss the difference between these two types.
q: شبكات الـ WAN تتطبّق بتصاميم منطقية، ومنها الـ point to point والـ fully mesh. تكلم عن الفرق بين هذين النوعين.
A: Point-to-point: a direct connection between two sites; simple and reliable, but not scalable. // Full mesh: every site is connected to every other site; high redundancy and fault tolerance, but expensive and complex.
a: الـ point-to-point: اتصال مباشر بين موقعين؛ بسيط وموثوق، بس ما يتوسع. // الـ full mesh: كل موقع متصل بكل المواقع؛ فيه احتياط عالي ويتحمّل الأعطال، بس غالي ومعقد.
- الـ Point-to-point: خط مباشر بين موقعين. بسيط وموثوق (simple, reliable)، بس ما ينفع لشبكة كبيرة.
- الـ Full mesh: كل موقع متصل بكل المواقع. لو طاح خط فيه غيره (redundancy)، بس expensive (غالي) و complex (معقد) كل ما زادت المواقع.
:::

### أسئلة الخيارات: WAN · WAN choice questions {#th-wan-mcq}

::: tm mcq-wan
q: شركة تتوسع في دول ثانية، وكل الفروع لازم تبقى متصلة بالمقر الرئيسي طول الوقت. أي تقنية شبكة نحتاج؟
a: الـ WAN (شبكة واسعة).
- فروع في دول ثانية يعني مسافة كبيرة، فالجواب WAN (Wide Area Network).
- الـ LAN داخل مبنى، والـ WLAN شبكة لاسلكية داخل مبنى، والـ MAN على قد مدينة.
:::

## QoS والسحابة والسويتشات · QoS, cloud, switching and design {#th-other src="exams.pdf:p6-p96"}

::: tq @x-qos
Q MAY24: Identify which of the following are characteristics of video traffic?
q: حدد أي من التالي من خصائص حركة الفيديو.
T: A. It is bursty => Yes
t: تجي على دفعات. = نعم
T: B. It consumes few network resources => No
t: تستهلك موارد قليلة من الشبكة. = لا
T: C. It can tolerate latency up to 400 ms => No
t: تتحمّل تأخير لين 400 مللي ثانية. = لا
T: D. It is delay sensitive => Yes
t: حساسة للتأخير. = نعم
- الـ bursty: الحركة تجي دفعات كبيرة فجأة مو بشكل ثابت، وهذا الفيديو.
- الـ consumes few resources (يستهلك قليل): غلط، الفيديو يستهلك bandwidth كثير.
- الـ delay sensitive: صح، الفيديو يتأثر بالتأخير ويصير يقطّع.
- موضوع 400 ms: المفتاح يقول No، فاكتب No. بس ترى السلايد يقول الحد الأعلى لتأخير الفيديو 400 ms، فالسؤال هذا عليه نقاش، واسأل دكتورك.
:::

::: tq @x-qos
Q MOCK: Identify Network transmission quality terminology. Match each term to its description.
q: حدد مصطلحات جودة النقل في الشبكة. وصّل كل مصطلح بوصفه.
T: This happens when congestion occurs. => Packet Loss
t: هذا يصير لما يكون فيه ازدحام. = فقد الـ packets
T: The fixed amount of time it takes to transmit a frame from the NIC to the wire. => Serialization delay
t: الوقت الثابت اللي ياخذه إرسال الـ frame من كرت الشبكة (NIC) إلى السلك. = تأخير الإرسال على السلك
T: Holds packets in memory until resources become available to transmit them. => Queue
t: يحفظ الـ packets في الذاكرة لين تتوفر موارد لإرسالها. = طابور
T: The number of bits that can be transmitted in a single second. => Bandwidth
t: عدد الـ bits اللي تنرسل في ثانية وحدة. = سعة النقل
T: The fixed amount of time it takes to compress data at the source before transmitting to the first internetworking device. => Code delay
t: الوقت الثابت لضغط البيانات عند المصدر قبل إرسالها لأول جهاز شبكة. = تأخير الضغط
T: When the demand for bandwidth exceeds the amount available. => Congestion
t: لما الطلب على الـ bandwidth يتعدّى المتاح. = ازدحام
T: Caused by variations in delay. => Jitter
t: سببه اختلاف التأخير. = تذبذب التأخير
T: The variable amount of time it takes for the frame to traverse the links between the source and destination. => Propagation delay
t: الوقت المتغيّر اللي ياخذه الـ frame لين يعبر الخطوط بين المصدر والوجهة. = تأخير الانتشار
- الـ Bandwidth: كم bit ينرسل في الثانية.
- الـ Congestion (ازدحام): الطلب أكثر من المتاح. والـ Packet loss: نتيجته، الـ packets تنرمي.
- الـ Queue: طابور في الذاكرة ينتظر فيه الـ packet دوره.
- الـ Jitter: التأخير مو ثابت، مرة أسرع ومرة أبطأ.
- الـ Code delay: وقت ثابت لضغط البيانات (compress). والـ Serialization delay: وقت ثابت لوضع الـ frame على السلك.
- الـ Propagation delay: وقت متغيّر (variable) لين يعبر الـ frame الخطوط كلها.
:::

::: tq @x-cloud
Q SEP24: There are four primary clouds modes: list two
q: فيه أربع أنواع أساسية من السحابة، اذكر نوعين.
Q GE1920: There are four primary clouds modes; list 2 and briefly explain them
q: فيه أربع أنواع أساسية من السحابة، اذكر نوعين واشرحهم باختصار.
A: 1) Public cloud: applications and services available to the general population. // 2) Private cloud: for a specific organization or entity, such as the government. // (Also: hybrid cloud, community cloud.)
a: 1) سحابة عامة: تطبيقات وخدمات متاحة لعامة الناس. // 2) سحابة خاصة: لمؤسسة أو جهة محددة، مثل جهة حكومية. // (وبعد: هجينة، ومجتمعية.)
- الـ Public cloud (عامة): متاحة لكل الناس، مثل خدمات التخزين اللي نستخدمها.
- الـ Private cloud (خاصة): لجهة وحدة بس، مثل جهة حكومية.
- الـ Hybrid cloud (هجينة): سحابتين أو أكثر مربوطة ببعض، وكل وحدة باقية لحالها.
- الـ Community cloud (مجتمعية): تتشارك فيها جهات لها نفس الاحتياج.
:::

::: tq @x-cloud
Q SEP24: Mention 2 advantages/benefits of virtualizations
q: اذكر ميزتين (فايدتين) للـ virtualization.
A: 1) Better resource utilization (lower hardware cost). // 2) Easier backup, snapshots and recovery.
a: 1) استغلال أفضل للموارد (تكلفة أجهزة أقل). // 2) نسخ احتياطي واسترجاع أسهل.
- الـ virtualization: تشغّل كذا نظام (VMs) على جهاز واحد.
- الـ Better resource utilization: بدل خمس أجهزة نص فاضية، جهاز واحد مستغل زين. يعني reduced hardware cost (تكلفة أقل).
- الـ Easier backup, snapshots, recovery: تاخذ نسخة من الـ VM وترجعها بسرعة لو صار شي.
- الـ Isolation (عزل): لو تعطلت VM ما تتأثر الباقية.
:::

::: tq @x-switch
Q JAN25: When selecting a switch there are many business considerations that should be taken into account. // Considerations: [Cost - Frame Buffers - Port speed - Scalability – Reliability] // Match each consideration to its appropriate description; not all the considerations will be used. (2 marks)
q: لما تختار سويتش فيه اعتبارات كثيرة لازم تاخذها في الحسبان: التكلفة، ذاكرة الـ frames، سرعة البورت، قابلية التوسع، الموثوقية. وصّل كل اعتبار بوصفه المناسب، وما راح تستخدمها كلها.
T: The switch should provide continuous access to the network. => Reliability
t: السويتش لازم يوفّر وصول مستمر للشبكة. = الموثوقية
T: The number of users on a network typically grows over time; therefore, the switch should provide the opportunity for growth. => Scalability
t: عدد المستخدمين عادة يزيد مع الوقت، فالسويتش لازم يسمح بالنمو. = قابلية التوسع
T: The ability of the switch to store frames is important in a network where there may be congested ports to servers or other areas of the network. => Frame Buffers
t: قدرة السويتش على تخزين الـ frames مهمة في شبكة ممكن تنزحم فيها البورتات اللي على السيرفرات أو أجزاء ثانية. = ذاكرة الـ frames
T: The speed of the network connection is of primary concern to end users. => Port Speed
t: سرعة الاتصال بالشبكة أهم شي عند المستخدمين. = سرعة البورت
- الـ Reliability (الموثوقية): continuous access، يعني شغال دايماً بدون انقطاع.
- الـ Scalability (التوسع): growth، يعني يتحمّل زيادة المستخدمين.
- الـ Frame buffers: ذاكرة store frames، تخزّن الـ frames لو البورت مزحوم.
- الـ Port speed: سرعة البورت، وهذي اللي يهتم فيها المستخدم.
- الـ Cost (التكلفة): ما انستخدم هنا.
:::

::: tq @x-switch
Q SEP2223: What is the main purpose of link aggregation (EtherChannel)?
q: وش الهدف الرئيسي من تجميع الخطوط (EtherChannel)؟
A: To combine multiple physical Ethernet links into one logical link, giving increased bandwidth, redundancy and simpler management.
a: يجمع كذا خط Ethernet فعلي في خط منطقي واحد، فيزيد الـ bandwidth، ويعطي احتياط، ويسهّل الإدارة.
- الـ EtherChannel يجمع كذا كيبل بين سويتشين، ويصيرون كأنهم خط واحد.
- الـ Increased bandwidth: السرعة تزيد لأن الحركة تتوزع عليها.
- الـ Redundancy: لو انقطع كيبل، الباقي يكمّل.
- الـ Simplified management: تعدّل إعداد منفذ واحد بدل كذا منفذ.
:::

::: tq @x-design
Q MOCK: Complete the Cisco Enterprise Architecture module by placing each name from the beneath list in its correct location. // Names:
q: كمّل مخطط Cisco Enterprise Architecture بوضع كل اسم من القائمة تحت في مكانه الصحيح.
F: enterprise-arch
T: Remote Access & VPN => (5)
t: الوصول عن بعد و VPN = المكان 5
T: Building distribution => (2)
t: طبقة التوزيع في المبنى = المكان 2
T: Internet connectivity => (4)
t: الاتصال بالإنترنت = المكان 4
T: Building access => (1)
t: طبقة الوصول في المبنى = المكان 1
T: Server Farm & datacenter => (3)
t: السيرفرات ومركز البيانات = المكان 3
T: WAN site-to-site => (6)
t: ربط المواقع بالـ WAN = المكان 6
- 1 و 2 و 3 داخل الشركة (enterprise campus): الـ access يتصل فيه المستخدم، والـ distribution يجمعهم، والـ server farm فيها السيرفرات.
- 4 و 5 و 6 على الحد مع برّا (enterprise edge): الإنترنت، ودخول الموظفين عن بعد بـ VPN، وربط الفروع.
:::

### أسئلة الخيارات: QoS · QoS choice questions {#th-qos-mcq}

::: tm mcq-congestion
q: وش يصير لما يكون فيه ازدحام؟
a: فقد الـ packets.
- الـ congestion يعني ازدحام: الذاكرة (queue) تمتلي، والـ packets الجديدة تنرمي، وهذا Packet loss.
- الـ Jitter تغيّر في التأخير، والـ Code و Serialization delay أوقات ثابتة ما لها علاقة بالازدحام.
:::

::: tm mcq-drop-lower
q: أي طريقة تمنع فقد الـ packets بسبب الازدحام على منفذ؟
a: رمي الـ packets الأقل أولوية.
o: إيقاف آليات الطوابير. | رمي الـ packets الأقل أولوية. | منع دفعات الحركة المفاجئة. | تقليل مساحة الذاكرة (buffer).
- وقت الازدحام نرمي lower-priority packets (الأقل أهمية) عشان المهم مثل الصوت يوصل.
- الـ Decrease buffer space يزيد المشكلة، لأن الذاكرة تمتلي أسرع.
:::

::: tm mcq-fifo
q: أي خوارزمية طوابير فيها طابور واحد بس وتعامل كل الـ packets بالتساوي؟ (وفي صيغة ثانية: طابور __________، ويُعرف باسم اللي يجي أول ينخدم أول، يخزّن الـ packets ويمررها حسب ترتيب وصولها.)
a: الـ FIFO (الداخل أول يطلع أول).
- الـ FIFO (First In First Out): طابور واحد، اللي يجي أول يطلع أول، وما فيه أولوية لأحد.
- الـ WFQ: يقسم الحركة على كذا طابور بعدل. والـ CBWFQ: أنت تحدد أصناف من الحركة، وكل صنف له حصة.
- الـ LLQ: مثل CBWFQ، ويزيد عليه strict priority queue للصوت.
:::

::: tm mcq-qos-converged
q: ليش الـ QoS مهم في شبكة مدمجة تجمع الصوت والفيديو والبيانات؟
a: لأن اتصالات الصوت والفيديو أكثر حساسية للتأخير.
o: لازم البيانات تاخذ الأولوية الأولى. | البيانات حساسة للـ jitter. | الأجهزة القديمة ما تقدر ترسل صوت وفيديو بدون QoS. | اتصالات الصوت والفيديو أكثر حساسية للتأخير.
- الـ converged network: صوت وفيديو وبيانات على نفس الشبكة.
- الصوت والفيديو sensitive to latency (يتأثرون بالتأخير)، والبيانات العادية تتحمّل. عشان كذا نحتاج QoS.
:::

::: tm mcq-voice-priority
q: في نماذج الـ QoS، أي نوع حركة ياخذ عادة أفضل معاملة مقارنة بباقي حركة التطبيقات؟ (وفي صيغة ثانية: أي نوع حركة تنصح سيسكو يكون في طابور الأولوية الصارم PQ لما نستخدم LLQ؟)
a: الصوت.
- الـ Voice (الصوت) أكثر شي يتأثر بالتأخير، فياخذ أعلى أولوية، وسيسكو تنصح تحطه في priority queue مع LLQ.
- الإيميل ونقل الملفات والويب تتحمّل تنتظر شوي.
:::

::: tm mcq-propagation
q: __________ هو الوقت المتغيّر اللي ياخذه الـ frame لين يوصل من المصدر للوجهة.
a: تأخير الانتشار.
- كلمة variable (متغيّر) و travel (يمشي من المصدر للوجهة) = Propagation delay.
- لو قال fixed time to compress كان Code delay.
:::

::: tm mcq-packetization
q: __________ هو الوقت الثابت لتغليف الـ packet بكل معلومات الهيدر المطلوبة.
a: تأخير تجهيز الـ packet.
- كلمة encapsulate و header = Packetization delay: وقت ثابت لتجهيز الـ packet بكل الهيدرز.
- الـ Queuing delay هو وقت الانتظار في الطابور.
:::

::: tm mcq-latency
q: مهندس شبكات يسوي اختبار ping وتطلع له قيمة توضح الوقت اللي ياخذه الـ packet من المصدر للوجهة ويرجع. أي مصطلح يوصف هذي القيمة؟
a: التأخير (latency).
- الـ Latency: الوقت اللي ياخذه الـ packet، وأمر ping يقيسه رايح وراجع.
- الـ Jitter: تغيّر هذا الوقت. والـ Bandwidth: كمية البيانات في الثانية. والـ Priority: الأولوية.
:::

::: tm mcq-best-effort
q: أي نموذج QoS ما يحتاج أي آليات QoS خاصة؟
a: أفضل جهد (best effort).
- الـ Best effort: ما فيه أي ضمان ولا إعداد، الشبكة تسوي اللي تقدر عليه.
- الـ Integrated services: يحجز موارد قبل الإرسال. والـ Differentiated services: يقسم الحركة أصناف ويعطي كل صنف أولوية.
:::

### أسئلة الخيارات: السحابة · Cloud choice questions {#th-cloud-mcq}

::: tm mcq-cloud-anywhere
q: شركة متعددة الجنسيات تحتاج إن الموظفين يوصلون للخدمات من أي مكان وفي أي وقت. أي تقنية تدعم هذا؟
a: خدمات السحابة.
- from anywhere at any time (من أي مكان وأي وقت) = Cloud services.
- الـ Virtualization يشغّل كذا نظام على جهاز واحد، والـ Dedicated services أجهزة مخصصة لشي واحد، والـ Cisco ACI حل لمراكز البيانات.
:::

::: tm mcq-private-cloud
q: أي نموذج سحابة يقدم خدمات لمؤسسة أو جهة محددة؟ (وفي صيغة ثانية: __________ تطبيقات وخدمات سحابية مخصصة لمؤسسة أو جهة محددة، مثل الحكومة.)
a: السحابة الخاصة.
- specific organization (جهة محددة) = Private cloud، مثل جهة حكومية.
- الـ Public للكل، والـ Hybrid خليط، والـ Community لجهات لها نفس الاحتياج.
:::

::: tm mcq-public-cloud
q: __________ تطبيق وخدمة سحابية متاحة لعامة الناس.
a: السحابة العامة.
- general population (عامة الناس) = Public cloud.
:::

::: tm mcq-hybrid-cloud
q: أي نموذج سحابة يمثّل سحابتين أو أكثر، كل جزء يبقى مستقل، بس متصلين ببنية وحدة؟
a: السحابة الهجينة.
- two or more clouds (سحابتين أو أكثر) مربوطة بـ single architecture = Hybrid cloud (هجينة).
:::

::: tm mcq-hypervisor1
q: أي نوع hypervisor غالباً يُستخدم في مركز البيانات؟
a: النوع الأول.
- الـ Type 1 (bare metal): يشتغل على الهاردوير مباشرة، أسرع، ومناسب لـ data center.
- الـ Type 2: يشتغل فوق نظام تشغيل، ومناسب للابتوب والتجارب.
:::

::: tm mcq-hypervisor2
q: تثبيت ويندوز كنظام وهمي على لابتوب ماك يستخدم أي نوع hypervisor؟
a: النوع الثاني.
- الماك عليه نظام macOS، وفوقه برنامج يشغّل ويندوز، يعني الـ hypervisor فوق OS = Type 2.
- الـ Bare metal اسم ثاني لـ Type 1.
:::

::: tm mcq-virtualization
q: وش التقنية اللي تفصل نظام التشغيل عن الهاردوير؟
a: الـ virtualization (الأنظمة الوهمية).
- الـ Virtualization يفصل نظام التشغيل (OS) عن الهاردوير، فتقدر تشغّل كذا VM على جهاز واحد.
- الـ Firmware برنامج داخل الجهاز نفسه، والـ Dedicated servers كل سيرفر لوظيفة وحدة.
:::

### أسئلة الخيارات: السويتشات والتصميم · Switching and design choice questions {#th-design-mcq}

::: tm mcq-multilayer
q: أي ميزة تأثر أكثر شي في اختيار multilayer switch بدل Layer 2 switch؟
a: القدرة على بناء جدول توجيه.
o: تجميع البورتات. | توصيل الكهرباء. | كذا مسار تمرير باستخدام الـ VLANs. | القدرة على بناء جدول توجيه.
- السويتش العادي Layer 2 يشتغل بعناوين MAC بس. والـ multilayer يقدر يسوي routing، فيبني routing table.
- الـ Port aggregation والـ Power delivery موجودة في سويتشات Layer 2 بعد، فمو هي الفرق.
:::

::: tm mcq-48gb
q: كم حركة يقدر يمرر سويتش جيجابت فيه 48 بورت لما يشتغل بسرعته الكاملة؟
a: 48 جيجابت في الثانية.
- اضرب عدد البورتات في السرعة: 48 × 1 Gb/s = 48 Gb/s.
- الـ wire speed يعني كل البورتات تشتغل بأقصى سرعتها.
:::

::: tm mcq-physical-topology
q: أي جملة توصف الـ physical topology للـ LAN؟
a: تحدد كيف الأجهزة تتصل بالـ LAN.
o: توضح الترتيب اللي توصل فيه الأجهزة للشبكة. | توصف هل الـ LAN شبكة broadcast أو token-passing. | تحدد كيف الأجهزة وأجهزة الشبكة تتصل بالـ LAN. | توضح نظام العناوين المستخدم في الـ LAN.
- الـ Physical topology: كيف الأجهزة موصولة فعلياً بالكيابل (how hosts and devices connect).
- الـ addressing scheme (العناوين) هذا من الـ logical topology.
:::

::: tm mcq-two-tier
q: وش تعريف تصميم شبكة LAN من طبقتين (two-tier)؟
a: طبقتين الـ distribution والـ core مدموجة في طبقة وحدة، والـ access في طبقة لحالها.
o: الـ access والـ distribution مدموجة، والـ core لحالها. | الـ access والـ distribution والـ core كلها مدموجة، مع طبقة backbone لحالها. | الـ access والـ core مدموجة، والـ distribution لحالها. | الـ distribution والـ core مدموجة، والـ access لحالها.
- الـ two-tier اسمه الثاني collapsed core: ندمج distribution و core في طبقة وحدة، ويبقى access لحاله.
- مناسب للشبكات الصغيرة. أما three-tier فكل طبقة لحالها.
:::

::: tm mcq-access-layer
q: أي طبقة في الشبكة تعطي المستخدم اتصال مباشر عن طريق السويتش؟
a: طبقة الوصول (Access).
- الـ Access layer: المستخدم يوصل جهازه فيها مباشرة.
- الـ Distribution: تجمع الـ access وتطبّق السياسات. والـ Core: العمود الفقري السريع.
:::

::: tm mcq-data-plane
q: وش وظيفة الـ data plane في جهاز الشبكة؟
a: تمرير حركة البيانات.
o: تمرير حركة البيانات. | معرفة عناوين MAC. | بناء جدول التوجيه. | إرسال المعلومات للـ CPU عشان يعالجها.
- الـ Data plane: ينفّذ، يعني forwarding (يمرر الحركة).
- الـ Control plane: يفكّر، يعني يبني routing table ويتعامل مع عناوين MAC. فالخيارات الثانية شغله.
:::

::: tm mcq-control-plane
q: أي مكوّن في جهاز شبكة تقليدي يقدم وظائف Layer 2 و Layer 3 لإنشاء مسارات البيانات داخل الشبكة؟
a: الـ control plane (مستوى التحكم).
- الـ Control plane مخ الجهاز: فيه وظائف Layer 2 و Layer 3 اللي تحدد المسارات (create data paths).
- الـ Data plane يمرر الحركة على هذي المسارات بس.
:::

::: tm mcq-api-internal
q: أي API يُستخدم بشكل حصري بين الأجهزة داخل سيسكو؟
a: الـ API الداخلي أو الخاص.
- within Cisco (داخل سيسكو بس) = Internal أو private API.
- الـ Open API للعامة، والـ Partner API بين الشركة وشركائها، أما Secret API فما فيه نوع بهذا الاسم.
:::

## التوجيه الثابت · Static routing {#th-static src="exams.pdf:p87-p88"}

::: tq @r-static
Q MAY26: What is a default static route? (1 mark)
q: وش هو الـ default static route؟
A: A manually configured route (0.0.0.0/0 in IPv4) used when no more specific route matches the destination.
a: مسار مكتوب يدوي (0.0.0.0/0 في IPv4) يُستخدم لما ما فيه مسار أدق يطابق الوجهة.
- الـ static يعني تكتبه بيدك، والـ default يعني «لو ما عرفت وين ترسل، ارسل من هنا».
- الراوتر أول يدور على مسار محدد في routing table، ولو ما لقى يستخدم 0.0.0.0/0.
- غالباً نستخدمه للإنترنت.
:::

::: tq @r-static
Q MAY26: What is a stub network? (1 mark)
q: وش هي الـ stub network؟
A: A network that has only one path to reach other networks.
a: شبكة ما عندها إلا مسار واحد للوصول للشبكات الثانية.
- مثل بيت في نهاية شارع مسدود: ما فيه إلا طريق واحد يدخل ويطلع.
- عشان كذا default route واحد يكفيها.
:::

::: tq @r-static
Q MAY26: What is a full specified static route? (1 mark)
q: وش هو الـ fully specified static route؟
A: A static route that specifies both the exit interface and the next-hop IP address.
a: مسار ثابت يحدد منفذ الخروج وعنوان الـ next-hop مع بعض.
- الـ exit interface: المنفذ اللي يطلع منه الـ packet.
- الـ next-hop IP: عنوان الراوتر اللي بعدك.
- لو كتبت الاثنين مع بعض صار fully specified.
:::

::: tq @r-static
Q MAY26: Mention one reason where static routing is better to be used than dynamic routing. (1 mark)
q: اذكر سبب واحد يخلي التوجيه الثابت أفضل من التوجيه الديناميكي.
A: In small, stable networks, because routes rarely change and no routing protocol updates are needed.
a: في الشبكات الصغيرة المستقرة، لأن المسارات نادراً تتغيّر وما نحتاج تحديثات بروتوكول توجيه.
- في شبكة صغيرة المسارات ما تتغير، فتكتبها مرة وخلاص.
- الـ dynamic routing (مثل OSPF) يرسل updates طول الوقت ويستهلك CPU و bandwidth. والـ static ما يرسل شي.
:::

## مراجعة Module 11 · Network design {#th-m11 src="exams.pdf:p98"}

هذي الأسئلة والثلاث أقسام بعدها من آخر صفحات الملف (Expected Questions).

::: tq @x-design
Q MOCK: What are the key differences between a hierarchical network model and a flat network design?
q: وش الفروقات الأساسية بين نموذج الشبكة الهرمي والتصميم المسطح؟
A: Hierarchical: layers (access, distribution, core), scalable. Flat: no layers, simple but not scalable.
a: الهرمي: طبقات (access و distribution و core) وقابل للتوسع. المسطح: بدون طبقات، بسيط بس ما يتوسع.
- الـ Hierarchical (هرمي): الشبكة ثلاث طبقات، كل طبقة لها شغلها، فسهل تكبّرها وتديرها.
- الـ Flat (مسطح): كل الأجهزة في مستوى واحد. بسيط، بس ما ينفع لو كبرت الشبكة.
:::

::: tq @x-design
Q MOCK: How does the distribution layer improve scalability and policy implementation in enterprise networks?
q: كيف طبقة الـ distribution تحسّن قابلية التوسع وتطبيق السياسات في شبكات الشركات؟
A: It applies policies (ACLs, QoS) and aggregates traffic between access and core.
a: تطبّق السياسات (ACLs و QoS) وتجمع الحركة بين الـ access والـ core.
- الـ distribution layer في الوسط بين access و core، مثل نقطة تفتيش.
- يطبّق policies (السياسات) مثل ACL و QoS في مكان واحد.
- ويجمع الحركة (aggregates traffic) من كذا سويتش، فتقدر تضيف سويتشات بدون ما تغيّر الـ core.
:::

::: tq @x-design
Q MOCK: Why is redundancy essential in network design, and what are common methods to achieve it?
q: ليش الاحتياط (redundancy) ضروري في تصميم الشبكة، ووش الطرق الشائعة لتحقيقه؟
A: It prevents single points of failure, so services keep running even if a device or link fails. // Methods: backup links and devices.
a: يمنع وجود نقطة فشل وحدة، فالخدمات تبقى شغالة حتى لو تعطّل جهاز أو خط. // الطرق: خطوط وأجهزة احتياطية.
- الـ redundancy يعني تحط احتياطي.
- الـ single point of failure: جهاز أو خط واحد لو طاح طاحت الشبكة كلها.
- الطرق: خطوط وأجهزة إضافية (احتياطية)، ومثالها EtherChannel. المفتاح ذكر السبب بس وما عدّد الطرق.
:::

::: tq @x-design
Q MOCK: What factors should be considered when choosing between Layer 2 and Layer 3 access designs?
q: وش العوامل اللي ناخذها في الحسبان لما نختار بين تصميم access على Layer 2 أو Layer 3؟
A: L2 access uses VLANs and STP. L3 access uses routing, with faster convergence and more stability.
a: الـ Layer 2 يستخدم VLANs و STP. والـ Layer 3 يستخدم routing، فاستقراره أسرع وأثبت.
- الـ Layer 2 access: يعتمد على VLANs و STP. والـ STP يقفل بعض الخطوط عشان ما يصير loop.
- الـ Layer 3 access: فيه routing من البداية، فالشبكة تتعافى أسرع (faster convergence) وتكون أثبت (stability).
:::

::: tq @x-design
Q MOCK: How does the collapsed core model differ from the traditional three-tier design?
q: كيف يختلف نموذج الـ collapsed core عن تصميم الثلاث طبقات التقليدي؟
A: It merges the distribution and core layers into one; good for small networks.
a: يدمج طبقتين الـ distribution والـ core في طبقة وحدة، ومناسب للشبكات الصغيرة.
- الـ three-tier: ثلاث طبقات منفصلة: access و distribution و core.
- الـ collapsed core: طبقتين بس، لأن distribution و core مدموجة. أرخص ومناسب للشبكات الصغيرة.
:::

::: tq @x-design
Q MOCK: What impact does oversubscription have on performance, and how can it be minimized?
q: وش تأثير الـ oversubscription على الأداء، وكيف نقلله؟
A: High oversubscription causes congestion; reducing the ratio improves throughput and performance.
a: لو كان عالي يسبب ازدحام، وتقليل النسبة يحسّن سرعة النقل والأداء.
- الـ oversubscription: الأجهزة مجتمعة تقدر ترسل أكثر من سعة الخط اللي فوقها (uplink).
- النتيجة congestion (ازدحام). والحل تقلل النسبة (reduce the ratio): خط أسرع أو أجهزة أقل عليه.
:::

::: tq @x-design
Q MOCK: How do scalability requirements influence the selection of routing protocols in large networks?
q: كيف متطلبات التوسع تأثر على اختيار بروتوكولات التوجيه في الشبكات الكبيرة؟
A: Large networks use dynamic, hierarchical protocols such as OSPF or EIGRP.
a: الشبكات الكبيرة تستخدم بروتوكولات ديناميكية هرمية مثل OSPF أو EIGRP.
- الشبكة الكبيرة تتغير كثير، وصعب تكتب كل المسارات بيدك (static).
- الـ dynamic protocols تتعلم المسارات لحالها، والـ hierarchical مثل OSPF تقسم الشبكة areas، فتتحمّل النمو.
:::

::: tq @x-design
Q MOCK: Why is modularity important in network architecture, and how does it support network growth?
q: ليش التقسيم لوحدات (modularity) مهم في بنية الشبكة، وكيف يدعم نموها؟
A: It separates functions, so the network is easy to expand and troubleshoot.
a: يفصل الوظائف عن بعض، فيسهل توسيع الشبكة وحل مشاكلها.
- الـ modularity: الشبكة أجزاء مستقلة مثل قطع الليغو، كل جزء له وظيفة.
- تبي تكبّرها؟ تضيف جزء جديد. صارت مشكلة؟ تعرف في أي جزء هي.
:::

::: tq @x-design
Q MOCK: What design considerations must be taken into account when segmenting users with VLANs?
q: وش اعتبارات التصميم اللي ناخذها في الحسبان لما نقسم المستخدمين بالـ VLANs؟
A: Proper segmentation, trunk configuration, and VLAN numbering that matches business needs.
a: تقسيم صحيح، وإعداد الـ trunk، وترقيم VLAN يناسب احتياج الشغل.
- الـ Segmentation: تقسم المستخدمين صح، مثل قسم المالية في VLAN وقسم الطلاب في VLAN ثانية.
- الـ Trunk: الخط بين السويتشات لازم يسمح بكل الـ VLANs المطلوبة.
- الـ Numbering: أرقام مرتبة ومفهومة، مثل VLAN 10 للمالية.
:::

::: tq @x-design
Q MOCK: How do QoS policies contribute to improving the performance of critical applications?
q: كيف سياسات الـ QoS تساهم في تحسين أداء التطبيقات المهمة؟
A: QoS prioritizes critical apps (voice/video), reducing delay and jitter.
a: تعطي الأولوية للتطبيقات المهمة (الصوت والفيديو)، فيقل التأخير والـ jitter.
- الـ QoS يعطي priority (أولوية) للتطبيقات المهمة، فتطلع قبل غيرها.
- النتيجة: delay أقل (تأخير) و jitter أقل (تذبذب)، فالمكالمة ما تقطّع.
:::

## مراجعة Module 12 · Troubleshooting {#th-m12 src="exams.pdf:p98-p99"}

::: tq @x-design
Q MOCK: What is the purpose of the structured troubleshooting approach, and why is it preferred?
q: وش الهدف من طريقة حل المشاكل المنظمة، وليش مفضّلة؟
A: A clear, repeatable method that reduces guesswork and solves problems faster.
a: طريقة واضحة تتكرر، تقلل التخمين وتسرّع حل المشاكل.
- الـ structured يعني خطوات مرتبة، مو تجرّب عشوائي.
- ميزته: repeatable (تعيده كل مرة)، و reduces guesswork (يقلل التخمين)، و speeds up (يسرّع الحل).
:::

::: tq @x-design
Q MOCK: How does the "top-down" method differ from the "bottom-up" troubleshooting approach?
q: كيف تختلف طريقة "top-down" عن طريقة "bottom-up" في حل المشاكل؟
A: Top-down starts at the application layer. Bottom-up starts at the physical layer.
a: الـ top-down تبدأ من طبقة التطبيقات. والـ bottom-up تبدأ من الطبقة الفعلية.
- الـ Top-down: تبدأ من التطبيق وتنزل. مناسب لو تحس المشكلة في البرنامج.
- الـ Bottom-up: تبدأ من الكيبل وتطلع. مناسب لو تحس المشكلة في التوصيل.
:::

::: tq @x-design
Q MOCK: Which symptoms indicate a Layer 1 connectivity issue, and how can they be validated?
q: وش الأعراض اللي تدل على مشكلة اتصال في Layer 1، وكيف نتأكد منها؟
A: No link lights, loose cables, bad connectors. Check physically and with show interfaces.
a: لمبات المنفذ طافية، كيابل مرتخية، رؤوس خربانة. نتأكد بالفحص بالعين وبأمر show interfaces.
- الـ Layer 1 هي الكيابل والتوصيل.
- الأعراض: no link lights (لمبة المنفذ طافية)، و loose cable (كيبل مرتخي)، و bad connector (راس خربان).
- تتأكد: تشيّك بعينك، وتكتب show interfaces وتشوف حالة المنفذ.
:::

::: tq @x-design
Q MOCK: Why is the default gateway a common failure point in inter-VLAN or remote connectivity problems?
q: ليش الـ default gateway نقطة عطل شائعة في مشاكل الاتصال بين الـ VLANs أو الاتصال البعيد؟
A: If the gateway is wrong, the host reaches local devices but not remote networks.
a: لو كان غلط، الجهاز يوصل للأجهزة المحلية بس ما يوصل للشبكات البعيدة.
- الـ default gateway هو الراوتر اللي يطلعك من شبكتك.
- لو عنوانه غلط: تقدر تكلم الأجهزة اللي في نفس الشبكة، بس ما تقدر تطلع لشبكة ثانية أو VLAN ثانية.
:::

::: tq @x-design
Q MOCK: How can routing table inconsistencies lead to packet forwarding failures?
q: كيف عدم تطابق جدول التوجيه يسبب فشل في تمرير الـ packets؟
A: Missing routes or a wrong next hop cause dropped packets or loops.
a: مسارات ناقصة أو next hop غلط تسبب رمي الـ packets أو دورانها (loop).
- الـ Missing route (مسار ناقص): الراوتر ما يعرف وين يرسل، فيرمي الـ packet.
- الـ Wrong next hop (الراوتر التالي غلط): الـ packet يروح مكان غلط، أو يدور بين الراوترات (loop).
:::

::: tq @x-design
Q MOCK: What steps should be followed to troubleshoot DHCP address assignment issues?
q: وش الخطوات اللي نتبعها لحل مشاكل توزيع عناوين DHCP؟
A: Check server availability, scope exhaustion, VLAN/trunking and relay configuration.
a: نفحص: السيرفر متوفر، والعناوين ما خلصت، والـ VLAN والـ trunk، وإعداد الـ relay.
- الـ DHCP يوزّع عناوين IP على الأجهزة تلقائياً.
- الـ Server availability: السيرفر شغال؟ والـ Scope exhaustion: العناوين خلصت؟
- الـ VLAN/trunking: الجهاز في الـ VLAN الصح؟ والـ Relay: لو السيرفر في شبكة ثانية، هل الراوتر يمرر له الطلب؟
:::

::: tq @x-design
Q MOCK: How do ACL misconfigurations commonly disrupt traffic flow, and how are they detected?
q: كيف الإعداد الغلط للـ ACL يعطّل الحركة عادة، وكيف نكتشفه؟
A: Traffic is blocked unexpectedly; check the ACL direction, order and conditions.
a: الحركة تنمنع بشكل غير متوقع، ونفحص اتجاه الـ ACL وترتيبها وشروطها.
- الـ Direction: مطبّقة in والمفروض out، أو العكس.
- الـ Order: سطر عام فوق سطر خاص، فالخاص ما يوصل له الدور.
- الـ Conditions: عنوان أو wildcard أو بورت مكتوب غلط.
:::

::: tq @x-design
Q MOCK: What is the role of network baselines in identifying abnormal behavior?
q: وش دور الـ network baseline في اكتشاف السلوك غير الطبيعي؟
A: They compare normal with abnormal behavior, so issues are found faster.
a: يقارن السلوك الطبيعي بغير الطبيعي، فنلقى المشكلة أسرع.
- الـ baseline هو صورة الشبكة وهي طبيعية.
- لو الـ CPU عادة 20% وصار 90%، تعرف على طول إن فيه شي abnormal (غير طبيعي).
:::

::: tq @x-design
Q MOCK: How can incorrect trunk configurations cause VLAN communication failures?
q: كيف الإعداد الغلط للـ trunk يسبب فشل اتصال الـ VLANs؟
A: The trunk does not allow the needed VLANs, so they cannot communicate.
a: الـ trunk ما يسمح بالـ VLANs المطلوبة، فما تقدر تتواصل.
- الـ trunk خط بين سويتشين يمشي عليه كذا VLAN.
- لو الـ VLAN مو مسموحة عليه، أجهزتها في السويتش الأول ما توصل لأجهزتها في الثاني.
:::

::: tq @x-design
Q MOCK: Why are show and debug commands essential tools for isolating network problems?
q: ليش أوامر show و debug أدوات أساسية لتحديد مشاكل الشبكة؟
A: They show real-time information about traffic, sessions and protocols.
a: تعطي معلومات لحظية عن الحركة والجلسات والبروتوكولات.
- أوامر show: تعطيك حالة الجهاز الحين، مثل show ip route.
- أوامر debug: تعرض لك الأحداث وهي تصير (real-time).
:::

## مراجعة Module 13 · Network virtualization {#th-m13 src="exams.pdf:p99"}

::: tq @x-cloud
Q MOCK: How does virtualization reduce hardware dependency in modern data centers?
q: كيف الـ virtualization يقلل الاعتماد على الهاردوير في مراكز البيانات الحديثة؟
A: It separates the OS from the hardware, so many VMs run on one server.
a: يفصل نظام التشغيل عن الهاردوير، فتشتغل كذا VM على سيرفر واحد.
- قبل: كل نظام مربوط بجهاز. الحين: النظام داخل VM، وتقدر تشغّله على أي سيرفر.
- فتحتاج أجهزة أقل.
:::

::: tq @x-cloud
Q MOCK: What are the major differences between Type 1 and Type 2 hypervisors?
q: وش الفروقات الرئيسية بين الـ hypervisor من النوع الأول والنوع الثاني؟
A: Type 1 runs directly on hardware (faster, enterprise). Type 2 runs on top of an OS (labs).
a: النوع الأول يشتغل على الهاردوير مباشرة (أسرع، للشركات). النوع الثاني يشتغل فوق نظام تشغيل (للتجارب).
- الـ hypervisor هو البرنامج اللي يشغّل الـ VMs.
- الـ Type 1: على الهاردوير مباشرة، أسرع، ومناسب للشركات ومراكز البيانات.
- الـ Type 2: برنامج فوق ويندوز أو ماك، أسهل، ومناسب للتجارب (labs).
:::

::: tq @x-cloud
Q MOCK: How does server sprawl occur, and how does virtualization address this issue?
q: كيف يصير الـ server sprawl (كثرة السيرفرات)، وكيف الـ virtualization يحل هذي المشكلة؟
A: Many underused servers; virtualization consolidates them into fewer machines.
a: سيرفرات كثيرة شغلها قليل، والـ virtualization يدمجها في أجهزة أقل.
- الـ server sprawl: سيرفرات كثيرة وكل واحد underused (شغله قليل)، تاكل كهرباء ومساحة.
- الحل consolidation: ندمجها كلها كـ VMs على أجهزة أقل.
:::

::: tq @x-cloud
Q MOCK: What benefits does a hypervisor’s abstraction layer provide to virtual machines?
q: وش الفوايد اللي تعطيها طبقة التجريد (abstraction layer) في الـ hypervisor للأجهزة الوهمية؟
A: Isolated virtual hardware for each VM (flexibility and redundancy).
a: هاردوير وهمي معزول لكل VM (مرونة واحتياط).
- الـ abstraction layer: طبقة بين الهاردوير والـ VMs.
- كل VM تشوف كأن لها هاردوير خاص، ومعزولة (isolated) عن غيرها.
- الفايدة: flexibility (مرونة، تنقلها وين ما تبي) و redundancy (احتياطي).
:::

::: tq @x-cloud
Q MOCK: How does VM mobility introduce challenges for traditional network architecture?
q: كيف تنقّل الـ VMs يسبب تحديات لبنية الشبكة التقليدية؟
A: VMs move between hosts, so network configurations must adjust dynamically.
a: الـ VMs تتنقل بين الأجهزة، فإعدادات الشبكة لازم تتغيّر معها تلقائي.
- الـ VM ممكن تنتقل من سيرفر لسيرفر وهي شغالة.
- المشكلة: إعدادات الشبكة التقليدية ثابتة على المنفذ (مثل VLAN و ACL)، فلازم تتغير معها كل ما انتقلت.
:::

::: tq @x-cloud
Q MOCK: What is the difference between East-West and North-South traffic in virtualized environments?
q: وش الفرق بين حركة East-West وحركة North-South في البيئات الوهمية؟
A: East-West: VM to VM inside the data center. North-South: traffic to or from outside.
a: الـ East-West: من VM إلى VM داخل مركز البيانات. الـ North-South: حركة رايحة أو جاية من برّا.
- الـ East-West: حركة جانبية، من VM لـ VM داخل نفس المركز.
- الـ North-South: حركة طالعة أو داخلة، مثل المستخدم من الإنترنت للسيرفر.
:::

::: tq @x-cloud
Q MOCK: How does VRF enable multiple virtual routing tables on a single physical router?
q: كيف الـ VRF يخلي راوتر واحد فيه كذا جدول توجيه وهمي؟
A: VRF creates separate virtual routing tables on one router, isolating traffic.
a: ينشئ جداول توجيه وهمية منفصلة على راوتر واحد، ويعزل الحركة.
- الـ VRF اختصار Virtual Routing and Forwarding: راوتر واحد كأنه كذا راوتر.
- كل عميل أو قسم له routing table لحاله، وما يشوف حركة الثاني.
:::

::: tq @x-cloud
Q MOCK: Why is dynamic traffic flow a major challenge in large-scale virtualized networks?
q: ليش تغيّر الحركة المستمر تحدي كبير في الشبكات الوهمية الكبيرة؟
A: Traffic changes quickly, so it needs automation and flexible policies.
a: الحركة تتغيّر بسرعة، فتحتاج أتمتة وسياسات مرنة.
- الـ VMs تنشأ وتنتقل وتنحذف بسرعة، فالحركة تتغير طول الوقت.
- صعب تلحق عليها يدوي، فتحتاج automation (أتمتة) و flexible policies (سياسات مرنة).
:::

::: tq @x-cloud
Q MOCK: How does cloud computing differ from traditional on-premise data centers?
q: كيف تختلف الحوسبة السحابية عن مراكز البيانات التقليدية داخل الشركة؟
A: Cloud: on-demand, scalable, pay-as-you-go. Data center: your own hardware and maintenance.
a: السحابة: حسب الطلب، وتتوسع، وتدفع على قد استخدامك. مركز البيانات: أجهزتك وصيانتها عليك.
- الـ Cloud: on-demand (وقت ما تبي)، و scalable (تكبّره بسهولة)، و pay-as-you-go (تدفع على قد استخدامك).
- الـ On-premise data center: الأجهزة عندك، وأنت تشتريها وتصلّحها.
:::

::: tq @x-cloud
Q MOCK: What advantages does virtualization bring to disaster recovery and uptime?
q: وش المميزات اللي يعطيها الـ virtualization للتعافي من الكوارث واستمرار التشغيل؟
A: Fast recovery, easy failover and VM migration reduce downtime.
a: استرجاع سريع، وانتقال سهل للبديل، ونقل الـ VMs، وكلها تقلل وقت التوقف.
- الـ Fast recovery: ترجّع نسخة الـ VM بسرعة.
- الـ Failover: لو طاح سيرفر، الثاني يشتغل بداله.
- الـ Migration: تنقل الـ VM لجهاز ثاني. وكلها تقلل downtime (وقت التوقف).
:::

## مراجعة Module 14 · Network automation {#th-m14 src="exams.pdf:p100"}

::: tq @x-design
Q MOCK: How does automation improve operational efficiency in modern networks?
q: كيف الأتمتة تحسّن كفاءة التشغيل في الشبكات الحديثة؟
A: It does tasks faster, consistently and without human error.
a: تسوي المهام أسرع، وبنفس الشكل، وبدون أخطاء بشرية.
- بدل ما تدخل على 100 سويتش واحد واحد، السكربت يعدّلها كلها.
- الـ consistently: نفس الإعداد بالضبط على الكل. والـ human error: ما فيه غلطة كتابة.
:::

::: tq @x-design
Q MOCK: What characteristics make JSON a preferred data format for APIs and network programmability?
q: وش الخصائص اللي تخلي JSON صيغة بيانات مفضّلة للـ APIs وبرمجة الشبكات؟
A: Human-readable, lightweight, works with APIs, easy to parse in Python.
a: سهل القراءة، وخفيف، ويشتغل مع الـ APIs، وسهل المعالجة في Python.
- الـ Human-readable: تقراه وتفهمه بعينك. والـ Lightweight: حجمه صغير.
- الـ Easy to parse: لغات البرمجة مثل Python تقراه بسهولة.
- شكله: `{"name": "R1"}`، يعني key و value داخل أقواس.
:::

::: tq @x-design
Q MOCK: Why is YAML considered easier to read than JSON, and in which cases is it preferred?
q: ليش YAML يعتبر أسهل للقراءة من JSON، وفي أي حالات يكون مفضّل؟
A: It uses indentation instead of brackets; clean and simple.
a: يستخدم المسافات بدل الأقواس، وشكله نظيف وبسيط.
- الـ indentation: مسافات بداية السطر هي اللي توضح الترتيب، فما فيه أقواس كثيرة.
- مناسب لما الإنسان هو اللي يكتب الملف ويقراه. والمفتاح ذكر إنه clean and simple بس.
:::

::: tq @x-design
Q MOCK: How does XML differ in structure and behavior compared to JSON and YAML?
q: كيف يختلف XML في التركيب والسلوك مقارنة بـ JSON و YAML؟
A: XML is tag-based, longer and self-descriptive; JSON and YAML are simpler.
a: الـ XML يعتمد على الوسوم، وأطول، ويشرح نفسه. والـ JSON والـ YAML أبسط.
- الـ Tag-based: كل معلومة بين وسمين، مثل `<name>R1</name>`.
- الـ Verbose: كلامه كثير، لأن الاسم ينكتب مرتين. والـ Self-descriptive: الوسم يشرح وش داخله.
:::

::: tq @x-design
Q MOCK: What is the purpose of an API, and how does it enable applications to interact?
q: وش الهدف من الـ API، وكيف يخلي التطبيقات تتفاعل مع بعض؟
A: It lets applications request data from each other.
a: يخلي التطبيقات تطلب بيانات من بعضها.
- الـ API مثل waiter (الجرسون): تعطيه طلبك، يوديه للمطبخ، ويرجع لك بالأكل.
- يعني التطبيق يطلب بيانات من تطبيق ثاني، بدون ما يعرف كيف يشتغل من جوا.
:::

::: tq @x-design
Q MOCK: What is the difference between open, internal, and partner APIs?
q: وش الفرق بين الـ APIs المفتوحة والداخلية وحقت الشركاء؟
A: Open: public. Internal: inside the company. Partner: shared between business partners.
a: المفتوح: للعامة. الداخلي: داخل الشركة. الشركاء: مشترك بين شركاء العمل.
- الـ Open أو public: أي أحد يقدر يستخدمه.
- الـ Internal أو private: لموظفين وأنظمة الشركة بس.
- الـ Partner: بين الشركة وشركات تتعامل معها.
:::

::: tq @x-design
Q MOCK: Why must data formats follow strict syntax rules when used in automation scripts?
q: ليش صيغ البيانات لازم تتبع قواعد كتابة صارمة لما تُستخدم في سكربتات الأتمتة؟
A: Tools need a consistent structure to read the data correctly.
a: الأدوات تحتاج تركيب ثابت عشان تقرا البيانات صح.
- البرنامج مو مثل الإنسان: لو نقصت فاصلة أو قوس ما يفهم الملف ويوقف.
- الـ syntax هي قواعد الكتابة، والـ parse يعني يقرا الملف ويفهمه.
:::

::: tq @x-design
Q MOCK: How can smart devices alter their behavior based on external information?
q: كيف الأجهزة الذكية تغيّر سلوكها حسب معلومات خارجية؟
A: They change behavior based on external data, such as sensors.
a: تغيّر سلوكها حسب بيانات خارجية، مثل الحساسات.
- الجهاز ياخذ معلومة من برّا (sensor أو input) ويتصرف على أساسها.
- مثال: مكيف يخفف التبريد لما الحساس يقول الغرفة بردت.
:::

::: tq @x-design
Q MOCK: What role do key:value pairs play in structured data formats?
q: وش دور أزواج key:value في صيغ البيانات المنظمة؟
A: They organize data clearly for processing and automation.
a: ترتّب البيانات بوضوح للمعالجة والأتمتة.
- الـ key هو اسم المعلومة، والـ value هي قيمتها. مثال: `"ip": "10.0.0.1"`.
- كذا البرنامج يعرف وش معنى كل قيمة ويلقاها بسرعة.
:::

::: tq @x-design
Q MOCK: Why is automation essential for handling today's large-scale network environments?
q: ليش الأتمتة ضرورية للتعامل مع بيئات الشبكات الكبيرة اليوم؟
A: Large networks are too complex to manage manually; automation scales operations.
a: الشبكات الكبيرة معقدة وصعب تدار يدوي، والأتمتة توسّع التشغيل.
- شبكة فيها آلاف الأجهزة ما يقدر شخص يديرها يدوي (manually).
- الأتمتة تخلي نفس الفريق يدير أجهزة أكثر بكثير.
:::
