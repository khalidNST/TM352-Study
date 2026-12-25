---
num: 4
old: 5
slug: models
topic: models
label: CLOUD
en: Cloud *Models*
ar: نماذج السحابة والافتراضية
block: Block 2 · Part 1
---

## الحاويات · Containers {#c-containers old="s5-5" keys="essay-vm-containers" src="B2P1:p30-p32; Review:q9,q18; 3in1:p4,p18"}

::: terms
- {#t-container} **Application container**: a file with an application and its libraries, but no separate OS. It is megabytes instead of gigabytes.
  ع: حاوية التطبيق: ملف فيه التطبيق ومكتباته بدون نظام تشغيل منفصل، فحجمها ميغابايت بدل غيغابايت.
- {#t-overhead} **VM overhead**: every VM must load a full guest OS, which uses memory and takes time to boot.
  ع: عبء الـ VM: كل VM لازم تحمّل نظام تشغيل ضيف كامل، وهذا ياكل ذاكرة وياخذ وقت في التشغيل.
- {#t-sharelibs} **Shared libraries**: containers running the same app can share common Bin/Libs; VMs cannot.
  ع: المكتبات المشتركة: الحاويات اللي تشغّل نفس التطبيق تتشارك مكتبات Bin/Libs، والـ VMs ما تقدر.
:::

مشكلة الـ VM هي [[t-overhead|الـ overhead]]، والحل [[t-container|الحاوية]]: ما فيها نظام تشغيل منفصل، فحجمها أصغر بكثير. والحاويات اللي تشغّل نفس التطبيق [[t-sharelibs|تتشارك المكتبات]]، أما الـ VMs فلا.

| | VM | Container |
|---|---|---|
| نظام التشغيل | لكل VM نظامها | يشارك نظام المضيف |
| الحجم | غيغابايت | ميغابايت |
| المكتبات | ما تتشارك | تتشارك |

::: trick
Q: In the virtualization model, if two VMs run the same application, they can share any common functionalities or libraries.
A: False. Each VM needs its own guest OS; sharing libraries is a feature of containers.

ثلاث مرات جت. كلمة VMs هي الفخ: [[t-sharelibs|المشاركة]] حق الحاويات. وفيه فخ ثاني: «الحاوية تكلّم الهاردوير مباشرة» خطأ، لأنها فوق نظام التشغيل. ونفس الفكرة جت اختيار من متعدد: التطبيق داخل الحاوية يتكلم مباشرة مع **Host operating system**.
:::

::: q essay-vm-containers
- الـ VM: كل وحدة تحتاج نظام تشغيل ضيف خاص فيها، حتى لو ثنتين يشغّلون نفس التطبيق.
- الحاوية: تستخدم نظام تشغيل المضيف، وما تحتاج نظام ضيف.
- الحاويات اللي تشغّل نفس التطبيق تتشارك مكتبات Bin/Libs، والـ VMs ما تقدر.
:::

## نماذج الخدمة · SaaS / PaaS / IaaS {#c-service old="s5-2,s5-2-1" keys="essay-service-models" src="B2P1:p10-p14; Review:q29-32,q36-38,q44; Mock25-26-Solved:p3"}

::: terms
- {#t-saas} **SaaS (Software as a Service)**: you use a ready application from the provider in your browser, e.g. Gmail. You control no servers, OS or storage, and you don't deploy apps.
  ع: SaaS: تستخدم تطبيق جاهز من المزوّد في المتصفح، مثل Gmail. ما تتحكم بسيرفرات ولا نظام تشغيل ولا تخزين، وما تنشر تطبيقات.
- {#t-paas} **PaaS (Platform as a Service)**: you deploy your own application, built with the provider's languages and tools, e.g. Google App Engine. The provider manages the infrastructure and the OS.
  ع: PaaS: تنشر تطبيقك أنت، مبني بلغات وأدوات المزوّد، مثل Google App Engine. والمزوّد يدير البنية ونظام التشغيل.
- {#t-iaas} **IaaS (Infrastructure as a Service)**: you get processing, storage and networks and can run any software, even the OS, e.g. Amazon EC2. You control the OS, storage and deployed apps, but not the physical hardware.
  ع: IaaS: تاخذ معالجة وتخزين وشبكات وتشغّل أي برنامج حتى نظام التشغيل، مثل Amazon EC2. تتحكم بنظام التشغيل والتخزين والتطبيقات، بس مو بالهاردوير نفسه.
- {#t-tenant} **Tenant**: a person, group or organisation that rents space, resources or services from a cloud provider.
  ع: المستأجر (tenant): شخص أو مجموعة أو شركة تستأجر مساحة أو موارد أو خدمات من مزوّد السحابة.
- {#t-layers} **NIST layers**: a physical layer (server, storage, network) under an abstraction layer where IaaS, PaaS and SaaS sit on top of each other.
  ع: طبقات NIST: طبقة فيزيائية (سيرفر وتخزين وشبكة)، وفوقها طبقة abstraction فيها IaaS ثم PaaS ثم SaaS فوق بعض.
:::

السؤال الأساسي في نماذج الخدمة (SaaS / PaaS / IaaS) هو: **من يتحكّم بإيش؟** والـ [[t-tenant|tenant]] هو المستأجر، يعني العميل اللي يستأجر الموارد من مزوّد السحابة. في [[t-saas|SaaS]] أنت بس تستخدم تطبيق جاهز. في [[t-paas|PaaS]] تنشر تطبيقك بأدوات المزوّد. في [[t-iaas|IaaS]] تتحكم حتى بنظام التشغيل والتخزين.

والخدمات [[t-layers|مبنية فوق بعض]]: شركة تقدّم SaaS ممكن تستأجر PaaS، والـ PaaS نفسه مبني على IaaS.

::: ex
رسم SaaS من فوق لتحت: المستأجرين، ثم تطبيق واحد مشترك، ثم بيانات لكل مستأجر، ثم middleware، ثم نظام التشغيل، ثم الهاردوير.
رسم IaaS: المستأجرين، ثم لكل واحد تطبيقه وبياناته و middleware، ثم نظام التشغيل، ثم الهاردوير.
:::

::: q essay-service-models
- SaaS: تطبيق جاهز تستخدمه من الإنترنت، وما تدير أي شي، مثل Gmail.
- PaaS: منصة تبني وتشغّل عليها تطبيقك، والمزوّد يدير البنية تحتها، مثل Google App Engine.
- IaaS: سيرفرات وتخزين وشبكات، وأنت تدير نظام التشغيل والتطبيقات، مثل Amazon EC2.
:::

ولو السؤال طلب رسم طبقات SaaS أو IaaS من الـ tenant لين الـ hardware، هذا شكلها في الكورس:

::: fig saas
:::

::: fig iaas
:::

::: fix
Q: In SaaS, the tenant does not manage the underlying cloud infrastructure but has control over operating systems, storage, and deployed applications.
A: False, because this sentence is the NIST definition of IaaS. A SaaS user controls none of these and does not deploy applications.

الإجابة خطأ صحيحة، بس السبب في ملف الصح والخطأ («يتحكم بالتطبيقات اللي ينشرها») غلط. الجملة هذي تعريف [[t-iaas|IaaS]] حرفياً، ونشر التطبيقات شغل [[t-paas|PaaS]].
:::

::: fix
Q: In SaaS, the tenant can deploy applications created using programming languages, libraries, services and tools supported by the provider.
A: False. Deploying your own app with the provider's tools is PaaS.

مفتاح 2022/2023 Fall حطها صح، ومفتاح Other exams 1 حطها خطأ. الصحيح خطأ، لأن هذا تعريف [[t-paas|PaaS]] في الكتاب.
:::

## نموذج UCSB+IBM · The UCSB+IBM model {#c-ucsb keys="essay-ucsb-nist" src="2-1:p14; part2-examples:p4-p5; 3in1:p2; part1-examples:p2"}

::: terms
- {#t-ucsb} **UCSB+IBM model**: a layered cloud model from the University of California Santa Barbara and IBM, built on SOA for teaching cloud computing. It has five layers, two more than NIST, because the physical layer is split: the software that manages the hardware is separated from the hardware itself.
  ع: نموذج UCSB+IBM: نموذج سحابة بطبقات من جامعة كاليفورنيا سانتا باربرا و IBM، مبني على SOA لتدريس الحوسبة السحابية. فيه خمس طبقات، يعني ثنتين أكثر من NIST، لأن الطبقة الفيزيائية انقسمت: البرامج اللي تدير الهاردوير صارت منفصلة عن الهاردوير نفسه.
- {#t-ucsb-layers} **Its layers, top to bottom**: cloud applications (SaaS); cloud software environments (PaaS); cloud software infrastructure (computational resources IaaS, storage DaaS, communications CaaS); software kernels and middleware; firmware/hardware (HaaS).
  ع: طبقاته من فوق لتحت: تطبيقات السحابة (SaaS)، ثم بيئات البرمجيات (PaaS)، ثم البنية البرمجية وفيها ثلاث خدمات (موارد حوسبة IaaS، وتخزين DaaS، واتصالات CaaS)، ثم software kernels و middleware، ثم الفيرموير والهاردوير (HaaS).
- {#t-ucsb-vs-nist} **Against NIST**: NIST has three services (SaaS, PaaS, IaaS) over one physical layer (server, storage and network). UCSB+IBM has five services in its abstraction layer: SaaS, PaaS, IaaS, DaaS and CaaS.
  ع: مقارنته مع NIST: الـ NIST فيه ثلاث خدمات (SaaS و PaaS و IaaS) فوق طبقة فيزيائية وحدة. والـ UCSB+IBM فيه خمس خدمات في طبقة الـ abstraction: SaaS و PaaS و IaaS و DaaS و CaaS.
:::

[[t-ucsb|نموذج UCSB+IBM]] نسخة أكبر من NIST: خمس طبقات بدل ثلاث. الفرق الأول إن الطبقة الفيزيائية انقسمت لقسمين: البرامج اللي تدير الهاردوير، والهاردوير نفسه (HaaS). والفرق الثاني إن طبقة البنية فيها [[t-ucsb-layers|ثلاث خدمات]] مو وحدة: IaaS للحوسبة، و DaaS للتخزين، و CaaS للاتصالات.

| | NIST | UCSB+IBM |
|---|---|---|
| عدد الطبقات | 3 | 5 |
| خدمات طبقة الـ abstraction | SaaS و PaaS و IaaS | SaaS و PaaS و IaaS و DaaS و CaaS |
| الطبقة الفيزيائية | Server و Storage و Network | Software kernels + Firmware/Hardware (HaaS) |

::: q essay-ucsb-nist
- NIST: ثلاث خدمات (SaaS و PaaS و IaaS) فوق طبقة فيزيائية وحدة.
- UCSB+IBM: خمس طبقات وخمس خدمات (SaaS و PaaS و IaaS و DaaS و CaaS).
- الفرق إن UCSB+IBM قسم الطبقة الفيزيائية لقسمين: software kernels، والفيرموير والهاردوير (HaaS). ارسم الطبقات لكل نموذج.
:::

::: trick
Q: According to UCSB and IBM cloud model, the number of supported layers in IaaS is two.
A: False, according to the answer key. IaaS is one service inside the cloud software infrastructure layer, next to DaaS and CaaS.

وفي سؤال اختيار ثاني: «عدد الخدمات في الـ abstraction layer» والجواب **5**. لا تلخبط بين عدد الطبقات (5) وعدد الخدمات (5 برضو) وعدد خدمات NIST (3).
:::

## تعريف السحابة · NIST definition {#c-nist old="s5-1,s5-1-1" src="B2P1:p3-p9; Review:q27-28"}

::: terms
- {#t-cloud} **Cloud computing (NIST)**: on-demand network access to a shared pool of configurable resources (networks, servers, storage, apps) that can be provisioned and released quickly with little management effort.
  ع: تعريف الحوسبة السحابية (NIST): وصول عبر الشبكة حسب الطلب لمجموعة موارد مشتركة قابلة للضبط (شبكات وسيرفرات وتخزين وتطبيقات)، تنحجز وتنفك بسرعة وبأقل جهد إدارة.
- {#t-ondemand} **On-demand self-service**: you get resources yourself, automatically, without talking to a person at the provider.
  ع: خدمة ذاتية حسب الطلب: تاخذ الموارد بنفسك وبشكل تلقائي، بدون ما تكلّم أحد عند المزوّد.
- {#t-broad} **Broad network access**: available over the network from any device.
  ع: وصول واسع عبر الشبكة: الخدمة متاحة على الشبكة من أي جهاز.
- {#t-pooling} **Resource pooling**: the provider shares its resources between many customers (multi-tenant); you don't know their exact location.
  ع: تجميع الموارد: المزوّد يشارك موارده بين عملاء كثير (multi-tenant)، وأنت ما تعرف مكانها بالضبط.
- {#t-elastic} **Rapid elasticity**: resources grow and shrink quickly with demand and seem unlimited.
  ع: المرونة السريعة: الموارد تكبر وتصغر بسرعة حسب الطلب، وتبان كأنها بلا حدود.
- {#t-measured} **Measured service**: usage is measured, monitored and reported.
  ع: الخدمة المقاسة: الاستهلاك ينقاس ويتراقب وينكتب فيه تقرير.
:::

[[t-cloud|تعريف NIST]] فيه خمس خصائص وثلاث نماذج خدمة وأربع نماذج نشر. الخصائص الخمس: [[t-ondemand|خدمة ذاتية]]، و[[t-broad|وصول من أي جهاز]]، و[[t-pooling|موارد مشتركة]]، و[[t-elastic|مرونة سريعة]]، و[[t-measured|استهلاك مقاس]].

## نماذج النشر · Deployment models {#c-deploy old="s5-3" src="Review:q11,q33; B2P1:p15"}

::: terms
- {#t-private} **Private cloud**: used by one organisation only.
  ع: السحابة الخاصة: لمنظمة وحدة بس.
- {#t-community} **Community cloud**: shared by organisations with a common concern, such as security.
  ع: السحابة المجتمعية: تتشاركها منظمات عندها اهتمام مشترك، مثل الأمن.
- {#t-public} **Public cloud**: open to the public, run by a third party on its premises.
  ع: السحابة العامة: مفتوحة للناس، ويشغّلها طرف ثالث في مقرّه.
- {#t-hybridcloud} **Hybrid cloud**: a mix of two or more of the others.
  ع: السحابة الهجينة: خليط من نوعين أو أكثر من الباقين.
:::

أربع نماذج: [[t-private|خاصة]] لمنظمة وحدة، و[[t-community|مجتمعية]] لمنظمات عندها اهتمام مشترك، و[[t-public|عامة]] للكل، و[[t-hybridcloud|هجينة]] تجمعهم.

## الافتراضية · Virtualization {#c-virt old="s5-4,s5-4-1" src="B2P1:p24-p29; Review:q6,q34-35"}

::: terms
- {#t-vm} **Virtual machine (VM)**: shares one physical host's CPUs, memory and I/O between several guests. Each guest looks like an independent computer with its own OS.
  ع: الجهاز الافتراضي (VM): يتقاسم معالجات وذاكرة ومدخلات/مخرجات جهاز فيزيائي واحد مع ضيوف ثانيين، وكل ضيف يبان كأنه جهاز مستقل بنظام تشغيله.
- {#t-hypervisor} **Hypervisor**: the virtualization software. It creates each VM, protects each VM's memory from the others, schedules the processors, and cleans up when a VM is deleted.
  ع: الـ Hypervisor: برنامج الافتراضية. ينشئ كل VM، ويحمي ذاكرة كل وحدة من الباقين، ويجدول المعالجات، وينظّف لما تنحذف VM.
- {#t-guestos} **Guest OS**: the operating system inside a VM; its drivers are virtual drivers.
  ع: نظام التشغيل الضيف: نظام التشغيل اللي داخل الـ VM، وتعريفاته (drivers) افتراضية.
:::

الافتراضية هي التقنية الأساسية للسحابة. كل [[t-vm|VM]] تبان كأنها جهاز مستقل. والـ [[t-hypervisor|Hypervisor]] يعزل كل VM عن الثانية، ويجدول المعالج، وينظّف بعد الحذف. وداخل كل VM فيه [[t-guestos|guest OS]].

## التوسّع · Scaling & flavors {#c-scaling old="s5-6" src="B2P1:p33-p39; Review:q2,q19"}

::: terms
- {#t-roundrobin} **Round robin**: the first load-balancing method: request 1 to server 1, request 2 to server 2, and so on in a circle.
  ع: Round robin: أول طريقة لتوزيع الأحمال: الطلب الأول للسيرفر الأول، والثاني للثاني، وهكذا بالدور.
- {#t-scaleout} **Scaling out**: adding more server instances (e.g. from two load-balanced web servers to three).
  ع: Scaling out: تزيد عدد السيرفرات (مثلاً من سيرفرين ويب خلف موزّع أحمال إلى ثلاثة).
- {#t-scaleup} **Scaling up**: adding more resources (CPU, memory) to one machine.
  ع: Scaling up: تزيد موارد جهاز واحد (معالج وذاكرة).
- {#t-flavor} **Flavor**: one of a limited set of guest configurations (processors, memory, disk) that providers offer so guests pack into a host efficiently.
  ع: الـ flavor: إعداد من مجموعة إعدادات محدودة للضيف (معالجات وذاكرة وقرص)، يعطيها المزوّد عشان الضيوف يتعبّون في الجهاز المضيف بكفاءة.
:::

موزّع الأحمال الأول استخدم [[t-roundrobin|round robin]]. و[[t-scaleout|Scaling out]] يزيد عدد السيرفرات، وهو اللي يحقق المرونة. و[[t-scaleup|Scaling up]] يكبّر جهاز واحد، ونادر إلا مع الافتراضية. و[[t-flavor|الـ flavors]] عددها محدود عشان يتعبّى الجهاز المضيف بكفاءة.

::: essay Review q36 fig=nist @c-service | The NIST service model is very simple and ignores much of the detail needed to create and manage a cloud. Draw a diagram that shows its different layers.
A: Abstraction layer: Applications (SaaS) on top of Software (PaaS) on top of Infrastructure (IaaS). Physical layer: server, storage and network.

طبقتين بس: فوق الخط الثلاث خدمات داخل بعض، وتحت الخط الأجهزة.
:::

::: essay Review q37 fig=saas @c-service | SaaS is one of the cloud models. Draw a diagram that shows its different layers, starting from the tenant down to the hardware.
A: Tenants on top share one application; each tenant has its own app data; under them one middleware, one operating system and one hardware layer.

الفكرة: تطبيق واحد للكل، والخاص بكل عميل بياناته بس.
:::

::: essay Review q38 fig=iaas @c-service | IaaS is one of the cloud models. Draw a diagram that shows the different layers, starting from the tenant down to the hardware.
A: Each tenant has its own application, app data and middleware; under them the operating system and the hardware.

الفكرة: كل عميل عنده عموده الخاص (تطبيق وبيانات و middleware)، والمزوّد يعطي البنية تحت.
:::

::: essay Review q28 @c-nist | The NIST cloud model is composed of five essential characteristics. List them.
A: On-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.

احفظ الخمسة بالترتيب.
:::

::: essay Review q11 @c-deploy | Compare the cloud deployment models according to NIST.
A: Private: exclusive to one organisation. Community: shared by organisations with common concerns. Public: open to the public, run by a third party on its premises. Hybrid: a combination of two or more of these.

جملة لكل نموذج: لمين، ومين يديره.
:::
