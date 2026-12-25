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
  ع: المعايير المفتوحة: قواعد عامة تخلي تطبيقات مختلفة على منصات مختلفة تشتغل مع بعض (interoperate)، وخدمات الويب تعتمد عليها.
- {#t-ietf} **IETF**: an open standards body that publishes Requests for Comments (RFCs) for internet standards, with no formal membership.
  ع: IETF: جهة معايير مفتوحة تنشر وثائق RFC لمعايير الإنترنت، وما فيها عضوية رسمية.
- {#t-rfc} **RFC (Request for Comments)**: a document that describes an internet standard.
  ع: الـ RFC: وثيقة تشرح معيار من معايير الإنترنت.
:::

خدمات الويب تعتمد على [[t-openstd|المعايير المفتوحة]] عشان تطبيقات مختلفة تتفاهم. والجهة اللي تنسأل عنها هي [[t-ietf|IETF]]: تنشر [[t-rfc|RFCs]] وبدون شروط عضوية رسمية.

## طرق HTTP والمنافذ · HTTP methods & ports {#wb-http old="s2-2,s2-2-1,s2-2-2" src="T/F:p2,p4,p5,p8,p10"}

::: terms
- {#t-get} **GET**: asks the server to send back a resource. The data goes in the URL.
  ع: GET: يطلب من السيرفر يرجّع مورد، والبيانات تنحط في الرابط.
- {#t-post} **POST**: sends data to the server inside the request body, like a form. It is safer than GET because the data is not in the URL.
  ع: POST: يرسل البيانات للسيرفر داخل جسم الطلب، مثل الفورم. أأمن من GET لأن البيانات ما تطلع في الرابط.
- {#t-head} **HEAD**: like GET, but the server returns only the headers, no body. It does not change anything.
  ع: HEAD: مثل GET، بس السيرفر يرجّع الهيدرز بس بدون المحتوى، وما يغيّر أي شي.
- {#t-tcpport} **Port number**: the IP address finds the computer; the TCP port number finds the application on it.
  ع: رقم المنفذ: عنوان IP يلاقي الجهاز، ورقم منفذ TCP يلاقي التطبيق اللي عليه.
- {#t-port80} **Port 80**: HTTP. **Port 53**: DNS.
  ع: المنفذ 80 للـ HTTP، والمنفذ 53 للـ DNS.
- {#t-formaction} **Form action and method**: in an HTML form, action is the destination URL that receives the submitted data; method says GET or POST.
  ع: action و method في الفورم: الـ action هو الرابط اللي يستقبل البيانات المرسلة، والـ method يحدد GET أو POST.
- {#t-transport} **Transport layer (OSI)**: the layer that carries data reliably between points on a network; TCP and UDP are its protocols.
  ع: طبقة النقل (OSI): الطبقة اللي توصّل البيانات بين أطراف الشبكة وتتأكد إنها وصلت، وبروتوكولاتها TCP و UDP.
:::

[[t-get|GET]] يحط البيانات في الرابط، و[[t-post|POST]] يحطها في جسم الطلب، فهو أأمن. و[[t-head|HEAD]] يجيب الهيدرز بس وما يعدّل شي.

وفي فورم HTML، الـ [[t-formaction|action]] هو **وين تروح البيانات**، والـ method هو **كيف تروح** (GET أو POST). والـ TCP والـ UDP بروتوكولات من [[t-transport|طبقة النقل]] في نموذج OSI. هالمعلومة الأخيرة من مفتاح إجابة الاختبار بس، وما لقيتها في الكتب.

عنوان IP يحدد الجهاز، و[[t-tcpport|المنفذ]] يحدد التطبيق. المنفذ Port 53 للـ DNS مو للـ HTTP، والـ HTTP على [[t-port80|المنفذ 80]].

::: trick
Q: HEAD is an HTTP method used for modifying files on the server.
A: False. HEAD only requests the headers of a resource, without the body.

جا مرتين. و[[t-head|HEAD]] ما يعدّل أي شي. وانتبه لفخ ثاني: «POST أقل أماناً من GET» خطأ، والعكس هو الصح.
:::

## نمط MVC · Model–View–Controller {#wb-mvc old="s2-3" src="T/F:p1-p2; Review:q1,q47; part1-examples:p2"}

::: terms
- {#t-model} **Model**: the data and the business logic.
  ع: الـ Model: البيانات ومنطق العمل (business logic).
- {#t-view} **View**: shows the content to the user.
  ع: الـ View: يعرض المحتوى للمستخدم.
- {#t-controller} **Controller**: takes the user's input and controls the interaction between the Model and the View.
  ع: الـ Controller: يستقبل مدخلات المستخدم وينظّم التفاعل بين الـ Model والـ View.
:::

تصميم الويب عادةً يتبع MVC: [[t-model|Model]] للبيانات، و[[t-view|View]] للعرض، و[[t-controller|Controller]] يستقبل المدخلات وينظّم التفاعل بينهم.

::: fig mvc
:::

::: trick
Q: The controller module of the MVC pattern is responsible for viewing content to the user.
A: False. Viewing content is the job of the View; the Controller handles input and the Model–View interaction.

العرض شغل [[t-view|View]]. والجملة الثانية في الاختبارات («الـ Controller ينظّم التفاعل بين Model و View») صح.
:::

::: fix
Q: Controller component of the MVC design pattern is responsible for the business logic.
A: False by the book: the Model holds the data and the business logic. One answer key marked it True.

مفتاح ورقة وحدة قال صح، بس الكتاب واضح: «Model: Data and business logic». منطق العمل في [[t-model|Model]]، والـ [[t-controller|Controller]] يستقبل المدخلات وينظّم التفاعل.
:::

## SOAP مقابل REST {#wb-soap old="s2-4" src="T/F:p1,p5,p7,p8,p10; Fall23 notes p.1; Final Mock (MCQ); Fall2025-26-KSA; 3in1:p2; part1-examples:p1-p2"}

::: terms
- {#t-soap} **SOAP**: a web service whose messages are XML documents (Envelope, Header, Body). Not JSON, and not sent in the URI.
  ع: SOAP: خدمة ويب رسائلها ملفات XML (Envelope و Header و Body)، مو JSON وما تنرسل في الرابط.
- {#t-rest} **REST**: a web service where each request is sent as a URI (every resource has its own URL); the data is often JSON.
  ع: REST: خدمة ويب كل طلب فيها ينرسل كرابط URI (كل مورد له رابطه)، والبيانات غالباً JSON.
- {#t-reststd} **REST standards**: REST uses the normal web standards HTTP, URL, XML and HTML, so its data is usable by machines and humans.
  ع: معايير REST: يستخدم معايير الويب العادية HTTP و URL و XML و HTML، فبياناته يقدر يستخدمها الإنسان والآلة.
- {#t-soapnode} **SOAP node**: any software agent that sends and receives SOAP messages.
  ع: SOAP node: أي برنامج يرسل ويستقبل رسائل SOAP.
- {#t-restname} **REST**: stands for Representational State Transfer.
  ع: REST: اختصار Representational State Transfer.
:::

الفرق بجملة: [[t-soap|SOAP]] رسائله XML، و[[t-rest|REST]] طلبه URI وبياناته غالباً JSON. واسمه الكامل [[t-restname|Representational State Transfer]].

انتبه لجملة «REST ينتقل كـ JSON»: نفس الجملة جت في ورقتين بمفتاحين مختلفين. مفتاح 2022/2023 Fall قال صح، ومفتاح 2025/2026 Fall KSA قال **خطأ**. الأحدث هو الأدق: الطلب يروح كـ URI، و JSON مجرد شكل للبيانات. ونفس الشي في سؤال الاختيار (Html و XML و JSON و None): الجواب None، وجا مرتين.

والـ REST يعتمد على [[t-reststd|معايير الويب العادية]]: HTTP و URL و XML و HTML. وأي برنامج يرسل ويستقبل رسائل SOAP اسمه [[t-soapnode|SOAP node]].

| | REST | SOAP |
|---|---|---|
| النوع | أسلوب (style) بدون حالة | معيار من W3C |
| النقل | HTTP أو HTTPS | HTTP و HTTPS، وممكن SMTP و FTP |
| الطلب | URI | XML |
| الرد | XML أو JSON أو نص | XML |
| النية | من الـ URI وطريقة HTTP | لازم نقرأ محتوى الرسالة |

::: trick
Q: In a SOAP web service the request is transported as URI.
A: False. SOAP requests are XML messages; the URI belongs to REST.

جا ثلاث مرات، ومعه «SOAP يستخدم JSON» خطأ كذلك. أي شي غير XML مع [[t-soap|SOAP]] غلط. وبالعكس: «SOAP messages contain XML document» صح.
:::

حل سؤال **إكمال رسالة SOAP** موجود في الملف العملي.

## JSON الصحيح · Valid JSON {#wb-json old="s2-5" src="T/F:p5,p6"}

::: terms
- {#t-json} **Valid JSON name/value pair**: the name is in double quotes; the value is a string, number, true/false, null, an object or an array. Examples: {"key":"123"} and "Name":null.
  ع: زوج JSON صحيح: الاسم بين علامتي تنصيص، والقيمة نص أو رقم أو true/false أو null أو كائن أو مصفوفة. مثالين: {"key":"123"} و "Name":null.
:::

القاعدة: الاسم دايماً بين علامتي تنصيص، والقيمة ممكن تكون null. فالمثالين في [[t-json|الـ terms]] صحيحين. وتحويل JSON إلى XML موجود في الملف العملي.

::: essay Review q1, q47 fig=mvc @wb-mvc | Web design typically follows the model-view-controller (MVC) pattern. Explain it.
A: Model: the application's data and logic. View: displays the data to the user. Controller: handles user input and updates the model or the view.

جملة لكل حرف من الثلاثة.
:::
