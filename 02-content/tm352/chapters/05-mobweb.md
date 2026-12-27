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

## ثلاث استراتيجيات لحجم الشاشة · Screen-size strategies {#mw-strategies old="s6-2,s6-2-1" keys="essay-screen-size" src="B3P1:p3-p6; Review:q40,q57-59,q69; Fall2025-26-KSA; part2-examples:p4; part1-examples:p1"}

::: terms
- {#t-donothing} **Do nothing**: keep the desktop site. No extra work or cost, but mobile users must zoom and may leave.
  ع: ما تسوي شي: تخلي موقع الكمبيوتر مثل ما هو. ما فيه شغل ولا تكلفة زيادة، بس مستخدم الجوال لازم يكبّر الصفحة، وممكن يطلع.
- {#t-separate} **Separate mobile site**: a second site for phones; mobile visitors are redirected to it.
  ع: موقع منفصل للجوال: موقع ثاني للجوالات، وزوار الجوال يتحوّلون له.
- {#t-onesite} **One site for all devices**: a single site that adapts to every screen. This is responsive design, the recommended way.
  ع: موقع واحد لكل الأجهزة: موقع واحد يتكيّف مع كل شاشة. هذا هو التصميم المتجاوب، والطريقة المُوصى بها.
- {#t-sniffing} **Browser sniffing**: reading the user agent string sent with each request to detect a mobile browser and redirect it.
  ع: Browser sniffing: قراءة الـ user agent string اللي ينرسل مع كل طلب، عشان نكشف متصفح الجوال ونحوّله.
- {#t-useragent} **User agent string**: text the browser sends with every page request, saying which browser and platform it is.
  ع: الـ user agent string: نص يرسله المتصفح مع كل طلب صفحة، يقول أي متصفح وأي منصة.
- {#t-audience} **Know your audience**: as a website designer it is crucial to know your audience, because a growing part of it is likely to use a mobile device.
  ع: اعرف جمهورك: كمصمم مواقع لازم تعرف جمهورك، لأن جزء كبير ومتزايد منه غالباً يستخدم الجوال.
:::

ثلاث طرق: [[t-donothing|ما تسوي شي]] (بدون تكلفة بس المستخدم ممكن يطلع)، أو [[t-separate|موقع منفصل للجوال]]، أو [[t-onesite|موقع واحد لكل الأجهزة]] وهو المُوصى به.

الموقع المنفصل يحتاج يكشف الجوال، وهذا اسمه [[t-sniffing|browser sniffing]]: يقرأ [[t-useragent|الـ user agent string]] ويحوّل الزائر.

والسبب اللي يخلي المصمم يفكر بهذا كله: لازم [[t-audience|يعرف جمهوره]]، وجزء كبير منه على الجوال. هذي الجملة جت صح/خطأ وجوابها صح.

::: q essay-screen-size
- ما تسوي شي: تخلي موقع الكمبيوتر، بدون تكلفة، بس مستخدم الجوال يتعب ويطلع.
- موقع منفصل للجوال، وزوار الجوال يتحوّلون له.
- موقع واحد يتكيّف مع كل الأجهزة، وهو التصميم المتجاوب والمُوصى به.
:::

## التصميم المتجاوب · Responsive web design {#mw-rwd old="s6-3,s6-3-1" keys="essay-rwd-techniques" src="B3P1:p6-p11; Review:q43,q60-63; 3in1:p5; part2-examples:p2; part1-examples:p1"}

::: terms
- {#t-rwd} **Responsive web design**: one design that gives the best experience on any device, screen size or resolution; the user does nothing.
  ع: التصميم المتجاوب: تصميم واحد يعطي أفضل تجربة على أي جهاز أو حجم شاشة أو دقة، والمستخدم ما يسوي شي.
- {#t-fluid} **Fluid design**: the opposite of fixed-width; widths are percentages of the viewport instead of pixels.
  ع: Fluid design: عكس التصميم بعرض ثابت، فالعروض نسب مئوية من الشاشة بدل البكسل.
- {#t-flexible} **Flexible images**: the whole image shrinks with the screen instead of being cropped.
  ع: الصور المرنة: الصورة كلها تصغر مع الشاشة بدل ما تنقص أطرافها.
- {#t-mq} **CSS media queries**: the same HTML with different CSS depending on screen width.
  ع: CSS media queries: نفس الـ HTML، بس CSS مختلف حسب عرض الشاشة.
- {#t-breakpoint} **Breakpoints**: the widths at which the layout changes when you narrow the browser window.
  ع: الـ breakpoints: العروض اللي يتغيّر عندها شكل الصفحة لما تضيّق نافذة المتصفح.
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

::: fix
Q: In a responsive website when narrowing your browser window, there are certain widths at which the display contents change; these widths are called media queries.
A: False. These widths are called breakpoints. Media queries are the CSS rules used at those widths.

مفتاح إجابة الورقة حطها صح، بس نموذج إجابة الجزء الثاني في نفس الملف يقول «these widths are called breakpoints». الاسم الصحيح [[t-breakpoint|breakpoints]]، و[[t-mq|media queries]] هي الأداة.
:::

::: q essay-rwd-techniques
- Fluid design: العروض بالنسب المئوية، مو بالبكسل.
- Flexible images: الصورة كلها تصغر مع الشاشة بدل ما تنقص.
- CSS media queries: نفس الـ HTML بس CSS مختلف حسب عرض الشاشة، والعروض اللي يتغيّر عندها الشكل اسمها breakpoints.
- لو السؤال «List» الأسماء تكفي، ولو «Describe» اكتب جملة لكل وحدة.
:::

## البداية: WAP 2.0 · The first mobile web {#mw-wap old="s6-1" src="B3P1:p2; Review:q56"}

::: terms
- {#t-wap} **WAP 2.0**: the mobile web standard from about 2002, for small, low-resolution phone screens.
  ع: `WAP 2.0`: معيار ويب الجوال من حوالي سنة 2002، لشاشات صغيرة ودقة منخفضة.
- {#t-wml} **WML (Wireless Markup Language)**: the markup language used to build mobile web pages at that time.
  ع: WML: لغة الوسوم اللي كانت تنبني فيها صفحات ويب الجوال وقتها.
:::

أول ويب للجوال كان [[t-wap|WAP 2.0]] تقريباً سنة 2002، لشاشات صغيرة ودقة منخفضة، والصفحات تنكتب بـ [[t-wml|WML]].

::: ex
أول جوال بمتصفح WAP: نوكيا 7110 سنة 1999، بدون شاشة لمس وبشاشة رمادية.
:::

## تطبيقات الويب و SPA · Web apps & SPA {#mw-spa old="s6-4,s6-4-1" src="B3P1:p12-p20; Review:q50,q64; part1-examples:p1-p2"}

::: terms
- {#t-ajax} **AJAX**: sends and receives data between client and server in the background, without reloading the page.
  ع: AJAX: يرسل ويستقبل البيانات بين العميل والسيرفر في الخلفية، بدون ما تنعاد تحميل الصفحة.
- {#t-spa} **Single-page application (SPA)**: the whole app lives in one page; JavaScript fetches data and changes the DOM to show a new view without a reload.
  ع: تطبيق الصفحة الواحدة (SPA): التطبيق كله في صفحة وحدة. الـ JavaScript يجيب البيانات ويغيّر الـ DOM ويعرض شاشة جديدة بدون إعادة تحميل.
- {#t-appcache} **AppCache**: an HTML5 feature that stores the app's files so it can work offline.
  ع: AppCache: ميزة في HTML5 تخزّن ملفات التطبيق عشان يشتغل بدون إنترنت.
- {#t-urlscheme} **URL scheme**: the prefix before the colon in a link (like tel:) that opens a built-in app.
  ع: الـ URL scheme: البادئة قبل النقطتين في الرابط (مثل tel:)، وتفتح تطبيق مدمج في الجوال.
- {#t-pages-apps} **Web pages vs web apps**: web pages offer information; web apps focus on interaction and let the user 'get things done' (Gmail: check and send email).
  ع: صفحات الويب وتطبيقات الويب: الصفحة تعطي معلومة، والتطبيق يركّز على التفاعل ويخليك «تنجز شي» (مثل Gmail: تشيّك وترسل إيميل).
- {#t-dom} **DOM (Document Object Model)**: the page as objects; the document object lets JavaScript change the page.
  ع: الـ DOM: الصفحة على شكل كائنات، والـ document object يخلي الـ JavaScript يغيّر الصفحة.
- {#t-alert} **alert()**: a JavaScript method that shows a message in a dialog box (from an exam key).
  ع: `alert()`: دالة JavaScript تعرض رسالة في مربع حوار. المعلومة من مفتاح إجابة.
:::

[[t-ajax|AJAX]] حل جزء من عيوب تطبيقات الويب، لأنه يجيب البيانات في الخلفية. وبعدها جا [[t-spa|SPA]]: صفحة وحدة، و JavaScript يغيّر المحتوى بدون إعادة تحميل، وتقدر تشتغل بدون إنترنت عن طريق [[t-appcache|AppCache]].

وعشان تطبيق الويب يحس كأنه native: اختصار على الشاشة يفتحه بملء الشاشة، و[[t-urlscheme|URL scheme]] يفتح تطبيق الاتصال مثلاً.

والفرق بين [[t-pages-apps|الصفحة والتطبيق]]: الصفحة تعطيك معلومة، والتطبيق يخليك تنجز شي. وكل هذا يمشي لأن الـ JavaScript يعدّل الصفحة عن طريق [[t-dom|الـ DOM]]. وجا صح/خطأ عن [[t-alert|alert()]]: يطلّع رسالة في مربع حوار، وجوابه صح.

### هرم الـ DOM · The DOM hierarchy {#mw-dom src="MCQ:p9-p10"}

::: terms
- {#t-domtree} **DOM hierarchy**: the objects of a page are organised like a tree.
  ع: هرم الـ DOM: كائنات الصفحة مرتبة فوق بعض مثل الشجرة.
- {#t-window} **window object**: the top of the DOM hierarchy; it contains all the others, including document.
  ع: الـ window object: أعلى كائن في الهرم، وفيه كل الباقي ومنهم document.
- {#t-navigator} **navigator object**: holds information about the browser in use.
  ع: الـ navigator object: فيه معلومات المتصفح المستخدم.
- {#t-byid} **getElementById()**: finds one element by its id. "Element" has no s, because an id belongs to one element.
  ع: `getElementById()`: يلقى عنصر واحد عن طريق الـ id حقه. كلمة Element بدون s لأن الـ id لعنصر واحد.
:::

[[t-domtree|الترتيب هرمي]]، وفوقه [[t-window|window]] مو document. وهذا الفخ جا مرتين. و[[t-navigator|navigator]] يعرّفك بالمتصفح، و[[t-byid|getElementById()]] يوصلك لعنصر بالـ id. هالمعلومات من ملف الـ MCQ ومفتاح إجابته.

::: essay Review q58 @mw-strategies | If mobile web designers choose to do nothing about the screen size issue, what are the pros and cons?
A: Pro: no extra work or cost for designers and developers. Con: mobile users must zoom and pan on the scaled-down site, so they may leave for a competitor with a better mobile experience.

ميزة وحدة (بدون تكلفة) وعيب واحد (المستخدم يطلع).
:::

::: essay Review q60 @mw-rwd | What does responsive web design mean?
A: A design that offers the best possible user experience regardless of device, screen size or resolution; it works equally well on desktop, tablet or mobile, and mobile users do not need to do anything.

ركّز على «بغض النظر عن الجهاز» و«المستخدم ما يسوي شي».
:::
