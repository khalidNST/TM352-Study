---
num: 2
old: 3
slug: mobile
topic: mobile
label: MOBILE APPS
en: Mobile *Apps*
ar: تطبيقات الجوال: Native و Web و Hybrid
block: Block 3 · Part 2
---

## المقارنة بين الثلاثة · Native vs web vs hybrid {#m-compare old="s3-5" keys="task4" src="B3P2:p2-p13; FQA-Answers:p8"}

::: terms
- {#t-native} **Native app**: an app built for one platform (Android or iOS) and downloaded from an app store. It can use all of the phone's hardware.
  ع: التطبيق الأصلي: تطبيق ينبني لمنصة وحدة (Android أو iOS) وينزل من المتجر، ويقدر يستخدم كل هاردوير الجوال.
- {#t-webapp} **Web app**: an app that runs inside the web browser, built with HTML5, CSS3 and JavaScript. It works on any platform, but its hardware access is limited.
  ع: تطبيق الويب: يشتغل داخل المتصفح، ومبني بـ HTML5 و CSS3 و JavaScript. يشتغل على أي منصة، بس وصوله للهاردوير محدود.
- {#t-hybrid} **Hybrid app**: one HTML/CSS/JavaScript code base wrapped in a native container, so it can be installed on many platforms.
  ع: التطبيق الهجين: كود HTML و CSS و JavaScript واحد، ملفوف داخل حاوية native، فينزل على منصات كثيرة.
- {#t-plugin} **Cordova plug-in**: a small bridge that lets JavaScript in a hybrid app use a device feature such as the camera or GPS.
  ع: Cordova plug-in: جسر صغير يخلي الـ JavaScript في التطبيق الهجين يستخدم ميزة في الجهاز، مثل الكاميرا أو GPS.
- {#t-hardware} **Hardware capabilities**: phone features an app can use: GPS, camera, microphone, accelerometer, contacts, vibration.
  ع: إمكانيات الهاردوير: مزايا الجوال اللي يقدر التطبيق يستخدمها: GPS، والكاميرا، والمايك، ومقياس التسارع، وجهات الاتصال، والاهتزاز.
:::

هذا أهم موضوع في المادة من ناحية الدرجات: **Task 4** في كل ورقة عملي يسأل عنه، وتغيّر بس الزاوية.

- الـ [[t-native|Native app]] يستغل كل [[t-hardware|إمكانيات الجهاز]] بكفاءة، لكنه يحتاج مهارات متخصصة لكل منصة ووقت أطول.
- الـ [[t-webapp|Web app]] يشتغل في المتصفح على أي جهاز، ومهاراته أسهل، لكن وصوله للهاردوير محدود وأبطأ.
- الـ [[t-hybrid|Hybrid app]] حل وسط: كود ويب واحد لكل المنصات، ويوصل لبعض وظائف الجهاز عن طريق [[t-plugin|plug-ins]].

| | Native | Web | Hybrid |
|---|---|---|---|
| الهاردوير | كامل | محدود (عن طريق المتصفح) | بعضه (عن طريق plug-ins) |
| المهارات | متخصصة لكل منصة | أقل (HTML و CSS و JavaScript) | مهارات ويب تكفي |
| الأداء | الأعلى | أبطأ وأقل استجابة | المصادر ما تحدده |
| المنصات | منصة وحدة | أي متصفح | منصات كثيرة من كود واحد |

::: fix
Q: Model Task 4 answers: "a web app uses the device hardware partially through plug-ins".
A: Plug-ins belong to hybrid (Cordova) apps. A web app reaches the hardware only through the browser, so its access is limited.

إجابات Task 4 النموذجية خلطت بين النوعين. الـ [[t-plugin|plug-ins]] تبع الـ [[t-hybrid|Hybrid]] بس. الـ [[t-webapp|Web app]] ما عنده plug-ins، وكل وصوله للجهاز عن طريق المتصفح.
:::

بنك إجابات Task 4 بالزوايا الأربع موجود في الملف العملي (قسم Task 4).

## التطبيقات الأصلية · Native apps {#m-native old="s3-2,s3-1" keys="essay-native-web" src="B3P2:p2,p6-p7; Review:q41,q51,q53-54"}

::: terms
- {#t-appstore} **App store**: the place where native apps are downloaded, such as Apple App Store or Google Play.
  ع: المتجر: المكان اللي تنزل منه التطبيقات الأصلية، مثل App Store و Google Play.
- {#t-port} **Porting**: changing an app so it runs on another platform. For native apps this needs big changes.
  ع: النقل لمنصة ثانية (porting): تعدّل التطبيق عشان يشتغل على منصة ثانية، وفي التطبيق الأصلي هذا يحتاج تغييرات كبيرة.
- {#t-rating} **User ratings**: reviews in the app store. They give native apps a kind of quality control.
  ع: تقييمات المستخدمين: المراجعات في المتجر، وتعطي التطبيقات الأصلية نوع من رقابة الجودة.
:::

الـ [[t-native|Native app]] ينبني لمنصة ونظام تشغيل معيّن، وينزل من [[t-appstore|المتجر]]، وما يشتغل إلا على منصة متوافقة.

المميزات: أداء أعلى، واستغلال كامل للهاردوير، و«رقابة جودة» من [[t-rating|تقييمات المستخدمين]].
العيوب: ياخذ وقت في التطوير، و[[t-port|نقله لمنصة ثانية]] صعب، ويحتاج مهارات متخصصة لكل منصة.

::: q essay-native-web
- الـ Native: ينبني لمنصة وحدة، ينزل من المتجر ومعه تقييمات المستخدمين، كفاءته عالية ويستغل الهاردوير كامل، بس تطويره ونقله لمنصة ثانية ياخذ وقت ويحتاج مهارات متخصصة.
- الـ Web: يشتغل في المتصفح بـ HTML5 و CSS3 و JavaScript، على كل المنصات، ويحتاج مهارة أقل، بس أبطأ ووصوله للهاردوير محدود، ويكشف الكود للمستخدم.
:::

## تطبيقات الويب · Web apps {#m-web old="s3-3" src="B3P2:p3-p5,p8; Review:q49,q52,q55,q64-65; part1-examples:p2"}

::: terms
- {#t-html5} **HTML5, CSS3, JavaScript**: HTML5 builds the interface, CSS3 gives the look and feel, and JavaScript runs the business logic.
  ع: HTML5 و CSS3 و JavaScript: الـ HTML5 يبني الواجهة، والـ CSS3 يعطي الشكل، والـ JavaScript يشغّل منطق العمل.
- {#t-crossplatform} **Cross-platform**: works on any operating system that has a standard web browser.
  ع: متعدد المنصات: يشتغل على أي نظام تشغيل فيه متصفح ويب عادي.
- {#t-source} **Source-code exposure**: users can see a web app's code, which is a security issue.
  ع: كشف الكود: المستخدم يقدر يشوف كود تطبيق الويب، وهذي مشكلة أمنية.
- {#t-webworkers} **Web Workers**: one of the HTML5 features web apps can use (with Canvas and Video): client-side scripts that run in the background.
  ع: Web Workers: من مزايا HTML5 اللي يستخدمها تطبيق الويب (مع Canvas و Video): سكربتات على جهاز العميل تشتغل في الخلفية.
:::

الـ [[t-webapp|Web app]] يشتغل داخل المتصفح ويقلّد التطبيق المحلي. ينبني بـ [[t-html5|HTML5 و CSS3 و JavaScript]]، لكل واحد دور: الواجهة، والشكل، ومنطق العمل.

ميزته الكبيرة إنه [[t-crossplatform|يشتغل على كل الأنظمة]]، والمطوّر يحتاج خبرة أقل. عيوبه: أبطأ في التحميل وأقل استجابة، ووصوله للهاردوير محدود، و[[t-source|يكشف الكود]] للمستخدم، وغالباً يحتاج إنترنت دايم.

::: ex
أمثلة الكتاب: Gmail و Outlook و Google Maps.
:::

ومن مزايا HTML5 اللي يستخدمها تطبيق الويب: Canvas و Video و [[t-webworkers|Web Workers]]. جات صح/خطأ: «web workers سكربتات على جهاز العميل تشتغل في الخلفية»، والجواب صح.

## التطبيقات الهجينة · Hybrid apps {#m-hybrid old="s3-4" src="B3P2:p8-p14; Review:q7,q66-67"}

::: terms
- {#t-codebase} **Single code base**: one set of HTML, CSS and JavaScript files used for every platform.
  ع: كود واحد: نفس ملفات HTML و CSS و JavaScript لكل المنصات.
- {#t-framework} **Hybrid framework**: a software layer between the web code and the device. The most popular one is Apache Cordova.
  ع: إطار العمل الهجين: طبقة برمجية بين كود الويب والجهاز، وأشهرها Apache Cordova.
- {#t-deviceapi} **Device-specific API**: the native programming interface of one platform. Hybrid developers don't need to know it.
  ع: الـ API الخاص بالجهاز: واجهة البرمجة الأصلية لمنصة معيّنة، ومطوّر الهجين ما يحتاج يعرفها.
:::

الـ [[t-hybrid|Hybrid]] يخليك تنشر تطبيق على منصات كثيرة من [[t-codebase|كود واحد]]. مميزاته: ما تحتاج مهارات native، ومهارات الويب تكفي لنشر سريع، وما تحتاج تعرف [[t-deviceapi|الـ APIs الخاصة بكل جهاز]]. وكل هذا يشتغل عبر [[t-framework|framework]]، وأشهرها Apache Cordova.

### كيف يشتغل Cordova · How Cordova works {#m-cordova old="s3-4-1" src="B3P2:p10-p14; Review:q3,q45,q68; 3in1:p2; part1-examples:p2"}

::: terms
- {#t-webview} **Web view container**: a browser window inside a native app, without the normal browser menus. Cordova runs the app's HTML, CSS and JavaScript in it.
  ع: حاوية الـ web view: نافذة متصفح داخل التطبيق الأصلي بدون قوائم المتصفح العادية، و Cordova يشغّل فيها HTML و CSS و JavaScript حق التطبيق.
- {#t-jsapi} **Cordova JavaScript API**: has two parts: a JavaScript library the app calls, and a library that turns the call into the right native API call.
  ع: الـ JavaScript API حق Cordova: جزئين: مكتبة JavaScript يستدعيها التطبيق، ومكتبة تحوّل الاستدعاء للـ API الأصلي المناسب.
- {#t-getpicture} **navigator.camera.getPicture()**: the same JavaScript call on every platform; Cordova turns it into the native camera call.
  ع: `navigator.camera.getPicture()`: نفس سطر JavaScript على كل المنصات، و Cordova يحوّله لأمر الكاميرا الأصلي في كل جهاز.
:::

Cordova يغلّف كود الويب داخل [[t-webview|web view]]. لما الكود يبي شي من الجهاز يستخدم [[t-jsapi|JavaScript API]] حق Cordova. نصّه الأول مكتبة JavaScript، ونصّه الثاني يترجم الطلب لاستدعاء native.

الـ [[t-plugin|plug-in]] وسيط بين JavaScript والـ native: Java لأندرويد و Objective-C لـ iOS. يعني **أنت تكتب JavaScript بس**، والـ plug-in هو اللي يتعامل مع Objective-C.

::: fig cordova
:::

::: ex
مثال الكتاب: [[t-getpicture|getPicture]] نفس السطر على كل المنصات.
Plug-ins من الكتاب: battery status، camera، contacts، accelerometer، compass، geolocation، vibration.
:::

::: trick
Q: Cordova enables developers to access native mobile APIs using Objective-C.
A: False. Cordova uses JavaScript APIs and plug-ins; the plug-in translates the call into Objective-C or Java.

هذا أكثر سؤال صح/خطأ تكرر في المادة كلها. الكلمة اللي تكشفه «using Objective-C»: المطوّر في Cordova يكتب JavaScript، والـ [[t-plugin|plug-in]] هو اللي يحوّل.

وجا بصيغة ثالثة: «Cordova plug-in enables developers to control device's hardware using native APIs»، ومفتاح الإجابة حطها خطأ لنفس السبب: المطوّر يستخدم [[t-jsapi|JavaScript API]]، مو الـ native APIs مباشرة. وفي سؤال اختيار: «Cordova applications use ... for business logic» والجواب **javascript**.
:::

### Node.js {#m-node old="s3-4-2" src="B3P2:p15-p16; Review:q46"}

::: terms
- {#t-node} **Node.js**: a server-side JavaScript engine. It runs JavaScript outside the web browser.
  ع: `Node.js`: محرك JavaScript على السيرفر، يشغّل JavaScript برّا المتصفح.
- {#t-npm} **npm**: the command-line tool that comes with Node.js and installs other tools, including Cordova.
  ع: npm: أداة سطر أوامر تجي مع Node.js وتثبّت فيها أدوات ثانية، ومنها Cordova.
:::

عشان تثبّت Cordova لازم أول [[t-node|Node.js]]، ومعه [[t-npm|npm]] اللي تثبّت فيه Cordova.

::: trick
Q: Node.js allows JavaScript to execute in the web browser.
A: False. Node.js runs JavaScript outside the browser (on the server).

الصيغتين جوا في الاختبارات: «بدون متصفح» صح، و«داخل المتصفح» خطأ. تذكّر إن [[t-node|Node.js]] على السيرفر.
:::

::: essay Review q7, q67 @m-hybrid | List the main advantages of hybrid apps.
A: No need for native developer skills; existing web skills allow quick deployment to many platforms; one code base for all platforms; no need to know device-specific APIs; enabled by a framework such as Apache Cordova.

اكتب أربع نقاط: مهارات ويب، كود واحد، بدون APIs خاصة، و framework مثل Cordova.
:::

::: essay Review q68 fig=cordova @m-cordova | If we chose Cordova for a hybrid app, how is the interaction between the web view and device functionality achieved?
A: Through JavaScript APIs provided by Apache Cordova. Each API has two parts: a JavaScript library that lets code in the web view request device tasks, and a library that translates the request into the right native API call.

الجواب هو جزئين الـ API بالضبط: مكتبة JavaScript تطلب، ومكتبة تترجم لاستدعاء native.
:::

::: essay Review q45 @m-cordova | List at least five Cordova plug-ins for device functions.
A: Battery status, camera, contacts, accelerometer, geolocation (also compass, file system, media, vibration).

اختر أي خمسة من قائمة الكتاب.
:::

::: essay Review q48 @m-web | For Cordova apps, what technology do we use to design the presentation and implement business logic?
A: HTML5 and CSS for the presentation, and JavaScript for the business logic.

نفس أدوار تطبيق الويب: الواجهة والشكل بـ HTML و CSS، والمنطق بـ JavaScript.
:::
