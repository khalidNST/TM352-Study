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

هنا **كل الأسئلة النظرية** من ملف الاختبارات السابقة، في مكان واحد. كل سؤال مرتب كذا: السؤال بالإنجليزي بنفس نصه في الاختبار، وتحته جواب إنجليزي مختصر تكتبه في الورقة، وتحته الشرح بالعربي.

- لو السؤال جا بأكثر من صيغة، تلقى كل الصيغ فوق بعض، وجنب كل وحدة اسم الاختبار.
- الأخطاء الإملائية في بعض الأسئلة تركناها زي ما هي، عشان تعرف السؤال لو شفته.
- الأوامر والحسابات (إعداد OSPF و ACL و NAT، والـ wildcard، وقراءة رسالة syslog) مو هنا، مكانها ملف العملي.

## الـ ACL · Access Control Lists {#th-acl src="exams.pdf:p4-p95"}

::: tq @a-what
Q SEP24: What is an ACL?
Q MAY23,MAY24: What is an Access Control List (ACL)?
Q GE1920: What is an ACL (Access Control List)?
A: A list of permit/deny rules that filters packets.
- الـ ACL قائمة أسطر في الراوتر، كل سطر فيها يا permit (اسمح) يا deny (امنع)، والسطر الواحد اسمه ACE.
- الراوتر يقارن كل packet بالأسطر من فوق لتحت، وأول سطر يطابق هو اللي يتنفّذ.
- يقدر يفلتر على حسب: source IP (عنوان المصدر)، destination IP (الوجهة)، protocol (البروتوكول)، port number (رقم البورت).
- الهدف منه: traffic filtering (فلترة الحركة)، و security (الأمان)، والتحكم في مين يوصل للشبكة.
:::

::: tq @a-what
Q MAY23,SEP22U,AUG23: Mention one of the uses of an ACL.
A: Control access to a part of the network by permitting or denying traffic.
- أشهر استخدام: تمنع ناس معيّنين من الوصول لجزء من الشبكة، وتسمح لغيرهم.
- مثال: قسم الطلاب ما يقدر يدخل على سيرفر الدرجات، والإدارة تقدر.
- تقدر تكتب بعد: improve security (زيادة الأمان)، أو improve performance (تحسين الأداء) لأن الحركة اللي ما نبيها تنمنع.
:::

::: tq @a-implicit
Q SEP24: Why there should be at least one permit statement in an ACL?
Q MAY24,JAN23,SEP2223: Explain why there should be at least one permit statement in an ACL.
Q GE1920: Why should there be at list one permit statement in and an ACL?
A: Every ACL ends with an implicit deny all, so without a permit all traffic is blocked.
- في آخر كل ACL فيه سطر مخفي ما تشوفه اسمه implicit deny: يمنع أي شي ما طابق الأسطر اللي قبله.
- فلو كتبت أسطر deny بس، كل الحركة بتنمنع، حتى اللي ما قصدت تمنعها.
- الحل: تحط على الأقل سطر permit واحد، مثل permit any، عشان الباقي يمر.
:::

::: tq @a-implicit
Q MAY26: What will happen to the packet if there is no match with any ACEs statement in the access control list (ACL)?
A: It is dropped by the implicit deny at the end of the ACL.
- الـ packet يمر على كل الأسطر (ACEs) من فوق لتحت، ولو ما طابق ولا سطر يوصل للسطر المخفي implicit deny.
- هذا السطر يرميه (dropped)، يعني ما يوصل لوجهته.
:::

::: tq @a-place
Q SEP24: Where should a standard ACL be placed? Explain Why?
A: Close to the destination, because it filters by source IP only.
- الـ standard ACL يشوف source IP (عنوان المصدر) بس، وما يعرف وين رايح الـ packet.
- لو حطيته قريب من المصدر، بيمنع هذا الجهاز من كل الشبكات، مو بس من الشبكة اللي تبيها.
- عشان كذا نحطه close to the destination (قريب من الوجهة)، فيمنع الوصول لهذي الوجهة بس.
:::

::: tq @a-place
Q SEP25: Where should an extended ACL be placed? Explain.
Q JAN23: An Extended ACL should be placed as close as possible to the source of the traffic; explain the reason behind this.
Q AUG23: Where in general should an Extended ACL be placed?
Q SEP2223: If an extended ACL needs to be configured, where in general should we place this list.
A: Close to the source, to block unwanted traffic early and save bandwidth.
- الـ extended ACL يعرف المصدر والوجهة والبروتوكول والبورت، فهو دقيق وما يمنع شي بالغلط.
- لأنه دقيق، نحطه close to the source (قريب من المصدر)، فالحركة الممنوعة تنرمي من البداية.
- الفايدة: ما تمشي في الشبكة على الفاضي، فنوفّر bandwidth وموارد الراوتر (CPU و RAM).
:::

::: tq @a-place
Q GE1920: Every Access Control List should be placed where it has the greatest impact on efficiency. Explain where extended and standard ACLs should be places. You should include the reason(s) behind this.
A: Standard: close to the destination (it checks the source IP only). Extended: close to the source (drops unwanted traffic early).
- الـ Standard ACL قريب من الوجهة: لأنه يفلتر بالمصدر بس، ولو قرّبته من المصدر ممكن يمنع حركة ما تبي تمنعها.
- الـ Extended ACL قريب من المصدر: لأنه يفلتر بالمصدر والوجهة والبورت، فيرمي الحركة الغلط بدري ويوفّر bandwidth.
- تحفظها كذا: standard ← destination، و extended ← source.
:::

::: tq @a-types
Q JAN25: There are two types of Access Control Lists (ACLs): standard ACL and extended ACL; briefly discuss each of these 2 types.
Q SUM25: What is the difference between a standard Access Control List and an extended Access control List?
Q SEP22U: Explain the difference between a Standard ACL (Access Control List) and an Extended ACL.
Q MAY26: What is the difference between a standard ACL and an extended ACL?
A: Standard: filters by source IP only. Extended: filters by source and destination IP, protocol and ports.
- الـ Standard ACL: يقرر من source IPv4 address (عنوان المصدر) بس. أرقامه من 1 إلى 99، ويشتغل في Layer 3.
- الـ Extended ACL: يقرر من source IP و destination IP و protocol و port numbers. أرقامه من 100 إلى 199 ومن 2000 إلى 2699، ويشتغل في Layer 3 و Layer 4.
- يعني الـ extended أدق: تقدر تمنع الويب بس وتسمح بالباقي، والـ standard ما يقدر.
:::

::: tq @a-types
Q AUG23: Why in some cases it is better to use an Extended ACL (Access Control List)?
A: It gives finer control: source, destination, protocol and port.
- لأن الـ extended يعطيك granular control (تحكم أدق): تحدد من مين، ولمين، وأي بروتوكول، وأي بورت.
- مثال: تمنع جهاز من Telnet على سيرفر معيّن، وتخليه يفتح صفحة الويب عادي.
:::

::: tq @a-types
Q SUM25: At which layers of the OSI reference models does a standard Access Control List operates?
Q SEP25: At which layer(s) of the OSI reference model does the standard ACL list operates?
A: Layer 3 (Network layer).
- لأن الـ standard يشوف source IP address بس، وعناوين IP موجودة في Layer 3 (Network layer).
- انتبه: لو سألك عن الـ extended، الجواب Layer 3 و Layer 4، لأنه يشوف البورتات بعد.
:::

::: tq @a-types
Q SEP2223: At which layer(s) does packet filtering work.
A: Layer 3 (Network) and Layer 4 (Transport).
- الـ packet filtering يعني الراوتر يفحص الـ packet ويقرر يمرره أو يرميه.
- في Layer 3 يشوف عناوين IP، وفي Layer 4 يشوف أرقام البورتات (TCP و UDP).
:::

::: tq @a-types
Q MAY26: In Cisco IOS, what number ranges are used to identify extended ACLs?
A: 100–199 and 2000–2699.
- رقم الـ ACL يعلّم الراوتر نوعها.
- الـ Extended: من 100 إلى 199، ومن 2000 إلى 2699. والـ Standard: من 1 إلى 99.
:::

::: tq @a-rules
Q GE1920: There are three rules for applying ACLs; mention these 3 rules.
A: 1) One ACL per interface, per direction, per protocol. 2) Top-down, first match applies. 3) Implicit deny all at the end.
- القاعدة 1: على كل interface (منفذ)، ولكل direction (اتجاه in أو out)، ولكل protocol (IPv4 أو IPv6)، تحط ACL وحدة بس.
- القاعدة 2: الراوتر يقرا top-down (من فوق لتحت)، وأول سطر يطابق (first match) ينفّذه ويوقف.
- القاعدة 3: في النهاية فيه implicit deny all مخفي، يمنع أي شي ما طابق.
:::

::: tq @a-rules
Q JAN25: Determine the maximum number of ACLs that can be applied on a router with 3 interfaces using 2 protocols (IPv4 and IPv6).
A: 3 interfaces × 2 directions × 2 protocols = 12 ACLs.
- اضرب ثلاث أشياء: عدد المنافذ (interfaces) × الاتجاهات (directions: in و out، دايماً 2) × البروتوكولات (protocols).
- هنا: 3 × 2 × 2 = 12. ولو تغيّر عدد المنافذ غيّر الرقم الأول بس.
:::

### أسئلة الخيارات: ACL · ACL choice questions {#th-acl-mcq}

::: tm mcq-std-layer
- الـ standard ACL يشوف source IP بس، والـ IP في Layer 3.
- أما Layers 3 and 4 فهذا جواب الـ extended، لأنه يشوف البورتات.
:::

::: tm mcq-ext-layer
- الـ extended ACL يشوف عناوين IP (وهذي Layer 3) وأرقام بورتات TCP و UDP (وهذي Layer 4).
:::

::: tm mcq-std-incorrect
- السؤال يبي الجملة الغلط (incorrect). الـ standard يحدد source address بس، وما يعرف الـ destination.
- باقي الجمل صح: تقدر تسويه برقم أو اسم، وأرقامه من 1 إلى 99، ونحطه قريب من الوجهة.
:::

::: tm mcq-ace-seq
- أول شي الـ wildcard: الشبكة /20 يعني wildcard = 0.0.15.255، فالخيار اللي فيه 0.0.255.255 غلط.
- ثاني شي رقم السطر: القائمة فيها السطر 10 يسمح للشبكة الكبيرة 172.23.0.0. لازم الـ deny يجي قبله، يعني رقمه أصغر من 10.
- لو رقمه 15 أو 30 بيجي بعد الـ permit، والراوتر ياخذ أول تطابق، فما راح يشتغل.
:::

## أمن الشبكات · Network security {#th-security src="exams.pdf:p5-p89"}

::: tq @s-attacks
Q SEP24: For each of the following questions, identify the correct type of Network Attack.
N: Types of Network Attacks: [Reconnaissance – Access – DoS - Social Engineering]
T: What type of attack is tailgating? => Social Engineering
T: What type of attack is a password attack? => Access
T: What type of attack is port scanning? => Reconnaissance
T: What type of attack is man-in-the-middle? => Access
- الـ tailgating: واحد يدخل المبنى ورا موظف بدون تصريح. خدع إنسان، فهو Social Engineering (هندسة اجتماعية).
- الـ password attack: يحاول يعرف كلمة المرور عشان يدخل، فهو Access (هجوم وصول).
- الـ port scanning: يفحص البورتات المفتوحة ويجمع معلومات، فهو Reconnaissance (استطلاع).
- الـ man-in-the-middle: يحط نفسه بين الطرفين ويقرا بياناتهم، فهو Access.
- أما DoS فما انستخدم هنا، ومعناه تعطيل الخدمة.
:::

::: tq @s-attacks
Q MAY23,SEP22U: For every description used, identify the appropriate type of attack.
Q AUG23: For every description used identify the appropriate type of attack.
N: Types of attacks: Reconnaissance attack - DoS attack - Social Engineering Attack - Access attack
T: A threat actor initiates a ping sweep of the target network => Reconnaissance attack
T: This is where a threat actor inconspicuously looks over someone’s shoulder to steal their passwords or other information. => Social Engineering Attack
T: A threat actor pretends to need personal or financial data to confirm the identity of the recipient. => Social Engineering attack
T: The threat actor sends an enormous quantity of data at a rate that the network, host, or application cannot handle. This causes transmission and response times to slow down. => DoS attack
T: threat actor initiates a port scan of active IP addresses => Reconnaissance attack
T: A threat actor sends fraudulent email which is disguised as being from a legitimate, trusted source to trick the recipient into installing malware on their device, or to share personal or financial information. => Social Engineering Attack
- الكلمة المفتاحية ping sweep أو port scan (فحص الأجهزة أو البورتات) ← Reconnaissance (استطلاع وجمع معلومات).
- looks over someone’s shoulder (يطالع من فوق كتفك) اسمها shoulder surfing ← Social Engineering.
- pretends to need personal data (يتظاهر إنه يحتاج بياناتك) اسمها pretexting ← Social Engineering.
- fraudulent email (إيميل مزوّر) اسمها phishing ← Social Engineering.
- enormous quantity of data (كمية بيانات ضخمة) ← DoS (تعطيل الخدمة).
- القاعدة: خدع إنسان = Social Engineering، جمع معلومات = Reconnaissance، أغرق الشبكة = DoS، دخل على حساب أو بيانات = Access.
:::

::: tq @s-attacks
Q SUM25: Access Attack is one of the network attacks; explain it
Q AUG23: Explain what Access attack is.
Q MAY26: What is the purpose of access attacks?
A: An attack that gains unauthorized access to accounts, systems or data.
- المهاجم يستغل vulnerabilities (نقاط ضعف معروفة) في authentication (تسجيل الدخول) و FTP و web services.
- هدفه: retrieve data (ياخذ بيانات)، أو gain access (يدخل على النظام)، أو escalate privileges (يرفع صلاحياته لين يصير administrator).
- من أمثلته: password attack و man-in-the-middle.
:::

::: tq @s-attacks
Q JAN23: Explain what Reconnaissance Attack is.
Q SEP22U: Explain what a Reconnaissance Attack is.
A: Gathering information about a target (IP addresses, open ports, services) before an attack.
- الـ reconnaissance معناه استطلاع: المهاجم يجمع معلومات قبل ما يهجم.
- وش يجمع: IP addresses (العناوين)، open ports (البورتات المفتوحة)، running services (الخدمات الشغالة)، و vulnerabilities (نقاط الضعف).
- الأدوات: ping sweep يعرف أي الأجهزة شغالة، و port scan يعرف أي البورتات مفتوحة.
:::

::: tq @s-attacks
Q MAY26: Why is reconnaissance attack important for threat actors?
A: It shows the target's weaknesses, so they can plan the next attack.
- الـ threat actor هو المهاجم. قبل ما يهجم لازم يعرف وش موجود ووين الضعف.
- فالاستطلاع هو الخطوة الأولى: معلومات أكثر = هجوم أنجح بعدين.
:::

::: tq @s-attacks
Q MAY23: Explain what DoS attack is.
Q SEP2223: Networks are susceptible to different types of attacks: DOS Attack is one of them. Discuss this type of attack.
A: It makes a service unavailable to users by flooding it with traffic or crashing it.
- الـ DoS اختصار Denial of Service، يعني حرمان من الخدمة.
- له طريقتين: flood (يغرق السيرفر بكمية بيانات كبيرة)، أو يرسل data that triggers crashes (بيانات تطيّح النظام).
- النتيجة: legitimate users (المستخدمين الحقيقيين) ما يقدرون يوصلون للخدمة، والشركة تخسر وقت وفلوس.
- هو خطر كبير لأنه سهل، حتى unskilled threat actor (مهاجم ما عنده خبرة) يقدر يسويه.
:::

::: tq @s-attacks
Q JAN25: Explain Social Engineering Attack
A: Tricking people into doing actions or giving away confidential information.
- المهاجم هنا ما يخترق الجهاز، يخدع الإنسان نفسه (manipulate individuals).
- يبي منه: يسوي شي، مثل يفتح ملف، أو يعطيه confidential information (معلومات سرية) مثل كلمة المرور.
- يصير in-person (وجهاً لوجه)، أو telephone (بالجوال)، أو internet (إيميل مثلاً).
- هو نوع من الـ access attack.
:::

::: tq @s-floods
Q MAY23: Explain how the TCP SYN Flood attack works.
A: The attacker sends many SYN requests and never completes the three-way handshake, so the server runs out of resources (DoS).
- الاتصال الطبيعي في TCP ثلاث خطوات (three-way handshake): SYN، بعدها SYN-ACK، بعدها ACK.
- المهاجم يرسل SYN كثير، والسيرفر يرد على كل واحد وينتظر الـ ACK، بس المهاجم ما يرسله أبداً.
- كل اتصال ناقص ياخذ من resources (موارد السيرفر) لين تخلص، فما يقدر يخدم المستخدمين الحقيقيين. وهذا DoS.
:::

::: tq @s-floods
Q JAN23: Explain how the UDP flood attack work.
Q SEP22U: Explain how the UDP Flood Attack works.
A: The attacker sends many UDP packets to random ports; the target uses up its resources checking and replying (DoS).
- المهاجم يرسل عدد ضخم من UDP packets على random ports (بورتات عشوائية).
- الجهاز يفحص كل بورت: فيه برنامج يسمع هنا؟ غالباً لا، فيرد برسالة ICMP Destination Unreachable.
- الفحص والرد على كل packet يستهلك CPU و memory و bandwidth، لين الخدمة توقف. وهذا DoS.
- الفرق عن SYN flood: هنا ما فيه handshake، لأن UDP ما يسوي اتصال قبل الإرسال.
:::

::: tq @s-hackers
Q MAY24: Hacker is a common term used to describe a threat actor; explain the difference between Gray Hat Hackers and Black Hat Hackers.
A: Gray hat: breaks in without permission but without malicious intent. Black hat: attacks for personal gain or damage.
- الـ Gray Hat (القبعة الرمادية): يخترق without permission (بدون إذن)، بس نيته مو شر، يبي يوضح الضعف.
- الـ Black Hat (القبعة السوداء): مجرم، يخترق with malicious intent (بنية سيئة): يسرق بيانات أو يخرّب.
- التشابه: الاثنين يدخلون بدون إذن. الفرق في النية.
:::

::: tq @s-hackers
Q JAN23: What is the difference between a white hat hacker and a black hat hacker
Q F2122: Explain the difference between White Hat Hackers and Black Hat Hackers.
A: White hat: ethical and legal, reports weaknesses. Black hat: criminal, attacks for personal gain or damage.
- الـ White Hat (القبعة البيضاء): ethical hacker (هكر أخلاقي)، يفحص الأنظمة بإذن وبشكل legal (قانوني)، ويبلّغ عن الضعف عشان ينصلح قبل أحد يستغله.
- الـ Black Hat (القبعة السوداء): unethical criminal (مجرم)، يخترق عشان personal gain (مصلحته) أو عشان يخرّب.
:::

::: tq @s-hackers
Q SEP25: Which type of hackers do the following description refers to?
N: “These are ethical hackers who use their programming skills for good, ethical, and legal purposes. Security vulnerabilities are reported to the organization or the vendor before vulnerabilities can be exploited.”
A: White hat hackers.
- الكلمات اللي كشفت الجواب: ethical (أخلاقي)، legal (قانوني)، و reported (يبلّغ عن الضعف).
- لو كان الوصف personal gain أو malicious كان الجواب Black Hat.
:::

::: tq @s-terms
Q JAN25: Match the security terms to their corresponding descriptions; not all the terms will be used.
Q SEP2223: Match each description to its corresponding security term.
Q MAY26: Match the security terms to their appropriate description. (Not all the terms will be used).
N: Security terms: [Risk – Vulnerability – Threat – Asset – Exploit – Mitigation]
T: Anything of value to an organization => Asset
T: is a weakness in a system or its design that could be exploited by a threat => Vulnerability
T: Potential danger to assets or data => Threat
T: Mechanism that takes advantage of a vulnerability => Exploit
T: Likelihood of a threat exploiting a vulnerability => Risk
T: is the counter measure that reduces the vulnerability or severity of a potential threat or risk. => Mitigation
- الـ Asset (أصل): أي شي له قيمة: ناس، أجهزة، موارد، بيانات.
- الـ Vulnerability (ضعف): ثغرة في النظام، مثل باب ما ينقفل زين.
- الـ Threat (تهديد): الخطر المحتمل نفسه، مثل وجود حرامي في الحي.
- الـ Exploit (استغلال): الطريقة أو الأداة اللي تستغل الضعف، مثل إنه يفتح الباب المكسور.
- الـ Risk (مخاطرة): likelihood يعني احتمال إن التهديد يستغل الضعف.
- الـ Mitigation (تخفيف): counter-measure يعني إجراء يقلل الخطر، مثل إنك تصلّح القفل.
:::

::: tq @s-malware
Q SUM25: For each description identify the appropriate type of malware
N: [Viruses – Trojan Horse - Worm - Rootkit - Ransomware]
T: This type of malware is used by threat actors to gain administrator account-level access to a computer. => Rootkit
T: This type of malware enables unauthorized remote access => Trojan Horse
T: This type of malware is a self-replicating program that propagates automatically without user actions by exploiting vulnerabilities in legitimate software. => Worm
T: This type of malware attacks the OS interpreter which is used to execute scripts. => Viruses
- الـ Rootkit: يعطي المهاجم صلاحية administrator (مدير الجهاز).
- الـ Trojan Horse (حصان طروادة): شكله برنامج عادي، بس يفتح remote access (دخول عن بعد) للمهاجم.
- الـ Worm (دودة): self-replicating (ينسخ نفسه) وينتشر لحاله بدون ما المستخدم يسوي شي.
- الـ Virus (فيروس): النوع هذا يهاجم الـ interpreter اللي يشغّل الـ scripts.
- الـ Ransomware: يقفل جهازك ويطلب فلوس، وما انستخدم في هذا السؤال.
:::

::: tq @s-other
Q SEP25: What is data exfiltration?
A: The unauthorized transfer of data from a network to an outside destination.
- الـ data exfiltration يعني تهريب البيانات: بيانات تطلع من الشبكة لبرّا بدون إذن (unauthorized).
- يسويها attackers (مهاجمين) أو malware (برنامج خبيث).
:::

::: tq @s-other
Q GE1920: Layer 2 need to be protected from attacks; mention 2 types of layers 2 attacks
A: 1) MAC address flooding. 2) ARP spoofing (ARP poisoning).
- الـ MAC Address Flooding: المهاجم يرسل عناوين MAC وهمية كثيرة لين جدول السويتش (CAM table) يمتلي، ويسمّونه CAM table overflow.
- الـ ARP Spoofing أو ARP Poisoning: المهاجم يرسل ARP مزوّر ويقول «أنا الـ gateway»، فالحركة تمر عليه.
:::

### أسئلة الخيارات: الأمن · Security choice questions {#th-security-mcq}

::: tm mcq-ping-sweep
- الـ ping sweep يرسل ping لمجموعة عناوين IP، واللي يرد يعني جهاز شغال (live host).
- الخيار الأول (يفحص TCP و UDP ports) هذا port scan، والأخير (يلقط كل الـ packets) هذا packet sniffer.
:::

::: tm mcq-icmp-recon
- أمر ping يستخدم ICMP echo request (السؤال) و echo reply (الرد).
- المهاجم يستخدمه يعرف أي الأجهزة شغالة، وهذا reconnaissance و scanning.
:::

::: tm mcq-social-phone
- اتصال من واحد يدّعي إنه من الـ IT ويطلب username و password: هذي خدعة لإنسان، يعني Social engineering.
- الـ DDoS إغراق بحركة من أجهزة كثيرة، والـ keylogging تسجيل ضغطات الكيبورد، والـ spam رسائل مزعجة.
:::

::: tm mcq-trojan
- non-self-replicating يعني ما ينسخ نفسه، وشكله legitimate application (برنامج عادي): هذا Trojan Horse.
- الـ Worm عكسه لأنه ينسخ نفسه، والـ Spyware يتجسس عليك، والـ Adware يعرض إعلانات.
:::

::: tm mcq-ransomware
- denies access (يمنعك من جهازك) و demands payment (يطلب فلوس): هذا Ransomware، وكلمة ransom معناها فدية.
- الـ Spyware يتجسس، والـ Rootkit يعطي المهاجم صلاحية المدير، والـ Virus يصيب الملفات والبرامج.
:::

## الـ NAT · Network Address Translation {#th-nat src="exams.pdf:p6-p89"}

::: tq @n-what
Q MAY23: What is the primary use of Network Address Translation (NAT)?
Q JAN23: What is the primary use of NAT?
Q JAN23: What is the main role of NAT?
Q SEP2223: What’s the use of NAT?
A: It translates private IPs to public IPs, which conserves public IPv4 addresses.
- الـ private IP (عنوان خاص) يشتغل داخل الشبكة بس، والـ public IP (عنوان عام) هو اللي يشتغل على الإنترنت.
- الـ NAT يترجم الخاص إلى عام، فالأجهزة الداخلية تقدر تدخل الإنترنت.
- أهم فايدة: conserve public IPv4 (يوفّر العناوين العامة)، لأن أجهزة كثيرة تتشارك عنوان واحد.
- فايدة ثانية: hides internal addresses (يخفي العناوين الداخلية)، وهذا يزيد الأمان شوي.
:::

::: tq @n-what
Q SEP22U: What is a Subnet?
A: A smaller part of a network, made by dividing an IP range with a subnet mask.
- الـ subnet شبكة فرعية: تاخذ شبكة كبيرة وتقسمها أجزاء أصغر باستخدام subnet mask.
- الفايدة: organization (تنظيم أحسن) و efficiency (كفاءة أعلى).
:::

::: tq @n-types
Q SEP24,F2122: There are three types of Network Address Translation “NAT”; list two
Q SEP2223: There are 3 different types of NAT. list of them
A: Static NAT, Dynamic NAT, PAT (NAT overload).
- الـ Static NAT: one-to-one ثابت، كل عنوان خاص له عنوان عام ما يتغير.
- الـ Dynamic NAT: فيه pool (مجموعة عناوين عامة)، واللي يجي أول ياخذ أول (first-come, first-served).
- الـ PAT أو NAT overload: many-to-one، أجهزة كثيرة على عنوان عام واحد، ونفرّق بينهم بـ port numbers.
:::

::: tq @n-types
Q JAN25: Discuss the following two types of Network Address Translation: Dynamic NAT and PAT.
Q JAN23: Explain the difference between Dynamic NAT and Port Address Translation.
A: Dynamic NAT: one-to-one from a pool of public IPs. PAT: many private IPs share one public IP using port numbers.
- الـ Dynamic NAT: كل جهاز ياخذ عنوان عام كامل من الـ pool. لو خلصت العناوين، الجهاز الجديد ينتظر.
- الـ PAT: كل الأجهزة تطلع بنفس العنوان العام، والراوتر يميّز كل اتصال بـ source port number.
- الفرق باختصار: Dynamic = one-to-one، و PAT = many-to-one.
:::

::: tq @n-types
Q MAY23: Compare the following two types of NAT: Static NAT and Dynamic NAT.
A: Static: fixed one-to-one mapping. Dynamic: public IPs are assigned from a pool as needed.
- الـ Static NAT: الربط ثابت وتكتبه بيدك، ومناسب للسيرفرات لأن عنوانها لازم ما يتغير.
- الـ Dynamic NAT: الربط مؤقت، الراوتر يعطي عنوان من الـ pool وقت الحاجة. مناسب للأجهزة العادية.
:::

::: tq @n-types
Q SEP22U: Compare the following two types of NAT: Static NAT and Port Address Translation (NAT overload).
A: Static: one private IP to one public IP. PAT: many private IPs to one public IP, using different port numbers.
- الـ Static NAT: one-to-one، كل جهاز ياخذ عنوان عام كامل لحاله، فما يوفّر عناوين.
- الـ PAT: many-to-one، يوفّر العناوين كثير، ويفرّق بين الأجهزة بـ port numbers.
:::

::: tq @n-types
Q AUG23: What is Port Address Translation (PAT)?
A: Many private IPs share one public IP by using different port numbers.
- اسمه الثاني NAT overload، وهو اللي موجود في راوتر بيتك: كل الأجهزة تطلع بعنوان عام واحد.
- الراوتر يعطي كل اتصال port number مختلف، فلما يرجع الرد يعرف لأي جهاز يوصّله.
:::

::: tq @n-types
Q JAN25: Where is Static NAT useful?
A: For servers that need a fixed address reachable from the internet, such as a web server.
- السيرفر لازم الناس تلقاه على نفس العنوان دايماً (consistent address).
- لو عنوانه العام يتغير، ما أحد يقدر يوصل للموقع. عشان كذا نستخدم Static NAT.
:::

::: tq @n-types
Q MAY24: Which NAT type is the most appropriate for the following scenario:
N: "The administrator has designed its network so that the PCs in the internal network are assigned IP addresses from DHCP servers, and the packets that are sent to the Internet are translated through a NAT-enabled router. As the PCs send packets through the router to the Internet, the router will populate the translation table from a single IPv4 address or a few IPv4 addresses."
A: PAT (NAT overload).
- الكلمة اللي كشفت الجواب: a single IPv4 address or a few (عنوان واحد أو كم عنوان) وعليها أجهزة كثيرة.
- أجهزة كثيرة + عنوان عام واحد = PAT، والتفريق بينها بالـ ports.
:::

::: tq @n-types
Q MAY26: A company has 50 PCs connected to a LAN using private IP addressing. Given that a new fiber optic connection has been installed, the network administrator has determined that all the PCs can be connected to the internet at the same time. What type of NAT should be used?
A: PAT (NAT overload).
- 50 جهاز يبون الإنترنت at the same time (في نفس الوقت).
- الـ PAT يخليهم كلهم يستخدمون عنوان عام واحد مع port numbers مختلفة.
- لو استخدمنا Static أو Dynamic بنحتاج 50 عنوان عام، وهذا غالي.
:::

::: tq @n-terms
Q MAY24: For each description, match its corresponding NAT address type:
N: Inside local address - Inside global address - Outside local address - Outside global address
T: The address of the destination as seen from the outside network => Outside global address
T: The address of the source as seen from inside the network => Inside local address
T: The address of the destination as seen from the inside network => Outside local address
T: The address of the source as seen from the outside network => Inside global address
- الكلمة الأولى تقول عنوان مين: Inside = جهازك (source)، و Outside = السيرفر (destination).
- الكلمة الثانية تقول مين يشوفه: local = من داخل الشبكة، و global = من برّا.
- مثال: inside local هو العنوان الخاص حق جهازك، و inside global هو العنوان العام اللي يطلع فيه للإنترنت.
:::

::: tq @n-terms
Q F2122: PC1 is communicating with the web server through a NAT-enable router (R2). Fill the empty fields with its corresponding type of NAT address (mentioned here after)
F: nat-addresses-f2122
T: (1) => Inside Local
T: (2) => Inside global
T: (3) => Outside global
T: (4) => Outside Local
- رقم 1 جنب PC1 قبل الراوتر: عنوانه الخاص، يعني Inside Local.
- رقم 2 بعد الراوتر R2: نفس PC1 بس بعنوانه العام، يعني Inside global.
- رقم 3 و 4 عند السيرفر: عنوانه من برّا Outside global، وعنوانه زي ما يشوفه PC1 من جوا Outside Local.
:::

::: tq @n-pros
Q SEP24: Mention one advantage and one disadvantage of NAT.
Q AUG23: Mention one advantage of NAT
Q AUG23: Mention one disadvantage of NAT
Q MAY26: Mention one disadvantage of NAT.
A: Advantage: conserves public IP addresses. Disadvantage: increases forwarding delay.
- المميزات (advantages): conserves public IPs (يوفّر العناوين العامة)، و hides internal addresses (يخفي العناوين الداخلية).
- العيوب (disadvantages): increases delay (يزيد التأخير) لأن الراوتر يعدّل الهيدر لكل packet.
- و end-to-end traceability is lost: ما تقدر تتبّع الـ packet للجهاز الأصلي، لأن عنوانه تغيّر.
- و some applications fail: بعض التطبيقات تتعطل لأنها تحتاج العنوان الأصلي.
- اكتب وحدة بس من كل نوع، على قد ما يطلب السؤال.
:::

### أسئلة الخيارات: NAT · NAT choice questions {#th-nat-mcq}

::: tm mcq-static-nat
- الـ static NAT يحوّل inside local (العنوان الخاص حق جهازك) إلى inside global (العنوان العام حق نفس الجهاز).
- انتبه: الجهاز نفسه ما تغيّر، فالكلمة inside تبقى في الطرفين، واللي يتغيّر local إلى global.
:::

::: tm mcq-nat-two
- الجملة b عيب: NAT يسبب مشاكل لتطبيقات تحتاج end-to-end connectivity (اتصال مباشر بين الطرفين).
- الجملة d ميزة: يبطّئ IPv4 address depletion (خلصان عناوين IPv4).
- الباقي غلط: NAT ما يضيف authentication، ولا يحسّن packet handling، ولا يزيد routing tables.
:::

## الـ VPN و IPsec · VPN and IPsec {#th-vpn src="exams.pdf:p11-p95"}

::: tq @v-types
Q SUM25: What is the difference between remote-access VPN and site-to-site VPN
Q MAY23: Discuss the two types of VPN: Site-to-Site VPN and Remote Access VPN.
Q GE1920: There are two types of VPN Access: Site-to-site VPNs and Remote-access VPNs. Briefly explain each type.
Q MOCK: What is the difference between these two types?
A: Site-to-site: connects whole networks (branch to HQ). Remote-access: connects one user to the company network.
- الـ Site-to-Site VPN: يربط entire networks (شبكات كاملة)، مثل فرع مع المركز الرئيسي.
- الإعداد فيه على الراوترات (VPN gateways)، والمستخدم ما يحس بشي (transparent).
- الـ Remote-Access VPN: يربط individual user (شخص واحد) من بيته أو من جواله بشبكة الشركة.
- المستخدم يحتاج VPN client software (برنامج) أو browser (متصفح).
:::

::: tq @v-types
Q JAN25: Explain what is meant by site-to-site VPN
Q SEP25: What is the purpose of site-to-site VPNs?
A: It securely connects whole networks (such as branches) over the internet, using routers as VPN gateways.
- يربط فروع الشركة عبر الإنترنت كأنها same private network (شبكة خاصة وحدة).
- التشفير يصير بين الراوترات (VPN gateways)، والأجهزة ما تدري إن بياناتها مشفّرة (clients are unaware).
:::

::: tq @v-types
Q SEP22U: Which of the following two types of VPN (Site to Site VPN and Remote Access VPN) is better?
A: It depends: site-to-site for connecting networks, remote-access for individual users.
- مفتاح الإجابة ما اختار واحد، شرح الاثنين بس. فاكتب كل واحد متى يكون مناسب.
- الـ Site-to-Site: ينتهي على VPN gateways، والتشفير بينها بس، والأجهزة الداخلية ما تدري عنه.
- الـ Remote Access: dynamically created (ينشأ وقت الحاجة) بين جهاز المستخدم وجهاز الـ VPN في الشركة.
:::

::: tq @v-types
Q AUG23: There are two types of VPNs: Site to Site VPN and Remote Access VPN. for each type mention the best scenario where it could be used.
A: Site-to-site: branch offices to headquarters. Remote access: employees working from home.
- الـ Site-to-Site: شركة عندها فرع في الرياض وفرع في جدة وتبي تربطهم دايماً.
- الـ Remote Access: موظف يشتغل من البيت أو مسافر ويبي يدخل على ملفات الشركة.
:::

::: tq @v-types
Q MAY24: For each description, identify the VPN type (Remote Access VPN or Site-to-Site VPN).
Q MOCK: Identify each of the below VPN statements as either Site-to-Site VPN or Remote Access VPN
T: It requires static configuration of the VPN tunnel. => Site-to-Site VPN
T: It is used to connect individual hosts securely to a company network over the Internet. => Remote Access VPN
T: It may require VPN client software on hosts. => Remote Access VPN
T: It requires hosts to send TCP/IP traffic through a VPN gateway. => Site-to-Site VPN
T: VPN type used for most teleworkers, mobile users, and consumer-to-business network traffic. => Remote Access
T: Connects branch networks together => Site to Site
T: Supported by a VPN server for client entry at the network edge => Remote Access
- كلمات تدل على Site-to-Site: static configuration (إعداد ثابت)، و VPN gateway، و branch networks (فروع).
- كلمات تدل على Remote Access: individual hosts (أجهزة أفراد)، و client software (برنامج)، و teleworkers (موظفين عن بعد)، و mobile users.
:::

::: tq @v-types
Q MAY26: Which type of VPN is being used in the following scenario: users are always connected to the main branch and are unaware that a VPN is being used.
A: Site-to-site VPN.
- كلمتين كشفت الجواب: always connected (متصلين دايماً) و unaware (ما يدرون إن فيه VPN).
- في الـ Remote Access المستخدم يشغّل البرنامج بنفسه، فأكيد يدري.
:::

::: tq @v-benefits
Q SEP25: List two benefits of using VPN?
Q MAY23: Mention one benefit of VPN.
Q SEP22U: Mention one benefit of VPN
Q GE1920: List two benefits of VPN
Q AUG23: What is the use of using VPN
Q MAY26: List two advantages of VPN.
A: 1) Cost savings. 2) Security. 3) Scalability. 4) Compatibility.
- الـ Cost savings (توفير): نستخدم الإنترنت بدل leased lines الغالية.
- الـ Security (أمان): encryption (تشفير) و authentication (تحقق من الهوية) يحمون البيانات.
- الـ Scalability (قابلية التوسع): تضيف مستخدمين جدد بسهولة عن طريق الإنترنت.
- الـ Compatibility (توافق): يشتغل مع broadband technology، يعني أي إنترنت عادي.
:::

::: tq @v-ipsec
Q SEP25: What is the role of Diffie-Hellman in IPsec?
A: It lets two sides create a shared secret key without sending the key over the network.
- الطرفين يحتاجون نفس المفتاح السري (shared secret key) عشان يشفّرون.
- لو أرسلوا المفتاح نفسه ممكن أحد يسرقه. فـ Diffie-Hellman يخلي كل طرف يحسب المفتاح عنده، ويطلع نفس الرقم عند الاثنين.
:::

::: tq @v-ipsec
Q MOCK: What are the two primary methods for deploying remote access VPN.
A: 1) Client-based VPN (software on the device). 2) Clientless VPN (web browser, SSL).
- الـ Client-based: تنزّل برنامج VPN على جهازك وهو يسوي secure tunnel (نفق آمن).
- الـ Clientless: ما تنزّل شي، تدخل من web browser (المتصفح) باستخدام SSL.
:::

### أسئلة الخيارات: VPN · VPN choice questions {#th-vpn-mcq}

::: tm mcq-remote-vpn
- الـ remote access يربط individual hosts (أجهزة أفراد) بشبكة الشركة عبر الإنترنت.
- الثلاث الباقية (static configuration، و VPN gateway، و entire networks) كلها وصف site-to-site.
:::

::: tm mcq-vpn-branch
- public WAN infrastructure يعني شبكة عامة مثل الإنترنت، وعشان نربط الفرع بأمان نستخدم VPN.
- الـ ISDN والـ ATM تقنيات WAN قديمة، والـ Wi-Fi ما يربط فروع بأمان.
:::

::: tm mcq-vpn-security
- encryption (تشفير) و authentication (تحقق من الهوية) = فايدة Security.
- الـ Cost saving توفير، والـ Scalability سهولة التوسع، والـ Compatibility التوافق مع broadband.
:::

::: tm mcq-confidentiality
- الـ Confidentiality (السرية): encryption يخلي ما أحد يقدر يقرا البيانات غير صاحبها.
- الـ Integrity (السلامة): hashing يتأكد إن البيانات ما تغيّرت. والـ Authentication: يتأكد من هوية المرسل. والـ Availability: الخدمة متوفرة دايماً.
- تحفظها: encryption ← Confidentiality، و hashing ← Integrity.
:::

::: tm mcq-integrity
- كلمة hashing وكلمة not been altered (ما تغيّرت) = Integrity.
- لو كانت الكلمة encryption كان الجواب Confidentiality.
:::

::: tm mcq-gre
- الـ GRE يسوي virtual point-to-point (نفق وهمي) بين راوترات سيسكو، بس unencrypted (بدون تشفير).
- الـ IPsec هو اللي يشفّر، والـ IKE يتفق على المفاتيح، والـ OSPF بروتوكول توجيه ما له علاقة.
:::

::: tm mcq-gre-incorrect
- السؤال يبي الجملة الغلط. GRE ما يشفّر، فكلمة secure هي الغلط.
- الجمل الصح: stateless (ما يحفظ حالة الاتصال)، ويدعم أي بروتوكول Layer 3، ويضيف 24 bytes على الأقل.
:::

::: tm mcq-symmetric
- الـ Symmetric (متماثل): same key، نفس المفتاح يشفّر ويفك.
- الـ Asymmetric (غير متماثل): مفتاحين مختلفين. والـ Triple DES مثال على خوارزمية متماثلة، بس السؤال يسأل عن اسم الطريقة.
:::

## الـ OSPF · OSPF concepts {#th-ospf src="exams.pdf:p4-p95"}

::: tq @o-areas
Q SEP24: List one advantage of Multi-areas OSPF
Q MAY24: Multi-area OSPF has many advantages over Single-area OSPF; mention one of these advantages.
Q F2122: Mention one purpose of having Multi-areas OSPF
Q MOCK: Discuss some of the advantages of multiple area OSPF over single area OSPF
A: Smaller routing tables and LSDB, so it scales better.
- الـ Smaller routing tables و LSDB: كل راوتر يحفظ تفاصيل الـ area حقته بس، فالجداول أصغر.
- الـ Limits LSA flooding: رسائل التحديث LSA ما تطلع برّا الـ area.
- الـ Improved convergence: لو صار تغيير يتأثر جزء واحد، فالشبكة ترجع تستقر أسرع.
- الـ Less CPU and memory: شغل أقل على الراوترات.
- الـ Hierarchical design (تصميم هرمي): يسمح بـ summarization (تلخيص المسارات) بين الـ areas.
:::

::: tq @o-areas
Q MAY26: What is the difference between single-area OSPF and multiarea OSPF?
A: Single-area: all routers are in one area. Multiarea: many areas connected to the backbone, area 0.
- الـ Single-area: كل الراوترات في area وحدة، ومناسب للشبكات الصغيرة.
- الـ Multiarea: الشبكة مقسمة كذا area، وكلها لازم تتصل بـ area 0، واسمها backbone area (العمود الفقري).
:::

::: tq @o-packets
Q SEP24: Identify which OSPF Link State Packet “LSP” correspond to each definition.
N: OSPF LSP packets: [Hello - Database Description (DBD) - Link-State Request (LSR) - Link-State Update (LSU) - Link-State Acknowledgment (LSAck)]
T: Acknowledges the other packet types. => LSAck
T: Checks for database synchronization between routers. => DBD
T: Requests specific link-state records from router to router => LSR
T: Discovers neighbors and builds adjacencies between them. => Hello
- الـ Hello: يكتشف neighbors (الجيران) ويبني العلاقة معهم (adjacency).
- الـ DBD: ملخص قاعدة البيانات، يتأكدون فيه إن عندهم نفس المعلومات (synchronization).
- الـ LSR: طلب، يعني «ارسل لي هذي المعلومة».
- الـ LSU: الرد اللي فيه المعلومة نفسها، وهو اللي ما انستخدم في السؤال.
- الـ LSAck: تأكيد استلام، يعني «وصلتني».
:::

::: tq @o-packets
Q SEP25: OSPF message is used to create and maintain three OSPF databases:
N: Each of these three databases is used to create a table. Identify which database is used to create:
T: The routing table => Forwarding Database
T: Neighbor table => Adjacency database
- الـ Adjacency database تطلع منها neighbor table: قائمة الراوترات الجيران.
- الـ Link-state database (LSDB) تطلع منها topology table: خريطة الشبكة كاملة.
- الـ Forwarding database تطلع منها routing table: أحسن الطرق لكل شبكة.
:::

::: tq @o-packets
Q MAY24: OSPF progresses through different states while attempting to reach convergence:
N: Down State - Init State - Two-Way State - ExStart State - Exchange State - Loading State - Full State
T: Hello packets are received from the neighbor => Init State
T: No Hello packets are received => Down State
T: The link-state database of the router is fully synchronized => Full State
T: Routers exchange DBD packets => Exchange State
- الترتيب من البداية للنهاية: Down، Init، Two-Way، ExStart، Exchange، Loading، Full.
- الـ Down: ما وصل ولا Hello. والـ Init: وصل Hello من الجار.
- الـ Two-Way: الاثنين شافوا بعض. والـ ExStart: يتفقون مين يبدأ التبادل.
- الـ Exchange: يتبادلون DBD. والـ Loading: يطلبون المعلومات الناقصة.
- الـ Full: قاعدة البيانات متطابقة تماماً (fully synchronized)، وهذي الحالة اللي نبيها.
:::

::: tq @o-dr
Q SEP25: On multiaccess networks, OSPF elects a DR. What is its role?
Q MAY26: In a multiaccess network, the OSPF elects a DR. What is the purpose of the DR?
A: It is the central point for exchanging LSAs, which reduces adjacencies and OSPF overhead.
- الـ multiaccess network يعني راوترات كثيرة على نفس الشبكة، مثل Ethernet.
- لو كل راوتر سوى علاقة مع كل راوتر، بتصير adjacencies كثيرة ورسائل LSA كثيرة.
- الـ DR (Designated Router) مثل عريف الفصل: الكل يرسل له، وهو يوزّع على الباقين. فيقل الـ overhead.
:::

::: tq @o-dr
Q SEP25: What happens if an OSPF interface priority is set to 0?
A: The router can never become DR or BDR; it stays a DROTHER and still runs OSPF.
- الـ priority يحدد مين يفوز في انتخاب الـ DR: الأعلى يفوز.
- القيمة 0 معناها «ما أبي أشارك في الانتخاب»، فالراوتر يصير DROTHER.
- لكن OSPF شغال فيه عادي ويوجّه الحركة.
:::

::: tq @o-dr
Q F2122: In a multiaccess network, OSPF elect a DR and a BDR. Explain how we can make sure that a specific router always becomes the DR
Q SEP2223: Explain how we can make sure that, during the election process, router R3 is always the DR?
A: Give its interface the highest priority (255), or give it the highest router ID.
- الطريقة 1: highest OSPF priority. القيمة من 0 إلى 255، والافتراضي 1، فحط 255 على منفذ الراوتر اللي تبيه.
- الطريقة 2: highest router ID. لو الـ priority متساوي عند الكل، الفوز لصاحب أعلى router ID، فاكتبه يدوي.
- تذكّر: priority 0 معناها ما يصير DR أبداً.
:::

::: tq @o-dr
Q MAY26: In a multiaccess network, what will happen if the DR fails?
A: The BDR becomes the new DR, and a new BDR is elected.
- الـ BDR (Backup Designated Router) هو الاحتياطي، جاهز ياخذ مكان الـ DR على طول.
- بعدها يصير انتخاب جديد عشان نختار BDR بداله.
:::

::: tq @o-rid
Q MAY26: A router has four physical interfaces and one loopback interface. Each of these interfaces has been assigned an IP address as follows:
N: G0/1: 190.160.20.150 · G0/2: 200.15.20.5 · G1/1: 56.15.20.200 · G1/2: 172.10.9.15 · Lo1: 15.75.70.111 — What will be the Router ID of this router?
A: 15.75.70.111 (the loopback address).
- الراوتر يشوف الـ loopback قبل المنافذ العادية، حتى لو رقمه أصغر.
- لا يخدعك 200.15.20.5: هو أعلى رقم، بس على physical interface، فما ينحسب طالما فيه loopback.
- لو كان فيه router-id مكتوب يدوي، كان هو الجواب.
:::

::: tq @o-rid
Q MOCK: There are three ways to determine router ID. List these three ways and place them in term of priority (from the most important to the least important)
A: 1) Manual router-id. 2) Highest loopback IP. 3) Highest active physical interface IP.
- أول شي Manually configured: لو كتبت أمر router-id، ياخذه وخلاص.
- لو ما كتبته، ياخذ highest loopback IP (أعلى عنوان loopback).
- لو ما فيه loopback، ياخذ highest active physical IP (أعلى عنوان على منفذ شغال).
:::

### أسئلة الخيارات: OSPF · OSPF choice questions {#th-ospf-mcq}

::: tm mcq-internal-router
- الـ Internal router: كل منافذه في نفس الـ area.
- الـ Backbone router: عنده منفذ في area 0. والـ Area border router: يربط بين areas مختلفة.
- الـ Autonomous System Boundary Router (ASBR): يربط OSPF بشبكة خارجية.
:::

## إدارة الشبكة · Network management {#th-netmgmt src="exams.pdf:p43-p94"}

::: tq @nm-cdp
Q JAN23: What is the main purpose of the CDP protocol?
Q GE1920: What is the purpose of the CDP protocol (Cisco Discovery Protocol)?
Q AUG23: Explain the benefit of using the CDP (Cisco Discovery Protocol) protocol on Cisco switches and routers.
Q F2122: Explain the purpose behind the CDP protocol (Cisco Discovery Protocol).
A: It discovers directly connected Cisco devices and shares their information.
- الـ CDP اختصار Cisco Discovery Protocol، وهو proprietary، يعني حق سيسكو بس.
- يكتشف directly connected devices (الأجهزة المتصلة مباشرة): راوترات، سويتشات، جوالات IP.
- المعلومات اللي يجيبها: device ID (اسم الجهاز)، IP address، interface (المنفذ)، platform (الموديل)، capabilities (وش يقدر يسوي).
- يفيد في troubleshooting (حل المشاكل) ورسم خريطة الشبكة (network mapping).
:::

::: tq @nm-cdp
Q JAN23: At which Layer of the OSI reference model does CDP operates?
A: Layer 2 (Data Link layer).
- يشتغل في Data Link Layer، يعني ما يحتاج عناوين IP عشان يكتشف جاره.
:::

::: tq @nm-cdp
Q AUG23: What is the command that should be used to disable CDP on an interface?
A: no cdp enable
- تكتبه وأنت داخل المنفذ (interface configuration mode)، فيوقف CDP على هذا المنفذ بس.
:::

::: tq @nm-cdp
Q F2122: What is the security vulnerability of the CDP protocol and what can we do to solve this issue?
A: It exposes device details (IP, OS version, topology) to attackers. Fix: disable CDP on interfaces facing untrusted networks.
- المشكلة: CDP يعلن معلومات الجهاز لأي أحد متصل: IP، ونظام التشغيل (OS)، والإصدار (version)، وشكل الشبكة (topology).
- المهاجم يستفيد منها ويعرف وين الضعف.
- الحل: توقفه على المنافذ اللي على الإنترنت أو على المستخدمين، بأمر no cdp enable، وتخليه بس وين ما تحتاجه.
:::

::: tq @nm-cdp
Q JAN23: Why is the LLDP protocol preferred over the CDP protocol?
A: LLDP is an open standard that works with all vendors; CDP is Cisco-only.
- الـ LLDP معياره IEEE 802.1AB، وهو open standard (مفتوح)، فيشتغل مع أجهزة كل الشركات.
- الـ CDP حق سيسكو بس (Cisco-proprietary)، فما ينفع لو عندك أجهزة من شركات ثانية.
:::

::: tq @nm-cdp
Q GE1920: Compare CDP and LLDP in terms of purpose, operation, and deployment considerations in multi-vendor environments.
A: Both discover neighbors and share device details. CDP: Cisco devices only. LLDP: open standard (IEEE 802.1AB), best for multi-vendor networks.
- الـ Purpose (الهدف): نفس الشي، اكتشاف الأجهزة الجيران ومعلوماتها (الموديل، IP، المنفذ).
- الـ Operation (التشغيل): CDP على أجهزة سيسكو بس، و LLDP على أجهزة كل الشركات.
- الـ Deployment (وين نستخدمه): شبكة كلها سيسكو ← CDP يكفي. شبكة multi-vendor (شركات مختلفة) ← LLDP.
:::

::: tq @nm-snmp
Q GE1920: Discuss how SNMP enhances proactive network management. Include the role of MIBs, polling, traps, and typical use-cases in enterprise networks.
A: MIBs define what can be monitored, polling collects data regularly, and traps send real-time alerts. Used for uptime, link failures and performance trends.
- الـ proactive يعني نكتشف المشكلة قبل ما تكبر.
- الـ MIB: قاعدة بيانات تحدد وش نقدر نراقب، مثل المنافذ والـ CPU والحرارة.
- الـ Polling: المدير يسأل الجهاز كل فترة ويجمع بيانات، تفيد في trends (متابعة التغيّر) و capacity planning (التخطيط).
- الـ Traps: الجهاز يرسل تنبيه من نفسه فوراً لو صار شي غير طبيعي.
- الاستخدامات: uptime monitoring (نتأكد إن الجهاز شغال)، و link failures (الخطوط اللي طاحت)، وتحليل الأداء.
:::

::: tq @nm-snmp
Q MOCK: What is the purpose of SNMP?
A: To monitor, manage and configure network devices.
- الـ SNMP اختصار Simple Network Management Protocol.
- من مكان واحد تقدر monitor (تراقب)، و manage (تدير)، و configure (تعدّل إعدادات) أجهزة الشبكة.
:::

::: tq @nm-snmp
Q MOCK: SNMP system consist of three elements; list them
A: SNMP manager, SNMP agent, MIB.
- الـ SNMP Manager: النظام المركزي اللي يطلب المعلومات ويستقبلها.
- الـ SNMP Agent: برنامج على كل راوتر أو سويتش، يجمع المعلومات ويرسلها للمدير.
- الـ MIB (Management Information Base): قاعدة البيانات اللي فيها معلومات الجهاز.
:::

::: tq @nm-syslog
Q GE1920: Describe how centralized logging using Syslog improves network visibility. Explain how different severity levels influence incident response.
A: All logs are in one place, so events are easier to see and link. Severity 0–2: act now; 3–5: investigate soon; 6–7: informational.
- الـ Centralized logging: كل الأجهزة ترسل سجلاتها لسيرفر واحد، فتشوف كل الأحداث مع بعض وتربط بينها.
- الـ Severity (درجة الخطورة) من 0 إلى 7، وكل ما قل الرقم زادت الخطورة.
- من 0 إلى 2: طوارئ، تتصرف على طول (immediate action).
- من 3 إلى 5: أخطاء وتحذيرات، تشوفها قريب (investigate soon).
- من 6 إلى 7: معلومات و debug، تفيد في التحليل بس.
:::

::: tq @nm-baseline
Q GE1920: Explain the importance of establishing a Network Baseline. How can the absence of a baseline lead to poor decision-making in network optimization and troubleshooting?
A: A baseline shows what normal performance is. Without it, troubleshooting is guesswork and decisions are wrong.
- الـ Network Baseline: قياس الشبكة وهي طبيعية: utilization (نسبة الاستخدام)، delay (التأخير)، CPU، errors (الأخطاء).
- لما تصير مشكلة تقارن بالـ baseline وتعرف وش اللي تغيّر.
- بدونها: guesswork (تخمين)، وممكن تشتري أجهزة وأنت ما تحتاجها، وتطوّل لين تلقى المشكلة.
:::

::: tq @nm-baseline
Q GE1920: Using a real-world scenario, explain how network monitoring tools help detect early signs of congestion before it escalates into an outage.
A: Tools watch link use; if an uplink reaches 85–90% at peak hours, an alert is sent, so admins add bandwidth or enable QoS before users are affected.
- أدوات المراقبة (مثل PRTG و SolarWinds) تتابع interface utilization (نسبة استخدام المنفذ) طول الوقت.
- المثال: خط يوصل 85–90% وقت الذروة (peak hours)، فالأداة ترسل alert قبل ما المستخدم يحس ببطء.
- الحل: expand bandwidth (تزيد السرعة)، أو QoS (تعطي الأولوية للمهم)، أو load-balance (توزّع الحمل على كذا خط).
:::

::: tq @nm-baseline
Q GE1920: Why is proper network documentation critical for effective network administration? Describe the essential components that must be included.
A: It makes troubleshooting and changes faster. Include: topology diagrams, IP plan, device configurations, VLANs/routing/security policies, change history.
- ليش مهمة: fast troubleshooting (حل أسرع)، و consistent configuration (إعدادات موحّدة)، و easy onboarding (الموظف الجديد يفهم بسرعة).
- المكونات: physical و logical topology (رسم الشبكة الفعلي والمنطقي)، و IP addressing plan (خطة العناوين).
- و device configurations و software versions (إعدادات الأجهزة وإصداراتها)، و VLANs و routing و security policies.
- و change history (سجل التغييرات) و baseline performance (الأداء الطبيعي).
:::

### أسئلة الخيارات: إدارة الشبكة · Management choice questions {#th-netmgmt-mcq}

::: tm mcq-mib
- الـ MIB قاعدة بيانات: store data about a device (تخزن بيانات الجهاز).
- اللي يجمع البيانات من الـ agents ويغيّر إعداداتهم هو الـ SNMP manager، مو الـ MIB.
:::

::: tm mcq-snmp-trap
- unsolicited messages (رسائل بدون طلب) = SNMP trap: الجهاز ينبّه المدير من نفسه لو الـ CPU ارتفع مثلاً.
- الـ NTP لضبط الوقت، والـ NetFlow لتحليل الحركة، والـ Syslog لتسجيل الأحداث. ومفتاح الإجابة اختار SNMP.
:::

::: tm mcq-cdp-detail
- أمر show cdp neighbors يعطيك: hostname (اسم الجهاز)، و capability (نوعه)، و platform (الموديل).
- لما تضيف detail يزيد عليها IP address حق الجار. وهذا الفرق المطلوب.
:::

## الـ WAN · WAN concepts {#th-wan src="exams.pdf:p5-p94"}

::: tq @w-basics
Q SEP24: At which layer of the OSI reference Model does WAN operates?
Q GE1920: The WAN operates at different layer(s) of the OSI reference, mention these layers.
A: Layer 1 (Physical) and Layer 2 (Data Link).
- الـ Physical layer: الكيابل والإشارات اللي تنقل البيانات.
- الـ Data Link layer: كيف البيانات تتغلّف في frames وتمشي على الخط.
:::

::: tq @w-basics
Q SEP24: Identify which WAN term correspond to each definition
N: WAN Terms: [Demarcation point - Local Loop - Central office (CO)- Customer Premises Equipment (CPE) - Data Communications Equipment (DCE)]
T: Called circuit-terminating equipment. It consists of devices that put data on the local loop => DCE
T: This is a point established in a building to separate customer equipment from service provider equipment. => Demarcation Point
T: The actual copper or fiber cable that connects the CPE to the CO of the service provider. => Local Loop
T: The local service provider facility or building that connects the CPE to the provider network => Central Office
- الـ CPE (Customer Premises Equipment): أجهزتك أنت كزبون، وهو اللي ما انستخدم في السؤال.
- الـ Demarcation point: الحد الفاصل بين أجهزتك وأجهزة الشركة، ومن بعده المسؤولية على الشركة.
- الـ Local loop: الكيبل نفسه (نحاس أو فايبر) من مكانك لمبنى الشركة.
- الـ Central office (CO): مبنى شركة الاتصالات القريب منك.
- الـ DCE: الجهاز اللي يحط البيانات على الـ local loop.
:::

::: tq @w-basics
Q GE1920: Match the WAN devices to their appropriate place in figure A
F: wan-devices
T: Core Routers => (C)
T: Access Server => (A)
T: Router => (B)
T: Cable Modem => (D)
- الـ Core routers: راوترات قوية وسط شبكة الـ WAN.
- الـ Access server: يستقبل اتصالات مستخدمين كثيرين (dial-in).
- الـ Router: يربط شبكتك الداخلية بالـ WAN.
- الـ Cable modem: يوصلك بالإنترنت عن طريق شبكة الكيبل.
:::

::: tq @w-basics
Q SUM25: Mention two differences between LANs and WANs
A: 1) LAN: small area; WAN: large area. 2) LAN: owned by the organization; WAN: owned by service providers.
- المساحة: LAN في small geographic area (مبنى أو بيت)، و WAN في large areas (مدن ودول).
- وش يربط: LAN يربط local computers (أجهزة قريبة)، و WAN يربط remote sites (مواقع بعيدة).
- الملكية: LAN تملكه الشركة أو صاحب البيت، و WAN تملكه شركات الاتصالات (service providers).
:::

::: tq @w-links
Q JAN25: List one advantage and one disadvantage of leased lines.
Q SUM25: Mention one advantage and one disadvantage of Leased Lines.
Q MAY24: Mention one advantage and one disadvantage of Leased Lines.
A: Advantage: high quality and availability. Disadvantage: high cost.
- الـ leased line خط مستأجر خاص فيك، محجوز لك 24 ساعة.
- المميزات: simplicity (بسيط)، و quality (جودة عالية)، و availability (متوفر دايماً).
- العيوب: cost (غالي)، و limited flexibility (سرعته ثابتة وما تتغير بسهولة).
:::

::: tq @w-links
Q GE1920: Compare and contrast Circuit-switched network and Packet-switched network.
Q MOCK: Explain the differences and similarities between Circuit Switched network and Packet Switched network.
A: Circuit-switched: dedicated path, fixed bandwidth (telephone). Packet-switched: data split into packets on shared links (internet). Both connect a sender and a receiver.
- الـ Circuit-switched: يحجز dedicated path (مسار خاص) قبل ما يبدأ الاتصال، ويبقى لك لين تخلص. السرعة والتأخير ثابتين، بس يضيع المسار لو ما ترسل شي. مثاله: شبكة الهاتف القديمة.
- الـ Packet-switched: البيانات تتقسم packets، وكل وحدة تمشي لحالها على خطوط مشتركة (shared). أكفأ وأوفر، بس التأخير يتغير وممكن يضيع packet. مثاله: الإنترنت.
- التشابه (similarity): الاثنين يوصلون sender (مرسل) مع receiver (مستقبل).
:::

::: tq @w-links
Q SEP2223: WAN are implemented using logical topology designs: point to point topology and fully mesh topology are two of them. Discuss the difference between these two types.
A: Point-to-point: a direct link between two sites; simple but not scalable. Full mesh: every site connects to every site; high redundancy but expensive.
- الـ Point-to-point: خط مباشر بين موقعين. بسيط وموثوق (simple, reliable)، بس ما ينفع لشبكة كبيرة.
- الـ Full mesh: كل موقع متصل بكل المواقع. لو طاح خط فيه غيره (redundancy)، بس expensive (غالي) و complex (معقد) كل ما زادت المواقع.
:::

### أسئلة الخيارات: WAN · WAN choice questions {#th-wan-mcq}

::: tm mcq-wan
- فروع في دول ثانية يعني مسافة كبيرة، فالجواب WAN (Wide Area Network).
- الـ LAN داخل مبنى، والـ WLAN شبكة لاسلكية داخل مبنى، والـ MAN على قد مدينة.
:::

## QoS والسحابة والسويتشات · QoS, cloud, switching and design {#th-other src="exams.pdf:p6-p96"}

::: tq @x-qos
Q MAY24: Identify which of the following are characteristics of video traffic?
T: It is bursty => Yes
T: It consumes few network resources => No
T: It can tolerate latency up to 400 ms => No
T: It is delay sensitive => Yes
- الـ bursty: الحركة تجي دفعات كبيرة فجأة مو بشكل ثابت، وهذا الفيديو.
- الـ consumes few resources (يستهلك قليل): غلط، الفيديو يستهلك bandwidth كثير.
- الـ delay sensitive: صح، الفيديو يتأثر بالتأخير ويصير يقطّع.
- موضوع 400 ms: المفتاح يقول No، فاكتب No. بس ترى السلايد يقول الحد الأعلى لتأخير الفيديو 400 ms، فالسؤال هذا عليه نقاش، واسأل دكتورك.
:::

::: tq @x-qos
Q MOCK: Identify Network transmission quality terminology. Match each term to its description.
T: This happens when congestion occurs. => Packet Loss
T: The fixed amount of time it takes to transmit a frame from the NIC to the wire. => Serialization delay
T: Holds packets in memory until resources become available to transmit them. => Queue
T: The number of bits that can be transmitted in a single second. => Bandwidth
T: The fixed amount of time it takes to compress data at the source before transmitting to the first internetworking device. => Code delay
T: When the demand for bandwidth exceeds the amount available. => Congestion
T: Caused by variations in delay. => Jitter
T: The variable amount of time it takes for the frame to traverse the links between the source and destination. => Propagation delay
- الـ Bandwidth: كم bit ينرسل في الثانية.
- الـ Congestion (ازدحام): الطلب أكثر من المتاح. والـ Packet loss: نتيجته، الـ packets تنرمي.
- الـ Queue: طابور في الذاكرة ينتظر فيه الـ packet دوره.
- الـ Jitter: التأخير مو ثابت، مرة أسرع ومرة أبطأ.
- الـ Code delay: وقت ثابت لضغط البيانات (compress). والـ Serialization delay: وقت ثابت لوضع الـ frame على السلك.
- الـ Propagation delay: وقت متغيّر (variable) لين يعبر الـ frame الخطوط كلها.
:::

::: tq @x-cloud
Q SEP24: There are four primary clouds modes: list two
Q GE1920: There are four primary clouds modes; list 2 and briefly explain them
A: Public cloud: for the general population. Private cloud: for one organization.
- الـ Public cloud (عامة): متاحة لكل الناس، مثل خدمات التخزين اللي نستخدمها.
- الـ Private cloud (خاصة): لجهة وحدة بس، مثل جهة حكومية.
- الـ Hybrid cloud (هجينة): سحابتين أو أكثر مربوطة ببعض، وكل وحدة باقية لحالها.
- الـ Community cloud (مجتمعية): تتشارك فيها جهات لها نفس الاحتياج.
:::

::: tq @x-cloud
Q SEP24: Mention 2 advantages/benefits of virtualizations
A: 1) Better use of hardware. 2) Easier backup and recovery.
- الـ virtualization: تشغّل كذا نظام (VMs) على جهاز واحد.
- الـ Better resource utilization: بدل خمس أجهزة نص فاضية، جهاز واحد مستغل زين. يعني reduced hardware cost (تكلفة أقل).
- الـ Easier backup, snapshots, recovery: تاخذ نسخة من الـ VM وترجعها بسرعة لو صار شي.
- الـ Isolation (عزل): لو تعطلت VM ما تتأثر الباقية.
:::

::: tq @x-switch
Q JAN25: When selecting a switch there are many business considerations that should be taken into account.
N: Considerations: [Cost - Frame Buffers - Port speed - Scalability – Reliability]
T: The switch should provide continuous access to the network. => Reliability
T: The number of users on a network typically grows over time; therefore, the switch should provide the opportunity for growth. => Scalability
T: The ability of the switch to store frames is important in a network where there may be congested ports to servers or other areas of the network. => Frame Buffers
T: The speed of the network connection is of primary concern to end users. => Port Speed
- الـ Reliability (الموثوقية): continuous access، يعني شغال دايماً بدون انقطاع.
- الـ Scalability (التوسع): growth، يعني يتحمّل زيادة المستخدمين.
- الـ Frame buffers: ذاكرة store frames، تخزّن الـ frames لو البورت مزحوم.
- الـ Port speed: سرعة البورت، وهذي اللي يهتم فيها المستخدم.
- الـ Cost (التكلفة): ما انستخدم هنا.
:::

::: tq @x-switch
Q SEP2223: What is the main purpose of link aggregation (EtherChannel)?
A: To combine several physical links into one logical link (more bandwidth and redundancy).
- الـ EtherChannel يجمع كذا كيبل بين سويتشين، ويصيرون كأنهم خط واحد.
- الـ Increased bandwidth: السرعة تزيد لأن الحركة تتوزع عليها.
- الـ Redundancy: لو انقطع كيبل، الباقي يكمّل.
- الـ Simplified management: تعدّل إعداد منفذ واحد بدل كذا منفذ.
:::

::: tq @x-design
Q MOCK: Complete the Cisco Enterprise Architecture module by placing each name from the beneath list in its correct location.
F: enterprise-arch
T: Building access => (1)
T: Building distribution => (2)
T: Server Farm & datacenter => (3)
T: Internet connectivity => (4)
T: Remote Access & VPN => (5)
T: WAN site-to-site => (6)
- 1 و 2 و 3 داخل الشركة (enterprise campus): الـ access يتصل فيه المستخدم، والـ distribution يجمعهم، والـ server farm فيها السيرفرات.
- 4 و 5 و 6 على الحد مع برّا (enterprise edge): الإنترنت، ودخول الموظفين عن بعد بـ VPN، وربط الفروع.
:::

### أسئلة الخيارات: QoS · QoS choice questions {#th-qos-mcq}

::: tm mcq-congestion
- الـ congestion يعني ازدحام: الذاكرة (queue) تمتلي، والـ packets الجديدة تنرمي، وهذا Packet loss.
- الـ Jitter تغيّر في التأخير، والـ Code و Serialization delay أوقات ثابتة ما لها علاقة بالازدحام.
:::

::: tm mcq-drop-lower
- وقت الازدحام نرمي lower-priority packets (الأقل أهمية) عشان المهم مثل الصوت يوصل.
- الـ Decrease buffer space يزيد المشكلة، لأن الذاكرة تمتلي أسرع.
:::

::: tm mcq-fifo
- الـ FIFO (First In First Out): طابور واحد، اللي يجي أول يطلع أول، وما فيه أولوية لأحد.
- الـ WFQ: يقسم الحركة على كذا طابور بعدل. والـ CBWFQ: أنت تحدد أصناف من الحركة، وكل صنف له حصة.
- الـ LLQ: مثل CBWFQ، ويزيد عليه strict priority queue للصوت.
:::

::: tm mcq-qos-converged
- الـ converged network: صوت وفيديو وبيانات على نفس الشبكة.
- الصوت والفيديو sensitive to latency (يتأثرون بالتأخير)، والبيانات العادية تتحمّل. عشان كذا نحتاج QoS.
:::

::: tm mcq-voice-priority
- الـ Voice (الصوت) أكثر شي يتأثر بالتأخير، فياخذ أعلى أولوية، وسيسكو تنصح تحطه في priority queue مع LLQ.
- الإيميل ونقل الملفات والويب تتحمّل تنتظر شوي.
:::

::: tm mcq-propagation
- كلمة variable (متغيّر) و travel (يمشي من المصدر للوجهة) = Propagation delay.
- لو قال fixed time to compress كان Code delay.
:::

::: tm mcq-packetization
- كلمة encapsulate و header = Packetization delay: وقت ثابت لتجهيز الـ packet بكل الهيدرز.
- الـ Queuing delay هو وقت الانتظار في الطابور.
:::

::: tm mcq-latency
- الـ Latency: الوقت اللي ياخذه الـ packet، وأمر ping يقيسه رايح وراجع.
- الـ Jitter: تغيّر هذا الوقت. والـ Bandwidth: كمية البيانات في الثانية. والـ Priority: الأولوية.
:::

::: tm mcq-best-effort
- الـ Best effort: ما فيه أي ضمان ولا إعداد، الشبكة تسوي اللي تقدر عليه.
- الـ Integrated services: يحجز موارد قبل الإرسال. والـ Differentiated services: يقسم الحركة أصناف ويعطي كل صنف أولوية.
:::

### أسئلة الخيارات: السحابة · Cloud choice questions {#th-cloud-mcq}

::: tm mcq-cloud-anywhere
- from anywhere at any time (من أي مكان وأي وقت) = Cloud services.
- الـ Virtualization يشغّل كذا نظام على جهاز واحد، والـ Dedicated services أجهزة مخصصة لشي واحد، والـ Cisco ACI حل لمراكز البيانات.
:::

::: tm mcq-private-cloud
- specific organization (جهة محددة) = Private cloud، مثل جهة حكومية.
- الـ Public للكل، والـ Hybrid خليط، والـ Community لجهات لها نفس الاحتياج.
:::

::: tm mcq-public-cloud
- general population (عامة الناس) = Public cloud.
:::

::: tm mcq-hybrid-cloud
- two or more clouds (سحابتين أو أكثر) مربوطة بـ single architecture = Hybrid cloud (هجينة).
:::

::: tm mcq-hypervisor1
- الـ Type 1 (bare metal): يشتغل على الهاردوير مباشرة، أسرع، ومناسب لـ data center.
- الـ Type 2: يشتغل فوق نظام تشغيل، ومناسب للابتوب والتجارب.
:::

::: tm mcq-hypervisor2
- الماك عليه نظام macOS، وفوقه برنامج يشغّل ويندوز، يعني الـ hypervisor فوق OS = Type 2.
- الـ Bare metal اسم ثاني لـ Type 1.
:::

::: tm mcq-virtualization
- الـ Virtualization يفصل نظام التشغيل (OS) عن الهاردوير، فتقدر تشغّل كذا VM على جهاز واحد.
- الـ Firmware برنامج داخل الجهاز نفسه، والـ Dedicated servers كل سيرفر لوظيفة وحدة.
:::

### أسئلة الخيارات: السويتشات والتصميم · Switching and design choice questions {#th-design-mcq}

::: tm mcq-multilayer
- السويتش العادي Layer 2 يشتغل بعناوين MAC بس. والـ multilayer يقدر يسوي routing، فيبني routing table.
- الـ Port aggregation والـ Power delivery موجودة في سويتشات Layer 2 بعد، فمو هي الفرق.
:::

::: tm mcq-48gb
- اضرب عدد البورتات في السرعة: 48 × 1 Gb/s = 48 Gb/s.
- الـ wire speed يعني كل البورتات تشتغل بأقصى سرعتها.
:::

::: tm mcq-physical-topology
- الـ Physical topology: كيف الأجهزة موصولة فعلياً بالكيابل (how hosts and devices connect).
- الـ addressing scheme (العناوين) هذا من الـ logical topology.
:::

::: tm mcq-two-tier
- الـ two-tier اسمه الثاني collapsed core: ندمج distribution و core في طبقة وحدة، ويبقى access لحاله.
- مناسب للشبكات الصغيرة. أما three-tier فكل طبقة لحالها.
:::

::: tm mcq-access-layer
- الـ Access layer: المستخدم يوصل جهازه فيها مباشرة.
- الـ Distribution: تجمع الـ access وتطبّق السياسات. والـ Core: العمود الفقري السريع.
:::

::: tm mcq-data-plane
- الـ Data plane: ينفّذ، يعني forwarding (يمرر الحركة).
- الـ Control plane: يفكّر، يعني يبني routing table ويتعامل مع عناوين MAC. فالخيارات الثانية شغله.
:::

::: tm mcq-control-plane
- الـ Control plane مخ الجهاز: فيه وظائف Layer 2 و Layer 3 اللي تحدد المسارات (create data paths).
- الـ Data plane يمرر الحركة على هذي المسارات بس.
:::

::: tm mcq-api-internal
- within Cisco (داخل سيسكو بس) = Internal أو private API.
- الـ Open API للعامة، والـ Partner API بين الشركة وشركائها، أما Secret API فما فيه نوع بهذا الاسم.
:::

## التوجيه الثابت · Static routing {#th-static src="exams.pdf:p87-p88"}

::: tq @r-static
Q MAY26: What is a default static route?
A: A manual route (0.0.0.0/0) used when no more specific route matches.
- الـ static يعني تكتبه بيدك، والـ default يعني «لو ما عرفت وين ترسل، ارسل من هنا».
- الراوتر أول يدور على مسار محدد في routing table، ولو ما لقى يستخدم 0.0.0.0/0.
- غالباً نستخدمه للإنترنت.
:::

::: tq @r-static
Q MAY26: What is a stub network?
A: A network with only one path to other networks.
- مثل بيت في نهاية شارع مسدود: ما فيه إلا طريق واحد يدخل ويطلع.
- عشان كذا default route واحد يكفيها.
:::

::: tq @r-static
Q MAY26: What is a full specified static route?
A: A static route that gives both the exit interface and the next-hop IP.
- الـ exit interface: المنفذ اللي يطلع منه الـ packet.
- الـ next-hop IP: عنوان الراوتر اللي بعدك.
- لو كتبت الاثنين مع بعض صار fully specified.
:::

::: tq @r-static
Q MAY26: Mention one reason where static routing is better to be used than dynamic routing.
A: Small, stable networks: routes rarely change and no routing updates are needed.
- في شبكة صغيرة المسارات ما تتغير، فتكتبها مرة وخلاص.
- الـ dynamic routing (مثل OSPF) يرسل updates طول الوقت ويستهلك CPU و bandwidth. والـ static ما يرسل شي.
:::

## مراجعة Module 11 · Network design {#th-m11 src="exams.pdf:p98"}

هذي الأسئلة والثلاث أقسام بعدها من آخر صفحات الملف (Expected Questions).

::: tq @x-design
Q MOCK: What are the key differences between a hierarchical network model and a flat network design?
A: Hierarchical: layers (access, distribution, core), scalable. Flat: no layers, simple but not scalable.
- الـ Hierarchical (هرمي): الشبكة ثلاث طبقات، كل طبقة لها شغلها، فسهل تكبّرها وتديرها.
- الـ Flat (مسطح): كل الأجهزة في مستوى واحد. بسيط، بس ما ينفع لو كبرت الشبكة.
:::

::: tq @x-design
Q MOCK: How does the distribution layer improve scalability and policy implementation in enterprise networks?
A: It applies policies (ACLs, QoS) and aggregates traffic between access and core.
- الـ distribution layer في الوسط بين access و core، مثل نقطة تفتيش.
- يطبّق policies (السياسات) مثل ACL و QoS في مكان واحد.
- ويجمع الحركة (aggregates traffic) من كذا سويتش، فتقدر تضيف سويتشات بدون ما تغيّر الـ core.
:::

::: tq @x-design
Q MOCK: Why is redundancy essential in network design, and what are common methods to achieve it?
A: It prevents single points of failure, so services keep running if a device or link fails.
- الـ redundancy يعني تحط احتياطي.
- الـ single point of failure: جهاز أو خط واحد لو طاح طاحت الشبكة كلها.
- الطرق: خطوط وأجهزة إضافية (احتياطية)، ومثالها EtherChannel. المفتاح ذكر السبب بس وما عدّد الطرق.
:::

::: tq @x-design
Q MOCK: What factors should be considered when choosing between Layer 2 and Layer 3 access designs?
A: L2 access uses VLANs and STP. L3 access uses routing, with faster convergence and more stability.
- الـ Layer 2 access: يعتمد على VLANs و STP. والـ STP يقفل بعض الخطوط عشان ما يصير loop.
- الـ Layer 3 access: فيه routing من البداية، فالشبكة تتعافى أسرع (faster convergence) وتكون أثبت (stability).
:::

::: tq @x-design
Q MOCK: How does the collapsed core model differ from the traditional three-tier design?
A: It merges the distribution and core layers into one; good for small networks.
- الـ three-tier: ثلاث طبقات منفصلة: access و distribution و core.
- الـ collapsed core: طبقتين بس، لأن distribution و core مدموجة. أرخص ومناسب للشبكات الصغيرة.
:::

::: tq @x-design
Q MOCK: What impact does oversubscription have on performance, and how can it be minimized?
A: High oversubscription causes congestion; reduce the ratio.
- الـ oversubscription: الأجهزة مجتمعة تقدر ترسل أكثر من سعة الخط اللي فوقها (uplink).
- النتيجة congestion (ازدحام). والحل تقلل النسبة (reduce the ratio): خط أسرع أو أجهزة أقل عليه.
:::

::: tq @x-design
Q MOCK: How do scalability requirements influence the selection of routing protocols in large networks?
A: Large networks use dynamic, hierarchical protocols such as OSPF or EIGRP.
- الشبكة الكبيرة تتغير كثير، وصعب تكتب كل المسارات بيدك (static).
- الـ dynamic protocols تتعلم المسارات لحالها، والـ hierarchical مثل OSPF تقسم الشبكة areas، فتتحمّل النمو.
:::

::: tq @x-design
Q MOCK: Why is modularity important in network architecture, and how does it support network growth?
A: It separates functions, so the network is easy to expand and troubleshoot.
- الـ modularity: الشبكة أجزاء مستقلة مثل قطع الليغو، كل جزء له وظيفة.
- تبي تكبّرها؟ تضيف جزء جديد. صارت مشكلة؟ تعرف في أي جزء هي.
:::

::: tq @x-design
Q MOCK: What design considerations must be taken into account when segmenting users with VLANs?
A: Proper segmentation, trunk configuration, and VLAN numbering that matches business needs.
- الـ Segmentation: تقسم المستخدمين صح، مثل قسم المالية في VLAN وقسم الطلاب في VLAN ثانية.
- الـ Trunk: الخط بين السويتشات لازم يسمح بكل الـ VLANs المطلوبة.
- الـ Numbering: أرقام مرتبة ومفهومة، مثل VLAN 10 للمالية.
:::

::: tq @x-design
Q MOCK: How do QoS policies contribute to improving the performance of critical applications?
A: QoS prioritizes critical apps (voice/video), reducing delay and jitter.
- الـ QoS يعطي priority (أولوية) للتطبيقات المهمة، فتطلع قبل غيرها.
- النتيجة: delay أقل (تأخير) و jitter أقل (تذبذب)، فالمكالمة ما تقطّع.
:::

## مراجعة Module 12 · Troubleshooting {#th-m12 src="exams.pdf:p98-p99"}

::: tq @x-design
Q MOCK: What is the purpose of the structured troubleshooting approach, and why is it preferred?
A: A clear, repeatable method that reduces guesswork and solves problems faster.
- الـ structured يعني خطوات مرتبة، مو تجرّب عشوائي.
- ميزته: repeatable (تعيده كل مرة)، و reduces guesswork (يقلل التخمين)، و speeds up (يسرّع الحل).
:::

::: tq @x-design
Q MOCK: How does the "top-down" method differ from the "bottom-up" troubleshooting approach?
A: Top-down starts at the application layer. Bottom-up starts at the physical layer.
- الـ Top-down: تبدأ من التطبيق وتنزل. مناسب لو تحس المشكلة في البرنامج.
- الـ Bottom-up: تبدأ من الكيبل وتطلع. مناسب لو تحس المشكلة في التوصيل.
:::

::: tq @x-design
Q MOCK: Which symptoms indicate a Layer 1 connectivity issue, and how can they be validated?
A: No link lights, loose cables, bad connectors. Check physically and with show interfaces.
- الـ Layer 1 هي الكيابل والتوصيل.
- الأعراض: no link lights (لمبة المنفذ طافية)، و loose cable (كيبل مرتخي)، و bad connector (راس خربان).
- تتأكد: تشيّك بعينك، وتكتب show interfaces وتشوف حالة المنفذ.
:::

::: tq @x-design
Q MOCK: Why is the default gateway a common failure point in inter-VLAN or remote connectivity problems?
A: If the gateway is wrong, the host reaches local devices but not remote networks.
- الـ default gateway هو الراوتر اللي يطلعك من شبكتك.
- لو عنوانه غلط: تقدر تكلم الأجهزة اللي في نفس الشبكة، بس ما تقدر تطلع لشبكة ثانية أو VLAN ثانية.
:::

::: tq @x-design
Q MOCK: How can routing table inconsistencies lead to packet forwarding failures?
A: Missing routes or a wrong next hop cause dropped packets or loops.
- الـ Missing route (مسار ناقص): الراوتر ما يعرف وين يرسل، فيرمي الـ packet.
- الـ Wrong next hop (الراوتر التالي غلط): الـ packet يروح مكان غلط، أو يدور بين الراوترات (loop).
:::

::: tq @x-design
Q MOCK: What steps should be followed to troubleshoot DHCP address assignment issues?
A: Check server availability, scope exhaustion, VLAN/trunking and relay configuration.
- الـ DHCP يوزّع عناوين IP على الأجهزة تلقائياً.
- الـ Server availability: السيرفر شغال؟ والـ Scope exhaustion: العناوين خلصت؟
- الـ VLAN/trunking: الجهاز في الـ VLAN الصح؟ والـ Relay: لو السيرفر في شبكة ثانية، هل الراوتر يمرر له الطلب؟
:::

::: tq @x-design
Q MOCK: How do ACL misconfigurations commonly disrupt traffic flow, and how are they detected?
A: Traffic is blocked unexpectedly; check the ACL direction, order and conditions.
- الـ Direction: مطبّقة in والمفروض out، أو العكس.
- الـ Order: سطر عام فوق سطر خاص، فالخاص ما يوصل له الدور.
- الـ Conditions: عنوان أو wildcard أو بورت مكتوب غلط.
:::

::: tq @x-design
Q MOCK: What is the role of network baselines in identifying abnormal behavior?
A: They compare normal with abnormal behavior, so issues are found faster.
- الـ baseline هو صورة الشبكة وهي طبيعية.
- لو الـ CPU عادة 20% وصار 90%، تعرف على طول إن فيه شي abnormal (غير طبيعي).
:::

::: tq @x-design
Q MOCK: How can incorrect trunk configurations cause VLAN communication failures?
A: The trunk does not allow the needed VLANs, so they cannot communicate.
- الـ trunk خط بين سويتشين يمشي عليه كذا VLAN.
- لو الـ VLAN مو مسموحة عليه، أجهزتها في السويتش الأول ما توصل لأجهزتها في الثاني.
:::

::: tq @x-design
Q MOCK: Why are show and debug commands essential tools for isolating network problems?
A: They show real-time information about traffic, sessions and protocols.
- أوامر show: تعطيك حالة الجهاز الحين، مثل show ip route.
- أوامر debug: تعرض لك الأحداث وهي تصير (real-time).
:::

## مراجعة Module 13 · Network virtualization {#th-m13 src="exams.pdf:p99"}

::: tq @x-cloud
Q MOCK: How does virtualization reduce hardware dependency in modern data centers?
A: It separates the OS from the hardware, so many VMs run on one server.
- قبل: كل نظام مربوط بجهاز. الحين: النظام داخل VM، وتقدر تشغّله على أي سيرفر.
- فتحتاج أجهزة أقل.
:::

::: tq @x-cloud
Q MOCK: What are the major differences between Type 1 and Type 2 hypervisors?
A: Type 1 runs directly on hardware (faster, enterprise). Type 2 runs on top of an OS (labs).
- الـ hypervisor هو البرنامج اللي يشغّل الـ VMs.
- الـ Type 1: على الهاردوير مباشرة، أسرع، ومناسب للشركات ومراكز البيانات.
- الـ Type 2: برنامج فوق ويندوز أو ماك، أسهل، ومناسب للتجارب (labs).
:::

::: tq @x-cloud
Q MOCK: How does server sprawl occur, and how does virtualization address this issue?
A: Many underused servers; virtualization consolidates them into fewer machines.
- الـ server sprawl: سيرفرات كثيرة وكل واحد underused (شغله قليل)، تاكل كهرباء ومساحة.
- الحل consolidation: ندمجها كلها كـ VMs على أجهزة أقل.
:::

::: tq @x-cloud
Q MOCK: What benefits does a hypervisor’s abstraction layer provide to virtual machines?
A: Isolated virtual hardware for each VM (flexibility and redundancy).
- الـ abstraction layer: طبقة بين الهاردوير والـ VMs.
- كل VM تشوف كأن لها هاردوير خاص، ومعزولة (isolated) عن غيرها.
- الفايدة: flexibility (مرونة، تنقلها وين ما تبي) و redundancy (احتياطي).
:::

::: tq @x-cloud
Q MOCK: How does VM mobility introduce challenges for traditional network architecture?
A: VMs move between hosts, so network configurations must adjust dynamically.
- الـ VM ممكن تنتقل من سيرفر لسيرفر وهي شغالة.
- المشكلة: إعدادات الشبكة التقليدية ثابتة على المنفذ (مثل VLAN و ACL)، فلازم تتغير معها كل ما انتقلت.
:::

::: tq @x-cloud
Q MOCK: What is the difference between East-West and North-South traffic in virtualized environments?
A: East-West: VM to VM inside the data center. North-South: traffic to or from outside.
- الـ East-West: حركة جانبية، من VM لـ VM داخل نفس المركز.
- الـ North-South: حركة طالعة أو داخلة، مثل المستخدم من الإنترنت للسيرفر.
:::

::: tq @x-cloud
Q MOCK: How does VRF enable multiple virtual routing tables on a single physical router?
A: VRF creates separate virtual routing tables on one router, isolating traffic.
- الـ VRF اختصار Virtual Routing and Forwarding: راوتر واحد كأنه كذا راوتر.
- كل عميل أو قسم له routing table لحاله، وما يشوف حركة الثاني.
:::

::: tq @x-cloud
Q MOCK: Why is dynamic traffic flow a major challenge in large-scale virtualized networks?
A: Traffic changes quickly, so it needs automation and flexible policies.
- الـ VMs تنشأ وتنتقل وتنحذف بسرعة، فالحركة تتغير طول الوقت.
- صعب تلحق عليها يدوي، فتحتاج automation (أتمتة) و flexible policies (سياسات مرنة).
:::

::: tq @x-cloud
Q MOCK: How does cloud computing differ from traditional on-premise data centers?
A: Cloud: on-demand, scalable, pay-as-you-go. Data center: your own hardware and maintenance.
- الـ Cloud: on-demand (وقت ما تبي)، و scalable (تكبّره بسهولة)، و pay-as-you-go (تدفع على قد استخدامك).
- الـ On-premise data center: الأجهزة عندك، وأنت تشتريها وتصلّحها.
:::

::: tq @x-cloud
Q MOCK: What advantages does virtualization bring to disaster recovery and uptime?
A: Fast recovery, easy failover and VM migration reduce downtime.
- الـ Fast recovery: ترجّع نسخة الـ VM بسرعة.
- الـ Failover: لو طاح سيرفر، الثاني يشتغل بداله.
- الـ Migration: تنقل الـ VM لجهاز ثاني. وكلها تقلل downtime (وقت التوقف).
:::

## مراجعة Module 14 · Network automation {#th-m14 src="exams.pdf:p100"}

::: tq @x-design
Q MOCK: How does automation improve operational efficiency in modern networks?
A: It does tasks faster, consistently and without human error.
- بدل ما تدخل على 100 سويتش واحد واحد، السكربت يعدّلها كلها.
- الـ consistently: نفس الإعداد بالضبط على الكل. والـ human error: ما فيه غلطة كتابة.
:::

::: tq @x-design
Q MOCK: What characteristics make JSON a preferred data format for APIs and network programmability?
A: Human-readable, lightweight, works with APIs, easy to parse in Python.
- الـ Human-readable: تقراه وتفهمه بعينك. والـ Lightweight: حجمه صغير.
- الـ Easy to parse: لغات البرمجة مثل Python تقراه بسهولة.
- شكله: `{"name": "R1"}`، يعني key و value داخل أقواس.
:::

::: tq @x-design
Q MOCK: Why is YAML considered easier to read than JSON, and in which cases is it preferred?
A: It uses indentation instead of brackets; clean and simple.
- الـ indentation: مسافات بداية السطر هي اللي توضح الترتيب، فما فيه أقواس كثيرة.
- مناسب لما الإنسان هو اللي يكتب الملف ويقراه. والمفتاح ذكر إنه clean and simple بس.
:::

::: tq @x-design
Q MOCK: How does XML differ in structure and behavior compared to JSON and YAML?
A: XML is tag-based, longer and self-descriptive; JSON and YAML are simpler.
- الـ Tag-based: كل معلومة بين وسمين، مثل `<name>R1</name>`.
- الـ Verbose: كلامه كثير، لأن الاسم ينكتب مرتين. والـ Self-descriptive: الوسم يشرح وش داخله.
:::

::: tq @x-design
Q MOCK: What is the purpose of an API, and how does it enable applications to interact?
A: It lets applications request data from each other.
- الـ API مثل waiter (الجرسون): تعطيه طلبك، يوديه للمطبخ، ويرجع لك بالأكل.
- يعني التطبيق يطلب بيانات من تطبيق ثاني، بدون ما يعرف كيف يشتغل من جوا.
:::

::: tq @x-design
Q MOCK: What is the difference between open, internal, and partner APIs?
A: Open: public. Internal: inside the company. Partner: shared between business partners.
- الـ Open أو public: أي أحد يقدر يستخدمه.
- الـ Internal أو private: لموظفين وأنظمة الشركة بس.
- الـ Partner: بين الشركة وشركات تتعامل معها.
:::

::: tq @x-design
Q MOCK: Why must data formats follow strict syntax rules when used in automation scripts?
A: Tools need a consistent structure to read the data correctly.
- البرنامج مو مثل الإنسان: لو نقصت فاصلة أو قوس ما يفهم الملف ويوقف.
- الـ syntax هي قواعد الكتابة، والـ parse يعني يقرا الملف ويفهمه.
:::

::: tq @x-design
Q MOCK: How can smart devices alter their behavior based on external information?
A: They change behavior based on external data, such as sensors.
- الجهاز ياخذ معلومة من برّا (sensor أو input) ويتصرف على أساسها.
- مثال: مكيف يخفف التبريد لما الحساس يقول الغرفة بردت.
:::

::: tq @x-design
Q MOCK: What role do key:value pairs play in structured data formats?
A: They organize data clearly for processing and automation.
- الـ key هو اسم المعلومة، والـ value هي قيمتها. مثال: `"ip": "10.0.0.1"`.
- كذا البرنامج يعرف وش معنى كل قيمة ويلقاها بسرعة.
:::

::: tq @x-design
Q MOCK: Why is automation essential for handling today's large-scale network environments?
A: Large networks are too complex to manage manually; automation scales operations.
- شبكة فيها آلاف الأجهزة ما يقدر شخص يديرها يدوي (manually).
- الأتمتة تخلي نفس الفريق يدير أجهزة أكثر بكثير.
:::
