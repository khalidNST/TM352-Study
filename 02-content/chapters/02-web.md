---
num: 2
slug: web
topic: web
label: WEB
en: Web *Foundations*
ar: أساسيات الويب وخدمات الويب
block: Block 1 · Parts 1–4
block1: true
---

## 2.1 المعايير المفتوحة · Open standards {#s2-1 src="FQA-Answers:p2-p3" keys="ietf,open-standards"}

خدمات الويب (web services) تعتمد على **open standards** عشان تطبيقات مختلفة على منصات مختلفة تقدر تتفاهم (interoperate).

أكثر جهة تنسأل عنها: **IETF**. هي جهة معايير مفتوحة تنشر **Requests for Comments (RFCs)** لمعايير الإنترنت، و**بدون شروط عضوية رسمية**.

::: ex
«ينشر RFCs + بدون عضوية رسمية» ← IETF (مو W3C ولا NIST ولا OSI).
«وش تستخدم web services عشان تتوافق بين المنصات؟» ← Open standards.
:::

::: def
The IETF is an open standards body that publishes Requests for Comments (RFCs) without formal membership requirements. Web services use open standards to interoperate between applications across platforms.
:::

## 2.2 HTTP والمنافذ · HTTP methods & ports {#s2-2 src="T/F:p2,p4,p5,p8,p10" keys="head-method,post-vs-get,port-53,tcp-port"}

### 2.2.1 طرق HTTP {#s2-2-1 src="T/F:p2,p5,p8,p10"}

- **HEAD**: يطلب **الهيدرز بس** حق المورد، بدون الـ body. **ما يعدّل** ملفات.
- **GET**: بيانات الفورم تنحط في **الرابط (URL)**.
- **POST**: البيانات تمشي في جسم الطلب، فهو **أأمن من GET** لأنها ما تبان في الرابط.

::: trap
«HEAD is used for modifying files» ← **False** (جا ×2).
«POST is more *insecure* than GET» ← **False**. انتبه لكلمة insecure.
:::

### 2.2.2 المنافذ · Ports {#s2-2-2 src="T/F:p4,p5,p8"}

**عنوان IP** يحدد الجهاز، و**رقم المنفذ TCP** يحدد **أي تطبيق** على هذا الجهاز.

::: ex
HTTP ← port 80
DNS ← port 53
:::

::: def
TCP port numbers distinguish between different applications running on one computer. Port 53 is used for DNS; HTTP uses port 80.
:::

## 2.3 نمط MVC · Model–View–Controller {#s2-3 src="T/F:p1-p2; Review:q1,q47" keys="mvc"}

تصميم الويب عادةً يتبع **MVC**:

- **Model**: البيانات ومنطق العمل (business logic).
- **View**: **يعرض** المحتوى للمستخدم.
- **Controller**: يستقبل مدخلات المستخدم و**يتحكم بالتفاعل بين الـ Model والـ View**.

::: trap
«The controller is responsible for viewing content» ← **False**. العرض شغل الـ **View**.
«The controller controls the interactions between Model and View» ← **True**.
:::

::: def
MVC: the Model holds the data and logic, the View displays content to the user, and the Controller handles user input and controls the interaction between the Model and the View.
:::

## 2.4 SOAP مقابل REST {#s2-4 src="T/F:p1,p5,p7,p8,p10" keys="soap-xml,rest-transport"}

- **SOAP**: الرسالة **وثيقة XML** دايماً (Envelope / Header / Body). **مو JSON** والطلب **ما ينحط في الـ URI**.
- **REST**: الطلب ينتقل كـ **URI** (كل مورد له رابط)، والبيانات غالباً **JSON**. مفاتيح الإجابة حطّت الجملتين True: «REST request transported as URI» و«as JSON».

::: ex
SOAP ← XML
REST ← URI (+ JSON)
:::

::: trap
«In a SOAP web service the request is transported as URI» ← **False**، جا ×2. «SOAP … uses JSON» ← **False**.
:::

::: def
SOAP messages are XML documents; the request is carried as XML, not JSON and not in the URI. In a RESTful service the request is transported as a URI, commonly with JSON data.
:::

حل سؤال **إكمال رسالة SOAP** موجود في الفصل العملي (القسم 7.7).

## 2.5 JSON الصحيح · Valid JSON {#s2-5 src="T/F:p5,p6" keys="json-valid"}

الكائن الصحيح: **الاسم بين علامتي تنصيص**، والقيمة نص أو رقم أو true/false أو **null** أو كائن أو مصفوفة.

::: ex
{"key":"123"} ← صحيح (True)
"Name":null ← صحيح (True)
:::

::: def
A name/value pair with a double-quoted name is valid, e.g. {"key":"123"} or "Name":null.
:::

تحويل **JSON ← XML** (جا ×3) موجود في الفصل العملي (القسم 7.6).
