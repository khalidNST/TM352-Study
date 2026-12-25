---
num: 8
old: 8
slug: other
topic: other
label: QOS · CLOUD · DESIGN
en: QoS, Cloud *and Design*
ar: الـ QoS والسحابة والسويتشات وتصميم الشبكة
block: CCNA-3 · Modules 9, 11–14
---

## السحابة والـ virtualization · Cloud and virtualization {#x-cloud keys="cloud-modes,virt-benefits" src="exams.pdf:p6,p9,p16,p22,p29,p48,p55,p69,p79,p99 (no Module 13 slides)"}

::: terms
- {#t-x-public} **Public cloud**: cloud applications and services for the general population.
  ع: السحابة العامة: خدمات لكل الناس.
- {#t-x-private} **Private cloud**: cloud services for one specific organization or entity, such as a government.
  ع: السحابة الخاصة: لجهة وحدة بس، مثل جهة حكومية.
- {#t-x-hybrid} **Hybrid cloud**: two or more clouds (for example private + public); each part stays separate, but they are joined in one architecture.
  ع: السحابة الهجينة: سحابتين أو أكثر، كل وحدة مستقلة بس مربوطين في نظام واحد.
- {#t-x-community} **Community cloud**: shared by organizations with the same needs.
  ع: السحابة المجتمعية: تتشاركها جهات عندها نفس الاحتياجات.
- {#t-x-virt} **Virtualization**: separates the OS from the hardware, so many virtual machines run on one physical server. Benefits: better use of hardware and lower cost; easier backup, snapshots and recovery; VMs are isolated.
  ع: الـ virtualization يفصل نظام التشغيل عن الهاردوير، فيشتغل كذا جهاز وهمي على سيرفر واحد. فوايده: استخدام أفضل للأجهزة وتكلفة أقل، ونسخ احتياطي واسترجاع أسهل، وكل جهاز وهمي معزول عن الثاني.
- {#t-x-hyper} **Hypervisor types**: Type 1 (bare metal) runs directly on the hardware and is used in data centers; Type 2 runs on top of an OS (for example Windows in a VM on a Mac).
  ع: أنواع الـ hypervisor: Type 1 يشتغل على الهاردوير مباشرة ونستخدمه في مراكز البيانات، و Type 2 يشتغل فوق نظام تشغيل موجود، مثل ويندوز وهمي على ماك.
:::

أربع أنواع سحابة، وتفرّق بينها بـ«لمين؟»: [[t-x-public|العامة]] للكل، و[[t-x-private|الخاصة]] لجهة وحدة، و[[t-x-hybrid|الهجينة]] خليط، و[[t-x-community|المجتمعية]] لجهات متشابهة. و[[t-x-virt|الـ virtualization]] هو الأساس اللي تقوم عليه السحابة، ويشتغل بـ[[t-x-hyper|hypervisor]].

::: q cloud-modes
- Public: خدمات لعامة الناس.
- Private: لجهة وحدة مثل الحكومة.
- (Hybrid: خليط من سحابتين أو أكثر. Community: لجهات متشابهة.) السؤال يطلب اثنين مع شرح بسيط.
:::

::: q virt-benefits
- استخدام أفضل للهاردوير (كذا جهاز وهمي على سيرفر واحد) وتكلفة أقل.
- نسخ احتياطي و snapshots واسترجاع أسهل، والأجهزة الوهمية معزولة عن بعض.
:::

## الـ QoS {#x-qos keys="qos-video,qos-terms" src="m09-qos.pdf:p3-p5,p10-p11,p15-p20,p22-p23; exams.pdf:p35,p95"}

::: terms
- {#t-x-bw} **Bandwidth**: the number of bits sent in one second (bps).
  ع: الـ bandwidth: كم بت ينرسل في الثانية.
- {#t-x-cong} **Congestion**: when the demand for bandwidth is more than what is available. Packets wait in queues; when the queues are full, packets are dropped (packet loss).
  ع: الازدحام: لما الطلب على الباندويث أكثر من المتاح. الباكيتات تنتظر في طوابير، ولما تمتلي تنرمي، وهذا الـ packet loss.
- {#t-x-delay} **Delay types**: code delay (fixed time to compress data at the source); packetization delay (fixed time to build the packet with its headers); queuing delay (variable, waiting in the queue); serialization delay (fixed time to put the frame on the wire); propagation delay (variable time for the frame to cross the links); de-jitter delay.
  ع: أنواع التأخير: code delay وقت ثابت لضغط البيانات، و packetization وقت ثابت لتجهيز الباكيت بالهيدرز، و queuing وقت متغيّر في الطابور، و serialization وقت ثابت لحط الفريم على السلك، و propagation وقت متغيّر لعبور الخطوط، و de-jitter.
- {#t-x-jitter} **Jitter**: the variation in delay of the received packets.
  ع: الـ jitter: اختلاف التأخير من باكيت لباكيت.
- {#t-x-voice} **Voice traffic**: smooth and predictable, very sensitive to delay and drops; latency no more than 150 ms, jitter no more than 30 ms, loss no more than 1%. It gets the highest priority (LLQ priority queue).
  ع: الصوت: ثابت ومتوقع، ويتأثر جداً بالتأخير والفقد. التأخير لازم ما يزيد عن 150 مللي ثانية، وياخذ أعلى أولوية.
- {#t-x-video} **Video traffic**: bursty, unpredictable, greedy (uses a lot of bandwidth), delay sensitive and drop sensitive. Course slide: latency should be no more than 400 ms.
  ع: الفيديو: متقطّع وما تتوقعه، وياكل باندويث كثير، ويتأثر بالتأخير والفقد. والسلايد يقول التأخير لازم ما يزيد عن 400 مللي ثانية.
- {#t-x-queue} **Queuing**: FIFO = one queue, all packets treated the same; WFQ = fair share for each flow; CBWFQ = classes defined by the admin; LLQ = CBWFQ + a strict priority queue (Cisco: voice only).
  ع: الطوابير: FIFO طابور واحد والكل سواسية، و WFQ يقسم بعدل بين التدفقات، و CBWFQ فئات يحددها الأدمن، و LLQ مثل CBWFQ ومعه طابور أولوية للصوت.
- {#t-x-models} **QoS models**: best effort (no QoS at all, most scalable); IntServ (end-to-end guarantee with RSVP, not scalable); DiffServ (classes, scalable, no absolute guarantee).
  ع: نماذج الـ QoS: best effort ما فيه QoS أصلاً، و IntServ يضمن من الطرف للطرف بس ما يتوسّع، و DiffServ يقسم لفئات ويتوسّع بس بدون ضمان مطلق.
:::

[[t-x-cong|الازدحام]] هو أصل المشكلة: الباكيتات تنتظر فيصير تأخير، والتأخير يتغيّر فيصير [[t-x-jitter|jitter]]، والطابور يمتلي فيصير فقد. والـ QoS يرتّب مين يطلع أول. [[t-x-voice|الصوت]] أهم شي، وبعده [[t-x-video|الفيديو]]، وطرق الترتيب هي [[t-x-queue|الطوابير]].

::: q qos-video
- خصائص الفيديو: bursty (نعم)، يستهلك موارد قليلة (لا، هو greedy)، حساس للتأخير (نعم).
- «يتحمّل تأخير لين 400 ms»: انظر الملاحظة تحت، المفتاح قال لا والسلايد يقول 400 هو الحد الأعلى.
:::

::: fix
Q: May 2024: "Video traffic: it can tolerate latency up to 400 ms" — Yes or No?
A: ⚠ راجع. The key says No. The Module 9 slide says video "latency should be no more than 400 ms", which reads as Yes (400 ms is the limit it can tolerate).

اكتب جواب المفتاح (No) في الاختبار لأن هذا اللي يصحّح عليه المصحح، بس اعرف القراءة الثانية: [[t-x-video|السلايد]] يقول إن 400 مللي ثانية هو الحد الأعلى للتأخير، يعني الفيديو يتحمّل لين 400. المفتاح غالباً قصد إن الفيديو «delay sensitive» وما يتحمّل التأخير مثل البيانات. ما نختار وحدة ونسكت: الاثنين مكتوبين هنا.
:::

::: q qos-terms
- Packet loss ← يصير لما يجي الازدحام. Congestion ← الطلب أكثر من الباندويث.
- Serialization delay ← وقت ثابت لحط الفريم على السلك. Code delay ← وقت ثابت لضغط البيانات.
- Propagation delay ← وقت متغيّر لعبور الخطوط. Jitter ← اختلاف التأخير. Queue ← يحفظ الباكيتات لين تقدر تنرسل. Bandwidth ← بت في الثانية.
:::

## السويتشات · Switching {#x-switch keys="switch-considerations,etherchannel" src="exams.pdf:p9,p11,p35,p81"}

::: terms
- {#t-x-reliab} **Switch business considerations**: reliability (continuous access), scalability (room to grow), frame buffers (store frames on congested ports), port speed, cost.
  ع: اعتبارات اختيار السويتش: الاعتمادية (شغّال دايماً)، والتوسّع (يكفي الزيادة)، والـ frame buffers (يخزّن الفريمات وقت الزحمة)، وسرعة البورت، والتكلفة.
- {#t-x-ether} **EtherChannel (link aggregation)**: combines several physical Ethernet links into one logical link: more bandwidth, redundancy if one link fails, and simpler management.
  ع: الـ EtherChannel: يجمع كذا كيبل Ethernet ويخليهم رابط واحد منطقي: سرعة أكثر، واحتياط لو طاح كيبل، وإدارة أسهل.
- {#t-x-multilayer} **Multilayer switch**: a switch that can also route, so it builds a routing table.
  ع: السويتش متعدد الطبقات: يقدر يسوي routing، فيبني routing table.
:::

[[t-x-reliab|اعتبارات السويتش]] تجي سؤال مطابقة، والكلمات تدلّك: «continuous» = reliability، «growth» = scalability، «store frames» = frame buffers. و[[t-x-ether|الـ EtherChannel]] فكرته كذا كيبل كأنهم كيبل واحد.

::: q switch-considerations
- continuous access ← Reliability. growth ← Scalability.
- store frames / congested ports ← Frame buffers. speed ← Port speed. (و Cost ما يُستخدم.)
:::

::: q etherchannel
- يجمع كذا رابط Ethernet فعلي في رابط منطقي واحد.
- الفوايد: باندويث أكثر، واحتياط لو طاح رابط، وإدارة أسهل لأنه يبان كمنفذ واحد.
:::

## تصميم الشبكة · Network design {#x-design keys="enterprise-arch" src="exams.pdf:p4,p22,p35,p69,p87,p96,p98-p100 (no Modules 11-14 slides)"}

::: terms
- {#t-x-hier} **Hierarchical design**: access layer (connects users), distribution layer (policies such as ACLs and QoS, joins access to core), core layer (fast backbone). A two-tier (collapsed core) design joins distribution and core into one tier.
  ع: التصميم الهرمي: طبقة access يتصل فيها المستخدم، وطبقة distribution فيها السياسات مثل ACL و QoS، وطبقة core هي العمود الفقري السريع. والتصميم بطبقتين يدمج الـ distribution والـ core.
- {#t-x-planes} **Data plane / control plane**: the data plane forwards the traffic; the control plane builds the routing and forwarding tables (the key also gives it "the Layer 2 and Layer 3 functions that create data paths").
  ع: الـ data plane يمرر الحركة، والـ control plane يبني جداول التوجيه.
- {#t-x-arch} **Cisco Enterprise Architecture**: enterprise campus (building access, building distribution, campus core, server farm and data center), enterprise edge (e-commerce, internet connectivity, remote access and VPN, WAN site-to-site), service-provider edge and remote sites.
  ع: معمارية سيسكو للمؤسسات: الحرم (building access و building distribution و campus core و server farm)، والحافة (e-commerce و internet connectivity و remote access & VPN و WAN site-to-site)، وحافة المزوّد، والمواقع البعيدة.
- {#t-x-api} **API types**: open (public), internal (private, only inside one company), partner (shared between business partners).
  ع: أنواع الـ API: open للعامة، و internal داخل الشركة بس، و partner بين الشركاء.
:::

[[t-x-hier|التصميم الهرمي]] ثلاث طبقات، والـ access هي اللي يتصل فيها المستخدم. وسؤال [[t-x-arch|المعمارية]] يجي رسم وتحط الأسماء في الأرقام.

::: q enterprise-arch
- 1 Building access، 2 Building distribution، 3 Server farm & data center.
- 4 Internet connectivity، 5 Remote access & VPN، 6 WAN site-to-site.
:::

::: essay Mock review (Module 11) @x-design | What are the key differences between a hierarchical network model and a flat network design?
A: Hierarchical networks are structured into layers (access, distribution, core) which improves scalability and management. Flat networks have no layers, making them simple but not scalable.

الهرمي طبقات فيتوسّع ويسهل إدارته، والمسطح بسيط بس ما يتوسّع.
:::

::: essay Mock review (Module 11) @x-design | How does the distribution layer improve scalability and policy implementation in enterprise networks?
A: It applies policies (ACLs, QoS), aggregates traffic, and helps scale the network by acting as a control point between access and core.

الـ distribution يطبّق السياسات (ACL و QoS) ويجمع الحركة بين الـ access والـ core.
:::

::: essay Mock review (Module 11) @x-design | Why is redundancy essential in network design, and what are common methods to achieve it?
A: It prevents single points of failure and keeps services running even if a device or link fails.

الاحتياط يمنع إن عطل جهاز أو خط يوقف الخدمة.
:::

::: essay Mock review (Module 11) @x-design | What factors should be considered when choosing between Layer 2 and Layer 3 access designs?
A: L2 access uses VLANs and STP, while L3 access uses routing at the access layer, allowing faster convergence and more stability.

Layer 2 يستخدم VLAN و STP، و Layer 3 يوجّه من طبقة الـ access فيتعافى أسرع.
:::

::: essay Mock review (Module 11) @x-design | How does the collapsed core model differ from the traditional three-tier design?
A: Collapsed core merges the distribution and core layers into one, suitable for small networks.

الـ collapsed core يدمج الـ distribution والـ core، ويناسب الشبكات الصغيرة.
:::

::: essay Mock review (Module 11) @x-design | What impact does oversubscription have on performance, and how can it be minimized?
A: High oversubscription causes congestion; reducing the ratio improves throughput and performance.

الـ oversubscription العالي يسبب زحمة، ونقلّله عشان الأداء.
:::

::: essay Mock review (Module 11) @x-design | How do scalability requirements influence the selection of routing protocols in large networks?
A: Large networks prefer dynamic, hierarchical protocols like OSPF/EIGRP to handle growth.

الشبكات الكبيرة تحتاج بروتوكولات ديناميكية هرمية مثل OSPF.
:::

::: essay Mock review (Module 11) @x-design | Why is modularity important in network architecture, and how does it support network growth?
A: Modular networks allow easy expansion and troubleshooting by separating functions.

التقسيم لأجزاء يسهّل التوسّع وحل المشاكل.
:::

::: essay Mock review (Module 11) @x-design | What design considerations must be taken into account when segmenting users with VLANs?
A: Ensure proper segmentation, trunk configuration, and VLAN numbering that matches business needs.

تقسيم صحيح للـ VLAN، وإعداد الـ trunk، وترقيم يناسب الشغل.
:::

::: essay Mock review (Module 11) @x-design | How do QoS policies contribute to improving the performance of critical applications?
A: QoS prioritizes critical apps (voice/video), reducing delay and jitter.

الـ QoS يعطي أولوية للتطبيقات المهمة (صوت وفيديو) فيقل التأخير.
:::

::: essay Mock review (Module 12) @x-design | What is the purpose of the structured troubleshooting approach, and why is it preferred?
A: Gives a clear, repeatable method that reduces guesswork and speeds up problem resolution.

طريقة مرتبة تتكرر، تقلل التخمين وتسرّع الحل.
:::

::: essay Mock review (Module 12) @x-design | How does the "top-down" method differ from the "bottom-up" troubleshooting approach?
A: Top-down starts from the application layer; bottom-up starts from physical connectivity.

top-down يبدأ من التطبيق، و bottom-up يبدأ من الكيبلات.
:::

::: essay Mock review (Module 12) @x-design | Which symptoms indicate a Layer 1 connectivity issue, and how can they be validated?
A: No link lights, loose cables, bad connectors; easily verified with physical checks and show interfaces.

ما فيه أنوار، أو كيبل مفكوك، وتتأكد بالنظر و show interfaces.
:::

::: essay Mock review (Module 12) @x-design | Why is the default gateway a common failure point in inter-VLAN or remote connectivity problems?
A: If the gateway is wrong, the host can reach local devices but cannot reach remote networks.

لو الـ gateway غلط، الجهاز يوصل للمحلي بس، ما يوصل للشبكات البعيدة.
:::

::: essay Mock review (Module 12) @x-design | How can routing table inconsistencies lead to packet forwarding failures?
A: Missing routes or wrong next-hop entries cause dropped packets or looping.

مسار ناقص أو next hop غلط يرمي الباكيت أو يدوّرها.
:::

::: essay Mock review (Module 12) @x-design | What steps should be followed to troubleshoot DHCP address assignment issues?
A: Check DHCP server availability, scope exhaustion, VLAN/trunking, and relay configuration.

شيّك سيرفر DHCP، وخلصان العناوين، والـ VLAN والـ trunk، والـ relay.
:::

::: essay Mock review (Module 12) @x-design | How do ACL misconfigurations commonly disrupt traffic flow, and how are they detected?
A: Traffic unexpectedly blocked; fix by verifying ACL direction, order, and conditions.

حركة تنمنع بالغلط، والحل نشيّك اتجاه القائمة وترتيبها وشروطها.
:::

::: essay Mock review (Module 12) @x-design | What is the role of network baselines in identifying abnormal behavior?
A: Baselines help compare normal vs abnormal behavior to detect issues faster.

الـ baseline يقارن الطبيعي بالغلط فتكشف المشكلة أسرع.
:::

::: essay Mock review (Module 12) @x-design | How can incorrect trunk configurations cause VLAN communication failures?
A: VLANs fail to communicate because the trunk doesn’t allow needed VLANs.

الـ trunk ما يسمح بالـ VLAN المطلوبة فما تتواصل.
:::

::: essay Mock review (Module 12) @x-design | Why are show and debug commands essential tools for isolating network problems?
A: They reveal real-time information about traffic, sessions, and protocol behavior.

أوامر show و debug تعطيك معلومات حية عن الحركة والبروتوكولات.
:::

::: essay Mock review (Module 13) @x-cloud | How does virtualization reduce hardware dependency in modern data centers?
A: It separates the OS from the hardware, allowing multiple VMs on one physical server.

الـ virtualization يفصل نظام التشغيل عن الهاردوير فيشتغل كذا VM على سيرفر واحد.
:::

::: essay Mock review (Module 13) @x-cloud | What are the major differences between Type 1 and Type 2 hypervisors?
A: Type 1 runs directly on hardware (faster, enterprise-grade). Type 2 runs on top of an OS (easier for labs).

Type 1 على الهاردوير مباشرة (أسرع)، و Type 2 فوق نظام تشغيل (للتجارب).
:::

::: essay Mock review (Module 13) @x-cloud | How does server sprawl occur, and how does virtualization address this issue?
A: Old servers were underused. Virtualization consolidates many servers into fewer machines.

سيرفرات كثيرة شغلها قليل، والحل ندمجها في أجهزة أقل.
:::

::: essay Mock review (Module 13) @x-cloud | What benefits does a hypervisor’s abstraction layer provide to virtual machines?
A: It provides isolated virtual hardware for each VM, enabling flexibility and redundancy.

يعطي كل VM هاردوير وهمي معزول، فيزيد المرونة.
:::

::: essay Mock review (Module 13) @x-cloud | How does VM mobility introduce challenges for traditional network architecture?
A: VMs move between hosts; network configs must dynamically adjust.

الـ VMs تتنقل بين الأجهزة، فإعدادات الشبكة لازم تتغيّر معها.
:::

::: essay Mock review (Module 13) @x-cloud | What is the difference between East-West and North-South traffic in virtualized environments?
A: East-West = VM-to-VM inside the data center. North-South = traffic going outside (internet, other DCs).

East-West داخل مركز البيانات، و North-South طالع منه.
:::

::: essay Mock review (Module 13) @x-cloud | How does VRF enable multiple virtual routing tables on a single physical router?
A: VRF creates multiple virtual routing tables on one router, isolating customer or department traffic.

الـ VRF يسوي كذا جدول توجيه وهمي في راوتر واحد ويعزل الحركة.
:::

::: essay Mock review (Module 13) @x-cloud | Why is dynamic traffic flow a major challenge in large-scale virtualized networks?
A: Traffic changes rapidly, requiring automation and flexible policy enforcement.

الحركة تتغيّر بسرعة فنحتاج أتمتة وسياسات مرنة.
:::

::: essay Mock review (Module 13) @x-cloud | How does cloud computing differ from traditional on-premise data centers?
A: Cloud is on-demand, scalable, pay-as-you-go; data centers require physical hardware and maintenance.

السحابة حسب الطلب وتدفع على قد استخدامك، ومركز البيانات أجهزة وصيانة عليك.
:::

::: essay Mock review (Module 13) @x-cloud | What advantages does virtualization bring to disaster recovery and uptime?
A: Fast recovery, easy failover, and VM migration reduce downtime.

استرجاع سريع وانتقال للـ VM فيقل التوقف.
:::

::: essay Mock review (Module 14) @x-design | How does automation improve operational efficiency in modern networks?
A: Automation performs tasks faster, consistently, and without human error.

الأتمتة تسوي الشغل أسرع وبنفس الشكل وبدون أخطاء بشرية.
:::

::: essay Mock review (Module 14) @x-design | What characteristics make JSON a preferred data format for APIs and network programmability?
A: Human-readable, lightweight, works with APIs, and easy to parse in Python.

JSON سهل يتقرا وخفيف ويشتغل مع الـ APIs.
:::

::: essay Mock review (Module 14) @x-design | Why is YAML considered easier to read than JSON, and in which cases is it preferred?
A: Uses indentation instead of brackets; clean and simple structure.

YAML يستخدم المسافات بدل الأقواس فهو أسهل للقراءة.
:::

::: essay Mock review (Module 14) @x-design | How does XML differ in structure and behavior compared to JSON and YAML?
A: XML is tag-based, more verbose, and self-descriptive. JSON/YAML are simpler.

XML وسوم وأطول، و JSON و YAML أبسط.
:::

::: essay Mock review (Module 14) @x-design | What is the purpose of an API, and how does it enable applications to interact?
A: Allows applications to request data from each other like a waiter passing orders.

الـ API يخلي التطبيقات تطلب بيانات من بعض، مثل الجرسون اللي ينقل الطلب.
:::

::: essay Mock review (Module 14) @x-design | What is the difference between open, internal, and partner APIs?
A: Open = public; Internal = within company; Partner = shared between business partners.

open للعامة، و internal داخل الشركة، و partner بين الشركاء.
:::

::: essay Mock review (Module 14) @x-design | Why must data formats follow strict syntax rules when used in automation scripts?
A: Automation tools require consistent structure to parse data correctly.

أدوات الأتمتة تحتاج صيغة ثابتة عشان تقرا البيانات صح.
:::

::: essay Mock review (Module 14) @x-design | How can smart devices alter their behavior based on external information?
A: They change behavior based on external data (sensors, inputs).

الأجهزة الذكية تغيّر تصرفها حسب بيانات من برّا مثل الحساسات.
:::

::: essay Mock review (Module 14) @x-design | What role do key:value pairs play in structured data formats?
A: They structure data clearly for processing and automation tasks.

الـ key:value ترتّب البيانات بشكل واضح للمعالجة.
:::

::: essay Mock review (Module 14) @x-design | Why is automation essential for handling today's large-scale network environments?
A: Large networks are too complex to manage manually; automation scales operations.

الشبكات الكبيرة صعبة يدوياً، والأتمتة تخليها تتوسّع.
:::
