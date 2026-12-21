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

## القالب الثابت · The Part III template {#p-template old="s7-1,s7-2" keys="scenario-a,scenario-b,scenario-c,scenario-none" src="All Part III papers; FQA-Answers:p7"}

::: terms
- {#t-task1} **Task 1 (20–25 marks)**: write the RESTful service with its annotations and read the JSON file with Json, JsonObject and JsonArray.
- {#t-task2} **Task 2 (14–15)**: write the HTML page whose form calls the service.
- {#t-task3} **Task 3 (4)**: name the parameter type and the HTTP method. The answer is always: form parameters (@FormParam) and POST.
- {#t-task4} **Task 4 (4–6)**: compare web, native and hybrid apps from one angle, and suggest hardware.
- {#t-path} **@Path**: the service address. It must match the form's action.
- {#t-consumes} **@Consumes(MediaType.APPLICATION_FORM_URLENCODED)**: the input comes from an HTML form.
- {#t-produces} **@Produces(MediaType.TEXT_HTML)**: the result is returned as HTML.
- {#t-formparam} **@FormParam("name")**: reads one form field; the name must equal the input's name attribute.
- {#t-readobject} **readObject() + getJsonArray("Name")**: use when the file starts with { "Name": [ ... ] }: the file is an object holding a named array.
- {#t-readarray} **readArray()**: use only when the file is a bare array [ ... ].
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
- {#t-angle-skills} **Angle 2 — development skills**: Native needs a specialised skillset for each platform and is time-consuming to develop and port. Web needs less skill and experience (HTML5, CSS3, JavaScript). Hybrid needs no native skills; web skills allow quick deployment to many platforms without knowing device-specific APIs.
- {#t-angle-native} **Angle 3 — native pros and cons**: Pros: better performance, full hardware use, distribution and quality control through app stores. Cons: time-consuming and hard to develop, hard to port to another platform, needs specialised skills.
- {#t-angle-resp} **Angle 4 — responsiveness**: Native apps are the most efficient and responsive. Web apps are slower to load and less responsive, but responsive design adapts their layout to any screen. Hybrid apps run web code in a native web view and use plug-ins for device features.
:::

Task 4 جا في الأوراق التسع كلها، بس كل مرة بزاوية: [[t-angle-hw|الهاردوير]]، أو [[t-angle-skills|المهارات]]، أو [[t-angle-native|مميزات وعيوب الـ native]]، أو [[t-angle-resp|الاستجابة]]. اقرأ السؤال، واختر الزاوية، واكتب ثلاث نقاط (native و web و hybrid)، وأضف اقتراح هاردوير لو طُلب.

::: q task4
الدرجة على شيئين: المقارنة الصحيحة حسب الزاوية المطلوبة، واقتراح هاردوير يناسب القصة. لا تكتب إن تطبيق الويب يستخدم plug-ins، لأنها حق الـ hybrid.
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

اقتراح TravelFare من الإجابة النموذجية، والباقي اقتراحات منّا مبنية على قائمة الـ plug-ins في الكتاب، وأي اقتراح منطقي يناسب القصة ينقبل.

## النمط A: بحث وضرب · Pattern A — lookup & multiply {#p-pattern-a old="s7-3,s7-3-1,s7-4" keys="scenario-a" src="TM352-Mock_Exam.docx; FQA-Answers:p6-p8; Fianl-1; Fianl-3; Fianl-4"}

::: terms
- {#t-pattern-a} **Pattern A**: loop the array, find the element whose key matches the user's choice, read its value, and put it in the formula.
- {#t-parse} **Double.parseDouble()**: values in these files are strings like "0.50", so parse them before you calculate.
:::

النمط هذا خمس سيناريوهات، وكلها نفس [[t-pattern-a|الخطوات]]: لف، ولاقي، واقرأ، واحسب. والقيم في الملفات نصوص، فلازم [[t-parse|تحوّلها لرقم]].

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

## تحويل JSON إلى XML · JSON → XML {#p-xml old="s7-6" keys="json-to-xml" src="FQA-Answers:p8; Mock24-25-Solved:p4; Mock25-26-Solved:p9"}

::: terms
- {#t-root} **Root element**: one element that wraps everything, named after the array.
- {#t-item} **Item element**: one element for each array item, with a singular name (Club, employee).
- {#t-nospace} **No spaces in names**: XML element names cannot contain spaces, so "Matches played" becomes MatchesPlayed.
:::

القواعد ثلاث: [[t-root|عنصر جذر]] واحد، و[[t-item|عنصر لكل عنصر في المصفوفة]] وداخله عنصر لكل حقل، و[[t-nospace|بدون مسافات]] في الأسماء.

::: q json-to-xml
جا ثلاث مرات. أكثر خطأ يسقط الدرجة هو المسافة في اسم العنصر: Premier League تصير PremierLeague، و Matches played تصير MatchesPlayed.
:::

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

## النمط C: تجميع · Pattern C — aggregate {#p-pattern-c old="s7-3-3,s7-4-7" keys="scenario-c" src="Fianl-5:p1; Mock25-26-Solved:p5-p8"}

::: terms
- {#t-pattern-c} **Pattern C**: loop over every element (or every file) and add up or average the values.
- {#t-trim} **trim()**: removes spaces at the start and end of a string. Needed when the file has values like "Manchester City ".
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
- {#t-writer} **Json.createWriter(new FileWriter(...))**: opens the file for writing; call writeArray(...) then close().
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
:::

تحويل بين g و kg و mg بـ if و else بس. مثال الورقة: 100 جرام تصير «the value is 0.1 KG».

::: trick
Q: The paper says kilograms to milligrams = kilograms × 100000 (physically it is × 1,000,000). Which one do you write?
A: The paper's formula, × 100000. The marker grades against the paper.

لا تصحّح الورقة. [[t-paperformula|اكتب معادلتها]] زي ما هي.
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

## إكمال رسالة SOAP · SOAP completion {#p-soap old="s7-7" keys="soap-complete" src="TM352-Mock_Exam.docx p.4"}

::: terms
- {#t-soapresp} **SOAP response element**: the operation name followed by "Response" (ns2:areaOfCircleResponse); the result goes inside a return element.
- {#t-closetag} **Matching tags**: every opening tag must close with exactly the same name.
:::

خدمة areaOfCircle (المساحة = 3.14 × r²) ونصف القطر 2.0. الـ response اسمه [[t-soapresp|اسم العملية + Response]]، والقيمة داخل return. وفي الـ request غلطة لازم تصلّحها: [[t-closetag|الوسم يقفل باسم ثاني]].

::: q soap-complete
الحل نقطتين: صلّح الإغلاق في الـ request ليصير areaOfCircle، واكتب الـ response باسم areaOfCircleResponse وداخله return بالقيمة 12.56.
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
