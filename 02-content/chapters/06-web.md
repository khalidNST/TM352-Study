---
num: 6
old: 2
slug: web
topic: web
label: WEB
en: Web *Foundations*
ar: أساسيات الويب وخدمات الويب
block: Block 1 · Parts 1–4
block1: true
---

## المعايير المفتوحة · Open standards {#wb-standards old="s2-1" src="FQA-Answers:p2-p3"}

::: terms
- {#t-openstd} **Open standards**: public rules that let different applications on different platforms work together (interoperate). Web services depend on them.
- {#t-ietf} **IETF**: an open standards body that publishes Requests for Comments (RFCs) for internet standards, with no formal membership.
- {#t-rfc} **RFC (Request for Comments)**: a document that describes an internet standard.
:::

خدمات الويب تعتمد على [[t-openstd|المعايير المفتوحة]] عشان تطبيقات مختلفة تتفاهم. والجهة اللي تنسأل عنها هي [[t-ietf|IETF]]: تنشر [[t-rfc|RFCs]] وبدون شروط عضوية رسمية.

## طرق HTTP والمنافذ · HTTP methods & ports {#wb-http old="s2-2,s2-2-1,s2-2-2" src="T/F:p2,p4,p5,p8,p10"}

::: terms
- {#t-get} **GET**: asks the server to send back a resource. The data goes in the URL.
- {#t-post} **POST**: sends data to the server inside the request body, like a form. It is safer than GET because the data is not in the URL.
- {#t-head} **HEAD**: like GET, but the server returns only the headers, no body. It does not change anything.
- {#t-tcpport} **Port number**: the IP address finds the computer; the TCP port number finds the application on it.
- {#t-port80} **Port 80**: HTTP. **Port 53**: DNS.
:::

[[t-get|GET]] يحط البيانات في الرابط، و[[t-post|POST]] يحطها في جسم الطلب، فهو أأمن. و[[t-head|HEAD]] يجيب الهيدرز بس وما يعدّل شي.

عنوان IP يحدد الجهاز، و[[t-tcpport|المنفذ]] يحدد التطبيق. المنفذ Port 53 للـ DNS مو للـ HTTP، والـ HTTP على [[t-port80|المنفذ 80]].

::: trick
Q: HEAD is an HTTP method used for modifying files on the server.
A: False. HEAD only requests the headers of a resource, without the body.

جا مرتين. و[[t-head|HEAD]] ما يعدّل أي شي. وانتبه لفخ ثاني: «POST أقل أماناً من GET» خطأ، والعكس هو الصح.
:::

## نمط MVC · Model–View–Controller {#wb-mvc old="s2-3" src="T/F:p1-p2; Review:q1,q47"}

::: terms
- {#t-model} **Model**: the data and the business logic.
- {#t-view} **View**: shows the content to the user.
- {#t-controller} **Controller**: takes the user's input and controls the interaction between the Model and the View.
:::

تصميم الويب عادةً يتبع MVC: [[t-model|Model]] للبيانات، و[[t-view|View]] للعرض، و[[t-controller|Controller]] يستقبل المدخلات وينظّم التفاعل بينهم.

::: trick
Q: The controller module of the MVC pattern is responsible for viewing content to the user.
A: False. Viewing content is the job of the View; the Controller handles input and the Model–View interaction.

العرض شغل [[t-view|View]]. والجملة الثانية في الاختبارات («الـ Controller ينظّم التفاعل بين Model و View») صح.
:::

## SOAP مقابل REST {#wb-soap old="s2-4" src="T/F:p1,p5,p7,p8,p10"}

::: terms
- {#t-soap} **SOAP**: a web service whose messages are XML documents (Envelope, Header, Body). Not JSON, and not sent in the URI.
- {#t-rest} **REST**: a web service where each request is sent as a URI (every resource has its own URL); the data is often JSON.
:::

الفرق بجملة: [[t-soap|SOAP]] رسائله XML، و[[t-rest|REST]] طلبه URI وبياناته غالباً JSON. ومفاتيح الإجابة اعتبرت الجملتين «REST ينتقل كـ URI» و«كـ JSON» صح.

::: trick
Q: In a SOAP web service the request is transported as URI.
A: False. SOAP requests are XML messages; the URI belongs to REST.

جا مرتين، ومعه «SOAP يستخدم JSON» خطأ كذلك. أي شي غير XML مع [[t-soap|SOAP]] غلط.
:::

حل سؤال **إكمال رسالة SOAP** موجود في الملف العملي.

## JSON الصحيح · Valid JSON {#wb-json old="s2-5" src="T/F:p5,p6"}

::: terms
- {#t-json} **Valid JSON name/value pair**: the name is in double quotes; the value is a string, number, true/false, null, an object or an array. Examples: {"key":"123"} and "Name":null.
:::

القاعدة: الاسم دايماً بين علامتي تنصيص، والقيمة ممكن تكون null. فالمثالين في [[t-json|الـ terms]] صحيحين. وتحويل JSON إلى XML موجود في الملف العملي.

::: essay Review q1, q47 @wb-mvc | Web design typically follows the model-view-controller (MVC) pattern. Explain it.
A: Model: the application's data and logic. View: displays the data to the user. Controller: handles user input and updates the model or the view.

جملة لكل حرف من الثلاثة.
:::
