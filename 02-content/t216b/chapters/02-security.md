---
num: 2
old: 2
slug: security
topic: security
label: SECURITY
en: Network *Security*
ar: أمن الشبكات: الهجمات والمخاطر
block: CCNA-3 · Module 3
badge: مصدر: الاختبارات فقط
---

## أنواع الهجمات · Types of attacks {#s-attacks keys="sec-attack-match,sec-access,sec-recon,sec-dos,sec-social" src="exams.pdf:p5,p10,p17,p29,p43,p48,p63,p79,p89 (no Module 3 slides)"}

::: terms
- {#t-s-recon} **Reconnaissance attack**: collecting information about a target network (IP addresses, open ports, running services). Tools: ping sweep, port scan. It is the first step before other attacks.
  ع: هجوم الاستطلاع: المهاجم يجمع معلومات عن الشبكة، مثل العناوين والبورتات المفتوحة والخدمات، بأدوات مثل ping sweep و port scan. هو أول خطوة قبل أي هجوم.
- {#t-s-access} **Access attack**: uses known weaknesses in authentication, FTP and web services to get into accounts, databases and sensitive data, or to raise privileges to administrator. Examples: password attack, man-in-the-middle.
  ع: هجوم الوصول: المهاجم يستغل ثغرات معروفة في تسجيل الدخول أو FTP أو خدمات الويب عشان يدخل الحسابات وقواعد البيانات، أو يرفع صلاحياته لـ administrator. أمثلة: هجوم كلمات المرور، و man-in-the-middle.
- {#t-s-dos} **DoS attack (Denial of Service)**: makes a service unavailable to real users by sending more traffic than it can handle, or data that makes it crash. Simple to do, even for an unskilled attacker.
  ع: هجوم حجب الخدمة: المهاجم يغرق الخدمة بحركة أكثر من طاقتها، أو يرسل بيانات تخليها تطيح، فالمستخدمين الحقيقيين ما يقدرون يستخدمونها. وهو سهل حتى على مهاجم ما عنده خبرة.
- {#t-s-social} **Social engineering**: an access attack that tricks people into doing something or giving away confidential information, in person, by phone or online. Examples: tailgating, shoulder surfing, phishing email, pretexting.
  ع: الهندسة الاجتماعية: نوع من هجمات الوصول، المهاجم يخدع الناس عشان يسوون شي أو يعطونه معلومات سرية، وجهاً لوجه أو بالتلفون أو بالنت. أمثلة: يمشي ورا موظف ويدخل معه (tailgating)، يطالع من فوق كتفك (shoulder surfing)، إيميل مزيّف (phishing)، أو يدّعي إنه يحتاج بياناتك (pretexting).
:::

أسهل طريقة تفرّق فيها: اسأل نفسك **وش يبي المهاجم؟** لو يبي [[t-s-recon|معلومات]] فهو استطلاع (ping sweep, port scan). لو يبي [[t-s-access|يدخل]] فهو وصول (كلمة مرور، man-in-the-middle). لو يبي [[t-s-dos|يوقّف الخدمة]] فهو DoS (يغرقها بالحركة). ولو يخدع [[t-s-social|إنسان]] مو جهاز فهو هندسة اجتماعية.

::: ex
tailgating، shoulder surfing، phishing email، pretexting ← Social engineering
password attack، man-in-the-middle ← Access
port scanning، ping sweep ← Reconnaissance
«sends an enormous quantity of data» ← DoS
:::

::: q sec-attack-match
- اقرا الوصف وطابقه بالهدف: معلومات = Reconnaissance، دخول = Access، إيقاف الخدمة = DoS، خداع شخص = Social engineering.
- الأمثلة اللي جات: tailgating و shoulder surfing و phishing و pretexting كلها هندسة اجتماعية، و password و man-in-the-middle وصول، و port scan و ping sweep استطلاع.
:::

::: q sec-access
- المهاجم يستغل ثغرات معروفة في التحقق وخدمات FTP والويب.
- الهدف: يدخل الحسابات وقواعد البيانات والمعلومات الحساسة، أو يرفع صلاحيته لـ administrator.
:::

::: q sec-recon
- جمع معلومات عن الشبكة المستهدفة: العناوين والبورتات المفتوحة والخدمات، بأدوات مثل ping sweep و port scan.
- ليش مهم للمهاجم؟ لأنه يكشف له نقاط الضعف، فيخطط عليها الهجوم الجاي.
:::

::: q sec-dos
- يخلي الخدمة أو الشبكة ما تشتغل للمستخدمين الحقيقيين، يا بإغراقها بحركة، يا ببيانات تخليها تطيح.
- خطير لأنه يوقف التواصل ويضيّع وقت وفلوس، وسهل حتى على مهاجم ما عنده خبرة.
:::

::: q sec-social
- نوع من هجمات الوصول يخدع الناس عشان يسوون شي أو يعطون معلومات سرية.
- ممكن يكون وجهاً لوجه، أو بالتلفون، أو بالإنترنت.
:::

## أنواع الهكرز · Hacker types {#s-hackers keys="sec-hackers" src="exams.pdf:p23,p35,p43,p70"}

::: terms
- {#t-s-white} **White hat hackers**: ethical hackers. They use their skills legally, find weaknesses and report them to the organization or vendor before they are used.
  ع: الـ White hat: هكرز أخلاقيين، يشتغلون بشكل قانوني، يلقون الثغرات ويبلّغون الشركة قبل ما أحد يستغلها.
- {#t-s-gray} **Gray hat hackers**: break into systems without permission, but without bad intent, often to show a weakness.
  ع: الـ Gray hat: يدخلون بدون إذن، بس ما يبون الضرر، غالباً عشان يوضحون الثغرة.
- {#t-s-black} **Black hat hackers**: criminals who break security for personal gain or to cause damage.
  ع: الـ Black hat: مجرمين، يخترقون عشان مصلحتهم أو عشان يخرّبون.
:::

احفظها بالألوان: [[t-s-white|الأبيض]] قانوني ويبلّغ، و[[t-s-gray|الرمادي]] بدون إذن بس بدون نية سيئة، و[[t-s-black|الأسود]] مجرم.

::: q sec-hackers
- White hat: أخلاقي وقانوني، يلقى الثغرات ويبلّغ عنها قبل ما تنستغل.
- Gray hat: يخترق بدون إذن بس بدون نية سيئة.
- Black hat: مجرم، يخترق لمصلحته أو عشان يضر.
- رتّبها في جدول بعمودين (النوع، الوصف) لو السؤال «difference».
:::

## مصطلحات الأمن · Security terms {#s-terms keys="sec-terms" src="exams.pdf:p10,p79,p89"}

::: terms
- {#t-s-asset} **Asset**: anything of value to the organization: people, equipment, resources and data.
  ع: الـ Asset: أي شي له قيمة عند الشركة: الناس والأجهزة والموارد والبيانات.
- {#t-s-vuln} **Vulnerability**: a weakness in a system or its design that a threat could use.
  ع: الـ Vulnerability: نقطة ضعف في النظام أو تصميمه، ممكن تنستغل.
- {#t-s-threat} **Threat**: a possible danger to the company's assets, data or network.
  ع: الـ Threat: خطر محتمل على أصول الشركة أو بياناتها أو شبكتها.
- {#t-s-exploit} **Exploit**: a mechanism that takes advantage of a vulnerability.
  ع: الـ Exploit: الطريقة أو الأداة اللي تستغل الثغرة.
- {#t-s-risk} **Risk**: the likelihood that a threat uses a vulnerability.
  ع: الـ Risk: احتمال إن الخطر يستغل الثغرة.
- {#t-s-mitig} **Mitigation**: a counter-measure that lowers the likelihood or the severity of a threat or risk.
  ع: الـ Mitigation: إجراء مضاد يقلل احتمال الخطر أو قوّته.
:::

تخيّلها قصة وحدة: عندك [[t-s-asset|أصل]] فيه [[t-s-vuln|ثغرة]]. فيه [[t-s-threat|خطر]] ممكن يجيه، والمهاجم يستخدم [[t-s-exploit|exploit]] عشان يستغل الثغرة. [[t-s-risk|الـ risk]] هو احتمال إن هذا يصير، و[[t-s-mitig|الـ mitigation]] هو اللي تسويه عشان تقلل الاحتمال.

::: q sec-terms
- Asset = شي له قيمة. Vulnerability = نقطة ضعف. Threat = خطر محتمل.
- Exploit = أداة تستغل الثغرة. Risk = احتمال إن الخطر يستغل الثغرة. Mitigation = إجراء يقلل الخطر.
- انتبه: «not all the terms will be used»، يعني فيه مصطلح زيادة ما يُستخدم.
:::

## هجمات الإغراق · SYN and UDP floods {#s-floods keys="sec-syn,sec-udp" src="exams.pdf:p30,p42,p49"}

::: terms
- {#t-s-syn} **TCP SYN flood**: the attacker sends many SYN requests and never finishes the TCP three-way handshake. The server waits on each one, runs out of resources, and refuses real users.
  ع: الـ SYN flood: المهاجم يرسل طلبات SYN كثير وما يكمل الـ three-way handshake أبداً، فالسيرفر يقعد ينتظر كل واحد لين تخلص موارده ويرفض المستخدمين الحقيقيين.
- {#t-s-udp} **UDP flood**: the attacker sends many UDP packets to random ports. The target checks each port and replies ICMP "destination unreachable", using CPU, memory and bandwidth until the service stops.
  ع: الـ UDP flood: المهاجم يرسل باكيتات UDP كثير لبورتات عشوائية. الجهاز يفحص كل بورت ويرد ICMP «destination unreachable»، وهذا ياكل المعالج والذاكرة والباندويث لين الخدمة توقف.
:::

الاثنين نوع من DoS. [[t-s-syn|الـ SYN flood]] يستغل إن TCP يحتاج ثلاث خطوات للاتصال، فيترك الاتصالات نص مفتوحة. و[[t-s-udp|الـ UDP flood]] يخلي الجهاز يتعب وهو يرد على بورتات مقفلة.

::: q sec-syn
- المهاجم يرسل طلبات SYN كثيرة وما يكمّل الـ three-way handshake.
- السيرفر يحجز موارد لكل طلب لين تخلص، فما يقدر يخدم المستخدمين الحقيقيين (DoS).
:::

::: q sec-udp
- المهاجم يرسل باكيتات UDP كثيرة لبورتات عشوائية.
- الضحية يفحص كل بورت ويرد ICMP destination unreachable، فيستهلك المعالج والذاكرة والباندويث لين الخدمة توقف (DoS).
:::

## هجمات ثانية · Other threats {#s-other keys="sec-exfil,sec-l2" src="exams.pdf:p23,p55"}

::: terms
- {#t-s-exfil} **Data exfiltration**: moving data out of a network or system to an outside place without permission, by attackers or malware.
  ع: تسريب البيانات: نقل بيانات من الشبكة لمكان برّا بدون إذن، يسويه مهاجم أو برنامج خبيث.
- {#t-s-macflood} **MAC address flooding**: a Layer 2 attack that fills the switch's MAC (CAM) table with fake addresses.
  ع: إغراق عناوين MAC: هجوم في Layer 2 يعبّي جدول الـ MAC في السويتش بعناوين مزيفة.
- {#t-s-arp} **ARP spoofing (ARP poisoning)**: a Layer 2 attack that sends fake ARP replies so traffic goes to the attacker.
  ع: الـ ARP spoofing: هجوم في Layer 2 يرسل ردود ARP مزيفة عشان الحركة تروح للمهاجم.
:::

[[t-s-exfil|تسريب البيانات]] معناه البيانات **طلعت** من الشبكة بدون إذن. وهجمات Layer 2 اللي جات في الاختبار اثنين: [[t-s-macflood|إغراق الـ MAC]] و[[t-s-arp|ARP spoofing]].

::: q sec-exfil
- نقل البيانات من الشبكة أو النظام لمكان برّا بدون إذن، يسويه مهاجم أو malware.
:::

::: q sec-l2
- MAC address flooding (CAM table overflow).
- ARP spoofing أو ARP poisoning.
:::

## البرامج الخبيثة · Malware {#s-malware keys="sec-malware" src="exams.pdf:p4,p17,p69"}

::: terms
- {#t-s-rootkit} **Rootkit**: gives the attacker administrator-level access to a computer.
  ع: الـ Rootkit: يعطي المهاجم صلاحية administrator على الجهاز.
- {#t-s-trojan} **Trojan horse**: looks like a normal application or file; it does not copy itself; it can give remote access.
  ع: الـ Trojan: يتنكر كبرنامج أو ملف عادي، ما ينسخ نفسه، وممكن يعطي المهاجم دخول عن بعد.
- {#t-s-worm} **Worm**: copies itself and spreads by itself, without user action, through weaknesses in software.
  ع: الـ Worm: ينسخ نفسه وينتشر لحاله بدون ما المستخدم يسوي شي، عن طريق ثغرات البرامج.
- {#t-s-virus} **Virus (script virus)**: attacks the OS interpreter that runs scripts.
  ع: الـ Virus (اللي جا في الاختبار): يهاجم المفسّر اللي يشغّل السكربتات في نظام التشغيل.
- {#t-s-ransom} **Ransomware**: locks the computer or its data and asks for payment to unlock it.
  ع: الـ Ransomware: يقفل الجهاز أو البيانات ويطلب فلوس عشان يفتحها.
:::

الفرق المهم بين [[t-s-worm|الـ worm]] و[[t-s-trojan|الـ Trojan]]: الـ worm **ينسخ نفسه**، والـ Trojan **ما ينسخ نفسه** بس يتنكر. و[[t-s-rootkit|الـ rootkit]] للصلاحيات العالية، و[[t-s-ransom|الـ ransomware]] يطلب فدية.

::: q sec-malware
- Rootkit ← صلاحية administrator.
- Trojan horse ← دخول عن بعد، ويتنكر كبرنامج عادي.
- Worm ← ينسخ نفسه وينتشر لحاله عن طريق الثغرات.
- Virus ← يهاجم مفسّر السكربتات في نظام التشغيل.
:::
