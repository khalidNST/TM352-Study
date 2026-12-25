---
num: 3
old: 3
slug: nat
topic: nat
label: NAT
en: NAT for *IPv4*
ar: ترجمة العناوين NAT
block: CCNA-3 · Module 6
---

## أنواع NAT · Static, dynamic and PAT {#n-types keys="nat-types,nat-compare,nat-static-use,nat-scenario" src="m06-nat.pdf:p9-p13,p19,p25,p37-p38; exams.pdf:p6,p10,p30,p36,p43,p49,p62,p70,p80,p89"}

::: terms
- {#t-n-static} **Static NAT**: a one-to-one mapping between an inside local and an inside global address, set by the administrator; it never changes. Useful for web servers that need a fixed address reachable from the internet.
  ع: الـ Static NAT: ربط عنوان داخلي بعنوان عام واحد، ثابت ما يتغيّر، والأدمن يحدده بنفسه. نستخدمه للسيرفرات اللي لازم عنوانها ثابت ويوصل لها الناس من الإنترنت، مثل سيرفر الويب حق الشركة.
- {#t-n-dynamic} **Dynamic NAT**: uses a pool of public addresses and gives them out first-come, first-served. Still one-to-one; it needs enough public addresses for all users at the same time.
  ع: الـ Dynamic NAT: عندنا مجموعة (pool) عناوين عامة، واللي يطلب أول ياخذ أول. لسا واحد مقابل واحد، فيحتاج عناوين تكفي كل المستخدمين بنفس الوقت.
- {#t-n-pat} **PAT (Port Address Translation), also called NAT overload**: maps many private addresses to one public address (or a few). The router uses the source port number to know which translation each packet belongs to.
  ع: الـ PAT واسمه الثاني NAT overload: أجهزة كثيرة تطلع بعنوان عام واحد (أو كم عنوان). الراوتر يفرّق بينهم برقم البورت حق المصدر.
- {#t-n-overload} **overload keyword**: added to ip nat inside source … to turn dynamic NAT into PAT.
  ع: كلمة overload نضيفها لأمر ip nat inside source عشان يصير PAT بدل dynamic NAT.
:::

ثلاث أنواع وتفرّق بينهم بعدد العناوين: [[t-n-static|Static]] واحد قصاد واحد وثابت، و[[t-n-dynamic|Dynamic]] واحد قصاد واحد بس من pool وبالدور، و[[t-n-pat|PAT]] كثير قصاد واحد، والفرق برقم البورت. ولو شفت كلمة [[t-n-overload|overload]] في الأمر، اعرف إنه PAT.

::: ex
«web server» أو «consistent address accessible from the internet» ← Static NAT
«pool of public addresses, first-come first-served» ← Dynamic NAT
«all the PCs … at the same time» أو «a single IPv4 address or a few» ← PAT
:::

::: q nat-types
- Static NAT: ربط ثابت واحد مقابل واحد.
- Dynamic NAT: من pool عناوين عامة، اللي يجي أول ياخذ أول.
- PAT (NAT overload): عناوين خاصة كثيرة تطلع بعنوان عام واحد، والفرق بالبورت. السؤال يطلب اثنين بس، بس اكتب الثلاث لو عندك وقت.
:::

::: q nat-compare
- Static: واحد مقابل واحد، ثابت ما يتغيّر.
- Dynamic: واحد مقابل واحد، بس العنوان العام ينعطى من pool بالدور.
- PAT: كثير مقابل واحد، والراوتر يستخدم رقم بورت المصدر عشان يعرف كل جلسة لمين.
- اكتب نقطة لكل نوع من النوعين اللي في السؤال بس.
:::

::: q nat-static-use
- لسيرفرات الويب أو أي جهاز لازم يكون له عنوان ثابت يوصل له الناس من الإنترنت، مثل سيرفر الويب حق الشركة.
:::

::: q nat-scenario
- أجهزة كثيرة وعنوان عام واحد أو كم عنوان، وكلهم بنفس الوقت ← PAT (NAT overload).
- السبب: البورت يفرّق بين الأجهزة، فعنوان واحد يكفي الكل.
:::

## وش يسوي NAT · What NAT is for {#n-what keys="nat-use,nat-subnet" src="m06-nat.pdf:p3-p5; exams.pdf:p30,p43,p49,p80"}

::: terms
- {#t-n-private} **Private IPv4 addresses (RFC 1918)**: addresses used inside an organization; they cannot be routed on the internet.
  ع: العناوين الخاصة: عناوين نستخدمها داخل الشركة بس، وما تمشي على الإنترنت.
- {#t-n-use} **Primary use of NAT**: to conserve (save) public IPv4 addresses. NAT translates private inside addresses to public addresses when traffic goes to the internet.
  ع: أهم استخدام لـ NAT: نوفّر العناوين العامة. NAT يحوّل العناوين الخاصة لعناوين عامة لما الحركة تطلع للإنترنت.
- {#t-n-border} **NAT router**: usually the border router of a stub network; it changes the source address of packets going out.
  ع: راوتر الـ NAT: عادةً راوتر الحدود بين الشبكة والإنترنت، ويغيّر عنوان المصدر للباكيتات الطالعة.
- {#t-n-subnet} **Subnet**: a smaller part of a network, made by dividing an IP address range with a subnet mask.
  ع: الـ Subnet: جزء أصغر من الشبكة، نقسمه من نطاق العناوين باستخدام الـ subnet mask.
:::

الأجهزة داخل الشركة تستخدم [[t-n-private|عناوين خاصة]] ما تطلع للإنترنت. فـ[[t-n-border|راوتر الحدود]] يبدّلها بعنوان عام وهي طالعة. وهذا هو [[t-n-use|الاستخدام الأساسي]]: نوفّر عناوين IPv4 العامة لأنها قليلة. ومعها فايدة إضافية: العناوين الداخلية تنخفي عن برّا.

::: q nat-use
- الاستخدام الأساسي: توفير عناوين IPv4 العامة.
- NAT يخلي الأجهزة اللي عندها عناوين خاصة تطلع للإنترنت، بأنه يترجم العنوان الخاص لعنوان عام، وبعد يخفي العناوين الداخلية.
- لو السؤال «main role» قل: يترجم الخاص لعام.
:::

::: q nat-subnet
- جزء من شبكة، نقسمه من نطاق العناوين باستخدام subnet mask.
:::

## مميزات وعيوب NAT · Advantages and disadvantages {#n-pros keys="nat-adv-dis" src="m06-nat.pdf:p16-p17; exams.pdf:p6,p42,p62,p89"}

::: terms
- {#t-n-adv} **NAT advantages**: saves public addresses; more flexible connections to the internet; the inside address plan stays the same; hides inside addresses.
  ع: مميزات NAT: يوفّر العناوين العامة، ويعطي مرونة في الاتصال بالإنترنت، ويخلي عناوين الشبكة الداخلية ثابتة، ويخفي العناوين الداخلية.
- {#t-n-dis} **NAT disadvantages**: adds forwarding delay; end-to-end addressing and end-to-end traceability are lost; makes tunneling protocols such as IPsec harder; can break services that start connections from outside or use UDP.
  ع: عيوب NAT: يزيد التأخير، ونخسر العنوان الأصلي من الطرف للطرف ونخسر تتبّعه، ويصعّب بروتوكولات الأنفاق مثل IPsec، وممكن يخرّب خدمات تبدأ الاتصال من برّا أو تستخدم UDP.
:::

[[t-n-adv|الميزة الأهم]] توفير العناوين. و[[t-n-dis|أشهر عيب]] إن العنوان يتغيّر في الطريق، فنخسر الـ end-to-end، وكل باكيت تتأخر شوي لأن الراوتر يترجمها.

::: q nat-adv-dis
- ميزة: يوفّر عناوين IPv4 العامة (ويخفي العناوين الداخلية).
- عيب: يزيد تأخير التمرير، ونخسر الـ end-to-end addressing والتتبّع، وبعض التطبيقات (و IPsec) تتأثر.
:::

## العناوين الأربعة · NAT address types {#n-terms keys="nat-addresses" src="m06-nat.pdf:p6-p7; exams.pdf:p36,p61,p70"}

::: terms
- {#t-n-il} **Inside local**: the address of the source as seen from inside the network (usually private, e.g. 192.168.10.10).
  ع: الـ Inside local: عنوان المصدر زي ما نشوفه من داخل الشبكة، عادةً خاص.
- {#t-n-ig} **Inside global**: the address of the source as seen from the outside network (the public address after NAT, e.g. 209.165.200.226).
  ع: الـ Inside global: عنوان المصدر زي ما يشوفه اللي برّا، يعني العنوان العام بعد الترجمة.
- {#t-n-og} **Outside global**: the address of the destination as seen from the outside network.
  ع: الـ Outside global: عنوان الوجهة زي ما يشوفه اللي برّا.
- {#t-n-ol} **Outside local**: the address of the destination as seen from the inside network. Usually the same as outside global.
  ع: الـ Outside local: عنوان الوجهة زي ما نشوفه من الداخل، وغالباً نفس الـ outside global.
:::

القاعدة: **inside/outside** يعني مين؟ inside = جهازنا (المصدر)، outside = الجهاز البعيد (الوجهة). و**local/global** يعني من وين نطالع؟ local = من داخل، global = من برّا. فجهازنا من الداخل [[t-n-il|inside local]]، وجهازنا من برّا [[t-n-ig|inside global]]، والسيرفر البعيد من برّا [[t-n-og|outside global]]، ومن الداخل [[t-n-ol|outside local]].

::: ex
PC1 192.168.10.10 ← inside local
عنوان R2 العام 209.165.200.226 ← inside global
Web server 209.165.201.1 ← outside global (ومن الداخل outside local، نفس العنوان)
:::

::: fig nat-addresses-f2122
:::

::: q nat-addresses
- Inside local: المصدر من الداخل (خاص). Inside global: المصدر من برّا (العام بعد NAT).
- Outside global: الوجهة من برّا. Outside local: الوجهة من الداخل.
:::

::: fix
Q: Fall 2021/2022 figure: which NAT address type is point 3 (on the internet side) and which is point 4 (at the web server 209.165.201.1)?
A: The key gives 3 = outside global and 4 = outside local. Both points are the same address, 209.165.201.1, because there is no NAT on the outside: outside local = outside global here.

النقطتين 3 و 4 في الرسم كلها جهة السيرفر. وبما إن ما فيه NAT جهة برّا، [[t-n-ol|outside local]] و[[t-n-og|outside global]] نفس العنوان. اكتب جواب المفتاح (3 global، 4 local)، بس افهم إن الاثنين نفس العنوان.
:::
