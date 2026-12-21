---
num: 1
slug: security
topic: security
label: SECURITY
en: Web *Security*
ar: أمن الويب والتشفير
block: Block 1 · Part 5
block1: true
---

## 1.1 مثلث الأمن · CIA triad {#s1-1 src="Review:q70,q74" keys="integrity"}

أمن الحاسب يقوم على **ثلاث أهداف** اسمها **CIA triad**. احفظها بالترتيب، لأن الاختبار يحب يلخبط بين **Integrity** و **Authenticity**.

- **Confidentiality** (السرية): المعلومة الخاصة ما يشوفها إلا المصرّح لهم.
- **Integrity** (السلامة): البيانات ما تتعدّل إلا بطريقة مصرّح فيها، ولو تغيّرت في الطريق ينكشف التغيير.
- **Availability** (التوفر): النظام والخدمة متاحين للمستخدم المصرّح وقت ما يحتاجهم.

::: ex
مثال: رسالة وصلت وفيها رقم حساب متغيّر في الطريق ← هذي مشكلة **Integrity**.
مثال: رسالة توصلك باسم مديرك وهو ما أرسلها ← هذي مشكلة **Authenticity** (هوية المرسل).
:::

::: def
**Integrity** ensures data has not been modified on the way to its destination. **Authenticity** verifies the identity of the sender or source.
:::

::: trap
«Authenticity is meant to ensure data has not been modified» ← **False**. هذا تعريف الـ Integrity. جا ×4 (ثلاث مرات T/F ومرة MCQ).
:::

## 1.2 أصناف التهديدات · Threat classes {#s1-2 src="T/F:p1-p4" keys="interception-vs-dos,modification-vs-dos,fabrication"}

الاختبار يعطيك **موقف** ويسألك: أي صنف تهديد هذا؟ المصادر تذكر هذي الأصناف:

- **Interception** (الاعتراض): أحد يطّلع على البيانات أو يتجسس عليها بدون إذن.
- **Modification** (التعديل): أحد يغيّر محتوى البيانات.
- **Fabrication** (التلفيق): رسالة مزوّرة تبان كأنها من شخص، وهو ما أرسلها.
- **Denial-of-Service (DoS)**: طلبات كثيرة (أو bulk-mailers) تمنع المستخدمين من الوصول للخدمة.

::: ex
طالب جاه إيميل باسم الدكتور، والدكتور ما أرسله ← **Fabrication** (True).
العميل ما يقدر يدخل المتجر بسبب سيل طلبات شراء وهمية ← **DoS**، مو Modification.
الـ bulk-mailers يمنعون المستخدمين من مواردهم ← **DoS**، مو Interception.
:::

::: def
Fabrication: a message appears to come from someone who never sent it. Denial-of-service: legitimate users are prevented from accessing a resource, e.g. by a flood of fake requests.
:::

::: trap
أي جملة فيها «ما يقدر يوصل / يمنع من الوصول» جوابها **DoS**، مهما كان اسم التهديد المكتوب في السؤال. جا ×5.
:::

## 1.3 الشفرات الكلاسيكية · Substitution & Caesar {#s1-3 src="T/F:p1,p2,p5,p6,p8; Mock24-25:p2" keys="caesar-substitution,substitution-def,block-vs-caesar"}

في **Substitution cipher** كل حرف من النص الأصلي (plaintext) **يُستبدل** بحرف ثاني. أشهر مثال: **Caesar cipher**، ويزيح كل حرف عدد ثابت من الخانات (هذا الرقم هو المفتاح).

مشكلة Caesar: الحرف نفسه يصير دايماً نفس الحرف المشفّر، فـ **تكرار الحروف** في اللغة يبقى ظاهر في الـ ciphertext. الـ **Block cipher** يشفّر كتلة كاملة مع بعض، فيخفي هذي الخصائص الإحصائية أحسن.

::: ex
مفتاح 3: A ← D ، B ← E ، C ← F
الصيغة العامة: c = (p + K) mod N ، والفك: p = (c − K) mod N (N = عدد الحروف في الأبجدية المستخدمة)
:::

::: def
The Caesar cipher is a substitution cipher: each plaintext letter is replaced by another letter a fixed number of places away. A block cipher hides the language's statistical properties better than Caesar.
:::

## 1.4 المفتاح المتماثل وغير المتماثل · Symmetric vs asymmetric {#s1-4 src="FQA-Answers:p2-p3; T/F:p3-p4; Review:q10" keys="asym-def,asym-confidentiality,hybrid-encryption"}

- **Symmetric**: نفس المفتاح للتشفير والفك. سريع، بس لازم الطرفين يتشاركون المفتاح.
- **Asymmetric** (public key): **مفتاحين مرتبطين يطلعون كزوج**، Public و Private. اللي يشفّره واحد، يفكّه الثاني.

### 1.4.1 السرية بالمفتاح غير المتماثل {#s1-4-1 src="Review:q10"}

عشان **Confidentiality**: المرسل يشفّر بـ **Public key حق المستقبل**، والمستقبل وحده يفك بـ **Private key حقه**.

::: ex
عمر يرسل لأحمد: عمر يشفّر بمفتاح أحمد العام ← أحمد يفك بمفتاحه الخاص.
:::

### 1.4.2 التشفير الهجين · Hybrid encryption {#s1-4-2 src="FQA-Answers:p3"}

النظام الهجين يبدأ بـ **Symmetric** لتشفير الرسالة نفسها لأنه أسرع، وبعدين يستخدم **public key system** يحمي المفتاح.

::: def
Asymmetric methods use two related keys produced in pairs: one encrypts, the other decrypts. For confidentiality, encrypt with the receiver's public key and decrypt with the receiver's private key. Hybrid encryption uses a symmetric method first for efficient message encryption, paired with a public key system.
:::

## 1.5 ديفي هيلمان · Diffie–Hellman {#s1-5 src="T/F:p1,p8; Mock25-26-Solved:p4" keys="dh-key-exchange,essay-caesar-dh"}

**Diffie–Hellman** يُستخدم لـ **تبادل المفتاح (key exchange)**: الطرفين يوصلون لنفس المفتاح السري بدون ما يرسلونه على الشبكة. هو **مو** طريقة لتشفير الرسالة نفسها. بعد ما يطلع المفتاح، نشفّر فيه بأي طريقة، مثل Caesar.

::: def
Diffie–Hellman is used for key exchange, not for encrypting the message itself.
:::

::: fix
مفتاح «Other exams 1» حط «DH is used for asymmetric key encryption» = True، ومفتاح 2021/2022 Spring حطها False وسبّبها: DH لتبادل المفاتيح. اعتمدنا **False**.
:::

### 1.5.1 سؤال Caesar + Diffie–Hellman (Mock 25-26) {#s1-5-1 src="Mock25-26-Solved:p4"}

السؤال: رسائل مكتوبة بحروف **Unicode**، والمفتاح يطلع من DH (سر المرسل 3، القيمة المشتركة 2، سر المستقبل 5)، وتلميح: عدد حروف Unicode = **144697**.

1. كل طرف يحسب قيمته العامة من سرّه، ويتبادلونها.
2. كل طرف يحسب نفس المفتاح المشترك **K**.
3. المرسل يشفّر كل حرف: **c = (p + K) mod 144697**
4. المستقبل يفك: **p = (c − K) mod 144697**

::: fix
الحل المنشور كتب **mod 26**، وهذا غلط لأن الأبجدية هنا Unicode كامل (144697 حرف)، فالصح **mod 144697**. والحل ما حسب أي رقم. **معادلة DH الحسابية (طريقة حساب القيم العامة وK) مو موجودة في أي ملف من المصادر**، فما حسبنا K عشان ما نخترع.
:::

## 1.6 الهاش والتوقيع الرقمي · Hashing & digital signature {#s1-6 src="T/F:p2,p6,p10; Review:q8,q72,q76" keys="hashing,ds-keys"}

**Hash function** تاخذ الرسالة وتطلع **message digest**. تنختار بحيث **أي تغيير بسيط** في الرسالة يطلع hash مختلف، وبهذا ينكشف التلاعب.

**Digital signature** = hash + **Private key حق المرسل**. يثبت شيئين: **سلامة الرسالة** (integrity) و **هوية المرسل**.

### 1.6.1 خطوات التوقيع (عند المرسل وعند المستقبل) {#s1-6-1 src="Review:q72"}

::: ex
المرسل (علياء):
1) تطلع digest للرسالة بالـ hash function.
2) تشفّر الـ digest بـ Private key حقها ← هذا هو التوقيع.
3) ترسل الرسالة (plaintext) + الـ digest المشفّر.
المستقبل (دينا):
1) تفك الـ digest بـ Public key حق علياء.
2) تحسب digest جديد للرسالة اللي وصلت.
3) تقارن: متطابقين ← الرسالة سليمة ومن علياء. مختلفين ← متلاعب فيها أو مو منها.
:::

::: def
A digital signature uses asymmetric keys: the sender's private key signs (encrypts the hash) and the sender's public key verifies it.
:::

::: trap
ثلاث فخاخ متكررة كلها **False**: «Symmetric key cryptography is used to achieve digital signature»، و«To verify a signature we need the receiver's private key»، و«public key for encryption, private key for decryption» في التوقيع. القاعدة: **يوقّع بخاصّه، يتحقق بعامّه (حق المرسل)**.
:::

## 1.7 التحقق من الهوية · Authentication {#s1-7 src="T/F:p1-p2; FQA-Answers:p2,p4; Mock24-25-Solved:p5; Review:q77" keys="auth-are,auth-know,digest-md5,essay-basic-digest,essay-basic-steps"}

### 1.7.1 عوامل التحقق {#s1-7-1 src="T/F:p1-p2"}

- **What you know**: شي تعرفه، مثل اسم المستخدم وكلمة المرور.
- **Something you are**: شي من جسمك، مثل البصمة.

::: ex
البصمة ← something you are (True)
Username + password ← what you **know**، مو what you are (False)
:::

### 1.7.2 Basic مقابل Digest {#s1-7-2 src="FQA-Answers:p4"}

- **Basic**: المتصفح يرسل username:password مرمّزة بـ **Base64** في هيدر Authorization. الـ Base64 ينفك بسهولة، يعني كأنها نص واضح.
- **Digest**: السيرفر يرسل **nonce** عشوائي، والعميل يرد بـ **MD5 hash** من (username + password + nonce + URI)، والسيرفر يقارن مع الـ hash اللي حسبه.

ليش Digest أأمن؟ **كلمة المرور نفسها ما تمشي على الشبكة**، والـ **nonce** يمنع المهاجم يعيد إرسال رد ملتقط (replay).

::: def
Digest authentication uses the MD5 hash function with a server nonce; it is more secure than Basic because the password never travels across the network and the nonce prevents replay. Basic sends Base64-encoded credentials, which are easily decoded.
:::

### 1.7.3 خطوات Basic authentication {#s1-7-3 src="Mock24-25-Solved:p5"}

::: ex
1) العميل يطلب URI محمي.
2) السيرفر يرد 401 Unauthorized.
3) المستخدم يدخل اسم المستخدم وكلمة المرور.
4) العميل يعيد الطلب مع Authorization: Basic + البيانات بـ Base64.
5) السيرفر يتحقق ويرد 200 OK أو 401.
:::

### 1.7.4 خطوات Digest authentication {#s1-7-4 src="Review:q77"}

::: ex
1) العميل يطلب المورد المحمي.
2) السيرفر يرسل challenge فيه nonce.
3) العميل يسوي hash للبيانات مع الـ nonce ويرسله.
4) السيرفر يقارن الـ hash مع حسابه هو.
5) متطابق ← يسمح. غير متطابق ← يرفض.
:::

## 1.8 الشهادات الرقمية · Certificates & CA {#s1-8 src="Mock24-25-Solved:p5; Mock25-26-Solved:p3; Review:q71,q75,q79" keys="essay-ca-steps"}

عشان السيرفر يشتغل **HTTPS** يحتاج **شهادة رقمية** موقّعة من **Certificate Authority (CA)** موثوقة. السؤال جا مرتين بنص واحد: «Demonstrate the steps required to obtain a certificate…».

::: ex
1) Generate key pair (مفتاح خاص + عام).
2) Create CSR: طلب توقيع فيه المفتاح العام وبيانات الشركة/الدومين.
3) Submit CSR to a CA.
4) إثبات الهوية/ملكية الدومين، والـ CA يتحقق.
5) الـ CA يوقّع ويصدر الشهادة.
6) Install the certificate on the server وتفعيل HTTPS.
:::

::: def
To obtain a server certificate: generate a key pair, create a CSR, submit it to a CA, prove identity/domain ownership, receive the CA-signed certificate, and install it on the server for HTTPS.
:::

::: essay Review q70, q74 | What is the CIA triad in computer security? Discuss C – I – A.
**Confidentiality:** private information is not disclosed to unauthorized individuals. **Integrity:** data is modified only by authorized methods and changes are detectable. **Availability:** systems and services are accessible to authorized users when needed.
:::

::: essay Review q8, q72, q76 | Demonstrate the steps required to confirm the integrity and sender's identity of a message sent from Ali to Hossam, separating sender and receiver steps.
**Sender (Ali):** hashes the message, encrypts the hash with his private key, sends the message with the encrypted hash. **Receiver (Hossam):** decrypts the hash with Ali's public key, hashes the received message, compares both hashes; if they match the message is intact and from Ali.
:::

::: essay Review q10 | Demonstrate the steps at sender and receiver to preserve the confidentiality of a message sent from Omar to Ahmed using an asymmetric key method.
**Sender (Omar):** encrypts the message with Ahmed's public key. **Receiver (Ahmed):** decrypts it with his own private key.
:::

::: essay Review q77 | Demonstrate the steps for digest authentication.
Client requests a protected resource → server sends a challenge with a nonce → client hashes the credentials with the nonce and sends the hash → server compares it with its own calculated hash → access granted if they match, otherwise denied.
:::
