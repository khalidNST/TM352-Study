---
num: 5
old: 6
slug: mobweb
topic: mobweb
label: MOBILE WEB
en: Mobile *Web*
ar: الويب على الجوال والتصميم المتجاوب
block: Block 3 · Part 1
---

## البداية: WAP 2.0 · The first mobile web {#mw-wap old="s6-1" src="B3P1:p2; Review:q56"}

::: terms
- {#t-wap} **WAP 2.0**: the mobile web standard from about 2002, for small, low-resolution phone screens.
- {#t-wml} **WML (Wireless Markup Language)**: the markup language used to build mobile web pages at that time.
:::

أول ويب للجوال كان [[t-wap|WAP 2.0]] تقريباً سنة 2002، لشاشات صغيرة ودقة منخفضة، والصفحات تنكتب بـ [[t-wml|WML]].

::: ex
أول جوال بمتصفح WAP: نوكيا 7110 سنة 1999، بدون شاشة لمس وبشاشة رمادية.
:::

## ثلاث استراتيجيات لحجم الشاشة · Screen-size strategies {#mw-strategies old="s6-2,s6-2-1" src="B3P1:p3-p6; Review:q40,q57-59,q69"}

::: terms
- {#t-donothing} **Do nothing**: keep the desktop site. No extra work or cost, but mobile users must zoom and may leave.
- {#t-separate} **Separate mobile site**: a second site for phones; mobile visitors are redirected to it.
- {#t-onesite} **One site for all devices**: a single site that adapts to every screen. This is responsive design, the recommended way.
- {#t-sniffing} **Browser sniffing**: reading the user agent string sent with each request to detect a mobile browser and redirect it.
- {#t-useragent} **User agent string**: text the browser sends with every page request, saying which browser and platform it is.
:::

ثلاث طرق: [[t-donothing|ما تسوي شي]] (بدون تكلفة بس المستخدم ممكن يطلع)، أو [[t-separate|موقع منفصل للجوال]]، أو [[t-onesite|موقع واحد لكل الأجهزة]] وهو المُوصى به.

الموقع المنفصل يحتاج يكشف الجوال، وهذا اسمه [[t-sniffing|browser sniffing]]: يقرأ [[t-useragent|الـ user agent string]] ويحوّل الزائر.

## التصميم المتجاوب · Responsive web design {#mw-rwd old="s6-3,s6-3-1" src="B3P1:p6-p11; Review:q43,q60-63"}

::: terms
- {#t-rwd} **Responsive web design**: one design that gives the best experience on any device, screen size or resolution; the user does nothing.
- {#t-fluid} **Fluid design**: the opposite of fixed-width; widths are percentages of the viewport instead of pixels.
- {#t-flexible} **Flexible images**: the whole image shrinks with the screen instead of being cropped.
- {#t-mq} **CSS media queries**: the same HTML with different CSS depending on screen width.
- {#t-breakpoint} **Breakpoints**: the widths at which the layout changes when you narrow the browser window.
:::

الـ [[t-rwd|Responsive design]] يعتمد على ثلاث تقنيات بس: [[t-fluid|Fluid design]] بالنسب المئوية، و[[t-flexible|صور مرنة]] تصغر كلها، و[[t-mq|Media queries]] تغيّر الـ CSS حسب العرض. و[[t-breakpoint|الـ breakpoints]] هي العروض اللي يتغيّر عندها الشكل، والمصمم يحطها لما التصميم «ينكسر».

::: ex
عند عرض 960 بكسل زر «Go» ورابط «Contact Us» ما عادوا يبانون، فهنا نحط breakpoint ونستدعي style sheet ثاني.
:::

::: trick
Q: Fixed-width design is one of the main techniques used in responsive web design.
A: False. Responsive design uses fluid design, flexible images and CSS media queries.

الـ fixed-width عكس الـ [[t-fluid|fluid]]. وفي سؤال الاختيار: الشي اللي **مو** من المبادئ الثلاثة هو الموقع المنفصل للجوال. وفيه فخ ثالث: «الـ fluid مخصص لمواقع الجوال» خطأ، لأنه يتكيّف مع كل الشاشات.
:::

## تطبيقات الويب و SPA · Web apps & SPA {#mw-spa old="s6-4,s6-4-1" src="B3P1:p12-p20; Review:q50,q64"}

::: terms
- {#t-ajax} **AJAX**: sends and receives data between client and server in the background, without reloading the page.
- {#t-spa} **Single-page application (SPA)**: the whole app lives in one page; JavaScript fetches data and changes the DOM to show a new view without a reload.
- {#t-appcache} **AppCache**: an HTML5 feature that stores the app's files so it can work offline.
- {#t-urlscheme} **URL scheme**: the prefix before the colon in a link (like tel:) that opens a built-in app.
:::

[[t-ajax|AJAX]] حل جزء من عيوب تطبيقات الويب، لأنه يجيب البيانات في الخلفية. وبعدها جا [[t-spa|SPA]]: صفحة وحدة، و JavaScript يغيّر المحتوى بدون إعادة تحميل، وتقدر تشتغل بدون إنترنت عن طريق [[t-appcache|AppCache]].

وعشان تطبيق الويب يحس كأنه native: اختصار على الشاشة يفتحه بملء الشاشة، و[[t-urlscheme|URL scheme]] يفتح تطبيق الاتصال مثلاً.

::: essay Review q58 @mw-strategies | If mobile web designers choose to do nothing about the screen size issue, what are the pros and cons?
A: Pro: no extra work or cost for designers and developers. Con: mobile users must zoom and pan on the scaled-down site, so they may leave for a competitor with a better mobile experience.

ميزة وحدة (بدون تكلفة) وعيب واحد (المستخدم يطلع).
:::

::: essay Review q60 @mw-rwd | What does responsive web design mean?
A: A design that offers the best possible user experience regardless of device, screen size or resolution; it works equally well on desktop, tablet or mobile, and mobile users do not need to do anything.

ركّز على «بغض النظر عن الجهاز» و«المستخدم ما يسوي شي».
:::
