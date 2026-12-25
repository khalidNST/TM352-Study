---
num: 9
old: 9
slug: static
topic: static
label: STATIC ROUTES
en: Static *Routing*
ar: التوجيه الثابت والـ default route
block: CCNA-2 · Modules 15–16
badge: مصدر: الاختبارات فقط
---

## التوجيه الثابت · Static and default routes {#r-static keys="static-default,static-stub,static-full,static-why" src="exams.pdf:p87-p88; m02-ospf-config.pdf:p51 (no CCNA-2 slides)"}

::: terms
- {#t-r-static} **Static route**: a route the administrator types by hand with ip route; it does not change by itself.
  ع: الـ static route: مسار يكتبه الأدمن بيده بأمر ip route، وما يتغيّر لحاله.
- {#t-r-default} **Default static route**: a static route used when no more specific route matches the destination. In IPv4 it is 0.0.0.0/0: ip route 0.0.0.0 0.0.0.0 <exit-interface | next-hop>.
  ع: الـ default static route: مسار احتياطي يُستخدم لما ما يلقى الراوتر مسار أدق للوجهة. في IPv4 هو 0.0.0.0/0.
- {#t-r-stub} **Stub network**: a network that has only one way out to other networks.
  ع: الـ stub network: شبكة لها طريق واحد بس للطلوع للشبكات الثانية.
- {#t-r-full} **Fully specified static route**: gives both the exit interface and the next-hop IP address.
  ع: الـ fully specified: مسار يكتب فيه المنفذ اللي يطلع منه وعنوان الـ next hop مع بعض.
- {#t-r-why} **When static is better**: small, stable networks where routes rarely change; no routing-protocol updates (less overhead), and a stub network needs only a default route.
  ع: متى الثابت أفضل: الشبكات الصغيرة والثابتة اللي مساراتها نادراً تتغيّر، لأن ما فيه تحديثات بروتوكول (حمل أقل)، والـ stub يكفيه default route.
:::

[[t-r-static|المسار الثابت]] تكتبه بيدك. وأهم نوع في الاختبار [[t-r-default|الـ default route]]: «أي شي ما تعرف له طريق، ودّه من هنا». وهو اللي نستخدمه للإنترنت في سؤال OSPF، وبعدين ننشره بـ default-information originate.

```cli
R1(config)# ip route 0.0.0.0 0.0.0.0 s0/0/0
R1(config)# ip route 0.0.0.0 0.0.0.0 209.165.200.226
R1(config)# ip route 0.0.0.0 0.0.0.0 s0/0/0 209.165.200.226
```

السطر الأول بالمنفذ، والثاني بالـ next hop، والثالث [[t-r-full|fully specified]] فيه الاثنين.

::: q static-default
- مسار نكتبه يدوي، والراوتر يستخدمه لما ما فيه مسار أدق للوجهة. في IPv4 هو 0.0.0.0/0.
:::

::: q static-stub
- شبكة لها طريق واحد بس للشبكات الثانية.
:::

::: q static-full
- مسار ثابت نكتب فيه المنفذ وعنوان الـ next hop مع بعض.
:::

::: q static-why
- في الشبكات الصغيرة والثابتة، لأن المسارات ما تتغيّر وما نحتاج تحديثات بروتوكول توجيه (حمل أقل).
:::
