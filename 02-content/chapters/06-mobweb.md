---
num: 6
slug: mobweb
topic: mobweb
label: MOBILE WEB
en: Mobile *Web*
ar: الويب على الجوال والتصميم المتجاوب
block: Block 3 · Part 1
---

## 6.1 البداية: WAP 2.0 {#s6-1 src="B3P1:p2; Review:q56" keys=""}

**Mobile web (WAP 2.0)** صار معيار تقريباً سنة **2002**، لجوالات **بشاشات صغيرة ودقة منخفضة**. الصفحات كانت تنكتب بلغة **Wireless Markup Language (WML)**، وتنتقل ببروتوكول **WAP**.

::: ex
أول جوال بمتصفح WAP: Nokia 7110 (1999)، بدون شاشة لمس وبشاشة رمادية.
:::

## 6.2 ثلاث استراتيجيات لحجم الشاشة {#s6-2 src="B3P1:p3-p6; Review:q57-59,q69" keys="user-agent"}

1. **Do nothing**: ما تسوي شي. الميزة: **ما فيه شغل ولا تكلفة**. العيب: المستخدم يكبّر ويصغّر، وممكن **يترك الموقع** لمنافس.
2. **Separate mobile site**: موقع منفصل للجوال. يحتاج **تكشف** إن الجهاز جوال وتحوّله لرابط ثاني، بتقنية اسمها **browser sniffing**.
3. **One website for all devices**: موقع واحد لكل الأجهزة = **Responsive design** (هذا المُوصى به).

### 6.2.1 Browser sniffing {#s6-2-1 src="B3P1:p5; Review:q40,q59"}

لما المتصفح يطلب صفحة، يعرّف بنفسه بـ **user agent string** (نوع المتصفح والمنصة). سكربت على العميل أو السيرفر يقرأه ويحوّل الجوال لموقع الجوال.

::: def
Browser sniffing reads the user agent string sent with each page request to identify the browser and platform, and redirects mobile browsers to a separate mobile URL.
:::

## 6.3 التصميم المتجاوب · Responsive web design {#s6-3 src="B3P1:p6-p11; Review:q43,q60-63" keys="rwd-principles,fluid-design,breakpoints"}

**Responsive design**: أفضل تجربة **بغض النظر عن الجهاز أو حجم الشاشة**. المستخدم **ما يسوي شي**؛ النص ينعاد ترتيبه، والأعمدة تنطوي، والقوائم تظهر وتختفي، والصور تصغر.

يعتمد على **ثلاث تقنيات** بس:

1. **Fluid design**: **عكس fixed-width**. بدل عرض ثابت (مثلاً 960px) نستخدم **نسب مئوية** من عرض الـ viewport (100% = كامل، 50% = نص).
2. **Flexible images**: الصورة **تصغر كلها** مع الشاشة بدل ما تنقص (تنقص من أطرافها).
3. **CSS media queries**: **نفس الـ HTML** مع **CSS مختلف** حسب عرض الشاشة.

### 6.3.1 نقاط التحول · Breakpoints {#s6-3-1 src="B3P1:p11"}

لما تضيّق نافذة المتصفح، فيه **عروض معيّنة يتغيّر عندها الشكل**، هذي اسمها **breakpoints**. المصمم يختارها: يضيّق النافذة لين التصميم «ينكسر» ويحط breakpoint هناك.

::: ex
عند 960px زر «Go» ورابط «Contact Us» ما عادوا يبانون ← هنا نحط breakpoint ونستدعي style sheet ثاني.
:::

::: trap
«Fixed-width design is one of the main techniques of responsive design» ← **False** (×3). وفي الـ MCQ: الشي اللي **مو** من المبادئ الثلاثة = **Separate mobile site architecture**.
«Fluid design is for sites built basically for mobile users» ← **False**. الـ fluid يتكيّف مع كل الشاشات.
:::

::: def
Responsive web design relies on three techniques: fluid design (percentages instead of fixed pixels), flexible images, and CSS media queries (same HTML, different CSS by screen width). Breakpoints are the widths at which the layout changes.
:::

## 6.4 تطبيقات الويب و SPA {#s6-4 src="B3P1:p12-p20; Review:q50,q64" keys="ajax,spa"}

**Web app** = تطبيق داخل المتصفح يسوي شغل كان يحتاج برنامج مثبّت (إيميل، تقويم). **الميزة**: ما فيه تنزيل ولا تثبيت، يكفي رابط. **العيوب**: يحتاج اتصال دايم، وواجهته محدودة، وممكن يكون أبطأ.

- **AJAX** حل بعض العيوب: يرسل ويستقبل بيانات **في الخلفية بدون إعادة تحميل الصفحة**.
- **SPA (single-page application)**: التطبيق كله في صفحة وحدة. **JavaScript يجيب البيانات في الخلفية ويعدّل الـ DOM** عشان يعرض شاشة جديدة **بدون reload**. وتقدر تشتغل **offline** بالـ **AppCache** في HTML5.

### 6.4.1 تخلي الـ web app يحس native {#s6-4-1 src="B3P1:p18-p20"}

- **اختصار على الشاشة الرئيسية** يفتح التطبيق **ملء الشاشة** بدون أزرار المتصفح (عبر metadata في AndroidManifest.xml).
- **URL scheme**: رابط يفتح تطبيق مدمج.

::: ex
<a href="tel:1-408-555-5555">Call me</a> ← "tel" هو الـ URL scheme ويفتح تطبيق الاتصال.
:::

::: def
In a single-page application, JavaScript fetches data behind the scenes (AJAX) and manipulates the DOM to present a new view without a page reload.
:::

::: essay Review q58 | If mobile web designers choose to do nothing about the screen size issue, what are the pros and cons?
Pro: no extra work or cost for designers and developers. Con: mobile users must zoom and pan on the scaled-down site, so they may abandon it for a competitor with a better mobile experience.
:::

::: essay Review q60 | What does responsive web design mean?
A design that offers the best possible user experience regardless of device, screen size or resolution; it works equally well on desktop, tablet or mobile and mobile users do not need to do anything to use it.
:::
