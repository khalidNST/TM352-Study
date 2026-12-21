---
num: 3
slug: mobile
topic: mobile
label: MOBILE APPS
en: Mobile *Apps*
ar: تطبيقات الجوال: Native و Web و Hybrid
block: Block 3 · Part 2
---

## 3.1 نوعين أساسيين · Native vs web {#s3-1 src="B3P2:p2-p3" keys="native-hardware"}

تطبيقات الجوال تنقسم عادةً إلى **native** أو **web-based**. والـ **hybrid** حل وسط بينهم (القسم 3.4).

هذا الموضوع **أهم شي في الاختبار من ناحية الدرجات**: كل Part III فيها **Task 4** عنه، وجا كمان في Part II وفي T/F/MCQ.

## 3.2 التطبيقات الأصلية · Native apps {#s3-2 src="B3P2:p2,p6-p7; Review:q41,q51,q53-54; FQA-Answers:p5" keys="essay-native-web"}

**Native app** مبني لـ **منصة ونظام تشغيل معيّن** (Android أو iOS…)، وينزل من المتاجر مثل App Store و Google Play، ويشتغل بس على منصة متوافقة.

المميزات:
- يشتغل **بكفاءة أعلى** مع نظام التشغيل.
- **يستغل الهاردوير كامل**: GPS والمايكروفون والـ accelerometer.
- **رقابة جودة** من تقييمات المستخدمين، وتوزيع سهل عبر المتاجر.

العيوب:
- **ياخذ وقت** في التطوير، و**صعب ينقل (port)** لمنصة ثانية؛ يحتاج تعديلات كبيرة.
- المطوّر يحتاج **مهارات تقنية متخصصة** لكل منصة.

::: def
Native apps are built for and deployed to a particular platform and OS, downloaded from app stores, work more efficiently and make full use of the device hardware (GPS, microphone, accelerometer); they are time-consuming to develop and port and need specialised skills.
:::

## 3.3 تطبيقات الويب · Web apps {#s3-3 src="B3P2:p3-p5; Review:q49,q52,q55,q64-65; FQA-Answers:p5" keys=""}

**Web app** يشتغل **داخل المتصفح** ويحاكي التطبيق المحلي. مبني بـ **HTML5** (الواجهة) و**CSS3** (الشكل) و**JavaScript** (منطق العمل).

المميزات:
- **Cross-platform**: يشتغل على أي نظام فيه متصفح عادي.
- المطوّر يحتاج **مهارة وخبرة أقل**.

العيوب:
- **أقل كفاءة**: أبطأ في التحميل وأقل استجابة من الـ native.
- **وصول محدود للهاردوير**.
- **مشاكل أمان**: يكشف الـ source code للمستخدم، والاتصال بسيرفر بعيد ممكن يضر الأمان.
- غالباً يحتاج **اتصال إنترنت** دائم.

::: ex
أمثلة: Gmail و Outlook و Google Maps.
:::

::: def
Web apps run inside a web browser using HTML5, CSS3 and JavaScript; they are cross-platform and need less skill, but are slower, less responsive, have limited hardware access and reveal their source code.
:::

## 3.4 التطبيقات الهجينة · Hybrid apps & Cordova {#s3-4 src="B3P2:p8-p14; Review:q3,q7,q45,q48,q66-68" keys="cordova-objc"}

**Hybrid** يخليك **تنشر كود native لمنصات كثيرة من code base واحد** مكتوب بـ HTML و CSS و JavaScript.

المميزات:
- **ما تحتاج مهارات native**؛ مهارات الويب تكفي عشان تنشر بسرعة على منصات كثيرة.
- **ما تحتاج تعرف الـ APIs** الخاصة بكل جهاز.
- يشتغل عبر **framework** يكون طبقة بين تقنية المتصفح وإمكانيات الجهاز. أشهرها: **Apache Cordova** (مفتوح المصدر).

### 3.4.1 كيف يشتغل Cordova {#s3-4-1 src="B3P2:p10-p13"}

Cordova **يغلّف** الـ HTML/CSS/JS داخل **native web view container**: نافذة متصفح خاصة داخل تطبيق native، بدون أزرار المتصفح وقوائمه.

التواصل بين الـ web view والجهاز يصير عبر **JavaScript APIs** من Cordova. كل API فيه جزئين:
1. **مكتبة JavaScript** تخلي الكود داخل الـ web view يطلب مهام من الجهاز.
2. **مكتبة دوال** تترجم الطلب إلى **استدعاء native API** المناسب.

::: ex
navigator.camera.getPicture(successCallBack, errorCallBack);
نفس السطر على كل المنصات، والـ wrapper حق Cordova يحوّله لاستدعاء native.
:::

الـ **plug-in** وسيط JavaScript بين أحداث المتصفح والـ native APIs (**Java** لأندرويد و **Objective-C** لـ iOS). يعني **أنت تكتب JavaScript**، والـ plug-in هو اللي يتعامل مع Objective-C.

::: ex
Plug-ins: battery status، camera، contacts، accelerometer، compass، file system، geolocation، globalisation، media، network information، vibration…
:::

::: trap
«Cordova enables developers to access native mobile APIs using Objective-C» ← **False**. هذا أكثر سؤال T/F تكرر في الكورس كله (×5).
:::

::: def
Hybrid apps deploy native code to multiple platforms from a single HTML/CSS/JavaScript code base. Cordova wraps the web app in a native web view and gives access to device features through JavaScript APIs and plug-ins, not Objective-C.
:::

### 3.4.2 Node.js {#s3-4-2 src="B3P2:p15-p16; Review:q46" keys="nodejs"}

عشان تثبّت Cordova لازم أول تثبّت **Node.js**. هو **محرّك JavaScript على السيرفر**: يشغّل JavaScript **برّا المتصفح**. ومعه **npm** اللي تثبّت فيه Cordova.

::: trap
«Node.js allows JavaScript to execute **in** the web browser» ← **False**. «…without the need of a web browser» ← **True**.
:::

## 3.5 جدول المقارنة · Comparison {#s3-5 src="B3P2:p3-p9; Review:q53-55,q67"}

| | Native | Web | Hybrid |
|---|---|---|---|
| Hardware | استغلال كامل | محدود (عبر المتصفح) | بعض الوظائف عبر **Cordova plug-ins** |
| المهارات | متخصصة لكل منصة | أقل (HTML/CSS/JS) | مهارات ويب، بدون native |
| الأداء | الأعلى | أبطأ وأقل استجابة | (المصادر ما تحدده) |
| المنصات | منصة وحدة | أي متصفح | منصات كثيرة من كود واحد |
| التوزيع | المتاجر | رابط URL | تطبيق native (web view) |

::: fix
إجابات Task 4 النموذجية تقول إن الـ **web app** يستخدم الهاردوير «through plug-ins». الـ plug-ins (Cordova) تبع **الـ hybrid**. الـ web app يوصل عبر **APIs المتصفح** ووصوله **محدود**.
:::

بنك إجابات **Task 4** كامل (بالزوايا الأربع) موجود في الفصل العملي (القسم 7.5).

::: essay Review q7, q67 | List the main advantages of hybrid apps.
No need for native developer skills; existing web skills enable quick and easy deployment to multiple mobile platforms; one code base for many platforms; no need to know device-specific APIs; enabled by a framework such as Apache Cordova.
:::

::: essay Review q68 | If we chose Cordova for a hybrid app, how is the interaction between the web view and device functionality achieved?
Through JavaScript APIs provided by Apache Cordova. Each API has two parts: a JavaScript library that lets code in the web view request tasks on the mobile platform, and a library of functions that translates the request into the appropriate native API call.
:::

::: essay Review q45 | List at least five Cordova plug-ins for device functions.
Battery status, camera, contacts, accelerometer, geolocation (also compass, file system, media, vibration).
:::

::: essay Review q48 | For Cordova apps, what technology do we use to design the presentation and implement business logic?
HTML5/CSS for the presentation and JavaScript for the business logic.
:::
