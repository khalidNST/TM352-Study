---
num: 5
slug: models
topic: models
label: CLOUD
en: Cloud *Models*
ar: نماذج السحابة والافتراضية
block: Block 2 · Part 1
---

## 5.1 تعريف السحابة · NIST definition {#s5-1 src="B2P1:p3-p9; Review:q27-28" keys=""}

حسب **NIST** (Mell & Grance): الحوسبة السحابية **وصول عند الطلب عبر الشبكة إلى مجموعة مشتركة من موارد قابلة للتهيئة** (شبكات، سيرفرات، تخزين، تطبيقات)، **تنحجز وتنفك بسرعة** وبأقل جهد إدارة.

النموذج يتكوّن من: **5 خصائص** + **3 نماذج خدمة** + **4 نماذج نشر**.

### 5.1.1 الخصائص الخمس {#s5-1-1 src="B2P1:p4-p9"}

- **On-demand self-service**: تحجز الموارد بنفسك وتلقائياً، بدون تواصل بشري مع المزوّد.
- **Broad network access**: متاحة عبر الشبكة من أي جهاز (جوال، لابتوب…).
- **Resource pooling**: موارد المزوّد مشتركة بين عملاء كثير (**multi-tenant**)، والعميل ما يعرف مكانها بالضبط.
- **Rapid elasticity**: تتوسع وتنكمش بسرعة حسب الطلب، وتبان كأنها بلا حدود.
- **Measured service**: الاستهلاك ينقاس ويُراقب ويُبلّغ عنه.

::: def
Cloud computing is a model for on-demand network access to a shared pool of configurable resources that can be rapidly provisioned and released with minimal management effort. NIST lists five characteristics, three service models and four deployment models.
:::

## 5.2 نماذج الخدمة · SaaS / PaaS / IaaS {#s5-2 src="B2P1:p10-p14; Review:q29-32,q36-38,q44; Mock25-26-Solved:p3" keys="iaas,saas-deploy,saas-control,essay-service-models"}

المفتاح: **من يتحكّم بإيش؟**

- **SaaS**: تستخدم **تطبيق جاهز** من المزوّد عبر المتصفح (مثل Gmail). **ما تتحكم** بشبكة ولا سيرفرات ولا نظام تشغيل ولا تخزين، و**ما تنشر تطبيقاتك**.
- **PaaS**: **تنشر تطبيقك** المبني بلغات وأدوات **يدعمها المزوّد** (مثل Google App Engine). المزوّد يدير البنية والـ OS، وأنت تتحكم بالتطبيق وإعداداته.
- **IaaS**: تحجز **معالجة وتخزين وشبكات** وتشغّل **أي برنامج حتى نظام التشغيل** (مثل Amazon EC2). تتحكم بالـ **OS والتخزين والتطبيقات**، وما تدير البنية التحتية الفيزيائية.

::: ex
«ينشر تطبيقاته بلغات المزوّد» ← PaaS
«يتحكم بنظام التشغيل والتخزين والتطبيقات» ← IaaS
«يستخدم تطبيق جاهز من المتصفح» ← SaaS
:::

::: fix
جملة «In SaaS the tenant… has control over operating systems, storage, and deployed applications»: الإجابة **False** صحيحة، بس السبب في ملف الـ T/F («يتحكم بالتطبيقات اللي ينشرها») غلط. الجملة هذي **تعريف IaaS حرفياً**، ومستخدم الـ SaaS **ما ينشر تطبيقات** (النشر حق PaaS).
:::

::: fix
جملة «In SaaS, the tenant can deploy applications… using programming languages… supported by the provider»: مفتاح **2022/2023 Fall** حطها **True**. هذا **تعريف PaaS** في الكتاب، ومفتاح Other exams 1 حطها **False**. الصحيح **False**.
:::

### 5.2.1 رسومات الطبقات {#s5-2-1 src="Review:q36-38; B2P1:p14"}

نموذج NIST فيه **طبقة فيزيائية** (Server, Storage & Network) و**طبقة تجريد** فوقها فيها IaaS ← PaaS ← SaaS بشكل هرمي. خدمة ممكن تنبني فوق خدمة: شركة تقدم SaaS تقدر تستأجر PaaS، والـ PaaS مبني على IaaS.

::: ex
رسم SaaS (من فوق لتحت): Tenants ← Application (واحد مشترك) ← App Data (لكل tenant) ← Middleware ← Operating System ← Hardware
رسم IaaS: Tenants ← (Application + App Data + Middleware) لكل tenant ← Operating System ← Hardware
:::

::: def
SaaS: consumers use the provider's applications and manage nothing underneath. PaaS: consumers deploy their own applications built with the provider's tools; the provider manages the infrastructure. IaaS: consumers provision processing, storage and networks and control the OS, storage and deployed applications.
:::

## 5.3 نماذج النشر · Deployment models {#s5-3 src="Review:q11,q33; B2P1:p15"}

- **Private**: لمنظمة وحدة، داخل أو خارج مقرها.
- **Community**: لمنظمات عندها اهتمام مشترك (مثل الأمان).
- **Public**: لعامة الناس، يديرها طرف ثالث في مقر المزوّد.
- **Hybrid**: دمج اثنين أو أكثر منهم.

::: def
NIST defines four deployment models: private, community, public and hybrid cloud.
:::

## 5.4 الافتراضية · Virtualization {#s5-4 src="B2P1:p24-p29; Review:q6,q34-35" keys="vm-guest"}

الافتراضية هي **التقنية الأساسية للسحابة**. الـ **VM** تاخذ موارد **جهاز مضيف واحد** (CPU، ذاكرة، I/O) وتقسمها على عدة **guests**. **كل guest يبان كأنه جهاز مستقل** بمعالج وذاكرة وملحقات ونظام تشغيل عادي.

### 5.4.1 الهايبرفايزر · Hypervisor {#s5-4-1 src="B2P1:p29; Review:q6,q35"}

الـ **Hypervisor** (برنامج الافتراضية):
- **ينشئ** كل virtual server.
- **يحمي ذاكرة** كل VM من الثانية (عزل).
- **يجدول** استخدام المعالجات.
- **ينظّف** لما تنحذف الـ VM.

كل VM فيها **guest OS**، وتعريفاتها **virtual drivers** لأنها ما تتحكم بالأجهزة مباشرة.

::: def
The hypervisor creates and manages virtual machines: it protects each VM's memory from the others, schedules processor use, and cleans up when a VM is deleted.
:::

## 5.5 الحاويات · Containers {#s5-5 src="B2P1:p30-p32; Review:q9,q18" keys="container-hardware,vm-share"}

مشكلة الـ VM: **overhead**. كل VM تحتاج **guest OS** ياخذ ذاكرة كثيرة ووقت إقلاع.

الحل: **Application container**: ملف فيه التطبيق ومكتباته، **بدون نظام تشغيل منفصل**، فحجمه **ميغابايت بدل غيغابايت**.

| | VM | Container |
|---|---|---|
| نظام التشغيل | guest OS لكل VM | يشارك نظام المضيف |
| الحجم | غيغابايت | ميغابايت |
| التطبيق المكرر | كل VM لها نسختها | **يشاركون Bin/Libs** |
| العزل | كامل | أقل |

::: trap
«If two **VMs** run the same app they can share common libraries» ← **False** (×3). المشاركة ميزة الـ **containers**.
«The contained application communicates directly with hardware» ← **False**. الـ container فوق نظام التشغيل.
:::

::: def
An application container is a file holding an application and its libraries with no separate OS, so it is much smaller than a VM; containers running the same application can share common libraries, VMs cannot.
:::

## 5.6 التوسع · Scaling & flavors {#s5-6 src="B2P1:p33-p39; Review:q2,q19" keys="scaling-out,flavors"}

- **Load balancer**: يستقبل كل الطلبات ويوزعها على الـ web servers. الخوارزمية الأولى **round robin**: طلب 1 ← سيرفر 1، طلب 2 ← سيرفر 2… وبعدين يرجع.
- **Scaling out**: **زيادة عدد** الـ instances (من 2 إلى 3 web servers). هذا كيف تتحقق الـ **elasticity**.
- **Scaling up**: **زيادة موارد** جهاز واحد (من معالج و 1GB إلى معالجين و 2GB). نادر في الأجهزة الحقيقية، بس الافتراضية تخليه ممكن.
- **Flavors**: المزوّدين يعطون **عدد محدود** من إعدادات الـ guest (معالجات، ذاكرة، قرص) عشان **يعبّون الجهاز المضيف بكفاءة**.

::: def
Scaling out adds more server instances; scaling up adds resources to one machine. Flavors are a limited set of guest configurations offered to maximise the use of a single host.
:::

::: essay Review q9 | Compare using virtual machines and containers in applying virtualization.
VMs: each runs a full guest OS, heavier but fully isolated. Containers: share the host OS, much smaller (megabytes vs gigabytes) and faster to start, but less isolated; containers running the same app can share libraries.
:::

::: essay Review q28 | The NIST cloud model is composed of five essential characteristics. List them.
On-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.
:::

::: essay Review q11 | Compare the cloud deployment models according to NIST.
Private: exclusive to one organization. Community: shared by organizations with common concerns. Public: open to the public, run by a third party on its premises. Hybrid: a combination of two or more of these.
:::
