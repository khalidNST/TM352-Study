---
num: 7
slug: practical
topic: practical
label: PRACTICAL
en: Part *III*
ar: العملي: سيناريو RESTful و JSON→XML و SOAP
block: Part III · 50 marks
practical: true
---

## 7.1 شكل السؤال · The fixed template {#s7-1 src="All Part III papers" keys="scenario"}

**كل** Part III (9 سيناريوهات) نفس القالب: قصة + ملف JSON + معادلة، وبعدها **4 Tasks**:

1. **Task 1 (20–25)**: اكتب RESTful service بالـ annotations، واقرأ الملف بـ Json / JsonObject / JsonArray.
2. **Task 2 (14–15)**: صفحة HTML فيها form تنادي الخدمة.
3. **Task 3 (4)**: نوع البارامتر وطريقة HTTP ← **دايماً: @FormParam (form parameters) + POST**.
4. **Task 4 (4–6)**: مقارنة web / native / hybrid (القسم 7.5).

السيناريوهات تنقسم **3 أنماط**:

| النمط | السيناريوهات | المنطق |
|---|---|---|
| **A** بحث وضرب | Money2Home، TravelFare، Uber، Restaurant، Calories | لف على المصفوفة، لاقي المفتاح، اقرأ القيمة، احسب |
| **B** كتابة/إضافة للملف | Metric + transactions.json | احسب بـ if/else ثم أضف العملية للملف |
| **C** تجميع على الكل | Premier League، GPA | لف على كل شي واجمع/احسب معدل |
| بدون ملف | Weight converter (Mock 24-25) | if/else بس |

## 7.2 القالب الذهبي مشروح سطر سطر · Master template {#s7-2 src="FQA-Answers:p7"}

احفظ هذا القالب. كل سيناريو يتغيّر فيه **اسم الملف، اسم المصفوفة، أسماء الحقول، والمعادلة** بس.

```java
@POST                                               // 1) Task 3: the HTTP method is POST
@Path("/calculateFare")                             // 2) must match the form action="./calculateFare"
@Consumes(MediaType.APPLICATION_FORM_URLENCODED)    // 3) input comes from an HTML form
@Produces(MediaType.TEXT_HTML)                      // 4) the result is returned as HTML
public String calculateFare(@FormParam("distance") String distance,   // 5) name = the input's name=""
                            @FormParam("type") String type)
                            throws FileNotFoundException {
    JsonReader reader = Json.createReader(new FileReader("FareRates.json")); // 6) open the file
    JsonObject file = reader.readObject();          // 7) file starts with { "FareRates": [ ... ] } -> OBJECT
    reader.close();                                 // 8) always close the reader
    JsonArray rates = file.getJsonArray("FareRates"); // 9) take the named array out of the object
    double rate = 0;
    for (int i = 0; i < rates.size(); i++) {        // 10) loop the array
        JsonObject mode = rates.getJsonObject(i);   // 11) one element
        if (mode.getString("type").equals(type)) {  // 12) compare strings with .equals, never ==
            rate = Double.parseDouble(mode.getString("rate")); // 13) values are strings "0.50" -> parse
            break;
        }
    }
    double totalFare = Double.parseDouble(distance) * rate;   // 14) the formula from the paper
    return "<p>Total fare: " + totalFare + "</p>";            // 15) return HTML text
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

::: trap
**أهم فخ:** لو القالب يبدأ بـ `"Name": [ ... ]` فالملف **object** ← `readObject()` ثم `getJsonArray("Name")`. استخدم `readArray()` **بس** لما الملف مصفوفة عارية `[ ... ]`. ولو القالب مو معطى (Uber) اكتب افتراضك كتعليق.
:::

::: def
Task 3 answer: the parameters are form parameters (@FormParam) and the HTTP method is POST.
:::

## 7.3 الأنماط محلولة · Patterns A, B, C {#s7-3 src="FQA-Answers:p7; Fianl-2:p1; Fianl-5:p1"}

### 7.3.1 النمط A: بحث وضرب (TravelFare) {#s7-3-1 src="FQA-Answers:p7"}

هو القالب نفسه في 7.2: لف ← لاقي `type` ← اقرأ `rate` ← اضرب في `distance`.

### 7.3.2 النمط B: إضافة للملف (Metric converter) {#s7-3-2 src="Fianl-2:p1"}

المعادلات من الورقة: Length: ft = m × 3.2808، Temperature: °C = K − 273.15، Weight: lb = kg × 2.2046. المطلوب كمان **تضيف العملية** لملف `transactions.json` (مصفوفة عمليات).

::: trap
**JsonArray غير قابل للتعديل (immutable)**. ما تقدر تسوي add عليه مباشرة: اقرأ القديم ← انسخه في `Json.createArrayBuilder()` ← أضف `Json.createObjectBuilder()...build()` ← اكتب بـ `Json.createWriter(new FileWriter(...))` + `writeArray` + `close()`.
:::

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

### 7.3.3 النمط C: تجميع (Premier League points) {#s7-3-3 src="Fianl-5:p1"}

الملف: `"LeagueTable": [ {"FirstTeam": "Manchester City ", "SecondTeam": "...", "Result": "3-1 "}, ... ]`. الفوز = 3، التعادل = 1، الخسارة = 0.

::: trap
القيم فيها **مسافات زايدة** (`"Manchester City "` و `"3-1 "`) ← سوّ **trim()** لكل شي. والفريق ممكن يكون **FirstTeam أو SecondTeam**، فافحص الاثنين.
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

## 7.4 السيناريوهات التسعة · All 9 scenarios {#s7-4 src="All Part III papers" keys=""}

كل سيناريو: الملف ← الفخ ← الحل كامل (Tasks 1–4) خلف زر.

### 7.4.1 Money2Home: تحويل عملة (A) {#s7-4-1 src="TM352-Mock_Exam.docx p.6"}

الملف `SAR2Any.json`: `"SAR2Any": [ {"type":"INR","rate":"21.78"}, {"type":"PR",...}, {"type":"BTK",...}, {"type":"USD","rate":"3.75"} ]`. المعادلة: targetAmount = sourceAmount × rate.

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
**Task 3:** form parameters (@FormParam), HTTP POST.
**Task 4:** زاوية «الهاردوير» من البنك (7.5.1) + اقتراح: **Camera** (تصوير إيصال التحويل/الهوية) و **fingerprint** لتأكيد العملية.
::::

### 7.4.2 TravelFare: أجرة التنقل (A) {#s7-4-2 src="FQA-Answers:p6-p8"}

هذا هو القالب الذهبي في 7.2. **Task 4:** زاوية الهاردوير + **GPS** يحدد موقع المستخدم ويحسب المسافة تلقائياً (هذا اقتراح الإجابة النموذجية).

### 7.4.3 Uber: أجرة الرحلة بخصم (A) {#s7-4-3 src="Fianl-1:p1"}

المعادلة: Trip Fare = costPerMeter × rideDistance × (1 − discount). الملف `riders.json` «مصفوفة ركاب، كل عنصر فيه rider ID ونسبة الخصم»، و**القالب مو معطى**.

::: trap
(1) **اكتب افتراضك كتعليق** لأن شكل الملف مو معطى. (2) لو الخصم مخزّن كـ "10" لازم **تقسمه على 100** قبل `(1 - discount)`.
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
**Task 3:** @FormParam + POST.
**Task 4 (زاوية المهارات):** من البنك 7.5.2.
::::

### 7.4.4 Restaurant: فاتورة المطعم (A) {#s7-4-4 src="Fianl-3:p1"}

الملف `food.json`: `"Foods": [ {"foodname":"Pasta","price":"25.25"}, {"foodname":"Burger","price":"12.50"} ]`. المعادلة: Amount = price × quantity.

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
**Task 3:** @FormParam + POST.
**Task 4:** زاوية الهاردوير + اقتراح: **Camera** (مسح QR منيو الطاولة) و **GPS** (أقرب فرع / التوصيل).
::::

### 7.4.5 Calories: السعرات (A) {#s7-4-5 src="Fianl-4:p1"}

الملف `Calories.json`: `"Calories": [ {"Food":"Apple","Serving Size":"1 (4 oz.)","Calories":"59"}, {"Food":"Broccoli","Serving Size":"1 cup","Calories":"45"} ]`.

::: trap
(1) **"Calories"** اسم المصفوفة **واسم حقل** بنفس الوقت؛ لا تلخبط. (2) **"Serving Size"** فيه مسافة، وقيمته **نص** مثل "1 cup"، فما ينفع تضرب فيه. مدخل المستخدم = **عدد الحصص**، والنتيجة = عدد الحصص × Calories.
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
**Task 3:** @FormParam + POST.
**Task 4 (المهارات + الهاردوير):** البنك 7.5.1 + 7.5.2، واقتراح: **Camera** لمسح باركود الأكل و **accelerometer** لعدّ الخطوات.
::::

### 7.4.6 Metric converter + transactions.json (B) {#s7-4-6 src="Fianl-2:p1"}

محلول كامل في 7.3.2. **Task 4 (مميزات وعيوب الـ native):** البنك 7.5.3.

### 7.4.7 Premier League points (C) {#s7-4-7 src="Fianl-5:p1"}

محلول كامل في 7.3.3. **Task 4 (المهارات + الهاردوير):** البنك 7.5.1 + 7.5.2، واقتراح: **notifications/vibration** لنتائج المباريات و **GPS** لأقرب ملعب.

### 7.4.8 GPA calculator (C) {#s7-4-8 src="Mock25-26-Solved:p5-p8"}

الخدمة تاخذ **studentID** و**أسماء مواد مفصولة بفواصل**. كل مادة لها ملف (مثلاً `TM352.json`) يبدأ بـ `"TM352": [ {"ID":"1","Name":"...","grade":59,"gradePoints":2}, ... ]`. الـ GPA = متوسط gradePoints.

::: fix
الحل المنشور يستخدم `readArray()`، لكن الملف يبدأ بـ `"TM352": [` يعني **object** ← لازم `readObject().getJsonArray(course)`. و`gradePoints` **رقم** مو نص (2.5) ← نقرأه بـ `getJsonNumber(...).doubleValue()`.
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
**Task 3:** @FormParam + POST.
**Task 4 (الاستجابة + الهاردوير):** البنك 7.5.4 + 7.5.1.
::::

### 7.4.9 Weight converter: بدون ملف (Mock 24-25) {#s7-4-9 src="Mock24-25-Solved:p6-p8"}

g ↔ kg ↔ mg بـ if/else. المثال: 100 g ← kg = «the value is 0.1 KG».

::: trap
الورقة تقول kg → mg = **× 100000** و mg → kg = **÷ 100000** (فيزيائياً الصح مليون). **استخدم معادلة الورقة** كما هي؛ هي اللي يصحّح عليها المصحح.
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
**Task 3:** @FormParam + POST.
**Task 4:** زاوية الهاردوير + اقتراح: **Camera** لتصوير ملصق الوزن، أو **voice input (microphone)** لإدخال القيمة.
::::

## 7.5 بنك إجابات Task 4 · Task 4 answer bank {#s7-5 src="B3P2:p2-p13; FQA-Answers:p8; Review:q41,q53-55,q67" keys="task4"}

Task 4 جا في **كل** الأوراق التسع، بس **الزاوية تتغير**. اقرأ السؤال، اختر الزاوية، واكتب 3 نقاط (native / web / hybrid) + اقتراح هاردوير لو طُلب.

### 7.5.1 زاوية استخدام الهاردوير {#s7-5-1 src="B3P2:p5-p13; FQA-Answers:p8"}

::: def
Native: makes full use of the device hardware (GPS, camera, microphone, accelerometer) and works most efficiently. Web: runs in the browser, so its access to the hardware is limited and less efficient. Hybrid: reaches some device functions through Cordova plug-ins from a single HTML/CSS/JavaScript code base.
:::

### 7.5.2 زاوية مهارات التطوير {#s7-5-2 src="B3P2:p4,p7,p9"}

::: def
Native: needs a specialised technical skillset for each platform, and is time-consuming to develop and port. Web: developers need less skill and experience (HTML5, CSS3, JavaScript). Hybrid: no native skills needed; existing web skills allow quick deployment to many platforms without knowing device-specific APIs.
:::

### 7.5.3 زاوية مميزات وعيوب الـ native {#s7-5-3 src="B3P2:p6-p7; Review:q41,q53-54"}

::: def
Advantages: better performance and efficiency with the OS, full use of the hardware, distribution and quality control through app stores (user ratings). Disadvantages: time-consuming and difficult to develop, hard to port to another platform (needs substantial changes), and needs specialised skills for each platform.
:::

### 7.5.4 زاوية الاستجابة {#s7-5-4 src="B3P2:p5; B3P1:p7"}

::: def
Native apps are the most efficient and responsive. Web apps are slower to load and less responsive than native apps, but a responsive web design adapts the layout to any screen size. Hybrid apps run the web code inside a native web view and reach device features through plug-ins.
:::

### 7.5.5 اقتراحات هاردوير حسب السيناريو {#s7-5-5 src="FQA-Answers:p8; B3P2:p13"}

اقتراح TravelFare (GPS) من الإجابة النموذجية. الباقي **اقتراحات منّا** مبنية على قائمة الـ plug-ins والهاردوير في الكتاب (camera، geolocation، accelerometer، vibration…)، وأي اقتراح منطقي يناسب القصة ينقبل.

| السيناريو | اقتراح |
|---|---|
| TravelFare | **GPS** يحسب المسافة (من الإجابة النموذجية) |
| Uber | **GPS** لموقع الراكب والمسافة |
| Money2Home | **Camera** للهوية/الإيصال، **fingerprint** للتأكيد |
| Restaurant | **Camera** لمسح QR، **GPS** للتوصيل |
| Calories | **Camera** لباركود الأكل، **accelerometer** للخطوات |
| Weight / Metric | **Camera** أو **microphone** للإدخال |
| Premier League | **vibration/notifications** للنتائج |
| GPA | **notifications** عند صدور الدرجات |

::: fix
إجابات Task 4 النموذجية (وملف الحل حقك) كتبت إن الـ **web app** يستخدم الهاردوير «through plug-in». الـ plug-ins (Cordova) تبع **الـ hybrid**؛ الـ web app وصوله محدود عبر المتصفح.
:::

## 7.6 تحويل JSON إلى XML {#s7-6 src="FQA-Answers:p8; Mock24-25-Solved:p4; Mock25-26-Solved:p9" keys="json-to-xml"}

جا **×3**. القواعد:
1. **عنصر جذر واحد** (root) باسم المصفوفة.
2. **عنصر لكل عنصر في المصفوفة** (اسم مفرد: Club، employee).
3. **عنصر لكل حقل**، والقيمة نص بين الوسوم.
4. **ممنوع المسافات** في أسماء العناصر: "Premier League" ← `PremierLeague`، "Matches played" ← `MatchesPlayed`.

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

## 7.7 إكمال رسالة SOAP {#s7-7 src="TM352-Mock_Exam.docx p.4" keys="soap-complete"}

السؤال (Mock 2024): خدمة `areaOfCircle` (Area = 3.14 × r²) بنصف قطر 2.0. كمّل الـ request والـ response.

::: trap
في الـ request، الوسم يفتح `<ns2:areaOfCircle>` ويقفل `</ns2:perimeter>` ← **غلط**، لازم يقفل بنفس الاسم `</ns2:areaOfCircle>`.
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

::: def
In a SOAP response the body element is the operation name followed by "Response" (e.g. ns2:areaOfCircleResponse) and the result is inside a <return> element. Every opening tag must be closed with the same name.
:::

## 7.8 أخطاء شائعة (من حلّك) · Common mistakes {#s7-8 src="Solotion.txt"}

حلّك لسيناريو Money2Home فيه هذي الأخطاء. كل واحد يكلّف درجات:

| الخطأ في حلّك | الصح |
|---|---|
| `MediaType.APPLIACTION_FORM_URLENCODED` | `APPLICATION_FORM_URLENCODED` (تهجئة) |
| `Public String Convert(...)` | `public` بحرف صغير |
| `i+--+` في الـ for | `i++` |
| `<lable>` | `<label>` |
| ما فيه `@Path` | `@Path("/convert")` يطابق `action="./convert"` |
| `reader.readArray()` والملف `"SAR2Any": [` | `readObject()` ثم `getJsonArray("SAR2Any")` |
| `<input name="type">` نص حر للعملة | `<select>` بخيارات العملات |
| `<input name="sourceAmount">` بدون نوع | `type="number" step="any"` |
| Task 4 بدون اقتراح هاردوير | أضف اقتراح (Camera / fingerprint…) |
| «web app … through plug in» | الـ plug-ins للـ **hybrid** |

## 7.9 ورقة المراجعة السريعة · Cheat sheet {#s7-9 src="Summary of chapters 1–7"}

::: ex
Part III: @POST + @Path(= form action) + @Consumes(APPLICATION_FORM_URLENCODED) + @Produces(TEXT_HTML) + @FormParam
"Name": [ ] ← readObject() + getJsonArray("Name")  |  [ ] ← readArray()
JsonArray immutable ← createArrayBuilder + createObjectBuilder + createWriter(FileWriter) + writeArray + close
قيم نصية "0.50" ← Double.parseDouble  |  قيم فيها مسافات ← trim()
Task 3 ← form parameters + POST
JSON→XML ← root + عنصر لكل item + بدون مسافات
SOAP response ← <ns2:opNameResponse><return>…</return>
:::

::: ex
Cordova ≠ Objective-C (JavaScript + plug-ins)  |  Native = full hardware
Caesar = substitution  |  DH = key exchange  |  Digest = MD5 + nonce
Integrity = not modified  |  Authenticity = who sent it
DS: sign = sender private, verify = sender public  |  Confidentiality: receiver public → receiver private
Hybrid encryption: symmetric first  |  DoS = can't access
:::

::: ex
IaaS = OS + storage + apps  |  PaaS = deploy your app  |  SaaS = use ready app
VMs don't share libs (containers do)  |  Scaling out = more instances  |  Flavors = limited configs
Horizon = dashboard  |  Glance = images  |  Nova = compute  |  Neutron = network
S3 = storage  |  Route 53 = DNS  |  CloudFront = edge cache  |  EC2 = compute
RWD = fluid + flexible images + media queries (not fixed-width)  |  Breakpoints  |  User agent → sniffing
Port 80 = HTTP  |  53 = DNS  |  HEAD = headers only  |  POST safer than GET  |  SOAP = XML  |  REST = URI
:::
