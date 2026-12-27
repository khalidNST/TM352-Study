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

## المعايير المفتوحة · Open standards {#wb-standards old="s2-1" src="FQA-Answers:p2-p3; MCQ:p1"}

::: terms
- {#t-openstd} **Open standards**: public rules that let different applications on different platforms work together (interoperate). Web services depend on them.
  ع: المعايير المفتوحة: قواعد عامة تخلي تطبيقات مختلفة على منصات مختلفة تشتغل مع بعض (interoperate)، وخدمات الويب تعتمد عليها.
- {#t-ietf} **IETF**: an open standards body that publishes Requests for Comments (RFCs) for internet standards, with no formal membership.
  ع: IETF: جهة معايير مفتوحة تنشر وثائق RFC لمعايير الإنترنت، وما فيها عضوية رسمية.
- {#t-rfc} **RFC (Request for Comments)**: a document that describes an internet standard.
  ع: الـ RFC: وثيقة تشرح معيار من معايير الإنترنت.
- {#t-httporigin} **HTTP as an open standard**: the result of cooperation between the W3C and the IETF. The W3C publishes Recommendations; the IETF publishes RFCs.
  ع: HTTP كمعيار مفتوح: طلع من تعاون W3C و IETF. الـ W3C تنشر Recommendations، والـ IETF تنشر RFCs.
:::

خدمات الويب تعتمد على [[t-openstd|المعايير المفتوحة]] عشان تطبيقات مختلفة تتفاهم. والجهة اللي تنسأل عنها هي [[t-ietf|IETF]]: تنشر [[t-rfc|RFCs]] وبدون شروط عضوية رسمية. ولو سألك عن شي طلع من تعاون W3C و IETF، فالجواب [[t-httporigin|HTTP]].

## طرق HTTP والمنافذ · HTTP methods & ports {#wb-http old="s2-2,s2-2-1,s2-2-2" src="T/F:p2,p4,p5,p8,p10; MCQ:p1-p3,p8"}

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
- {#t-status} **HTTP status codes**: 200 OK (success), 301 moved permanently, 400 bad request, 500 internal server error.
  ع: رموز حالة HTTP: 200 نجاح، و301 الصفحة انتقلت، و400 طلب غلط، و500 خطأ داخل السيرفر.
- {#t-httpbody} **HTTP message body**: the part of the message that carries the content, such as the HTML page.
  ع: جسم رسالة HTTP: الجزء اللي يحمل المحتوى، مثل صفحة HTML.
:::

[[t-get|GET]] يحط البيانات في الرابط، و[[t-post|POST]] يحطها في جسم الطلب، فهو أأمن. و[[t-head|HEAD]] يجيب الهيدرز بس وما يعدّل شي.

وفي فورم HTML، الـ [[t-formaction|action]] هو **وين تروح البيانات**، والـ method هو **كيف تروح** (GET أو POST). والـ TCP والـ UDP بروتوكولات من [[t-transport|طبقة النقل]] في نموذج OSI. هالمعلومة الأخيرة من مفاتيح الإجابة بس، وما لقيتها في الكتب.

والرد من السيرفر فيه [[t-status|رمز حالة]] (‏200 يعني نجح)، وصفحة الـ HTML تجي في [[t-httpbody|جسم الرسالة]].

عنوان IP يحدد الجهاز، و[[t-tcpport|المنفذ]] يحدد التطبيق. المنفذ Port 53 للـ DNS مو للـ HTTP، والـ HTTP على [[t-port80|المنفذ 80]].

::: trick
Q: HEAD is an HTTP method used for modifying files on the server.
A: False. HEAD only requests the headers of a resource, without the body.

جا مرتين. و[[t-head|HEAD]] ما يعدّل أي شي. وانتبه لفخ ثاني: «POST أقل أماناً من GET» خطأ، والعكس هو الصح.
:::

### طبقات الشبكة · Network layers {#wb-layers src="MCQ:p1-p2"}

::: terms
- {#t-netlayer} **Network layer (OSI)**: its protocols are IP and ICMP.
  ع: طبقة الشبكة (OSI): بروتوكولاتها IP و ICMP.
- {#t-tcpudp} **TCP vs UDP**: both are in the transport layer. TCP delivers data reliably and in order; UDP guarantees neither.
  ع: TCP مقابل UDP: الاثنين في طبقة النقل. الـ TCP يضمن إن البيانات توصل وبالترتيب، والـ UDP ما يضمنهم.
- {#t-pktloss} **Packet loss**: one or more packets do not arrive, because of network congestion or faulty hardware.
  ع: ضياع الحزم: حزمة بيانات أو أكثر ما توصل، بسبب زحمة الشبكة أو عطل في الأجهزة.
:::

الاختبار يعطيك زوج بروتوكولات ويسألك عن الطبقة: [[t-netlayer|IP و ICMP]] لطبقة الشبكة، و[[t-tcpudp|TCP و UDP]] لطبقة النقل. ولو قال «reliably» و«in order» فالجواب TCP. ولو قال حزم ما وصلت فالجواب [[t-pktloss|Packet loss]].

هذي المعلومات من ملف الـ MCQ ومفتاح إجابته، وما عندنا كتاب Block 1.

### عناصر HTML · HTML elements {#wb-html src="MCQ:p8-p9"}

::: terms
- {#t-form} **HTML form**: collects the user's input and sends it to the server.
  ع: الفورم: يجمع اللي يدخله المستخدم ويرسله للسيرفر.
- {#t-select} **<select>**: makes a drop-down box (combo box); it contains one <option> for each choice.
  ع: `<select>`: يسوي قائمة منسدلة، وداخله `<option>` لكل خيار.
- {#t-fieldset} **<fieldset>**: groups related fields in a form, so it marks where the group starts and ends. <legend> gives the group a title.
  ع: `<fieldset>`: يجمع حقول الفورم اللي لها علاقة ببعض، فيحدد بداية المجموعة ونهايتها. و `<legend>` يعطيها عنوان.
- {#t-canvas} **<canvas>**: an HTML5 area where JavaScript draws 2D graphics, with no browser plug-ins.
  ع: `<canvas>`: مساحة في HTML5 يرسم فيها JavaScript رسومات 2D بدون إضافات للمتصفح.
- {#t-xhtml} **Strict XHTML**: every element must be closed, names are in lowercase, elements are properly nested, and <!DOCTYPE> is required.
  ع: الـ XHTML الصارم: كل عنصر لازم يتقفل، والأسماء بحروف صغيرة، والعناصر متداخلة بشكل صحيح، والـ `<!DOCTYPE>` إلزامي.
:::

[[t-form|الفورم]] شغله يجمع مدخلات المستخدم. وانتبه لثلاث عناصر يلخبطون فيها: [[t-select|select]] للقائمة المنسدلة (مو list ولا ul)، و[[t-fieldset|fieldset]] لتجميع الحقول (والـ legend بس عنوان)، و[[t-canvas|canvas]] للرسم. وفي [[t-xhtml|XHTML]] القاعدة الأشهر: كل عنصر يتقفل.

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

## معمارية SOA و WSDL · Service-oriented architecture {#wb-soa src="MCQ:p3-p4"}

::: terms
- {#t-soa} **SOA (Service-Oriented Architecture)**: three parts work together: the web service, the requester that wants to use it, and the directory.
  ع: الـ SOA: ثلاث أطراف تشتغل مع بعض: خدمة الويب، والطالب اللي يبي يستخدمها، والدليل (directory).
- {#t-directory} **Directory (registry)**: holds the details of the available web services, so a requester can find them.
  ع: الدليل (Directory أو registry): فيه تفاصيل الخدمات المتوفرة، والطالب يبحث فيه ويلقاها.
- {#t-wsdl} **WSDL (Web Services Description Language)**: the language that describes a web service, which is its contract. It is used in the service description layer.
  ع: الـ WSDL: لغة توصف خدمة الويب، يعني عقدها (contract). وتستخدم في طبقة وصف الخدمة.
- {#t-wstransport} **Network transport layer (web services)**: carries the messages with HTTP, SMTP or FTP. It is not the OSI transport layer.
  ع: طبقة network transport في خدمات الويب: تنقل الرسائل بـ HTTP أو SMTP أو FTP. وهي غير طبقة النقل في OSI.
- {#t-monolithic} **Monolithic single-tier**: everything is in one place, so it is not distributed. Client-server, peer-to-peer and microservices are distributed.
  ع: الـ Monolithic: كل شي في مكان واحد، فهو مو موزّع. أما client-server و peer-to-peer و microservices فهي موزّعة.
:::

في [[t-soa|SOA]]، مقدم الخدمة ينشر تفاصيلها في [[t-directory|الدليل]]، والطالب يبحث فيه ويلقاها. ووصف الخدمة أو عقدها ينكتب بـ [[t-wsdl|WSDL]]. ولو سألك عن شي **مو** distributed، فالجواب [[t-monolithic|Monolithic]].

هذي المعلومات من ملف الـ MCQ ومفتاح إجابته، وما عندنا كتاب Block 1.

::: trick
Q: Which protocols are related to the network transport layer of the web service architecture?
A: HTTP and SMTP. TCP and UDP belong to the transport layer of the OSI model.

الاسمين متشابهين. لو قال **OSI** فالجواب TCP و UDP. ولو قال **web service architecture** فالجواب [[t-wstransport|HTTP و SMTP]].
:::

## SOAP مقابل REST {#wb-soap old="s2-4" src="T/F:p1,p5,p7,p8,p10; Fall23 notes p.1; Final Mock (MCQ); Fall2025-26-KSA; 3in1:p2; part1-examples:p1-p2; MCQ:p4-p6"}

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
- {#t-webparam} **@WebParam**: marks a parameter that a SOAP operation receives from the client. @PathParam, @QueryParam and @FormParam are for REST.
  ع: `@WebParam`: يحدد قيمة تستقبلها عملية SOAP من العميل. أما `@PathParam` و `@QueryParam` و `@FormParam` فهي لـ REST.
:::

الفرق بجملة: [[t-soap|SOAP]] رسائله XML، و[[t-rest|REST]] طلبه URI وبياناته غالباً JSON. واسمه الكامل [[t-restname|Representational State Transfer]].

انتبه لجملة «REST ينتقل كـ JSON»: نفس الجملة جت في ورقتين بمفتاحين مختلفين. مفتاح 2022/2023 Fall قال صح، ومفتاح 2025/2026 Fall KSA قال **خطأ**. الأحدث هو الأدق: الطلب يروح كـ URI، و JSON مجرد شكل للبيانات. ونفس الشي في سؤال الاختيار (Html و XML و JSON و None): الجواب None، وجا مرتين.

والـ REST يعتمد على [[t-reststd|معايير الويب العادية]]: HTTP و URL و XML و HTML. وأي برنامج يرسل ويستقبل رسائل SOAP اسمه [[t-soapnode|SOAP node]]. وقيم العميل في SOAP تجي بـ [[t-webparam|@WebParam]].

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

### طرق REST و @Path · REST methods & @Path {#wb-rest src="MCQ:p5-p7; T/F:p1"}

::: terms
- {#t-restmethods} **REST and HTTP**: REST works over HTTP and uses its standard methods (GET, POST, PUT, DELETE) to work with resources.
  ع: REST و HTTP: يشتغل على HTTP، ويستخدم طرقه العادية (GET و POST و PUT و DELETE) للتعامل مع الموارد.
- {#t-stateless} **Stateless**: the server stores no information about the client, so each request carries everything it needs.
  ع: بدون حالة (stateless): السيرفر ما يخزّن شي عن العميل، فكل طلب يحمل معلوماته كاملة.
- {#t-restverbs} **POST, PUT, DELETE (by the answer key)**: POST modifies a resource with the data in the body; PUT creates it or sets its state; DELETE removes it.
  ع: POST و PUT و DELETE (حسب مفتاح الإجابة): الـ POST يعدّل المورد بالبيانات اللي في الـ body، والـ PUT ينشئه أو يحدد حالته، والـ DELETE يحذفه.
- {#t-pathvar} **{word} in @Path**: with braces, @Path("/upper/{word}"), word is a variable. Without braces, @Path("upper/word"), it is fixed text.
  ع: `{word}` في `@Path`: مع الأقواس `@Path("/upper/{word}")` تصير word متغيّر. وبدون أقواس `@Path("upper/word")` تصير نص ثابت.
- {#t-queryparam} **@QueryParam**: reads the values after the ? in a URL, like products?from=100&to=200. @FormParam reads form fields.
  ع: `@QueryParam`: يقرا القيم اللي بعد علامة ? في الرابط، مثل products?from=100&to=200. أما `@FormParam` فيقرا حقول الفورم.
:::

الـ REST يعتمد على [[t-restmethods|طرق HTTP العادية]]، وهو [[t-stateless|stateless]]: السيرفر ما يحفظ شي عنك. وفي `@Path` دوّر على الأقواس: [[t-pathvar|موجودة يعني متغيّر، وغير موجودة يعني نص]]. ولو القيم بعد علامة ? فهي [[t-queryparam|@QueryParam]].

::: trick
Q: In a REST-based web service, which HTTP method is used to modify a resource using the data enclosed in the request body?
A: POST, by the answer key.

انتبه: [[t-restverbs|الجواب POST]] من مفتاح إجابة واحد بس. في مراجع كثيرة برا المادة، PUT هو المعروف للتعديل. ما عندنا كتاب يحسمها، فاسأل دكتورك لو تقدر.
:::

## قواعد XML · XML rules {#wb-xml src="MCQ:p7"}

::: terms
- {#t-namespace} **XML namespace**: keeps element and attribute names unique and unambiguous.
  ع: الـ namespace: يخلي أسماء العناصر والخصائص فريدة وما تتعارض.
- {#t-xmltag} **Valid tag name**: no spaces, and it does not start with a symbol like #. my_item is valid; "my item" and "#myitem" are not.
  ع: اسم الوسم الصحيح: بدون مسافات، وما يبدأ برمز مثل #. فـ my_item صح، و "my item" و "#myitem" غلط.
- {#t-entities} **XML entities**: &lt; means < (less than) and &gt; means > (greater than). They avoid parsing errors.
  ع: رموز XML: الـ `&lt;` بدل علامة أصغر من (less than)، والـ `&gt;` بدل علامة أكبر من (greater than)، عشان ما يصير خطأ في القراءة.
:::

ثلاث أسئلة قصيرة: [[t-namespace|Namespace]] يمنع تعارض الأسماء، و[[t-xmltag|my_item]] هو الوسم الصحيح، و[[t-entities|&lt;]] بدل علامة أصغر من.

## JSON الصحيح · Valid JSON {#wb-json old="s2-5" src="T/F:p5,p6; MCQ:p7-p8"}

::: terms
- {#t-json} **Valid JSON name/value pair**: the name is in double quotes; the value is a string, number, true/false, null, an object or an array. Examples: {"key":"123"} and "Name":null.
  ع: زوج JSON صحيح: الاسم بين علامتي تنصيص، والقيمة نص أو رقم أو true/false أو null أو كائن أو مصفوفة. مثالين: {"key":"123"} و "Name":null.
- {#t-jsontypes} **JSON data types**: string, number, true/false, null, object and array. There is no date type; a date is written as a string.
  ع: أنواع JSON: نص ورقم و true/false و null وكائن ومصفوفة. ما فيه نوع date، والتاريخ ينكتب كنص.
- {#t-brackets} **JSON brackets**: [ ] holds an array; { } holds an object.
  ع: أقواس JSON: القوس [ ] للمصفوفة، والقوس { } للكائن.
- {#t-jsonxml} **JSON over XML**: JSON is more compact and maps easily to JavaScript objects.
  ع: ميزة JSON على XML: حجمه أصغر، ويتحول بسهولة إلى JavaScript object.
:::

القاعدة: الاسم دايماً بين علامتي تنصيص، والقيمة ممكن تكون null. فالمثالين في [[t-json|الـ terms]] صحيحين. و[[t-jsontypes|date مو من أنواعه]]، و[[t-brackets|المصفوفة بأقواس مربعة]]، و[[t-jsonxml|أصغر من XML]]. وتحويل JSON إلى XML موجود في الملف العملي.

::: essay Review q1, q47 fig=mvc @wb-mvc | Web design typically follows the model-view-controller (MVC) pattern. Explain it.
A: Model: the application's data and logic. View: displays the data to the user. Controller: handles user input and updates the model or the view.

جملة لكل حرف من الثلاثة.
:::
