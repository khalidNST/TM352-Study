---
num: 2
old: 1
slug: security
topic: security
label: SECURITY
en: Web *Security*
ar: أمن الويب والتشفير
block: Block 1 · Part 5
block1: true
---

## التحقق من الهوية · Authentication {#s-auth old="s1-7,s1-7-1,s1-7-2,s1-7-3,s1-7-4" keys="essay-basic-digest,essay-basic-steps" src="T/F:p1-p2; FQA-Answers:p2,p4; Mock24-25-Solved:p5; Review:q77"}

::: terms
- {#t-know} **What you know**: a secret you remember, like a username and password.
- {#t-are} **Something you are**: part of your body, like a fingerprint.
- {#t-basic} **Basic authentication**: the browser sends username:password encoded in Base64 in the Authorization header. Base64 is easy to decode, so it is almost plain text.
- {#t-digest} **Digest authentication**: the server sends a random nonce; the client sends back an MD5 hash of the username, password, nonce and URI. The password never travels.
- {#t-nonce} **Nonce**: a random value the server sends once. It stops an attacker from replaying an old captured reply.
- {#t-md5} **MD5**: a hash function: it turns data into a fixed "fingerprint" value.
- {#t-401} **401 Unauthorized**: the server's reply that means "send your credentials first".
:::

### عوامل التحقق {#s-auth-factors}

المصادر تذكر عاملين: [[t-know|شي تعرفه]] مثل كلمة المرور، و[[t-are|شي من جسمك]] مثل البصمة. العامل الثالث «شي تملكه» ما جا في أي مصدر.

::: trick
Q: Username and password authentication is an example of "what you are" authentication.
A: False. Username and password is "what you know".

كلمة المرور تحفظها في راسك، فهي [[t-know|what you know]]. البصمة هي [[t-are|something you are]].
:::

### الفرق بين Basic و Digest {#s-auth-compare}

في [[t-basic|Basic]] كلمة المرور تمشي على الشبكة بترميز Base64، وأي أحد يلتقطها يقدر يفكها. في [[t-digest|Digest]] السيرفر يرسل [[t-nonce|nonce]]، والعميل يرد بـ [[t-md5|MD5 hash]]، فكلمة المرور نفسها ما تمشي أبداً، والـ nonce يمنع إعادة استخدام رد قديم.

::: q essay-basic-digest
الجواب ثلاث نقاط: كيف يشتغل كل واحد، ومين يستخدم [[t-md5|MD5]] (الـ [[t-digest|Digest]])، وليش هو أأمن: كلمة المرور ما تمشي على الشبكة، والـ [[t-nonce|nonce]] يمنع الـ replay.
:::

### خطوات Basic authentication {#s-auth-steps}

العميل يطلب رابط محمي، والسيرفر يرد [[t-401|401]]، والمستخدم يدخل بياناته، والعميل يعيد الطلب مع الهيدر، والسيرفر يتحقق.

::: q essay-basic-steps
اكتب الخطوات الخمس بالترتيب. أهم نقطتين: رد [[t-401|401]] قبل إدخال البيانات، وإن البيانات تنرسل بـ Base64 في الهيدر.
:::

## الشهادات الرقمية · Certificates & CA {#s-ca old="s1-8" keys="essay-ca-steps" src="Mock24-25-Solved:p5; Mock25-26-Solved:p3; Review:q71,q75,q79"}

::: terms
- {#t-cert} **Digital certificate**: a file, signed by a trusted authority, that proves a server's identity and holds its public key. HTTPS needs it.
- {#t-ca} **Certificate Authority (CA)**: a trusted organisation that checks who you are and signs your certificate.
- {#t-csr} **CSR (Certificate Signing Request)**: the request you send to the CA. It holds your public key and your company/domain details.
- {#t-keypair} **Key pair**: a private key and a matching public key, generated together.
- {#t-certdef} **What a certificate is**: a digitally signed document that binds a public key to the identity of a person or organisation. The CA is the trusted third party that checks the identity (e.g. through credit agencies or company records) and signs it with its own private key.
:::

عشان السيرفر يشتغل HTTPS لازم يكون عنده [[t-cert|شهادة]] موقّعة من [[t-ca|CA]] موثوقة. الخطوات بالترتيب: تولّد [[t-keypair|زوج مفاتيح]]، تسوي [[t-csr|CSR]]، ترسله للـ CA، تثبت هويتك وملكية الدومين، الـ CA يوقّع ويصدر الشهادة، وتركّبها على السيرفر.

والشهادة نفسها [[t-certdef|وثيقة موقّعة]] تربط المفتاح العام بهوية الشركة. والـ CA طرف ثالث موثوق، يتأكد من الشركة من سجلاتها أو وكالات الائتمان، وبعدين يوقّع بمفتاحه الخاص. ولما تتركّب الشهادة، المستخدم يطمّن إن الموقع فعلاً للشركة وإن الاتصال مشفّر.

::: q essay-ca-steps
جا مرتين بنفس النص. احفظ ست خطوات بالترتيب، وأهم كلمتين لازم يطلعون في جوابك: [[t-csr|CSR]] و[[t-ca|CA]].
:::

## ديفي هيلمان · Diffie–Hellman {#s-dh old="s1-5,s1-5-1" keys="essay-caesar-dh" src="T/F:p1,p8; Mock25-26-Solved:p4"}

::: terms
- {#t-dh} **Diffie–Hellman**: a method for two people to agree on the same secret key without sending the key over the network. It is key exchange, not encryption.
- {#t-caesar-formula} **Caesar with a key K**: encrypt c = (p + K) mod N, decrypt p = (c − K) mod N, where N is the number of characters in the alphabet.
:::

[[t-dh|Diffie–Hellman]] يخلي الطرفين يوصلون لنفس المفتاح السري بدون ما يرسلونه على الشبكة. هو **مو** طريقة تشفير. بعد ما يطلع المفتاح نشفّر فيه بأي طريقة، مثل [[t-caesar-formula|Caesar]].

::: fix
Q: Diffie–Hellman algorithm is used for asymmetric key encryption.
A: False. Diffie–Hellman is used for key exchange, not for encrypting the message.

مفتاح إجابة «Other exams 1» حطها صح، ومفتاح 2021/2022 Spring حطها خطأ وكتب السبب: تبادل المفاتيح. اعتمدنا خطأ لأن [[t-dh|Diffie–Hellman]] وظيفته تبادل المفتاح بس.
:::

::: q essay-caesar-dh
المفتاح هنا إن الأبجدية كل حروف Unicode، يعني N = 144697 بدل 26. الطرفين يحسبون نفس المفتاح K بـ [[t-dh|Diffie–Hellman]]، وبعدين يطبّقون [[t-caesar-formula|معادلة Caesar]] بـ mod 144697.
:::

::: fix
Q: Published Mock 25-26 solution: c = (p + K) mod 26.
A: Wrong modulus. With Unicode the modulus must be 144697: c = (p + K) mod 144697.

الحل المنشور كتب mod 26، وهذا غلط لأن السؤال نفسه يقول عدد الحروف 144697. والحل ما حسب أي رقم. معادلة DH الحسابية مو موجودة في أي ملف من المصادر، فما حسبنا قيمة K عشان ما نخترع.
:::

## مثلث الأمن · CIA triad {#s-cia old="s1-1" src="Review:q70,q74"}

::: terms
- {#t-confidentiality} **Confidentiality**: private information is seen only by people who are allowed to see it.
- {#t-integrity} **Integrity**: data is not changed on the way; if it changes, the change is detected.
- {#t-availability} **Availability**: the system works when authorised users need it.
- {#t-authenticity} **Authenticity**: proof of who sent the data (the source's identity).
- {#t-cia-sub} **Sub-concepts**: Confidentiality = data confidentiality + privacy (you control what is collected about you and who sees it). Integrity = data integrity (changed only in an authorised way) + system integrity (the system works as intended, free from unauthorised manipulation).
:::

الأهداف الثلاثة: [[t-confidentiality|السرية]] و[[t-integrity|السلامة]] و[[t-availability|التوفر]]. الاختبار يحب يلخبط بين [[t-integrity|Integrity]] و[[t-authenticity|Authenticity]]: الأولى «ما تغيّرت البيانات»، والثانية «مين أرسلها».

وكل هدف تحته [[t-cia-sub|مفهومين]]: السرية فيها سرية البيانات والخصوصية، والسلامة فيها سلامة البيانات وسلامة النظام. وفي سؤال اختيار: «المعلومة يقراها بس المصرّح لهم» جوابه Confidentiality.

::: ex
رقم حساب تغيّر في الطريق ← مشكلة Integrity.
رسالة باسم مديرك وهو ما أرسلها ← مشكلة Authenticity.
:::

::: trick
Q: Authenticity is one of the key security concepts meant to ensure data has not been modified on the way to its destination.
A: False. That is Integrity. Authenticity verifies the identity of the sender.

«ما تعدّلت في الطريق» = [[t-integrity|Integrity]] دايماً. جاء نفس المعنى كسؤال اختيار: الجواب Integrity.
:::

## أصناف التهديدات · Threat classes {#s-threats old="s1-2" src="T/F:p1-p4"}

::: terms
- {#t-interception} **Interception**: someone reads or listens to data without permission.
- {#t-modification} **Modification**: someone changes the content of data.
- {#t-fabrication} **Fabrication**: a fake message that seems to come from someone who never sent it.
- {#t-dos} **Denial-of-service (DoS)**: users cannot reach a service, for example because of a flood of fake requests.
:::

الاختبار يعطيك موقف ويسألك عن الصنف: [[t-interception|اعتراض]] يعني تجسس، و[[t-modification|تعديل]] يعني تغيير المحتوى، و[[t-fabrication|تلفيق]] يعني رسالة مزوّرة باسم شخص، و[[t-dos|DoS]] يعني منع الوصول للخدمة.

::: trick
Q: Modification is the threat that happens when a client cannot access the online shop because of a huge number of fake shopping requests.
A: False. That is denial-of-service (DoS).

أي جملة فيها «ما يقدر يوصل» أو «يمنع من الوصول» جوابها [[t-dos|DoS]]، مهما كان اسم التهديد المكتوب. نفس الفخ جا مع Interception والـ bulk-mailers.
:::

## الشفرات الكلاسيكية · Substitution & Caesar {#s-classic old="s1-3" src="T/F:p1,p2,p5,p6,p8; Mock24-25:p2"}

::: terms
- {#t-substitution} **Substitution cipher**: each letter of the plaintext is replaced by another letter.
- {#t-caesar} **Caesar cipher**: a substitution cipher that shifts every letter by the same number of places (the key).
- {#t-block} **Block cipher**: encrypts a whole block of data together, so it hides the language's letter patterns better than Caesar.
- {#t-stream} **Stream cipher**: encrypts the data piece by piece; the encryption depends on the cipher's current state.
:::

[[t-caesar|Caesar]] نوع من [[t-substitution|Substitution]]: كل حرف ينزاح نفس العدد. مشكلته إن الحرف نفسه يصير دايماً نفس الحرف المشفّر، فتكرار الحروف في اللغة يبقى ظاهر. أما [[t-block|Block cipher]] فيشفّر كتلة كاملة مع بعض ويخفي هذي الإحصائيات أحسن.

::: ex
مفتاح 3: A ← D، و B ← E، و C ← F.
:::

وفي سؤال اختيار من مفتاح الإجابة: التشفير اللي **يعتمد على حالة الشفرة** هو [[t-stream|Stream cipher]]. هالمعلومة ما جات في الكتب.

## المفتاح المتماثل وغير المتماثل · Symmetric vs asymmetric {#s-keys old="s1-4,s1-4-1,s1-4-2" src="FQA-Answers:p2-p3; T/F:p3-p4; Review:q10"}

::: terms
- {#t-symmetric} **Symmetric key**: the same key encrypts and decrypts. It is fast, but both sides must share the key.
- {#t-asymmetric} **Asymmetric key**: two related keys made as a pair, public and private; what one encrypts, the other decrypts.
- {#t-conf-steps} **Confidentiality with asymmetric keys**: encrypt with the receiver's public key; only the receiver's private key can decrypt.
- {#t-decrypt} **Encryption / decryption**: encryption turns readable plaintext into ciphertext; decryption turns ciphertext back into readable text.
- {#t-hybrid-enc} **Hybrid encryption**: a symmetric method encrypts the message first (fast), and a public-key system protects the key.
:::

في [[t-symmetric|المتماثل]] مفتاح واحد للطرفين. في [[t-asymmetric|غير المتماثل]] مفتاحين: عام وخاص. عشان السرية، المرسل يشفّر بـ[[t-conf-steps|المفتاح العام حق المستقبل]]، والمستقبل وحده يفك. و[[t-hybrid-enc|التشفير الهجين]] يبدأ بالمتماثل لأنه أسرع. و[[t-decrypt|فك التشفير]] هو رجوع النص المشفّر لنص مقروء.

::: ex
عمر يرسل لأحمد: عمر يشفّر بمفتاح أحمد العام، وأحمد يفك بمفتاحه الخاص.
:::

## الهاش والتوقيع الرقمي · Hashing & digital signature {#s-hash old="s1-6,s1-6-1" src="T/F:p2,p6,p10; Review:q8,q72,q76"}

::: terms
- {#t-hash} **Hash function**: makes a short message digest from a message. Any tiny change in the message gives a different hash.
- {#t-signature} **Digital signature**: the sender encrypts the message hash with the sender's private key. It proves integrity and the sender's identity.
- {#t-alice} **Alice example**: Alice signs "I am Alice" with her private key. Anyone with her public key can read it, and only Alice could have made it, because only she has the matching private key.
- {#t-verify} **Verifying a signature**: the receiver decrypts the hash with the sender's public key and compares it with a new hash of the message.
:::

[[t-hash|الهاش]] يكشف أي تلاعب، لأن أي تغيير بسيط يغيّر القيمة. و[[t-signature|التوقيع الرقمي]] هو هاش مشفّر بالمفتاح الخاص حق المرسل. والمستقبل [[t-verify|يتحقق]] بالمفتاح العام حق المرسل.

::: ex
المرسلة (علياء): تطلع الهاش، وتشفّره بمفتاحها الخاص، وترسل الرسالة مع الهاش المشفّر.
المستقبلة (دينا): تفك الهاش بمفتاح علياء العام، وتحسب هاش جديد، وتقارن. متطابقين يعني الرسالة سليمة ومن علياء.
:::

::: trick
Q: Symmetric key cryptography is used to achieve digital signature.
A: False. A digital signature uses asymmetric keys: the sender's private key signs, the sender's public key verifies.

نفس الفكرة جت بثلاث صيغ كلها خطأ: «symmetric»، و«receiver's private key»، و«public encrypts / private decrypts». القاعدة: [[t-signature|يوقّع بخاصّه]]، و[[t-verify|يتحقق بعامّه]].
:::

::: essay Review q70, q74 @s-cia | What is the CIA triad in computer security? Discuss C – I – A.
A: Confidentiality: private information is not disclosed to unauthorised people. Integrity: data is changed only by authorised methods and changes are detectable. Availability: systems and services are accessible to authorised users when needed.

عرّف الثلاثة بجملة لكل واحد.
:::

::: essay Review q8, q72, q76 @s-hash | Demonstrate the steps to confirm the integrity and sender's identity of a message sent from Ali to Hossam, separating sender and receiver steps.
A: Sender (Ali): hashes the message, encrypts the hash with his private key, sends the message with the encrypted hash. Receiver (Hossam): decrypts the hash with Ali's public key, hashes the received message, compares the two; if they match, the message is intact and from Ali.

افصل خطوات المرسل عن خطوات المستقبل، وانتبه لمين مفتاحه في كل خطوة.
:::

::: essay Review q10 @s-keys | Demonstrate the steps at sender and receiver to preserve the confidentiality of a message sent from Omar to Ahmed using an asymmetric key method.
A: Sender (Omar): encrypts the message with Ahmed's public key. Receiver (Ahmed): decrypts it with his own private key.

السرية دايماً بمفاتيح المستقبل: عامّه للتشفير وخاصّه للفك.
:::

::: essay Review q77 @s-auth | Demonstrate the steps for digest authentication.
A: The client requests a protected resource; the server sends a challenge with a nonce; the client hashes the credentials with the nonce and sends the hash; the server compares it with its own hash; access is granted if they match, otherwise denied.

خمس خطوات، والـ nonce يجي في الخطوة الثانية.
:::
