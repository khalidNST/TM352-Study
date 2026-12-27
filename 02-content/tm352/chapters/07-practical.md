---
num: 7
old: 7
slug: practical
topic: practical
label: PRACTICAL
en: Part *III*
ar: العملي: سيناريو RESTful و JSON→XML و SOAP
block: Part III · 50 marks
practical: true
---

## كيف تنبني أسئلة الفاينل · How final questions are built {#p-build src="All past finals and mocks (see 02-content/CUES.md)"}

::: terms
- {#t-cue} **Exam cue**: a phrase that keeps coming back in past finals and tells you what is expected: which code to write, which definition to give, or which True/False answer is right.
  ع: إشارة السؤال: جملة تتكرر في الفاينلات وتقول لك وش المتوقع: أي كود تكتب، أو أي تعريف تعطي، أو وش الجواب الصح في صح/خطأ.
- {#t-trig} **Trigger words**: the few words inside a cue that decide the answer. They are underlined on this site.
  ع: كلمات الإشارة: الكلمات القليلة داخل الإشارة اللي تحدد الجواب، وعليها خط تحت في الموقع.
- {#t-angle} **Angle**: the word after "regarding" in Task 4. It names the only point of view the marker wants.
  ع: الزاوية: الكلمة اللي بعد «regarding» في Task 4، وهي وجهة النظر الوحيدة اللي يبيها المصحح.
:::

أسئلة الفاينل تتكرر بنفس الجمل تقريباً. كل [[t-cue|إشارة]] جملة من اختبار حقيقي، وتحتها اللي المصحح يبيه بالضبط. ركّز على [[t-trig|الكلمات المسطّرة]]: هي اللي تحدد الجواب.

الإشارات موزعة داخل الشرح نفسه، كل وحدة تحت المفهوم اللي تشير له، ومجمعة كلها في الفهرس آخر هذا القسم. الرقم جنب كل إشارة = كم مرة جت في الاختبارات، واضغطه تشوف وين.

### هيكل سيناريو الجزء الثالث · The Part III skeleton {#p-build-skeleton src="TM352_-_Final_-_Questions.pdf:p7; TM352_-_Final_-_Answers.pdf:p6-p8"}

هذا سيناريو TravelFare من الاختبار، جملة جملة. كل جملة في الورقة تطلع منها سطر كود أو جزء من الجواب. نفس الهيكل في كل أوراق العملي، بس تتغير الأسماء.

::: say
Q: One such application, TravelFare, uses web services to calculate the total fare based on the selected transportation type and travel distance.
A: The story. It names the service (`@Path("/calculateFare")`) and tells you what Task 4 hardware fits (GPS for the distance).
القصة نفسها ما فيها كود، بس منها تاخذ اسم الخدمة، ومنها تعرف وش الجهاز اللي يناسب في [[t-task4|Task 4]].
:::

::: say
Q: The fare rates for different transportation modes are stored in a JSON file named FareRates.json.
A: `Json.createReader(new FileReader("FareRates.json"))` + `reader.close()` + `throws FileNotFoundException`
«stored in a JSON file named» = تقرأ ملف. اسم الملف ينكتب حرفياً، و[[t-c-throws|throws]] لازم لأنك تفتح ملف.
:::

::: say
Q: { "FareRates": [ { "type": "BUS", "rate": "0.50" }, … ] }
A: `reader.readObject()` then `getJsonArray("FareRates")`; `"0.50"` is in quotes, so `Double.parseDouble(mode.getString("rate"))`
القالب يحدد طريقة القراءة: اسم قبل المصفوفة = [[t-readobject|readObject]]. والرقم بين تنصيص = نص لازم تحوله ([[t-c-parsedouble|parseDouble]]).
:::

::: say
Q: totalFare = distance × rate        (equation – 1)
A: `double totalFare = Double.parseDouble(distance) * rate;`
المعادلة تنكتب زي ما هي، بنفس الأسماء. أي قيمة جاية من الفورم نص، فتحولها قبل الضرب.
:::

::: say
Q: Write a web service that accepts the distance and transportation type and returns the totalFare in HTML format.
A: `@FormParam("distance") String distance, @FormParam("type") String type` + `@Produces(MediaType.TEXT_HTML)` + `return "<p>Total fare: " + totalFare + "</p>";`
هذي أهم جملة: اللي بعد «accepts» هي البارامترات، واللي بعد «returns» هو الـ return، و«HTML» تعني [[t-produces|@Produces(TEXT_HTML)]].
:::

::: say
Q: Implement the service as a RESTful web service with the required annotations.
A: `@POST` + `@Path` + `@Consumes(MediaType.APPLICATION_FORM_URLENCODED)` + `@Produces(MediaType.TEXT_HTML)`
«required annotations» = الأربع فوق الميثود. نسيان وحدة منها يخصم درجات.
:::

::: say
Q: The file contains an array of transportation modes, where each element contains the transportation type and its rate.
A: `for (int i = 0; i < rates.size(); i++)` → `getJsonObject(i)` → `getString("type").equals(type)` → take `rate` → `break`
«each element contains A and B» = تلف، تقارن بـ A، وتاخذ B.
:::

::: say
Q: Design an HTML page and write the HTML code required to consume (call) the web service and display the calculated fare to the user.
A: `<form action="./calculateFare" method="post">` + `<input name="distance">` + `<select name="type">` + submit
الـ action نفس الـ @Path، والـ method هو post، وكل name نفس اسم الـ @FormParam. «selects a transportation type» تعني select.
:::

::: say
Q: Specify the parameter type you have used in your implementation and the HTTP method used to call the service.
A: Form parameters (`@FormParam`). POST.
سطرين بس، ولازم يطابقون كودك.
:::

::: say
Q: compare the development of the application as web, native, or hybrid application regarding the use of mobile hardware capabilities. Suggest the hardware capabilities that could be used for this application.
A: Native: full use. Web: limited. Hybrid: some, through Cordova plug-ins. Suggested: GPS to find the location and the distance.
الكلمة بعد «regarding» هي [[t-angle|الزاوية]]. جاوب الثلاثة منها بس، وبعدها جهاز مرتبط بالقصة.
:::

### قواعد القرار · Decision rules {#p-build-rules src="Model answers of all Part III papers"}

::: terms
- {#t-rule-method} **POST or GET**: default to POST with @FormParam (every form-based model answer uses it). Use GET only when the values are part of the URL: with @PathParam when the paper asks for "an example of the URL" (the School bus paper), with @QueryParam only if it says the values come after a ?. The four pieces must match: @POST/@GET, @FormParam/@PathParam/@QueryParam, @Consumes (POST only), and the form's method.
  ع: POST أو GET: الأساس POST مع @FormParam (كل الحلول اللي فيها فورم استخدمته). تستخدم GET بس لو القيم جزء من الرابط: مع @PathParam لو الورقة طلبت «مثال للرابط» (سؤال باص المدرسة)، ومع @QueryParam بس لو قالت إن القيم تجي بعد علامة ?. والقطع الأربع لازم تتطابق: @POST أو @GET، و@FormParam أو @PathParam أو @QueryParam، و@Consumes (مع POST بس)، والـ method في الفورم.
- {#t-rule-type} **String or double parameter**: both are valid Java, because JAX-RS converts a @FormParam to double by itself. The model answers use String + Double.parseDouble, so prefer that. A number you compute with must become double; an ID, name or type you compare stays a String and is compared with .equals().
  ع: بارامتر String أو double: الاثنين Java صحيح، لأن JAX-RS يحوّل @FormParam لـ double بنفسه. بس الحلول النموذجية تستخدم String و Double.parseDouble، فامشِ عليها. الرقم اللي تحسب فيه يصير double، والـ ID أو الاسم أو النوع اللي تقارنه يبقى String وتقارنه بـ .equals().
- {#t-rule-throws} **throws**: reading a file → throws FileNotFoundException. Writing a file → throws IOException (it covers both). No file → no throws.
  ع: throws: تقرأ ملف ← throws FileNotFoundException. تكتب في ملف ← throws IOException (تغطي الاثنين). ما فيه ملف ← ما تكتب throws.
- {#t-rule-template} **Missing JSON template**: invent an example file, write it as a comment above the code, and make the code match it.
  ع: قالب JSON ناقص: اخترع مثال للملف، واكتبه تعليق فوق الكود، وخلّ الكود يطابقه.
- {#t-rule-getobj} **getJsonObject(i) or getJsonObject("name")**: on a JsonArray it takes an index and returns one element (one card of the list). On a JsonObject it takes a key.
  ع: getJsonObject(i) أو getJsonObject("name"): على JsonArray تعطيه رقم ويرجّع عنصر واحد من القائمة، وعلى JsonObject تعطيه اسم مفتاح.
:::

[[t-rule-method|POST أو GET]]: كل حلول الاختبارات اللي فيها فورم استخدمت POST مع @FormParam، فخلّه الافتراضي. الاستثناء الوحيد جا في Summer 2020/2021 (باص المدرسة): ما فيه فورم، والقيم جزء من الرابط نفسه، والسؤال طلب «example of the URL». هناك الحل @GET مع @PathParam، وشرحه في [[t-pp-path|قسم الـ @PathParam]]. أما @QueryParam فما جا في أي اختبار. والمهم إن القطع الأربع تتطابق.

```java
// default (every model answer)                 // only if the paper sends values in the URL
@POST                                            // @GET
@Consumes(MediaType.APPLICATION_FORM_URLENCODED) // (no @Consumes)
@FormParam("type") String type                   // @QueryParam("type") String type
// <form method="post">                         // <form method="get">
```

[[t-rule-type|String أو double]]: الاثنين يشتغلون. بس الحلول النموذجية تاخذ String وتحوله، فامشِ عليها. القاعدة: الرقم اللي بتحسب فيه يصير double، والـ ID أو الاسم يبقى String وتقارنه بـ equals.

::: ex
@FormParam("distance") String distance → Double.parseDouble(distance) * rate
@FormParam("type") String type → mode.getString("type").equals(type)
:::

[[t-rule-throws|throws]]: تقرأ ملف ← FileNotFoundException. تكتب في ملف ← IOException (تغطي الاثنين). ما فيه ملف زي الـ Weight converter ← لا تكتب throws.

[[t-rule-template|القالب الناقص]]: إذا الورقة ما أعطتك شكل الملف، اخترع مثال واكتبه تعليق فوق الكود، وخلّ الكود يمشي عليه. مثال Uber: لو الخصم محفوظ "10" لازم تقسم على 100، لأن 1 − 10 تطلع أجرة بالسالب.

```java
// riders.json (assumed):
// [ {"riderID":"R1","discount":"10"}, {"riderID":"R2","discount":"5"} ]
discount = Double.parseDouble(r.getString("discount")) / 100;   // "10" -> 0.10
```

[[t-rule-getobj|getJsonObject]]: نفس الاسم بس شغلين. على مصفوفة تعطيه رقم وترجع لك عنصر واحد من القائمة. على كائن تعطيه اسم مفتاح.

::: ex
rates.getJsonObject(i) → JsonArray + index → one element of the list
file.getJsonObject("settings") → JsonObject + key → the object stored under that name
:::

### فهرس الإشارات · Cue index {#p-build-index src="02-content/CUES.md"}

كل الإشارات من كل الاختبارات، مقسمة حسب النوع ومرتبة من الأكثر تكرار. اضغط أي وحدة تروح لمكانها في الشرح.

::: cueindex
:::

## القالب الثابت · The Part III template {#p-template old="s7-1,s7-2" keys="scenario-a,scenario-b,scenario-c,scenario-none" src="All Part III papers; FQA-Answers:p7"}

::: terms
- {#t-task1} **Task 1 (20–25 marks)**: write the RESTful service with its annotations and read the JSON file with Json, JsonObject and JsonArray.
  ع: Task 1 (20 إلى 25 درجة): تكتب خدمة RESTful بالـ annotations، وتقرأ ملف JSON بـ Json و JsonObject و JsonArray.
- {#t-task2} **Task 2 (14–15)**: write the HTML page whose form calls the service.
  ع: Task 2 (14 إلى 15): تكتب صفحة HTML فيها فورم يستدعي الخدمة.
- {#t-task3} **Task 3 (4)**: name the parameter type and the HTTP method. The answer is always: form parameters (@FormParam) and POST.
  ع: `Task 3 (4)`: تذكر نوع البارامتر وطريقة HTTP، والجواب دايماً form parameters (@FormParam) و POST.
- {#t-task4} **Task 4 (4–6)**: compare web, native and hybrid apps from one angle, and suggest hardware.
  ع: Task 4 (4 إلى 6): تقارن web و native و hybrid من زاوية وحدة، وتقترح هاردوير.
- {#t-path} **@Path**: the service address. It must match the form's action.
  ع: `@Path`: عنوان الخدمة، ولازم يطابق الـ action في الفورم.
- {#t-consumes} **@Consumes(MediaType.APPLICATION_FORM_URLENCODED)**: the input comes from an HTML form.
  ع: `@Consumes(MediaType.APPLICATION_FORM_URLENCODED)`: المدخلات جاية من فورم HTML.
- {#t-produces} **@Produces(MediaType.TEXT_HTML)**: the result is returned as HTML.
  ع: `@Produces(MediaType.TEXT_HTML)`: النتيجة ترجع كـ HTML.
- {#t-formparam} **@FormParam("name")**: reads one form field; the name must equal the input's name attribute.
  ع: `@FormParam("name")`: يقرأ حقل واحد من الفورم، والاسم لازم يساوي الـ name حق الـ input.
- {#t-readobject} **readObject() + getJsonArray("Name")**: use when the file starts with { "Name": [ ... ] }: the file is an object holding a named array.
  ع: readObject() ثم getJsonArray("Name"): تستخدمها لما الملف يبدأ بـ { "Name": [ ... ] }، يعني الملف كائن فيه مصفوفة لها اسم.
- {#t-readarray} **readArray()**: use only when the file is a bare array [ ... ].
  ع: `readArray()`: بس لما الملف مصفوفة عارية [ ... ].
:::

كل ورقة عملي فيها نفس القالب: قصة، وملف JSON، ومعادلة، وأربع مهام: [[t-task1|Task 1]] الخدمة، و[[t-task2|Task 2]] صفحة HTML، و[[t-task3|Task 3]] نوع البارامتر والطريقة، و[[t-task4|Task 4]] المقارنة.

وجواب Task 3 ثابت: استخدم @FormParam مع POST.

في الكود، الـ [[t-path|@Path]] لازم يطابق الـ action حق الفورم، والـ [[t-formparam|@FormParam]] لازم يطابق الـ name حق كل حقل.

وأهم فخ في الملف كله: شكل ملف JSON. لو يبدأ باسم ثم مصفوفة، استخدم readObject() ثم getJsonArray("FareRates"). و[[t-readarray|readArray()]] بس لما الملف مصفوفة عارية.

```java
@POST                                               // Task 3: the HTTP method is POST
@Path("/calculateFare")                             // must match form action="./calculateFare"
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)    // input comes from an HTML form
@Produces(MediaType.TEXT_HTML)                      // result is returned as HTML
public String calculateFare(@FormParam("distance") String distance,   // = input name="distance"
                            @FormParam("type") String type)
                            throws FileNotFoundException {
    JsonReader reader = Json.createReader(new FileReader("FareRates.json")); // open the file
    JsonObject file = reader.readObject();          // file is { "FareRates": [ ... ] } -> OBJECT
    reader.close();                                 // always close the reader
    JsonArray rates = file.getJsonArray("FareRates"); // take the named array out of the object
    double rate = 0;
    for (int i = 0; i < rates.size(); i++) {        // loop the array
        JsonObject mode = rates.getJsonObject(i);   // one element
        if (mode.getString("type").equals(type)) {  // compare strings with .equals, never ==
            rate = Double.parseDouble(mode.getString("rate")); // "0.50" is a string -> parse
            break;
        }
    }
    double totalFare = Double.parseDouble(distance) * rate;   // the formula from the paper
    return "<p>Total fare: " + totalFare + "</p>";            // return HTML text
}
```

```html
<html>
<head><title>TravelFare</title></head>
<body>
  <form action="./calculateFare" method="post">        <!-- same path as @Path, method post -->
    <label>Distance (km):</label>
    <input type="number" step="any" name="distance" id="distance" />
    <label>Transportation type:</label>
    <select name="type" id="type">                     <!-- fixed choices -> select -->
      <option value="BUS">Bus</option>
      <option value="TAXI">Taxi</option>
      <option value="TRAIN">Train</option>
      <option value="METRO">Metro</option>
    </select>
    <input type="submit" value="Calculate" />
  </form>
</body>
</html>
```

::: trick
Q: The template shows "SAR2Any" : [ ... ]. Which reader method do you use?
A: readObject(), then getJsonArray("SAR2Any"). The file is an object that holds a named array; readArray() is only for a bare [ ... ] file.

حلول منشورة كثيرة استخدمت [[t-readarray|readArray()]] على ملف يبدأ باسم، وهذا غلط. شوف أول حرف في القالب: إذا قبل المصفوفة فيه اسم، فالملف [[t-readobject|object]].
:::

| النمط | السيناريوهات | المنطق |
|---|---|---|
| A: بحث وضرب | Money2Home و TravelFare و Uber و Restaurant و Calories | لف على المصفوفة، لاقي المفتاح، اقرأ القيمة، احسب |
| C: تجميع | Premier League و GPA | لف على الكل واجمع أو احسب معدل |
| B: إضافة للملف | Metric مع transactions.json | احسب ثم أضف العملية للملف |
| بدون ملف | Weight converter | if و else بس |

## بنك إجابات Task 4 · Task 4 answer bank {#p-task4 old="s7-5,s7-5-1,s7-5-2,s7-5-3,s7-5-4,s7-5-5" keys="task4" src="B3P2:p2-p13; FQA-Answers:p8; Review:q41,q53-55,q67"}

::: terms
- {#t-angle-hw} **Angle 1 — hardware**: Native makes full use of the device hardware (GPS, camera, microphone, accelerometer) and works most efficiently. Web runs in the browser, so its hardware access is limited and less efficient. Hybrid reaches some device functions through Cordova plug-ins from one HTML/CSS/JavaScript code base.
  ع: الزاوية 1، الهاردوير: الـ Native يستغل هاردوير الجهاز كامل (GPS والكاميرا والمايك ومقياس التسارع) وهو الأكفأ. الـ Web يشتغل في المتصفح، فوصوله للهاردوير محدود وأقل كفاءة. الـ Hybrid يوصل لبعض وظائف الجهاز عن طريق Cordova plug-ins من كود HTML و CSS و JavaScript واحد.
- {#t-angle-skills} **Angle 2 — development skills**: Native needs a specialised skillset for each platform and is time-consuming to develop and port. Web needs less skill and experience (HTML5, CSS3, JavaScript). Hybrid needs no native skills; web skills allow quick deployment to many platforms without knowing device-specific APIs.
  ع: الزاوية 2، مهارات التطوير: الـ Native يحتاج مهارات متخصصة لكل منصة، وتطويره ونقله ياخذ وقت. الـ Web يحتاج مهارة وخبرة أقل (HTML5 و CSS3 و JavaScript). الـ Hybrid ما يحتاج مهارات native، ومهارات الويب تكفي للنشر السريع على منصات كثيرة بدون ما تعرف APIs كل جهاز.
- {#t-angle-native} **Angle 3 — native pros and cons**: Pros: better performance, full hardware use, distribution and quality control through app stores. Cons: time-consuming and hard to develop, hard to port to another platform, needs specialised skills.
  ع: الزاوية 3، مميزات وعيوب الـ native: المميزات: أداء أفضل، واستغلال كامل للهاردوير، وتوزيع ورقابة جودة عن طريق المتاجر. العيوب: تطويره ياخذ وقت وصعب، ونقله لمنصة ثانية صعب، ويحتاج مهارات متخصصة.
- {#t-angle-resp} **Angle 4 — responsiveness**: Native apps are the most efficient and responsive. Web apps are slower to load and less responsive, but responsive design adapts their layout to any screen. Hybrid apps run web code in a native web view and use plug-ins for device features.
  ع: الزاوية 4، الاستجابة: الـ Native الأكفأ والأسرع استجابة. الـ Web أبطأ في التحميل وأقل استجابة، بس التصميم المتجاوب يكيّف شكله مع أي شاشة. الـ Hybrid يشغّل كود ويب داخل web view أصلي، ويستخدم plug-ins لمزايا الجهاز.
- {#t-angle-ux} **Angle 5 — web app vs mobile app (user experience and cost)**: Installation: a native app must be installed (somehow easy); a web app needs no installation. Access time: native is fast and can work offline; web is slower because it needs an internet connection. Development and update cost: native must be built and updated on each of the most popular OSs; web is built and updated once. Technologies: native libraries (iOS Objective-C/Swift, Android Java) against HTML, CSS and JavaScript. Device resources: native makes full use of the hardware (GPS for the user's location, microphone, accelerometer); web uses it less efficiently.
  ع: الزاوية 5، تطبيق ويب مقابل تطبيق جوال (التجربة والتكلفة): التثبيت: الـ native لازم يتثبّت (سهل نوعاً ما)، والويب ما يحتاج تثبيت. وقت الوصول: الـ native سريع ويشتغل بدون إنترنت، والويب أبطأ لأنه يحتاج إنترنت. تكلفة التطوير والتحديث: الـ native ينبني ويتحدّث على كل نظام من الأنظمة المشهورة، والويب مرة وحدة. التقنيات: مكتبات native (iOS بـ Objective-C أو Swift، و Android بـ Java) مقابل HTML و CSS و JavaScript. موارد الجهاز: الـ native يستغل الهاردوير كامل (GPS لموقع المستخدم، والمايك، ومقياس التسارع)، والويب أقل كفاءة.
:::

Task 4 جا في كل ورقة عملي عندنا، بس كل مرة بزاوية: [[t-angle-hw|الهاردوير]] (وهي الأكثر)، أو [[t-angle-skills|المهارات]]، أو [[t-angle-native|مميزات وعيوب الـ native]]، أو [[t-angle-resp|الاستجابة]]. اقرأ السؤال، واختر الزاوية، واكتب ثلاث نقاط (native و web و hybrid)، وأضف اقتراح هاردوير لو طُلب.

وفي Summer 2020/2021 جا بشكل أكبر (15 درجة): تطبيق تسجيل لقاح COVID-19، وقارن **web app مقابل mobile app** في جدول بأربع نقاط. هذي [[t-angle-ux|الزاوية الخامسة]]: كل خانة درجة ونص، والقرار في الآخر ثلاث درجات. نموذج الإجابة قبل اختيار hybrid عشان يرسل الموقع بتعديل بسيط، وقال إن أي اختيار مبرّر ياخذ الدرجة.

::: q task4
- الـ Native يستغل كل هاردوير الجهاز وهو الأكفأ، بس يحتاج مهارات خاصة لكل منصة.
- الـ Web يشتغل داخل المتصفح، فوصوله للهاردوير محدود، بس مهاراته الأسهل.
- الـ Hybrid كود ويب واحد لكل المنصات، ويوصل لبعض الهاردوير عن طريق Cordova plug-ins.
- اقترح هاردوير يناسب القصة، مثل GPS للموقع والمسافة أو الكاميرا.
- اختار الزاوية اللي بعد كلمة regarding، ولا تكتب إن تطبيق الويب يستخدم plug-ins لأنها حق الـ hybrid.
:::

| السيناريو | اقتراح هاردوير |
|---|---|
| TravelFare | GPS يحسب المسافة (من الإجابة النموذجية) |
| Uber | GPS لموقع الراكب والمسافة |
| Money2Home | Camera للهوية أو الإيصال، و fingerprint للتأكيد |
| Restaurant | Camera لمسح QR، و GPS للتوصيل |
| Calories | Camera لباركود الأكل، و accelerometer للخطوات |
| Weight و Metric | Camera أو microphone للإدخال |
| Premier League | vibration و notifications للنتائج |
| GPA | notifications عند صدور الدرجات |
| Hydration | notifications تذكير بالشرب |
| Electricity | Camera لقراءة العداد |
| Discount | GPS لموقع العميل والمسافة (من ملف التدريب) |
| COVID-19 | GPS لموقع المستخدم (من الإجابة النموذجية) |

اقتراح TravelFare و COVID-19 من الإجابة النموذجية، و Discount من ملف التدريب، والباقي اقتراحات منّا مبنية على قائمة الـ plug-ins في الكتاب، وأي اقتراح منطقي يناسب القصة ينقبل.

## النمط A: بحث وضرب · Pattern A — lookup & multiply {#p-pattern-a old="s7-3,s7-3-1,s7-4" keys="scenario-a" src="TM352-Mock_Exam.docx; FQA-Answers:p6-p8; Fianl-1; Fianl-3; Fianl-4; Fall2025-26-KSA; 3in1:p11-p15; TM352-PART.docx"}

::: terms
- {#t-pattern-a} **Pattern A**: loop the array, find the element whose key matches the user's choice, read its value, and put it in the formula.
  ع: النمط A: تلف على المصفوفة، وتلاقي العنصر اللي مفتاحه يطابق اختيار المستخدم، وتقرأ قيمته، وتحطها في المعادلة.
- {#t-parse} **Double.parseDouble()**: values in these files are strings like "0.50", so parse them before you calculate.
  ع: `Double.parseDouble()`: القيم في هذي الملفات نصوص مثل "0.50"، فحوّلها لرقم قبل الحساب.
:::

النمط هذا ثمان سيناريوهات، وكلها نفس [[t-pattern-a|الخطوات]]: لف، ولاقي، واقرأ، واحسب. والقيم في الملفات نصوص، فلازم [[t-parse|تحوّلها لرقم]].

### TravelFare: أجرة التنقل {#p-travelfare old="s7-4-2" src="FQA-Answers:p6-p8"}

هو القالب نفسه اللي فوق. اقتراح Task 4 من الإجابة النموذجية: GPS يحدد موقع المستخدم ويحسب المسافة.

### Money2Home: تحويل عملة {#p-money2home old="s7-4-1" src="TM352-Mock_Exam.docx p.6"}

الملف `SAR2Any.json` يبدأ بـ `"SAR2Any": [` وفيه العملات INR و PR و BTK و USD. والمعادلة: targetAmount = sourceAmount × rate.

:::: reveal أظهر الحل: Money2Home
```java
@POST
@Path("/convert")
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)
@Produces(MediaType.TEXT_HTML)
public String convert(@FormParam("type") String type,
                      @FormParam("sourceAmount") String sourceAmount)
                      throws FileNotFoundException {
    JsonReader reader = Json.createReader(new FileReader("SAR2Any.json"));
    JsonObject file = reader.readObject();            // "SAR2Any": [ ... ] -> object
    reader.close();
    JsonArray currencies = file.getJsonArray("SAR2Any");
    double targetAmount = 0;
    for (int i = 0; i < currencies.size(); i++) {
        JsonObject c = currencies.getJsonObject(i);
        if (c.getString("type").equals(type)) {
            double rate = Double.parseDouble(c.getString("rate"));
            targetAmount = Double.parseDouble(sourceAmount) * rate;
            break;
        }
    }
    return "<p>Target amount: " + targetAmount + " " + type + "</p>";
}
```
```html
<form action="./convert" method="post">
  <label>Amount (SAR):</label>
  <input type="number" step="any" name="sourceAmount" id="sourceAmount" />
  <label>Target currency:</label>
  <select name="type" id="type">
    <option value="INR">INR</option>
    <option value="PR">PR</option>
    <option value="BTK">BTK</option>
    <option value="USD">USD</option>
  </select>
  <input type="submit" value="Convert" />
</form>
```
Task 3: form parameters (@FormParam) and POST.

Task 4: زاوية الهاردوير، مع اقتراح Camera و fingerprint.
::::

### Uber: أجرة الرحلة بخصم {#p-uber old="s7-4-3" src="Fianl-1:p1"}

المعادلة: Trip Fare = costPerMeter × rideDistance × (1 − discount). شكل ملف `riders.json` **مو معطى**.

::: trick
Q: The riders.json template is not given, and the discount is stored as "10". What must your code do?
A: Write your assumption about the file shape as a comment, and divide the discount by 100 before using (1 − discount).

القالب مو معطى، فاكتب افتراضك كتعليق، والمصحح يقبله. والخصم "10" يعني 10٪، فلازم تقسمه على 100، وإلا يطلع الناتج بالسالب.
:::

:::: reveal أظهر الحل: Uber
```java
// Assumption (template not given): riders.json is a bare array:
// [ {"riderID":"R1","discount":"10"}, {"riderID":"R2","discount":"5"} ]
// so readArray() is used. If it were { "riders": [ ... ] } use readObject().getJsonArray("riders").
@POST
@Path("/tripFare")
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)
@Produces(MediaType.TEXT_HTML)
public String tripFare(@FormParam("costPerMeter") String costPerMeter,
                       @FormParam("rideDistance") String rideDistance,
                       @FormParam("riderID") String riderID)
                       throws FileNotFoundException {
    JsonReader reader = Json.createReader(new FileReader("riders.json"));
    JsonArray riders = reader.readArray();
    reader.close();
    double discount = 0;
    for (int i = 0; i < riders.size(); i++) {
        JsonObject r = riders.getJsonObject(i);
        if (r.getString("riderID").equals(riderID)) {
            discount = Double.parseDouble(r.getString("discount")) / 100; // "10" -> 0.10
            break;
        }
    }
    double fare = Double.parseDouble(costPerMeter)
                * Double.parseDouble(rideDistance) * (1 - discount);
    return "<p>Trip fare: " + fare + "</p>";
}
```
```html
<form action="./tripFare" method="post">
  <label>Cost per meter:</label>
  <input type="number" step="any" name="costPerMeter" id="costPerMeter" />
  <label>Ride distance (m):</label>
  <input type="number" step="any" name="rideDistance" id="rideDistance" />
  <label>Rider ID:</label>
  <input type="text" name="riderID" id="riderID" />
  <input type="submit" value="Calculate fare" />
</form>
```
Task 3: form parameters (@FormParam) and POST.

Task 4: زاوية المهارات.
::::

وفي ملف تدريب الجزء الثالث جات نفس المعادلة لتطبيق توصيل أكل: الملف customer.json فيه custID و discount، بس الخصم محفوظ كنسبة جاهزة (0.10). هنا ما تقسم على 100: 2 × 100 × (1 − 0.10) = 180. اقرأ القالب قبل لا تقرر.

### Restaurant: فاتورة المطعم {#p-restaurant old="s7-4-4" src="Fianl-3:p1"}

الملف `food.json` يبدأ بـ `"Foods": [` وفيه foodname و price. والمعادلة: Amount = price × quantity.

:::: reveal أظهر الحل: Restaurant
```java
@POST
@Path("/bill")
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)
@Produces(MediaType.TEXT_HTML)
public String bill(@FormParam("foodname") String foodname,
                   @FormParam("quantity") String quantity)
                   throws FileNotFoundException {
    JsonReader reader = Json.createReader(new FileReader("food.json"));
    JsonObject file = reader.readObject();            // "Foods": [ ... ] -> object
    reader.close();
    JsonArray foods = file.getJsonArray("Foods");
    double amount = 0;
    for (int i = 0; i < foods.size(); i++) {
        JsonObject f = foods.getJsonObject(i);
        if (f.getString("foodname").equals(foodname)) {
            amount = Double.parseDouble(f.getString("price"))
                   * Integer.parseInt(quantity);
            break;
        }
    }
    return "<p>Amount: " + amount + "</p>";
}
```
```html
<form action="./bill" method="post">
  <label>Food:</label>
  <select name="foodname" id="foodname">
    <option value="Pasta">Pasta</option>
    <option value="Burger">Burger</option>
  </select>
  <label>Quantity:</label>
  <input type="number" min="1" name="quantity" id="quantity" />
  <input type="submit" value="Get amount" />
</form>
```
Task 3: form parameters (@FormParam) and POST.

Task 4: زاوية الهاردوير، مع اقتراح Camera و GPS.
::::

### Calories: السعرات {#p-calories old="s7-4-5" src="Fianl-4:p1"}

الملف `Calories.json` يبدأ بـ `"Calories": [` وكل عنصر فيه Food و Serving Size و Calories.

::: trick
Q: In Calories.json, "Calories" is both the array name and a field name, and "Serving Size" holds text like "1 cup". What does the user enter?
A: The number of servings. Read the array with getJsonArray("Calories"), read the field with getString("Calories"), and multiply by the number of servings.

نفس الكلمة مرتين: مرة اسم المصفوفة ومرة اسم الحقل. وحقل Serving Size نص، فما تقدر تضرب فيه، والمستخدم يدخل عدد الحصص.
:::

:::: reveal أظهر الحل: Calories
```java
@POST
@Path("/calories")
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)
@Produces(MediaType.TEXT_HTML)
public String calories(@FormParam("food") String food,
                       @FormParam("servings") String servings)
                       throws FileNotFoundException {
    JsonReader reader = Json.createReader(new FileReader("Calories.json"));
    JsonObject file = reader.readObject();
    reader.close();
    JsonArray items = file.getJsonArray("Calories");      // the ARRAY named "Calories"
    double total = 0;
    for (int i = 0; i < items.size(); i++) {
        JsonObject item = items.getJsonObject(i);
        if (item.getString("Food").equals(food)) {
            double perServing = Double.parseDouble(item.getString("Calories")); // the FIELD "Calories"
            total = perServing * Double.parseDouble(servings);   // servings = number of servings
            break;
        }
    }
    return "<p>Calories gained: " + total + "</p>";
}
```
```html
<form action="./calories" method="post">
  <label>Food:</label>
  <select name="food" id="food">
    <option value="Apple">Apple</option>
    <option value="Broccoli">Broccoli</option>
  </select>
  <label>Number of servings:</label>
  <input type="number" step="any" name="servings" id="servings" />
  <input type="submit" value="Calculate" />
</form>
```
Task 3: form parameters (@FormParam) and POST.

Task 4: زاوية المهارات والهاردوير، مع اقتراح Camera و accelerometer.
::::

### Hydration: كمية الماء {#p-hydration src="TM352_Final_Fall 2025-2026_KSA_AK.docx"}

::: terms
- {#t-hy-number} **A number without quotes**: in Hydration.json "servingUnit": 250 has no quotes, so it is a JSON number. Read it with getInt("servingUnit") (or getJsonNumber), not getString.
  ع: رقم بدون تنصيص: في Hydration.json القيمة "servingUnit": 250 ما عليها علامات تنصيص، فهي رقم JSON. تقراها بـ getInt("servingUnit") (أو getJsonNumber)، مو getString.
:::

هذا سيناريو الجزء الثالث في **فاينل Fall 2025/2026 KSA**. الملف `Hydration.json` يبدأ بـ `{` وفيه مصفوفة اسمها `"hydration"`، وكل عنصر فيه beverageType و servingUnit. المستخدم يدخل اسم المشروب وعدد الحصص، والمعادلة: total = servingUnit × servings. والجديد هنا إن [[t-hy-number|servingUnit رقم بدون علامات تنصيص]]، فتقراه بـ getInt.

:::: reveal أظهر الحل: Hydration
```java
@POST
@Path("/water")
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)
@Produces(MediaType.TEXT_HTML)
public String water(@FormParam("beverage") String beverage,
                    @FormParam("servings") String servings)
                    throws FileNotFoundException {
    JsonReader reader = Json.createReader(new FileReader("Hydration.json"));
    JsonObject file = reader.readObject();            // { "hydration": [ ... ] } -> object
    reader.close();
    JsonArray drinks = file.getJsonArray("hydration");
    double total = 0;
    for (int i = 0; i < drinks.size(); i++) {
        JsonObject d = drinks.getJsonObject(i);
        if (d.getString("beverageType").equals(beverage)) {
            total = d.getInt("servingUnit") * Double.parseDouble(servings); // 250 is a number
            break;
        }
    }
    return "<p>Total water intake: " + total + " ml</p>";
}
```
```html
<form action="./water" method="post">
  <label>Beverage:</label>
  <select name="beverage" id="beverage">
    <option value="Water">Water</option>
    <option value="Green Tea">Green Tea</option>
    <option value="Coffee">Coffee</option>
    <option value="Soda">Soda</option>
  </select>
  <label>Number of servings:</label>
  <input type="number" min="1" name="servings" id="servings" />
  <input type="submit" value="Calculate" />
</form>
```
Task 3: form parameters (@FormParam) and POST.

Task 4: زاوية الهاردوير. مثال: Water و 3 حصص = 750 ml.
::::

::: fix
Q: The model answer reads Hydration.json with reader.readArray() and loops with hydrationArray.getJSONObject(i).
A: The file starts with {, so it needs readObject() then getJsonArray("hydration"). JSONObject, getJSONObject and hydrationArray do not exist in this code.

نموذج الإجابة الرسمي فيه أخطاء ما تمشي: [[t-rule-getobj|readArray]] على ملف يبدأ بـ `{`، وأسماء كلاسات غلط، ومسافات داخل أسماء الحقول ("beverage "). التوزيع: annotations خمس درجات، رأس الدالة مع throws درجتين، قراءة الملف ثلاث، اللوب والقراءة خمس، الحساب درجتين، وتطابق الكود مع الفورم ثلاث.
:::

### Electricity: فاتورة الكهرباء {#p-electricity src="3 in 1.pdf p.11-p15"}

الجزء الثالث في **Spring 2021/2022**. الملف `electricity.json` فيه لكل مشترك رقمه وكمية الكهرباء المستهلكة، والورقة ما أعطت قالب. المستخدم يدخل رقم الاشتراك وسعر الطاقة، والمعادلة: cost = power consumed × energy price. وبما إن القالب ناقص، طبّق [[t-rule-template|القاعدة]]: اكتب مثال للملف كتعليق، وخلّ الكود يمشي عليه.

:::: reveal أظهر الحل: Electricity
```java
// electricity.json (assumed; the paper gives no template):
// [ {"subscriberID":"S100","consumed":"350"}, {"subscriberID":"S101","consumed":"420"} ]
@POST
@Path("/cost")
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)
@Produces(MediaType.TEXT_HTML)
public String cost(@FormParam("subscriberID") String subscriberID,
                   @FormParam("price") String price)
                   throws FileNotFoundException {
    JsonReader reader = Json.createReader(new FileReader("electricity.json"));
    JsonArray subscribers = reader.readArray();       // file starts with [ -> array
    reader.close();
    double cost = 0;
    for (int i = 0; i < subscribers.size(); i++) {
        JsonObject s = subscribers.getJsonObject(i);
        if (s.getString("subscriberID").equals(subscriberID)) {
            cost = Double.parseDouble(s.getString("consumed"))
                 * Double.parseDouble(price);
            break;
        }
    }
    return "<p>Cost: " + cost + "</p>";
}
```
```html
<form action="./cost" method="post">
  <label>Subscriber ID:</label>
  <input type="text" name="subscriberID" id="subscriberID" />
  <label>Energy price:</label>
  <input type="number" step="any" name="price" id="price" />
  <input type="submit" value="Calculate cost" />
</form>
```
Task 3: form parameters (@FormParam) and POST.

Task 4: زاوية الهاردوير.
::::

::: fix
Q: The model answer reads the consumption with ob.getJsonObject("consumed ") and priceObject.getInt(consumed).
A: The consumption is a plain value inside each subscriber, not an object: read it with getString("consumed") (or getInt) on the same element.

نفس خطأ Uber و Restaurant في نماذج الإجابة: يطلّعون القيمة كأنها كائن. القيمة داخل العنصر نفسه، تقراها مباشرة.
:::

### Discount: المبلغ بعد الخصم {#p-discount src="TM352 PART (1).docx (Part III workbook)"}

من ملف تدريب الجزء الثالث: تطبيق سوبرماركت يحسب المبلغ بعد الخصم. الملف `customer.json` مصفوفة، كل عنصر فيه custID و discount (رقم مثل 10 يعني 10%). والمعادلة من الورقة: TAAD = total_purchase − (total_purchase × discountPercent / 100).

:::: reveal أظهر الحل: Discount
```java
// customer.json (from the workbook):
// [ {"custID":"C001","discount":10}, {"custID":"C002","discount":15}, {"custID":"C003","discount":0} ]
@POST
@Path("/discount")
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)
@Produces(MediaType.TEXT_HTML)
public String discount(@FormParam("custID") String custID,
                       @FormParam("total_purchase") String totalPurchase)
                       throws FileNotFoundException {
    JsonReader reader = Json.createReader(new FileReader("customer.json"));
    JsonArray customers = reader.readArray();         // file starts with [ -> array
    reader.close();
    double total = Double.parseDouble(totalPurchase);
    double taad = total;
    for (int i = 0; i < customers.size(); i++) {
        JsonObject c = customers.getJsonObject(i);
        if (c.getString("custID").equals(custID)) {
            double percent = c.getJsonNumber("discount").doubleValue();
            taad = total - (total * percent / 100);
            break;
        }
    }
    return "<p>Total after discount: " + taad + "</p>";
}
```
```html
<form action="./discount" method="post">
  <label>Customer ID:</label>
  <input type="text" name="custID" id="custID" />
  <label>Total purchase:</label>
  <input type="number" step="any" name="total_purchase" id="total_purchase" />
  <input type="submit" value="Calculate" />
</form>
```
Task 3: form parameters (@FormParam) and POST.

Task 4: زاوية الهاردوير، مع اقتراح GPS. مثال الملف: 200 مع خصم 10% = 180.
::::

## تحويل JSON إلى XML · JSON → XML {#p-xml old="s7-6" keys="json-to-xml,to-json" src="FQA-Answers:p8; Part6:p1; Mock24-25-Solved:p4; Mock25-26-Solved:p9; Fall2025-26-KSA; 3in1:p3-p4,p9,p17-p18; part2-examples:p1,p3,p5-p6"}

::: terms
- {#t-root} **Root element**: one element that wraps everything, named after the array.
  ع: عنصر الجذر: عنصر واحد يلف كل شي، واسمه اسم المصفوفة.
- {#t-item} **Item element**: one element for each array item, with a singular name (Club, employee).
  ع: عنصر لكل عنصر: عنصر لكل عنصر في المصفوفة، باسم مفرد (Club و employee).
- {#t-nospace} **No spaces in names**: XML element names cannot contain spaces, so "Matches played" becomes MatchesPlayed.
  ع: بدون مسافات في الأسماء: أسماء عناصر XML ما فيها مسافات، فـ "Matches played" تصير MatchesPlayed.
- {#t-nested} **Nested object**: a JSON object inside an object becomes an element inside an element (driver → <driver><name>…</name></driver>).
  ع: كائن داخل كائن: كائن JSON داخل كائن يصير عنصر داخل عنصر (driver يصير <driver><name>…</name></driver>).
- {#t-named} **Named objects**: when each object has its own name ("HPVictus16": {…}), that name becomes the element name.
  ع: كائنات لها أسماء: لما كل كائن له اسم ("HPVictus16": {…})، هذا الاسم يصير اسم العنصر.
:::

القواعد ثلاث: [[t-root|عنصر جذر]] واحد، و[[t-item|عنصر لكل عنصر في المصفوفة]] وداخله عنصر لكل حقل، و[[t-nospace|بدون مسافات]] في الأسماء.

::: q json-to-xml
- عنصر جذر واحد يلف كل شي، وتسمّيه باسم المصفوفة.
- لكل عنصر في المصفوفة عنصر XML، وداخله عنصر لكل حقل.
- ما فيه مسافات في أسماء العناصر: Premier League تصير PremierLeague، و Matches played تصير MatchesPlayed. هذا أكثر خطأ يسقط الدرجة، حتى النماذج الرسمية وقعت فيه.
:::

التوزيع في Fall 2025/2026: درجتين لكل كائن، ودرجة للجذر، ودرجة لإن الـ XML صحيح (well-formed). وفيه ثلاث أشكال جت في الأوراق: مصفوفة كائنات (Premier League و employees)، و[[t-named|كائنات لها أسماء]] (Laptop specs و Trips)، و[[t-nested|كائن داخل كائن]] (السائق والراكب في Trips).

```xml
<PremierLeague>
    <Club>
        <Rank>1</Rank>
        <Team>Arsenal</Team>
        <MatchesPlayed>10</MatchesPlayed>
        <Points>27</Points>
    </Club>
    <Club>
        <Rank>2</Rank>
        <Team>Manchester City</Team>
        <MatchesPlayed>10</MatchesPlayed>
        <Points>23</Points>
    </Club>
    <Club>
        <Rank>3</Rank>
        <Team>Tottenham Hotspur</Team>
        <MatchesPlayed>10</MatchesPlayed>
        <Points>23</Points>
    </Club>
</PremierLeague>
```

:::: reveal أظهر الحل: employees (Mock 24-25 و 25-26)
```xml
<employees>
    <employee>
        <employeeId>100</employeeId>
        <firstName>John</firstName>
        <lastName>Chen</lastName>
        <email>john.chen@xxxx.com</email>
        <hireDate>2008-10-16</hireDate>
    </employee>
    <employee>
        <employeeId>101</employeeId>
        <firstName>Ameya</firstName>
        <lastName>Job</lastName>
        <email>ameya.job@xxx.com</email>
        <hireDate>2013-03-06</hireDate>
    </employee>
    <employee>
        <employeeId>102</employeeId>
        <firstName>Pat</firstName>
        <lastName>Fay</lastName>
        <email>pat.fey@xxx.com</email>
        <hireDate>2001-03-06</hireDate>
    </employee>
</employees>
```
::::

:::: reveal أظهر الحل: Calories (اسم فيه مسافة)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<root>
    <Calories>
        <Food>
            <Name>Apple</Name>
            <ServingSize>1 (4 oz.)</ServingSize>
            <Calories>59</Calories>
        </Food>
        <Food>
            <Name>Broccoli</Name>
            <ServingSize>2 cup</ServingSize>
            <Calories>45</Calories>
        </Food>
        <Food>
            <Name>Mango</Name>
            <ServingSize>1 (4 oz.)</ServingSize>
            <Calories>89</Calories>
        </Food>
        <Food>
            <Name>Carrot</Name>
            <ServingSize>2 (7 oz.)</ServingSize>
            <Calories>79</Calories>
        </Food>
    </Calories>
</root>
```
الفخ هنا "Serving Size": فيها مسافة، فتصير ServingSize. و "Food" صار اسم العنصر، فاسم الأكلة انحط في Name.
::::

:::: reveal أظهر الحل: Laptop specs (كائنات لها أسماء)
```xml
<LaptopSpecs>
    <HPVictus16>
        <Storage>1TB SSD</Storage>
        <Processor>AMD Ryzen7</Processor>
        <Performance>Nvidia GeForce RTX 3060</Performance>
        <Ram>32GB</Ram>
    </HPVictus16>
    <AsusROGZephyrus>
        <Storage>2TB SSD</Storage>
        <Processor>11th gen Intel Core i9</Processor>
        <Performance>GeForce RTX 3070</Performance>
        <Ram>48GB</Ram>
    </AsusROGZephyrus>
    <SamsungGalaxyBook2NP750XED>
        <Storage>512GB SSD</Storage>
        <Processor>12th Intel Core i5</Processor>
        <Performance>Intel Iris Xe</Performance>
        <Ram>8GB</Ram>
    </SamsungGalaxyBook2NP750XED>
</LaptopSpecs>
```
التوزيع: درجة للجذر، وثلاث لكل لابتوب. "Laptop specs" فيها مسافة، فتصير LaptopSpecs.
::::

:::: reveal أظهر الحل: Trips (كائن داخل كائن)
```xml
<Trips>
    <trip1>
        <distanceTravelled>285</distanceTravelled>
        <driver><name>Hassan</name><rating>5</rating></driver>
        <rider><name>Ahmed</name><rating>5</rating></rider>
    </trip1>
    <trip2>
        <distanceTravelled>1029</distanceTravelled>
        <driver><name>Amgad</name><rating>4</rating></driver>
        <rider><name>Ali</name><rating>54</rating></rider>
    </trip2>
    <trip3>
        <distanceTravelled>8459</distanceTravelled>
        <driver><name>Osama</name><rating>1</rating></driver>
        <rider><name>Amany</name><rating>5</rating></rider>
    </trip3>
    <trip4>
        <distanceTravelled>443</distanceTravelled>
        <driver><name>Kamal</name><rating>5</rating></driver>
        <rider><name>Magdi</name><rating>5</rating></rider>
    </trip4>
</Trips>
```
انسخ القيم زي ما هي في السؤال. نموذج الإجابة غيّر بعضها بالغلط (8459 صارت 8495، و Amany صارت Aimen).
::::

:::: reveal أظهر الحل: cars (مصفوفة داخل كائن)
```xml
<cars>
    <Nissan>
        <car><model>Sentra</model><doors>4</doors></car>
        <car><model>Maxima</model><doors>4</doors></car>
        <car><model>Skyline</model><doors>2</doors></car>
    </Nissan>
    <Ford>
        <car><model>Taurus</model><doors>4</doors></car>
        <car><model>Escort</model><doors>4</doors></car>
    </Ford>
</cars>
```
نموذج الإجابة سمّى كل عنصر `<element>` وحط فوق الكل `<root>`، والاثنين مقبولين. المهم: Nissan و Ford مصفوفات، فكل سيارة عنصر لحالها.
::::

### العكس: من XML أو جدول إلى JSON · XML or table → JSON {#p-tojson}

::: terms
- {#t-tj-repeat} **Repeated element → array**: a tag that appears many times (book, author) becomes a JSON array.
  ع: العنصر المتكرر يصير مصفوفة: الوسم اللي يتكرر كثير (book و author) يصير مصفوفة JSON.
- {#t-tj-attr} **Attribute → pair**: an attribute such as category="COOKING" becomes a normal name/value pair inside the object.
  ع: الـ attribute يصير زوج: مثل category="COOKING"، يصير زوج اسم/قيمة عادي داخل الكائن.
- {#t-tj-compose} **Composition with _**: in a table, a column called Trip_driver_name means a driver object inside the trip, holding name.
  ع: التركيب بالشرطة السفلية: في الجدول، عمود اسمه Trip_driver_name يعني كائن driver داخل الرحلة، وفيه name.
:::

السؤال جا بالعكس مرتين: من XML إلى JSON (bookstore)، ومن جدول إلى JSON (Trips). القواعد ثلاث: [[t-tj-repeat|العنصر المتكرر يصير مصفوفة]]، و[[t-tj-attr|الـ attribute يصير زوج عادي]]، و[[t-tj-compose|الشرطة السفلية تعني كائن داخل كائن]].

::: q to-json
- الجذر يصير كائن، والعنصر اللي يتكرر (مثل book و author) يصير مصفوفة.
- الـ attribute مثل `category="COOKING"` يصير زوج عادي داخل الكائن.
- عمود مثل Trip_driver_name يعني كائن driver داخل الرحلة، وفيه name.
- الدرجة الزيادة على المؤلفين في الكتاب الثالث، لأنهم مصفوفة.
:::

:::: reveal أظهر الحل: bookstore (XML → JSON)
```json
{
  "bookstore": {
    "book": [
      { "category": "COOKING", "title": "The Boston Cooking-School Cookbook",
        "author": "Fannie Merrit Farmer", "year": "1896", "price": "49.99" },
      { "category": "CHILDREN", "title": "The Wonderful Wizard of Oz",
        "author": "L. Frank Baum", "year": "1900", "price": "39.95" },
      { "category": "CHILDREN", "title": "Alice's Adventures in Wonderland",
        "author": [ "Charles "Lewis Carroll" Dodgeson", "Charles Dodgeson", "Lewis Carroll" ],
        "year": "1865", "price": "29.99" }
    ]
  }
}
```
انتبه للتنصيص داخل النص: "Lewis Carroll" داخل الاسم تنكتب `"`.
::::

:::: reveal أظهر الحل: Trips table (جدول → JSON)
```json
{
  "Trips": {
    "trip1": { "distanceTravelled": 285,
               "driver": { "name": "Hassan", "rating": 5 },
               "rider":  { "name": "Ahmed",  "rating": 5 },
               "car": { "color": "Black", "make": "Cadillac", "model": "XTS", "productionYear": 2013 } },
    "trip2": { "distanceTravelled": 1029,
               "driver": { "name": "Amgad", "rating": 4 },
               "rider":  { "name": "Ali",   "rating": 5 },
               "car": { "color": "Black", "make": "Cadillac", "model": "XTS", "productionYear": 2013 } },
    "trip3": { "distanceTravelled": 8459,
               "driver": { "name": "Osama", "rating": 1 },
               "rider":  { "name": "Amany", "rating": 5 },
               "car": { "color": "Gray", "make": "Bentley", "model": "Continental GT", "productionYear": 2013 } },
    "trip4": { "distanceTravelled": 443,
               "driver": { "name": "Kamal", "rating": 5 },
               "rider":  { "name": "Magdi", "rating": 5 },
               "car": { "color": "Gray", "make": "Bentley", "model": "Continental GT", "productionYear": 2013 } }
  }
}
```
كل عمود Trip_driver_… صار داخل "driver"، وكل Trip_car_… صار داخل "car". والأرقام بدون تنصيص.
::::

## النمط C: تجميع · Pattern C — aggregate {#p-pattern-c old="s7-3-3,s7-4-7" keys="scenario-c" src="Fianl-5:p1; Mock25-26-Solved:p5-p8"}

::: terms
- {#t-pattern-c} **Pattern C**: loop over every element (or every file) and add up or average the values.
  ع: النمط C: تلف على كل عنصر (أو كل ملف) وتجمع القيم أو تطلع متوسطها.
- {#t-trim} **trim()**: removes spaces at the start and end of a string. Needed when the file has values like "Manchester City ".
  ع: `trim()`: يشيل المسافات من بداية ونهاية النص. نحتاجه لما الملف فيه قيم مثل "Manchester City ".
:::

هنا ما تدوّر على عنصر واحد، [[t-pattern-c|تلف على الكل]] وتجمع. والقيم ممكن يكون فيها مسافات زايدة، فاستخدم [[t-trim|trim()]].

### Premier League: النقاط {#p-league src="Fianl-5:p1"}

الملف يبدأ بـ `"LeagueTable": [` وفيه FirstTeam و SecondTeam و Result. الفوز 3 نقاط، والتعادل نقطة، والخسارة صفر.

::: trick
Q: Values look like "Manchester City " and "3-1 ", and the team can be FirstTeam or SecondTeam. What must your code do?
A: trim() every value, split the result on "-", and check both FirstTeam and SecondTeam.

المسافة الزايدة تخلي المقارنة تفشل بدون ما تنتبه. والفريق ممكن يكون صاحب الأرض أو الضيف، فلازم تفحص الحقلين.
:::

```java
@POST
@Path("/pointCalculator")
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)
@Produces(MediaType.TEXT_HTML)
public String pointCalculator(@FormParam("team") String team)
                              throws FileNotFoundException {
    JsonReader reader = Json.createReader(new FileReader("results.json"));
    JsonObject file = reader.readObject();           // "LeagueTable": [ ... ] -> object
    reader.close();
    JsonArray matches = file.getJsonArray("LeagueTable");

    String t = team.trim();
    int points = 0;
    for (int i = 0; i < matches.size(); i++) {
        JsonObject m = matches.getJsonObject(i);
        String first  = m.getString("FirstTeam").trim();
        String second = m.getString("SecondTeam").trim();
        String[] goals = m.getString("Result").trim().split("-");
        int g1 = Integer.parseInt(goals[0].trim());
        int g2 = Integer.parseInt(goals[1].trim());

        if (first.equals(t)) {
            if (g1 > g2) points += 3;
            else if (g1 == g2) points += 1;
        } else if (second.equals(t)) {
            if (g2 > g1) points += 3;
            else if (g1 == g2) points += 1;
        }
    }
    return "<p>" + t + " total points: " + points + "</p>";
}
```

```html
<form action="./pointCalculator" method="post">
  <label>Team name:</label>
  <input type="text" name="team" id="team" />
  <input type="submit" value="Calculate points" />
</form>
```

### GPA calculator {#p-gpa old="s7-4-8" src="Mock25-26-Solved:p5-p8"}

الخدمة تاخذ رقم الطالب وأسماء مواد مفصولة بفواصل. كل مادة لها ملف، مثل `TM352.json`، يبدأ بـ `"TM352": [`. والمعدل هو متوسط gradePoints.

::: fix
Q: Published Mock 25-26 solution: JsonArray studentsArray = reader.readArray();
A: Wrong for this file. The file starts with "TM352": [ so use readObject().getJsonArray(course). gradePoints is a number (2.5), so read it with getJsonNumber(...).doubleValue().

نفس فخ القالب: الملف يبدأ باسم، فهو [[t-readobject|object]]. وقيمة gradePoints رقم مو نص.
:::

:::: reveal أظهر الحل: GPA
```java
@POST
@Path("/calculateGPA")
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)
@Produces(MediaType.TEXT_HTML)
public String calculateGPA(@FormParam("studentID") String studentID,
                           @FormParam("courses") String courses)
                           throws FileNotFoundException {
    double total = 0;
    int count = 0;
    StringTokenizer st = new StringTokenizer(courses, ",");   // given in the paper
    while (st.hasMoreTokens()) {
        String course = st.nextToken().trim();               // e.g. "TM352"
        JsonReader reader = Json.createReader(new FileReader(course + ".json"));
        JsonObject file = reader.readObject();               // "TM352": [ ... ] -> object
        reader.close();
        JsonArray students = file.getJsonArray(course);      // array name = course name
        for (int i = 0; i < students.size(); i++) {
            JsonObject s = students.getJsonObject(i);
            if (s.getString("ID").equals(studentID)) {
                total += s.getJsonNumber("gradePoints").doubleValue(); // a number, not a string
                count++;
                break;
            }
        }
    }
    double gpa = (count == 0) ? 0 : total / count;
    return "<p>Student " + studentID + " GPA: " + gpa + "</p>";
}
```
```html
<form action="./calculateGPA" method="post">
  <label>Student ID:</label>
  <input type="text" name="studentID" id="studentID" />
  <label>Courses (comma separated, e.g. TM352,TM354):</label>
  <input type="text" name="courses" id="courses" />
  <input type="submit" value="Calculate GPA" />
</form>
```
Task 3: form parameters (@FormParam) and POST.

Task 4: زاوية الاستجابة والهاردوير.
::::

## النمط B: إضافة للملف · Pattern B — append to file {#p-pattern-b old="s7-3-2,s7-4-6" keys="scenario-b" src="Fianl-2:p1"}

::: terms
- {#t-immutable} **JsonArray is immutable**: you cannot add to it. Copy it into Json.createArrayBuilder(), add the new Json.createObjectBuilder()...build(), then write the result.
  ع: الـ JsonArray ما يتعدّل: ما تقدر تضيف عليه. انسخه في Json.createArrayBuilder()، وأضف الكائن الجديد من Json.createObjectBuilder()...build()، وبعدين اكتب النتيجة.
- {#t-writer} **Json.createWriter(new FileWriter(...))**: opens the file for writing; call writeArray(...) then close().
  ع: `Json.createWriter(new FileWriter(...))`: يفتح الملف للكتابة، وبعدها تستدعي writeArray(...) ثم close().
:::

السيناريو تحويل وحدات (المعادلات من الورقة): الطول ft = m × 3.2808، والحرارة °C = K − 273.15، والوزن lb = kg × 2.2046. وفوق الحساب، لازم تضيف العملية لملف `transactions.json`.

الـ JsonArray [[t-immutable|ما ينعدّل]]: تقرأ القديم، وتنسخه في builder، وتضيف الجديد، وتكتب الكل بـ [[t-writer|writer]].

```java
@POST
@Path("/convert")
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)
@Produces(MediaType.TEXT_HTML)
public String convert(@FormParam("type") String type,
                      @FormParam("value") String value) throws IOException {
    double input = Double.parseDouble(value);
    double result = 0;
    if (type.equals("Length"))           result = input * 3.2808;   // meters -> feet
    else if (type.equals("Temperature")) result = input - 273.15;   // Kelvin -> Celsius
    else if (type.equals("Weight"))      result = input * 2.2046;   // kg -> pounds

    // 1) read the old transactions (the file is an array of transactions)
    JsonReader reader = Json.createReader(new FileReader("transactions.json"));
    JsonArray old = reader.readArray();
    reader.close();

    // 2) JsonArray is immutable: copy it into a builder
    JsonArrayBuilder builder = Json.createArrayBuilder();
    for (int i = 0; i < old.size(); i++) {
        builder.add(old.getJsonObject(i));
    }

    // 3) add the new transaction
    builder.add(Json.createObjectBuilder()
                    .add("type", type)
                    .add("input", value)
                    .add("result", "" + result)
                    .build());

    // 4) write everything back
    JsonWriter writer = Json.createWriter(new FileWriter("transactions.json"));
    writer.writeArray(builder.build());
    writer.close();

    return "<p>Result: " + result + "</p>";
}
```

```html
<form action="./convert" method="post">
  <label>Conversion type:</label>
  <select name="type" id="type">
    <option value="Length">Meters to Feet</option>
    <option value="Temperature">Kelvin to Celsius</option>
    <option value="Weight">Kilograms to Pounds</option>
  </select>
  <label>Value:</label>
  <input type="number" step="any" name="value" id="value" />
  <input type="submit" value="Convert" />
</form>
```

Task 4 في هذي الورقة: مميزات وعيوب الـ native.

## بدون ملف: Weight converter {#p-nofile old="s7-4-9" keys="scenario-none" src="Mock24-25-Solved:p6-p8"}

::: terms
- {#t-paperformula} **Use the paper's formula**: even when it is physically wrong (kg → mg × 100000), write the formula exactly as the paper gives it.
  ع: استخدم معادلة الورقة: حتى لو غلط علمياً (kg إلى mg × 100000)، اكتب المعادلة زي ما هي في الورقة.
:::

تحويل بين g و kg و mg بـ if و else بس. مثال الورقة: 100 جرام تصير «the value is 0.1 KG».

::: trick
Q: The paper says kilograms to milligrams = kilograms × 100000 (physically it is × 1,000,000). Which one do you write?
A: The paper's formula, × 100000. The marker grades against the paper.

لا تصحّح الورقة. [[t-paperformula|اكتب معادلتها]] زي ما هي.
:::

::: fix
Q: Another model answer for the same paper (Mock KSA copy) uses Math.pow(10, 6) for kg ↔ mg.
A: 10^6 is the physically correct factor, but the paper itself says × 100000. The safest choice is the paper's formula, with a short comment that the true factor is 10^6.

حل نموذجي ثاني لنفس الورقة استخدم المليون، وهذا الصح علمياً، لكن نص السؤال نفسه يقول مية ألف. اكتب معادلة الورقة، وحط تعليق قصير يذكر الرقم الصحيح، وبهذا تضمن الدرجة في الحالتين. وانتبه: نفس الحل نسي @Path، وكتب الـ action كرابط كامل لـ localhost، وهذا مقبول بس الأسهل ./converter.
:::

:::: reveal أظهر الحل: Weight converter
```java
@POST
@Path("/converter")
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)
@Produces(MediaType.TEXT_HTML)
public String converter(@FormParam("from") String from,
                        @FormParam("to") String to,
                        @FormParam("value") String value) {
    double v = Double.parseDouble(value);
    double result = v;                                   // same unit -> same value
    if (from.equals("g")) {
        if (to.equals("kg")) result = v / 1000;
        else if (to.equals("mg")) result = v * 1000;
    } else if (from.equals("kg")) {
        if (to.equals("g")) result = v * 1000;
        else if (to.equals("mg")) result = v * 100000;   // formula as given in the paper
    } else if (from.equals("mg")) {
        if (to.equals("g")) result = v / 1000;
        else if (to.equals("kg")) result = v / 100000;   // formula as given in the paper
    }
    return "<p>the value is " + result + " " + to.toUpperCase() + "</p>";
}
```
```html
<form action="./converter" method="post">
  <label>Value:</label>
  <input type="number" step="any" name="value" id="value" />
  <label>From:</label>
  <select name="from" id="from">
    <option value="g">Grams</option><option value="kg">Kilograms</option><option value="mg">Milligrams</option>
  </select>
  <label>To:</label>
  <select name="to" id="to">
    <option value="g">Grams</option><option value="kg">Kilograms</option><option value="mg">Milligrams</option>
  </select>
  <input type="submit" value="Convert" />
</form>
```
Task 3: form parameters (@FormParam) and POST.

Task 4: زاوية الهاردوير، مع اقتراح Camera أو microphone.
::::

## بدون فورم: @GET و @PathParam · Path parameters {#p-pathparam keys="rest-pathparam" src="3 in 1.pdf p.5-p6"}

::: terms
- {#t-pp-path} **@Path with {templates}**: @Path("calculateDiff/{latitude1}/{longitude1}/{latitude2}/{longitude2}") puts each value in the URL itself, between slashes.
  ع: @Path بقوالب {}: @Path("calculateDiff/{latitude1}/{longitude1}/{latitude2}/{longitude2}") يحط كل قيمة داخل الرابط نفسه بين الشرطات.
- {#t-pp-param} **@PathParam("latitude1")**: reads the value that sits in the {latitude1} place of the URL.
  ع: `@PathParam("latitude1")`: يقرأ القيمة اللي في مكان {latitude1} في الرابط.
- {#t-pp-get} **@GET without @Consumes**: nothing is posted from a form, so there is no @Consumes.
  ع: @GET بدون @Consumes: ما فيه فورم يرسل بيانات، فما فيه @Consumes.
- {#t-pp-url} **Example URL**: the class path followed by the method path and real values, e.g. http://School_site/BusMonitoring/BusLocation/calculateDiff/24.71/46.67/24.77/46.73
  ع: مثال الرابط: مسار الكلاس، ثم مسار الدالة، ثم القيم الحقيقية، مثل http://School_site/BusMonitoring/BusLocation/calculateDiff/24.71/46.67/24.77/46.73
:::

سؤال باص المدرسة في **Summer 2020/2021** هو الوحيد اللي ما فيه فورم. الخدمة تحسب المسافة بين الباص وأهل الطالب بدالة جاهزة اسمها calculateHaversine، والقيم الأربع تجي [[t-pp-path|داخل الرابط]]. فالحل [[t-pp-get|@GET]]، وكل قيمة تنقرا بـ [[t-pp-param|@PathParam]]، والسؤال طلب كمان [[t-pp-url|مثال للرابط]].

:::: reveal أظهر الحل: School bus
```java
// the class is reached at http://School_site/BusMonitoring/BusLocation/
@GET
@Path("calculateDiff/{latitude1}/{longitude1}/{latitude2}/{longitude2}")
@Produces(MediaType.TEXT_HTML)
public String calculateDiff(@PathParam("latitude1") String latitude1,
                            @PathParam("longitude1") String longitude1,
                            @PathParam("latitude2") String latitude2,
                            @PathParam("longitude2") String longitude2) {
    double d = calculateHaversine(Double.parseDouble(longitude1), Double.parseDouble(latitude1),
                                  Double.parseDouble(longitude2), Double.parseDouble(latitude2));
    return "<p>Distance: " + d + "</p>";
}
```
Example URL: http://School_site/BusMonitoring/BusLocation/calculateDiff/24.71/46.67/24.77/46.73
::::

::: q rest-pathparam
- القيم الأربع تجي داخل الرابط، فتكتب @GET و @Path بالقوالب {} و @Produces(TEXT_HTML)، وبدون @Consumes.
- كل قيمة تقراها بـ @PathParam، تحوّلها لـ double، وتستدعي calculateHaversine. وانتبه إن الدالة تاخذ longitude قبل latitude.
- مثال الرابط: مسار الكلاس، ثم calculateDiff، ثم القيم الأربع، مثل calculateDiff/24.71/46.67/24.77/46.73.
:::

## إكمال رسالة SOAP · SOAP completion {#p-soap old="s7-7" keys="soap-complete" src="TM352-Mock_Exam.docx p.4"}

::: terms
- {#t-soapresp} **SOAP response element**: the operation name followed by "Response" (ns2:areaOfCircleResponse); the result goes inside a return element.
  ع: عنصر رد SOAP: اسم العملية وبعده Response (ns2:areaOfCircleResponse)، والنتيجة داخل عنصر return.
- {#t-closetag} **Matching tags**: every opening tag must close with exactly the same name.
  ع: تطابق الوسوم: كل وسم يفتح لازم يتقفل بنفس الاسم بالضبط.
:::

خدمة areaOfCircle (المساحة = 3.14 × r²) ونصف القطر 2.0. الـ response اسمه [[t-soapresp|اسم العملية + Response]]، والقيمة داخل return. وفي الـ request غلطة لازم تصلّحها: [[t-closetag|الوسم يقفل باسم ثاني]].

::: q soap-complete
- صلّح وسم الإغلاق في الطلب عشان يطابق وسم الفتح بالضبط (مثال الورقة: areaOfCircle).
- الرد يكون اسم العملية وبعده Response، وداخله عنصر return فيه النتيجة (مثال الورقة: areaOfCircleResponse و return = 12.56).
:::

```xml
<!-- Request -->
<S:Body>
    <ns2:areaOfCircle xmlns:ns2="http://mta/">
        <radius>2.0</radius>
    </ns2:areaOfCircle>
</S:Body>

<!-- Response: element = operation name + "Response", value inside <return> -->
<S:Body>
    <ns2:areaOfCircleResponse xmlns:ns2="http://mta/">
        <return>12.56</return>
    </ns2:areaOfCircleResponse>
</S:Body>
```

## أخطاء شائعة (من حلّك) · Common mistakes {#p-mistakes old="s7-8" src="Solotion.txt"}

حلّك لسيناريو Money2Home فيه هذي الأخطاء، وكل واحد يكلّف درجات:

| الخطأ في حلّك | الصح |
|---|---|
| `MediaType.APPLIACTION_FORM_URLENCODED` | `APPLICATION_FORM_URLENCODED` (تهجئة) |
| `Public String Convert(...)` | `public` بحرف صغير |
| `i+--+` في الـ for | `i++` |
| `<lable>` | `<label>` |
| ما فيه `@Path` | `@Path("/convert")` يطابق `action="./convert"` |
| `readArray()` والملف يبدأ بـ `"SAR2Any": [` | `readObject()` ثم `getJsonArray("SAR2Any")` |
| حقل نص حر للعملة | `<select>` بخيارات العملات |
| حقل المبلغ بدون نوع | `type="number" step="any"` |
| Task 4 بدون اقتراح هاردوير | أضف اقتراح (Camera أو fingerprint) |
| «web app يستخدم plug in» | الـ plug-ins للـ hybrid |

## ورقة المراجعة السريعة · Cheat sheet {#p-cheat old="s7-9" src="Summary of all files"}

::: ex
Part III: @POST و @Path (يطابق action) و @Consumes و @Produces و @FormParam.
الملف يبدأ باسم ← readObject() ثم getJsonArray. الملف مصفوفة عارية ← readArray().
JsonArray ما ينعدّل ← createArrayBuilder ثم createObjectBuilder ثم createWriter و writeArray و close.
القيم نصوص ← Double.parseDouble. فيها مسافات ← trim().
Task 3 ← form parameters و POST. JSON→XML ← جذر، وعنصر لكل عنصر، وبدون مسافات.
:::

::: ex
Cordova يستخدم JavaScript مو Objective-C. Native يستغل الهاردوير كامل.
Caesar نوع substitution. DH لتبادل المفاتيح. Digest يستخدم MD5 و nonce.
Integrity يعني ما تغيّرت. Authenticity يعني مين أرسلها. منع الوصول يعني DoS.
التوقيع: يوقّع بخاص المرسل ويتحقق بعامّه. السرية: عام المستقبل ثم خاصّه.
:::

::: ex
IaaS يتحكم بالـ OS. PaaS ينشر تطبيقه. SaaS يستخدم تطبيق جاهز.
الحاويات تتشارك المكتبات والـ VMs لا. Scaling out يعني سيرفرات أكثر.
Horizon لوحة التحكم، Glance الصور، Nova الحوسبة، Neutron الشبكة.
S3 تخزين، Route 53 للـ DNS، CloudFront كاش، EC2 حوسبة.
Responsive: fluid و صور مرنة و media queries. المنفذ 80 للـ HTTP و 53 للـ DNS. SOAP يعني XML و REST يعني URI.
:::

## شرح الكود المتكرر · Repeated code explained {#p-code src="All Part III solutions"}

هذا القسم يجمع **كل سطر يتكرر** في حلول العملي، ويشرح وش يسوي وليش نكتبه. لو فهمته، تقدر تكتب أي سيناريو جديد بنفس القطع.

### الـ annotations: رأس الخدمة · Service annotations {#p-code-ann}

::: terms
- {#t-c-post} **@POST**: the method runs when the client sends an HTTP POST request (a form submit).
  ع: `@POST`: الدالة تشتغل لما العميل يرسل طلب HTTP POST (يعني يضغط submit في الفورم).
- {#t-c-path} **@Path("/convert")**: the address of the service. The form's action must point to the same name.
  ع: `@Path("/convert")`: عنوان الخدمة، والـ action في الفورم لازم يأشّر لنفس الاسم.
- {#t-c-consumes} **@Consumes(MediaType.APPLICATION_FORM_URLENCODED)**: the service accepts data sent by an HTML form.
  ع: `@Consumes(MediaType.APPLICATION_FORM_URLENCODED)`: الخدمة تقبل البيانات اللي يرسلها فورم HTML.
- {#t-c-produces} **@Produces(MediaType.TEXT_HTML)**: the service sends back HTML text.
  ع: `@Produces(MediaType.TEXT_HTML)`: الخدمة ترجّع نص HTML.
- {#t-c-method} **public String convert(...)**: the Java method itself. It is public and returns a String, which is the HTML answer.
  ع: `public String convert(...)`: دالة الجافا نفسها، public وترجّع String، وهذا النص هو جواب الـ HTML.
- {#t-c-formparam} **@FormParam("type") String type**: takes the form field whose name is "type" and puts its value in the variable type. The value always arrives as a String.
  ع: `@FormParam("type") String type`: ياخذ حقل الفورم اللي اسمه "type" ويحط قيمته في المتغير type، والقيمة توصل دايماً String.
- {#t-c-throws} **throws FileNotFoundException / IOException**: tells Java the method may fail when it opens or writes a file.
  ع: throws FileNotFoundException / IOException: تقول للجافا إن الدالة ممكن تفشل وهي تفتح ملف أو تكتب فيه.
:::

- [[t-c-post|@POST]]: يقول إن الخدمة تشتغل لما الفورم ينرسل بطريقة POST، وهو نفسه جواب Task 3.
- [[t-c-path|@Path]]: عنوان الخدمة. لازم يطابق الـ action حق الفورم بالضبط، ولو نسيته تنقص درجة.
- [[t-c-consumes|@Consumes]]: يحدد نوع البيانات الجاية. البيانات جاية من فورم، فنكتب APPLICATION_FORM_URLENCODED (انتبه للتهجئة).
- [[t-c-produces|@Produces]]: يحدد نوع الرد. السؤال دايماً يطلب الناتج كـ HTML، فنكتب TEXT_HTML.
- [[t-c-method|public String]]: الدالة لازم تكون public بحرف صغير، وترجع String لأن الرد نص HTML.
- [[t-c-formparam|@FormParam]]: كل حقل في الفورم له سطر واحد. الاسم بين القوسين لازم يطابق الـ name في الـ input. والقيمة توصل نص دايماً، حتى لو كانت رقم.
- [[t-c-throws|throws]]: نكتبها لأننا نفتح ملف. استخدم FileNotFoundException للقراءة، وأضف IOException لو بتكتب في الملف.

### قراءة ملف JSON · Reading the JSON file {#p-code-read}

::: terms
- {#t-c-reader} **JsonReader reader = Json.createReader(new FileReader("file.json"))**: opens the JSON file for reading.
  ع: `JsonReader reader = Json.createReader(new FileReader("file.json"))`: يفتح ملف JSON للقراءة.
- {#t-c-readobject} **JsonObject file = reader.readObject()**: reads the whole file as one object. Use it when the file starts with { "Name": [ ... ] }.
  ع: `JsonObject file = reader.readObject()`: يقرأ الملف كله ككائن واحد، تستخدمه لما الملف يبدأ بـ { "Name": [ ... ] }.
- {#t-c-readarray} **JsonArray arr = reader.readArray()**: reads the whole file as an array. Use it only when the file is [ ... ] with no name.
  ع: `JsonArray arr = reader.readArray()`: يقرأ الملف كله كمصفوفة، بس لما الملف [ ... ] بدون اسم.
- {#t-c-close} **reader.close()**: closes the file after reading.
  ع: `reader.close()`: يقفل الملف بعد القراءة.
- {#t-c-getjsonarray} **file.getJsonArray("Name")**: takes the named array out of the object.
  ع: `file.getJsonArray("Name")`: يطلّع المصفوفة اللي لها اسم من الكائن.
:::

- [[t-c-reader|Json.createReader]]: يفتح الملف. اسم الملف بين علامتي التنصيص لازم يكون نفس الاسم في السؤال.
- [[t-c-readobject|readObject()]]: نستخدمه لما الملف يبدأ باسم وبعده مصفوفة. وهذي حالة أغلب السيناريوهات.
- [[t-c-readarray|readArray()]]: نستخدمه بس لما الملف مصفوفة عارية بدون اسم.
- [[t-c-close|close()]]: يقفل الملف. عادةً تنحط بعد القراءة مباشرة.
- [[t-c-getjsonarray|getJsonArray]]: بعد ما قرأت الملف كـ object، هذا السطر يطلع المصفوفة. الاسم بين القوسين هو الاسم اللي قبل المصفوفة في القالب.

### اللف والمقارنة · Looping and comparing {#p-code-loop}

::: terms
- {#t-c-for} **for (int i = 0; i < arr.size(); i++)**: repeats once for every element of the array.
  ع: `for (int i = 0; i < arr.size(); i++)`: يتكرر مرة لكل عنصر في المصفوفة.
- {#t-c-getjsonobject} **JsonObject item = arr.getJsonObject(i)**: takes element number i as an object.
  ع: `JsonObject item = arr.getJsonObject(i)`: ياخذ العنصر رقم i ككائن.
- {#t-c-getstring} **item.getString("rate")**: reads the text value of the field "rate".
  ع: `item.getString("rate")`: يقرأ القيمة النصية للحقل "rate".
- {#t-c-equals} **a.equals(b)**: compares two Strings by their text. == compares something else and gives wrong results.
  ع: `a.equals(b)`: يقارن نصين بمحتواهم، و == يقارن شي ثاني ويطلع نتايج غلط.
- {#t-c-break} **break**: stops the loop as soon as the match is found.
  ع: break: يوقف اللوب أول ما يلاقي المطابق.
- {#t-c-getnumber} **item.getJsonNumber("gradePoints").doubleValue()**: reads a field whose value is a number, not text.
  ع: `item.getJsonNumber("gradePoints").doubleValue()`: يقرأ حقل قيمته رقم، مو نص.
:::

- [[t-c-for|for]]: يلف على كل عناصر المصفوفة. والـ size() يعطيك عددها.
- [[t-c-getjsonobject|getJsonObject(i)]]: يجيب العنصر رقم i، وكل عنصر فيه حقول.
- [[t-c-getstring|getString]]: يقرأ قيمة حقل نصي. أغلب القيم في الامتحان نصوص مثل "0.50"، فهذا السطر هو الأكثر تكرار.
- [[t-c-equals|equals]]: للمقارنة بين نصين، مثل مقارنة نوع العملة باختيار المستخدم. لا تستخدم == مع النصوص.
- [[t-c-break|break]]: يوقف اللف لما تلاقي العنصر المطلوب، فما يكمّل على الباقي.
- [[t-c-getnumber|getJsonNumber]]: لما القيمة رقم بدون علامتي تنصيص، مثل gradePoints في سيناريو المعدل.

### تحويل القيم والحساب · Converting values {#p-code-convert}

::: terms
- {#t-c-parsedouble} **Double.parseDouble("0.50")**: turns text into a decimal number so you can calculate with it.
  ع: `Double.parseDouble("0.50")`: يحوّل النص لرقم عشري عشان تحسب فيه.
- {#t-c-parseint} **Integer.parseInt("3")**: turns text into a whole number (e.g. a quantity).
  ع: `Integer.parseInt("3")`: يحوّل النص لرقم صحيح (مثل الكمية).
- {#t-c-trim} **s.trim()**: removes spaces at the start and end of a String.
  ع: `s.trim()`: يشيل المسافات من بداية ونهاية النص.
- {#t-c-split} **s.split("-")**: cuts a String into parts at every "-" (e.g. "3-1" becomes "3" and "1").
  ع: `s.split("-")`: يقطع النص لأجزاء عند كل "-" (مثلاً "3-1" يصير "3" و "1").
- {#t-c-tokenizer} **StringTokenizer st = new StringTokenizer(courses, ",")**: cuts a String into pieces at every comma; hasMoreTokens() asks if a piece is left, nextToken() gives the next piece.
  ع: `StringTokenizer st = new StringTokenizer(courses, ",")`: يقطع النص لقطع عند كل فاصلة. hasMoreTokens() يسأل هل باقي قطعة، و nextToken() يعطيك القطعة الجاية.
:::

- [[t-c-parsedouble|Double.parseDouble]]: الـ @FormParam والـ getString يعطونك نصوص، وما تقدر تضرب نص. فتحوّله لرقم قبل المعادلة.
- [[t-c-parseint|Integer.parseInt]]: نفس الشي للأرقام الصحيحة، مثل الكمية أو عدد الأهداف.
- [[t-c-trim|trim()]]: يشيل المسافات الزايدة، مثل "Manchester City " في سيناريو الدوري.
- [[t-c-split|split]]: يقسم النتيجة "3-1" لرقمين عشان تقارن بينهم.
- [[t-c-tokenizer|StringTokenizer]]: يقسم قائمة المواد المفصولة بفواصل في سيناريو المعدل، وهو موجود في الورقة نفسها.

### الرد · Returning the answer {#p-code-return}

::: terms
- {#t-c-return} **return "<p>Total: " + result + "</p>"**: sends the result back to the browser as a small piece of HTML.
  ع: `return "<p>Total: " + result + "</p>"`: يرجّع النتيجة للمتصفح كقطعة HTML صغيرة.
:::

[[t-c-return|return]] هو آخر سطر في الدالة. نرجّع الناتج داخل HTML لأن الـ @Produces يقول TEXT_HTML. ولو كتبت "" + result بس، الجواب برضو ينقبل.

### كتابة ملف JSON (النمط B) · Writing to the JSON file {#p-code-write}

::: terms
- {#t-c-arraybuilder} **JsonArrayBuilder builder = Json.createArrayBuilder()**: makes an empty, editable array.
  ع: `JsonArrayBuilder builder = Json.createArrayBuilder()`: يسوي مصفوفة فاضية تقدر تعدّل عليها.
- {#t-c-builderadd} **builder.add(old.getJsonObject(i))**: copies one old element into the new array.
  ع: `builder.add(old.getJsonObject(i))`: ينسخ عنصر قديم للمصفوفة الجديدة.
- {#t-c-objectbuilder} **Json.createObjectBuilder().add("type", type).add("result", "" + result).build()**: builds one new JSON object field by field; build() finishes it.
  ع: `Json.createObjectBuilder().add("type", type).add("result", "" + result).build()`: يبني كائن JSON جديد حقل حقل، و build() يقفله.
- {#t-c-writer} **JsonWriter writer = Json.createWriter(new FileWriter("transactions.json"))**: opens the file for writing.
  ع: `JsonWriter writer = Json.createWriter(new FileWriter("transactions.json"))`: يفتح الملف للكتابة.
- {#t-c-writearray} **writer.writeArray(builder.build())**: writes the finished array into the file; then writer.close() saves and closes it.
  ع: `writer.writeArray(builder.build())`: يكتب المصفوفة الجاهزة في الملف، وبعدها writer.close() يحفظ ويقفل.
:::

ليش كل هالخطوات؟ لأن الـ JsonArray **ما ينعدّل**، فالإضافة على الملف تصير كذا:

- [[t-c-arraybuilder|createArrayBuilder]]: نسوي مصفوفة جديدة فاضية تقبل الإضافة.
- [[t-c-builderadd|builder.add]]: نلف على المصفوفة القديمة وننسخ كل عنصر فيها.
- [[t-c-objectbuilder|createObjectBuilder]]: نبني العملية الجديدة حقل حقل، وفي الأخير build().
- [[t-c-writer|createWriter]]: نفتح نفس الملف للكتابة.
- [[t-c-writearray|writeArray]]: نكتب المصفوفة الكاملة، وبعدها close() عشان ينحفظ.

### فورم HTML · The HTML form {#p-code-html}

::: terms
- {#t-c-form} **<form action="./convert" method="post">**: the form sends its fields to the service at ./convert using POST.
  ع: `<form action="./convert" method="post">`: الفورم يرسل حقوله للخدمة في ./convert بطريقة POST.
- {#t-c-label} **<label>Amount:</label>**: the text the user sees next to a field.
  ع: `<label>Amount:</label>`: النص اللي يشوفه المستخدم جنب الحقل.
- {#t-c-input} **<input type="number" step="any" name="sourceAmount" id="sourceAmount" />**: a box for a number; step="any" allows decimals; name must match @FormParam.
  ع: `<input type="number" step="any" name="sourceAmount" id="sourceAmount" />`: خانة لرقم، و step="any" يسمح بالكسور، والـ name لازم يطابق @FormParam.
- {#t-c-select} **<select name="type"><option value="USD">USD</option></select>**: a drop-down list for fixed choices; the chosen value is sent under the select's name.
  ع: `<select name="type"><option value="USD">USD</option></select>`: قائمة منسدلة للخيارات الثابتة، والقيمة المختارة تنرسل باسم الـ select.
- {#t-c-submit} **<input type="submit" value="Convert" />**: the button that sends the form.
  ع: `<input type="submit" value="Convert" />`: الزر اللي يرسل الفورم.
:::

- [[t-c-form|form]]: الـ action لازم يطابق الـ @Path، والـ method لازم يكون post.
- [[t-c-label|label]]: النص اللي يشوفه المستخدم. انتبه للتهجئة: label مو lable.
- [[t-c-input|input]]: للأرقام نكتب type="number" step="any". والـ name هو اللي يربط الحقل بالـ @FormParam.
- [[t-c-select|select]]: نستخدمه لما الخيارات ثابتة، مثل العملات أو أنواع التحويل أو الأكل. المصحح يحب يشوفه بدل حقل نص حر.
- [[t-c-submit|submit]]: زر الإرسال.

::: q html-page
- الهيكل: html ثم head وفيه title اسمه BorrowingPage، ثم body.
- فورم `method="post"` و `action="./borrow"`، لأن الخدمة اسمها borrow.
- لكل قيمة (رقم الكتاب، واسمه، وعدد الأيام) label و input، وفي الآخر زر الإرسال. الفورم لحاله عليه سبع درجات.
:::

:::: reveal أظهر الحل: BorrowingPage
```html
<html>
  <head>
    <title>BorrowingPage</title>
  </head>
  <body>
    <form method="post" action="./borrow">
      <label>Book ID:</label> <input type="text" name="bookID" />
      <label>Book name:</label> <input type="text" name="bookName" />
      <label>Number of days:</label> <input type="number" name="days" />
      <input type="submit" value="Borrow" />
    </form>
  </body>
</html>
```
::::

### الصورة الكاملة: من الفورم إلى الناتج · The whole flow {#p-code-flow}

::: ex
1) المستخدم يعبّي الفورم ويضغط submit.
2) المتصفح يرسل الحقول بطريقة POST إلى العنوان اللي في action.
3) الخدمة اللي الـ @Path حقها يطابق العنوان تستقبل الطلب.
4) كل @FormParam ياخذ قيمة الحقل اللي اسمه نفس الاسم.
5) الكود يفتح ملف JSON، ويلف، ويلاقي العنصر، ويقرأ القيمة، ويحوّلها لرقم، ويحسب.
6) الـ return يرجّع الناتج كـ HTML، والمتصفح يعرضه.
:::
