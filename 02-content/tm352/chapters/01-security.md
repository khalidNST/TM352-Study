---
num: 1
old: 1
slug: security
topic: security
label: SECURITY
en: Web *Security*
ar: أمن الويب والتشفير
block: Block 1 · Part 5
block1: true
---

## الهاش والتوقيع الرقمي · Hashing & digital signature {#s-hash old="s1-6,s1-6-1" keys="essay-ds-steps,essay-pk-ds" src="T/F:p2,p6,p10; Review:q8,q72,q76; 3in1:p4,p10; Fall2025-26-KSA; part2-examples:p4"}

::: terms
- {#t-hash} **Hash function**: makes a short message digest from a message. Any tiny change in the message gives a different hash.
  ع: دالة الهاش تاخذ الرسالة وتطلع منها قيمة قصيرة اسمها message digest. وأي تغيير بسيط في الرسالة، حتى حرف واحد، يطلع هاش مختلف، فنكشف أي تلاعب.
- {#t-signature} **Digital signature**: the sender encrypts the message hash with the sender's private key. It proves integrity and the sender's identity.
  ع: التوقيع الرقمي: المرسل يشفّر هاش الرسالة بمفتاحه الخاص. يثبت شيئين: إن الرسالة ما تغيّرت (integrity)، وإنها فعلاً من المرسل (هويته).
- {#t-alice} **Alice example**: Alice signs "I am Alice" with her private key. Anyone with her public key can read it, and only Alice could have made it, because only she has the matching private key.
  ع: مثال علياء: تكتب «I am Alice» وتشفّرها بمفتاحها الخاص. أي أحد عنده مفتاحها العام يقدر يقراها، بس ما أحد يقدر يسويها غيرها، لأن المفتاح الخاص المطابق عندها هي بس.
- {#t-verify} **Verifying a signature**: the receiver decrypts the hash with the sender's public key and compares it with a new hash of the message.
  ع: التحقق من التوقيع: المستقبل يفك الهاش بالمفتاح العام حق المرسل، ويحسب هاش جديد للرسالة، ويقارن الاثنين. متطابقين يعني التوقيع سليم.
:::

[[t-hash|الهاش]] يكشف أي تلاعب، لأن أي تغيير بسيط يغيّر القيمة. و[[t-signature|التوقيع الرقمي]] هو هاش مشفّر بالمفتاح الخاص حق المرسل. والمستقبل [[t-verify|يتحقق]] بالمفتاح العام حق المرسل.

::: ex
المرسلة (علياء): تطلع الهاش، وتشفّره بمفتاحها الخاص، وترسل الرسالة مع الهاش المشفّر.
المستقبلة (دينا): تفك الهاش بمفتاح علياء العام، وتحسب هاش جديد، وتقارن. متطابقين يعني الرسالة سليمة ومن علياء.
:::

::: q essay-ds-steps
- المرسل يطلّع هاش للرسالة.
- المرسل يشفّر الهاش بمفتاحه الخاص، وهذا هو التوقيع.
- المرسل يرسل الرسالة نفسها ومعها الهاش المشفّر.
- المستقبل يفك الهاش بالمفتاح العام حق المرسل.
- المستقبل يحسب هاش جديد للرسالة اللي وصلته ويقارن الاثنين.
- لو اختلفوا، الرسالة تعدّلت في الطريق أو إنها مو من المرسل. واكتب Sender و Receiver كعناوين.
:::

::: q essay-pk-ds
- التشفير بالمفتاح العام يستخدم مفتاحين مرتبطين: العام يشفّر والخاص يفك، أو العكس.
- التوقيع: المرسل يشفّر بمفتاحه الخاص، وأي أحد يقدر يفك بمفتاحه العام.
- وبما إن ما أحد عنده المفتاح الخاص غير المرسل، نعرف إنه هو اللي كتبها، مثل التوقيع بالقلم.
:::

::: trick
Q: Symmetric key cryptography is used to achieve digital signature.
A: False. A digital signature uses asymmetric keys: the sender's private key signs, the sender's public key verifies.

نفس الفكرة جت بثلاث صيغ كلها خطأ: «symmetric»، و«receiver's private key»، و«public encrypts / private decrypts». القاعدة: [[t-signature|يوقّع بخاصّه]]، و[[t-verify|يتحقق بعامّه]].
:::

## التحقق من الهوية · Authentication {#s-auth old="s1-7,s1-7-1,s1-7-2,s1-7-3,s1-7-4" keys="essay-basic-digest,essay-basic-steps,essay-digest-steps" src="T/F:p1-p2; FQA-Answers:p2,p4; Mock24-25-Solved:p5; Review:q77; 3in1:p1,p10; part2-examples:p2-p3"}

::: terms
- {#t-know} **What you know**: a secret you remember, like a username and password.
  ع: شي تعرفه: سر تحفظه في راسك، مثل اسم المستخدم وكلمة المرور.
- {#t-are} **Something you are**: part of your body, like a fingerprint.
  ع: شي من جسمك: جزء منك أنت، مثل البصمة.
- {#t-basic} **Basic authentication**: the browser sends username:password encoded in Base64 in the Authorization header. Base64 is easy to decode, so it is almost plain text.
  ع: Basic authentication: المتصفح يرسل username:password مرمّزة بـ Base64 في هيدر Authorization. والـ Base64 سهل ينفك، فكأن كلمة المرور تمشي نص واضح.
- {#t-digest} **Digest authentication**: the server sends a random nonce; the client sends back an MD5 hash of the username, password, nonce and URI. The password never travels.
  ع: Digest authentication: السيرفر يرسل رقم عشوائي (nonce)، والعميل يرد بهاش MD5 لاسم المستخدم وكلمة المرور والـ nonce والرابط. كلمة المرور نفسها ما تمشي على الشبكة أبداً.
- {#t-nonce} **Nonce**: a random value the server sends once. It stops an attacker from replaying an old captured reply.
  ع: الـ nonce: قيمة عشوائية يرسلها السيرفر مرة وحدة بس. تمنع المهاجم إنه يعيد استخدام رد قديم التقطه (replay).
- {#t-md5} **MD5**: a hash function: it turns data into a fixed "fingerprint" value.
  ع: MD5: دالة هاش، تحوّل البيانات لقيمة ثابتة كأنها «بصمة» لها.
- {#t-401} **401 Unauthorized**: the server's reply that means "send your credentials first".
  ع: 401 Unauthorized: رد السيرفر اللي معناه «أرسل بيانات الدخول أول».
- {#t-clientcert} **Client certificate**: a third way for a web server to authenticate a client, next to Basic and Digest authentication.
  ع: شهادة العميل (client certificate): طريقة ثالثة يتحقق فيها السيرفر من العميل، غير Basic و Digest.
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
- في Basic المتصفح يرسل اسم المستخدم وكلمة المرور بترميز Base64 داخل الهيدر، وهذا الترميز ينفك بسهولة، فكأنها نص واضح.
- في Digest السيرفر يرسل رقم عشوائي اسمه nonce، والعميل يرد بهاش MD5 للبيانات مع الـ nonce، بدل كلمة المرور.
- اللي يستخدم MD5 هو Digest، وهو الأأمن لسببين: كلمة المرور ما تمشي على الشبكة، والـ nonce يمنع إعادة استخدام رد قديم (replay).
:::

::: q essay-digest-steps
- العميل يطلب مورد محمي، والسيرفر يرد «unauthorised» ومعه nonce (رقم عشوائي لمرة وحدة).
- العميل يرسل اسم المستخدم بس، ومعه هاش MD5 لبياناته مع الـ nonce.
- السيرفر يجيب كلمة المرور من عنده، ويحسب نفس الهاش بنفس الـ nonce ويقارن.
- متطابقين يدخل، مختلفين ينرفض. وكلمة المرور ما تنرسل أبداً.
:::

وفي سؤال اختيار من Summer 2020/2021: «السيرفر يتحقق من العميل عن طريق...» والخيارات Digest و Basic و [[t-clientcert|Client certificate]]. الجواب **All of the choices**.

### خطوات Basic authentication {#s-auth-steps}

العميل يطلب رابط محمي، والسيرفر يرد [[t-401|401]]، والمستخدم يدخل بياناته، والعميل يعيد الطلب مع الهيدر، والسيرفر يتحقق.

::: q essay-basic-steps
- العميل يطلب الرابط المحمي.
- السيرفر يرفض ويرد 401 Unauthorized، يعني «أرسل بياناتك».
- المستخدم يكتب اسم المستخدم وكلمة المرور.
- العميل يعيد الطلب ومعه البيانات مرمّزة Base64 في هيدر Authorization.
- السيرفر يتحقق منها: صحيحة يدخل، غلط يرد 401 مرة ثانية.
:::

## الشهادات الرقمية · Certificates & CA {#s-ca old="s1-8" keys="essay-ca-steps" src="Mock24-25-Solved:p5; Mock25-26-Solved:p3; Review:q71,q75,q79; MCQ:p12"}

::: terms
- {#t-cert} **Digital certificate**: a file, signed by a trusted authority, that proves a server's identity and holds its public key. HTTPS needs it.
  ع: الشهادة الرقمية: ملف موقّع من جهة موثوقة، يثبت هوية السيرفر وفيه مفتاحه العام. والـ HTTPS ما يشتغل بدونها.
- {#t-ca} **Certificate Authority (CA)**: a trusted organisation that checks who you are and signs your certificate.
  ع: الـ CA: جهة موثوقة تتأكد مين أنت، وبعدين توقّع شهادتك.
- {#t-csr} **CSR (Certificate Signing Request)**: the request you send to the CA. It holds your public key and your company/domain details.
  ع: الـ CSR: الطلب اللي ترسله للـ CA، وفيه مفتاحك العام وبيانات شركتك والدومين.
- {#t-keypair} **Key pair**: a private key and a matching public key, generated together.
  ع: زوج المفاتيح: مفتاح خاص ومفتاح عام مطابق له، ينولّدون مع بعض.
- {#t-certdef} **What a certificate is**: a digitally signed document that binds a public key to the identity of a person or organisation. The CA is the trusted third party that checks the identity (e.g. through credit agencies or company records) and signs it with its own private key.
  ع: وش هي الشهادة: وثيقة موقّعة رقمياً تربط المفتاح العام بهوية شخص أو شركة. والـ CA طرف ثالث موثوق، يتأكد من الهوية (مثلاً من وكالات الائتمان أو سجلات الشركة)، وبعدين يوقّعها بمفتاحه الخاص.
- {#t-tls} **TLS (Transport Layer Security)**: encrypts the data between client and server and protects it from being changed (integrity).
  ع: الـ TLS: يشفّر البيانات بين العميل والسيرفر، ويحميها من التعديل (integrity).
:::

وفي سؤال اختيار عن دور [[t-tls|TLS]]: التشفير وحماية البيانات من التعديل. ودور الـ CA في HTTPS: يوقّع شهادة السيرفر ويتحقق منها.

عشان السيرفر يشتغل HTTPS لازم يكون عنده [[t-cert|شهادة]] موقّعة من [[t-ca|CA]] موثوقة. الخطوات بالترتيب: تولّد [[t-keypair|زوج مفاتيح]]، تسوي [[t-csr|CSR]]، ترسله للـ CA، تثبت هويتك وملكية الدومين، الـ CA يوقّع ويصدر الشهادة، وتركّبها على السيرفر.

والشهادة نفسها [[t-certdef|وثيقة موقّعة]] تربط المفتاح العام بهوية الشركة. والـ CA طرف ثالث موثوق، يتأكد من الشركة من سجلاتها أو وكالات الائتمان، وبعدين يوقّع بمفتاحه الخاص. ولما تتركّب الشهادة، المستخدم يطمّن إن الموقع فعلاً للشركة وإن الاتصال مشفّر.

::: q essay-ca-steps
- تولّد زوج مفاتيح: خاص وعام.
- تسوي طلب CSR فيه المفتاح العام وبيانات الشركة والدومين.
- ترسل الـ CSR لجهة CA موثوقة.
- الـ CA يتأكد إنك فعلاً الشركة وإن الدومين لك.
- الـ CA يوقّع الشهادة ويصدرها.
- تركّب الشهادة على السيرفر وتفعّل HTTPS.
:::

## المفتاح المتماثل وغير المتماثل · Symmetric vs asymmetric {#s-keys old="s1-4,s1-4-1,s1-4-2" keys="essay-sym-confidentiality,essay-sym-vs-asym" src="FQA-Answers:p2-p3; T/F:p3-p4; Review:q10; 3in1:p18; part2-examples:p3"}

::: terms
- {#t-symmetric} **Symmetric key**: the same key encrypts and decrypts. It is fast, but both sides must share the key.
  ع: المفتاح المتماثل: نفس المفتاح يشفّر ويفك. سريع، بس لازم الطرفين يتشاركون نفس المفتاح.
- {#t-asymmetric} **Asymmetric key**: two related keys made as a pair, public and private; what one encrypts, the other decrypts.
  ع: المفتاح غير المتماثل: مفتاحين مرتبطين ينصنعون كزوج، عام وخاص. اللي يشفّره واحد منهم، يفكه الثاني.
- {#t-conf-steps} **Confidentiality with asymmetric keys**: encrypt with the receiver's public key; only the receiver's private key can decrypt.
  ع: السرية بالمفاتيح غير المتماثلة: المرسل يشفّر بالمفتاح العام حق المستقبل، وما يقدر يفك إلا المفتاح الخاص حق المستقبل.
- {#t-decrypt} **Encryption / decryption**: encryption turns readable plaintext into ciphertext; decryption turns ciphertext back into readable text.
  ع: التشفير وفكّه: التشفير يحوّل النص المقروء (plaintext) لنص مشفّر (ciphertext)، وفك التشفير يرجّعه نص مقروء.
- {#t-hybrid-enc} **Hybrid encryption**: a symmetric method encrypts the message first (fast), and a public-key system protects the key.
  ع: التشفير الهجين: أول شي مفتاح متماثل يشفّر الرسالة لأنه سريع، وبعدين نظام المفتاح العام يحمي هذا المفتاح.
- {#t-sym-steps} **Confidentiality with a symmetric key**: the sender encrypts the plaintext with an encryption algorithm and the common secret key into ciphertext; the receiver decrypts it with the same key.
  ع: السرية بالمفتاح المتماثل: المرسل يشفّر النص بخوارزمية تشفير والمفتاح السري المشترك فيطلع ciphertext، والمستقبل يفكه بنفس المفتاح.
- {#t-key-cons} **Disadvantages**: symmetric keys are hard to exchange safely; asymmetric keys consume more time and processing.
  ع: العيوب: المفتاح المتماثل صعب تتبادله بأمان، وغير المتماثل ياخذ وقت ومعالجة أكثر.
:::

في [[t-symmetric|المتماثل]] مفتاح واحد للطرفين. في [[t-asymmetric|غير المتماثل]] مفتاحين: عام وخاص. عشان السرية، المرسل يشفّر بـ[[t-conf-steps|المفتاح العام حق المستقبل]]، والمستقبل وحده يفك. و[[t-hybrid-enc|التشفير الهجين]] يبدأ بالمتماثل لأنه أسرع. و[[t-decrypt|فك التشفير]] هو رجوع النص المشفّر لنص مقروء.

::: ex
عمر يرسل لأحمد: عمر يشفّر بمفتاح أحمد العام، وأحمد يفك بمفتاحه الخاص.
:::

انتبه: نفس قصة عمر وأحمد جت في Summer 2021/2022 بس **بالمفتاح المتماثل**. هنا ما فيه عام وخاص: [[t-sym-steps|مفتاح سري واحد]] يشفّر عند عمر ويفك عند أحمد.

::: q essay-sym-confidentiality
- عند المرسل: النص الأصلي + خوارزمية التشفير + المفتاح السري المشترك ← يطلع نص مشفّر.
- عند المستقبل: النص المشفّر + خوارزمية الفك + نفس المفتاح ← يرجع النص الأصلي.
- ما فيه مفتاح عام أو خاص هنا، مفتاح سري واحد للطرفين.
:::

::: q essay-sym-vs-asym
- المتماثل: مفتاح واحد يشفّر ويفك. عيبه صعوبة تبادل المفتاح بأمان.
- غير المتماثل: مفتاحين مرتبطين، واحد يشفّر والثاني يفك. عيبه إنه ياخذ وقت ومعالجة أكثر.
- رتّبها في جدول بعمودين: طريقة الشغل، والعيب.
:::

## ديفي هيلمان · Diffie–Hellman {#s-dh old="s1-5,s1-5-1" keys="essay-caesar-dh,essay-dh-numbers" src="T/F:p1,p8; Mock25-26-Solved:p4; Part7:p1; Part10:p3; Review:q82"}

::: terms
- {#t-dh} **Diffie–Hellman**: a method for two people to agree on the same secret key without sending the key over the network. It is key exchange, not encryption.
  ع: Diffie–Hellman: طريقة يتفق فيها شخصين على نفس المفتاح السري بدون ما يرسلون المفتاح على الشبكة. هي لتبادل المفاتيح، مو للتشفير نفسه.
- {#t-dh-math} **Diffie–Hellman calculation**: with a public number x and secrets a and b: the sender sends x^a, the receiver sends x^b, and each raises the received value to its own secret. Both get K = x^(ab).
  ع: حساب Diffie–Hellman: فيه رقم معروف x وسرّين a و b. المرسل يرسل x^a، والمستقبل يرسل x^b، وكل واحد يرفع اللي وصله لسرّه. الاثنين يطلعون K = x^(ab).
- {#t-caesar-formula} **Caesar with a key K**: encrypt c = (p + K) mod N, decrypt p = (c − K) mod N, where N is the number of characters in the alphabet.
  ع: Caesar بمفتاح K: التشفير c = (p + K) mod N، والفك p = (c − K) mod N، و N هو عدد حروف الأبجدية.
:::

[[t-dh|Diffie–Hellman]] يخلي الطرفين يوصلون لنفس المفتاح السري بدون ما يرسلونه على الشبكة. هو **مو** طريقة تشفير. بعد ما يطلع المفتاح نشفّر فيه بأي طريقة، مثل [[t-caesar-formula|Caesar]].

[[t-dh-math|الحساب]] سهل: كل واحد يرفع الرقم المشترك لسرّه ويرسل الناتج. وبعدين يرفع **اللي وصله** لسرّه، ويطلع نفس المفتاح.

::: ex
x = 2، وسر المرسل 3، وسر المستقبل 5.
المرسل يرسل 2³ = 8، والمستقبل يرسل 2⁵ = 32.
المرسل يحسب 32³ = 32768، والمستقبل يحسب 8⁵ = 32768. نفس المفتاح.
:::

::: fix
Q: Diffie–Hellman algorithm is used for asymmetric key encryption.
A: False. Diffie–Hellman is used for key exchange, not for encrypting the message.

مفتاح إجابة «Other exams 1» حطها صح، ومفتاح 2021/2022 Spring حطها خطأ وكتب السبب: تبادل المفاتيح. اعتمدنا خطأ لأن [[t-dh|Diffie–Hellman]] وظيفته تبادل المفتاح بس.
:::

::: q essay-dh-numbers
- الرقم المشترك x = 7، وسر المرسل a = 3، وسر المستقبل b = 4.
- المرسل يرسل 7³ = 343، والمستقبل يرسل 7⁴ = 2401.
- كل واحد يرفع اللي وصله لسرّه: 2401³ و 343⁴، والاثنين يطلعون 13,841,287,201.
- السؤال يسمّي الرقم 7 «message to be exchanged»، بس في الحل هو الرقم المشترك x.
- اكتب الحساب للطرفين، لأن السؤال يطلب تثبت إن المفتاح واحد.
:::

::: q essay-caesar-dh
- أول شي المفتاح: سر المرسل 3، وسر المستقبل 5، والقيمة المشتركة 2. الاثنين يطلعون K = 32768، والمفتاح نفسه ما ينرسل.
- المرسل يشفّر كل حرف: يجمع K على رقم الحرف وياخذ الباقي على 144697.
- المستقبل يفك: يطرح K وياخذ الباقي على 144697.
- مثال على حرف A (رقمه 65): ‏65 + 32768 = 32833، وعند الفك يرجع 65.
- ليش 144697؟ لأن الأبجدية هنا كل حروف Unicode، مو 26 حرف إنجليزي.
:::

::: fix
Q: First published Mock 25-26 solution: c = (p + K) mod 26.
A: Wrong modulus. With Unicode the modulus must be 144697: c = (p + K) mod 144697.

أول نسخة من الحل كتبت mod 26 وما حسبت المفتاح. النسخة الأحدث (Part 10) صححتها: mod 144697 و K = 32768.
:::

::: essay Review q82 @s-dh | Explain the Diffie–Hellman key exchange process. What are the key steps, and why is it secure even if an attacker intercepts the public values?
A: Both sides agree on a public number x and each chooses a secret (a and b). They exchange x^a and x^b, then each raises the received value to its own secret and gets the same key x^(ab). An attacker sees only x, x^a and x^b; the secrets and the key are never sent, and finding them from very large numbers is not practical.

المهاجم يشوف القيم العامة بس. الأسرار والمفتاح ما ينرسلون، وصعب يطلّعهم لما تكون الأرقام كبيرة جداً.
:::

## مثلث الأمن · CIA triad {#s-cia old="s1-1" keys="essay-cia" src="Review:q70,q74; part2-examples:p7"}

::: terms
- {#t-confidentiality} **Confidentiality**: private information is seen only by people who are allowed to see it.
  ع: السرية: المعلومة الخاصة ما يشوفها إلا المسموح لهم.
- {#t-integrity} **Integrity**: data is not changed on the way; if it changes, the change is detected.
  ع: السلامة: البيانات ما تتغيّر في الطريق، ولو تغيّرت ينكشف التغيير.
- {#t-availability} **Availability**: the system works when authorised users need it.
  ع: التوفر: النظام شغّال وقت ما يحتاجه المستخدمين المصرّح لهم.
- {#t-authenticity} **Authenticity**: proof of who sent the data (the source's identity).
  ع: الأصالة: إثبات مين اللي أرسل البيانات (هوية المصدر).
- {#t-cia-sub} **Sub-concepts**: Confidentiality = data confidentiality + privacy (you control what is collected about you and who sees it). Integrity = data integrity (changed only in an authorised way) + system integrity (the system works as intended, free from unauthorised manipulation).
  ع: المفاهيم الفرعية: السرية = سرية البيانات + الخصوصية (أنت تتحكم وش ينجمع عنك ومين يشوفه). والسلامة = سلامة البيانات (تتغيّر بس بطريقة مصرّح فيها) + سلامة النظام (يشتغل مثل المطلوب بدون تلاعب).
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

::: q essay-cia
- السرية: سرية البيانات (ما تنكشف لغير المصرّح لهم) + الخصوصية (أنت تتحكم وش ينجمع عنك ومين يشوفه).
- السلامة: سلامة البيانات (تتغيّر بس بطريقة مصرّح فيها) + سلامة النظام (يشتغل مثل المطلوب بدون تلاعب).
- التوفر: الأنظمة تشتغل بسرعة، والخدمة ما تنمنع عن المستخدمين المصرّح لهم.
:::

## أصناف التهديدات · Threat classes {#s-threats old="s1-2" src="T/F:p1-p4; MCQ:p12"}

::: terms
- {#t-interception} **Interception**: someone reads or listens to data without permission.
  ع: الاعتراض: أحد يقرا البيانات أو يتجسس عليها بدون إذن.
- {#t-modification} **Modification**: someone changes the content of data.
  ع: التعديل: أحد يغيّر محتوى البيانات.
- {#t-fabrication} **Fabrication**: a fake message that seems to come from someone who never sent it.
  ع: التلفيق: رسالة مزوّرة تبان إنها من شخص وهو ما أرسلها.
- {#t-dos} **Denial-of-service (DoS)**: users cannot reach a service, for example because of a flood of fake requests.
  ع: حجب الخدمة (DoS): المستخدمين ما يقدرون يوصلون للخدمة، مثلاً بسبب سيل طلبات مزيّفة.
- {#t-owasp} **OWASP Top 10 (2013)**: a list of the biggest security risks for web applications. Number one is Injection, for example SQL injection.
  ع: قائمة OWASP Top 10 (2013): أكبر المخاطر الأمنية على تطبيقات الويب. الأول فيها Injection، مثل SQL injection.
:::

الاختبار يعطيك موقف ويسألك عن الصنف: [[t-interception|اعتراض]] يعني تجسس، و[[t-modification|تعديل]] يعني تغيير المحتوى، و[[t-fabrication|تلفيق]] يعني رسالة مزوّرة باسم شخص، و[[t-dos|DoS]] يعني منع الوصول للخدمة. وفي سؤال اختيار عن [[t-owasp|OWASP]]: الخطر الأول هو Injection.

::: trick
Q: Modification is the threat that happens when a client cannot access the online shop because of a huge number of fake shopping requests.
A: False. That is denial-of-service (DoS).

أي جملة فيها «ما يقدر يوصل» أو «يمنع من الوصول» جوابها [[t-dos|DoS]]، مهما كان اسم التهديد المكتوب. نفس الفخ جا مع Interception والـ bulk-mailers.
:::

::: trick
Q: Interruption is the security class threat that happens when a student receives an email appearing to be from his tutor, but his tutor did not send the email.
A: False. A message that seems to come from someone who never sent it is fabrication.

قصة الإيميل المزوّر باسم الدكتور جت مرتين: مرة بكلمة Fabrication وكانت صح، ومرة بكلمة Interruption وكانت خطأ. الإيميل المزوّر دايماً [[t-fabrication|Fabrication]].
:::

## الشفرات الكلاسيكية · Substitution & Caesar {#s-classic old="s1-3" src="T/F:p1,p2,p5,p6,p8; Mock24-25:p2"}

::: terms
- {#t-substitution} **Substitution cipher**: each letter of the plaintext is replaced by another letter.
  ع: شفرة الاستبدال: كل حرف في النص الأصلي يتبدّل بحرف ثاني.
- {#t-caesar} **Caesar cipher**: a substitution cipher that shifts every letter by the same number of places (the key).
  ع: شفرة Caesar: نوع من الاستبدال، يزيح كل حرف نفس العدد من الأماكن، وهذا العدد هو المفتاح.
- {#t-block} **Block cipher**: encrypts a whole block of data together, so it hides the language's letter patterns better than Caesar.
  ع: Block cipher: يشفّر كتلة كاملة من البيانات مع بعض، فيخفي أنماط حروف اللغة أحسن من Caesar.
- {#t-stream} **Stream cipher**: encrypts the data piece by piece; the encryption depends on the cipher's current state.
  ع: Stream cipher: يشفّر البيانات جزء جزء، والتشفير يعتمد على الحالة الحالية للشفرة.
:::

[[t-caesar|Caesar]] نوع من [[t-substitution|Substitution]]: كل حرف ينزاح نفس العدد. مشكلته إن الحرف نفسه يصير دايماً نفس الحرف المشفّر، فتكرار الحروف في اللغة يبقى ظاهر. أما [[t-block|Block cipher]] فيشفّر كتلة كاملة مع بعض ويخفي هذي الإحصائيات أحسن.

::: ex
مفتاح 3: A ← D، و B ← E، و C ← F.
:::

وفي سؤال اختيار من مفتاح الإجابة: التشفير اللي **يعتمد على حالة الشفرة** هو [[t-stream|Stream cipher]]. هالمعلومة ما جات في الكتب.

::: essay Review q10 fig=keys @s-keys | Demonstrate the steps at sender and receiver to preserve the confidentiality of a message sent from Omar to Ahmed using an asymmetric key method.
A: Sender (Omar): encrypts the message with Ahmed's public key. Receiver (Ahmed): decrypts it with his own private key.

السرية دايماً بمفاتيح المستقبل: عامّه للتشفير وخاصّه للفك.
:::
