---
num: 6
old: 6
slug: netmgmt
topic: netmgmt
label: NETWORK MGMT
en: Network *Management*
ar: إدارة الشبكة: CDP و LLDP و SNMP و Syslog
block: CCNA-3 · Module 10
---

## الـ CDP والـ LLDP · Device discovery {#nm-cdp keys="cdp-purpose,cdp-layer,cdp-disable,cdp-security,lldp-vs-cdp" src="m10-netmgmt.pdf:p3-p11; exams.pdf:p43,p55-p56,p62,p70,p87"}

::: terms
- {#t-m-cdp} **CDP (Cisco Discovery Protocol)**: a Cisco-proprietary Layer 2 protocol that discovers directly connected Cisco devices and shares their details: device ID, IP address, interface, platform, capabilities. It helps troubleshooting and network mapping.
  ع: الـ CDP بروتوكول خاص بسيسكو في Layer 2، يكتشف أجهزة سيسكو المتصلة مباشرة ويعطيك تفاصيلها: الاسم والعنوان والمنفذ والموديل وقدراتها. يساعد في حل المشاكل ورسم خريطة الشبكة.
- {#t-m-nocdp} **no cdp enable**: the command that disables CDP on an interface.
  ع: no cdp enable: الأمر اللي يوقف CDP على المنفذ.
- {#t-m-cdprisk} **CDP security risk**: CDP sends device details (IP, IOS version, platform) that an attacker can collect. Turn it off on interfaces toward untrusted networks.
  ع: خطر الـ CDP: يرسل تفاصيل الجهاز، والمهاجم يقدر يجمعها. الحل نوقفه على المنافذ اللي تطل على شبكات ما نثق فيها.
- {#t-m-cdpdetail} **show cdp neighbors detail**: also shows the IP address of the neighbor, which show cdp neighbors does not show.
  ع: show cdp neighbors detail يعطيك زيادة عنوان IP حق الجار، وهذا ما يطلع في show cdp neighbors العادي.
- {#t-m-lldp} **LLDP**: an open standard (IEEE 802.1AB) like CDP that works across multiple vendors.
  ع: الـ LLDP مثل CDP بس مفتوح لكل الشركات (IEEE 802.1AB)، فيشتغل مع أجهزة من أكثر من شركة.
:::

[[t-m-cdp|الـ CDP]] كأنه الجهاز يعرّف بنفسه لجيرانه من سيسكو. مفيد للأدمن، بس [[t-m-cdprisk|خطر]] لو وصل للمهاجم، عشان كذا نوقفه على المنافذ الخارجية بـ[[t-m-nocdp|no cdp enable]]. ولو الشبكة فيها أجهزة من شركات ثانية نستخدم [[t-m-lldp|LLDP]] لأنه مفتوح.

```cli
R1(config)# interface g0/0/1
R1(config-if)# no cdp enable
```

::: q cdp-purpose
- يكتشف أجهزة سيسكو المتصلة مباشرة، ويعطي تفاصيلها: الاسم والـ IP والمنفذ والقدرات.
- يفيد في حل المشاكل ورسم خريطة الشبكة.
:::

::: q cdp-layer
- Layer 2 (Data Link).
:::

::: q cdp-disable
- no cdp enable (داخل الـ interface configuration mode).
:::

::: q cdp-security
- الخطر: يرسل معلومات الجهاز (IP والإصدار والموديل)، والمهاجم يجمعها ويستخدمها.
- الحل: نوقفه بـ no cdp enable على المنافذ اللي تطل على شبكات ما نثق فيها (مثل الإنترنت)، ونخليه بس وين نحتاجه.
:::

::: q lldp-vs-cdp
- الـ LLDP معيار مفتوح (IEEE 802.1AB) يشتغل مع كل الشركات، والـ CDP خاص بسيسكو.
- فلو الشبكة فيها أجهزة من أكثر من شركة، الـ LLDP أفضل.
:::

## الـ baseline والتوثيق · Baseline and documentation {#nm-baseline keys="baseline,monitoring,documentation" src="m10-netmgmt.pdf:p30; exams.pdf:p55-p57 (Generally Enhanced 2019/2020 key)"}

::: terms
- {#t-m-baseline} **Network baseline**: a record of normal performance (utilization, delay, CPU, errors). You compare with it to see if something is abnormal.
  ع: الـ baseline: تسجيل لشكل الأداء الطبيعي للشبكة، مثل الاستخدام والتأخير والمعالج والأخطاء. نقارن فيه عشان نعرف وش الغلط.
- {#t-m-monitor} **Network monitoring**: tools that watch interface use all the time and alert before a link is full (for example at 85-90%).
  ع: المراقبة: أدوات تراقب استخدام المنافذ طول الوقت وتنبّه قبل ما يمتلي الخط، مثلاً عند 85 إلى 90%.
- {#t-m-docs} **Network documentation**: topology diagrams (physical and logical), IP addressing plan, device configurations and versions, VLAN/routing/security policies, change history and baseline.
  ع: التوثيق: رسومات الشبكة (الفيزيائية والمنطقية)، وخطة العناوين، وإعدادات الأجهزة وإصداراتها، وسياسات VLAN والتوجيه والأمان، وسجل التغييرات، والـ baseline.
:::

بدون [[t-m-baseline|baseline]] ما تعرف وش «الطبيعي»، فأي رقم تشوفه ما تقدر تحكم عليه، وحل المشاكل يصير تخمين. و[[t-m-monitor|المراقبة]] تنبّهك قبل ما الزحمة توقف الشبكة. و[[t-m-docs|التوثيق]] يخلي أي أحد يفهم الشبكة ويصلحها بسرعة.

::: q baseline
- الـ baseline يحدد وش الأداء الطبيعي (الاستخدام والتأخير والمعالج والأخطاء).
- بدونه ما تعرف الطبيعي من الغلط، فحل المشاكل يصير تخمين، وتاخذ قرارات غلط مثل إنك تغيّر أجهزة وهي سليمة.
:::

::: q monitoring
- أدوات المراقبة تراقب استخدام الروابط طول الوقت.
- لما خط يوصل لحد معيّن (مثلاً 85 إلى 90% وقت الذروة) تنبّه قبل ما يحس المستخدمين، فالأدمن يزيد الباندويث أو يفعّل QoS أو يوزّع الحمل.
:::

::: q documentation
- التوثيق يسرّع حل المشاكل ويخلي الإعدادات متناسقة والتغييرات أسهل.
- لازم يكون فيه: رسم الشبكة الفيزيائي والمنطقي، وخطة العناوين، وإعدادات الأجهزة وإصداراتها، وسياسات VLAN والتوجيه والأمان، وسجل التغييرات والـ baseline.
:::

## الـ SNMP {#nm-snmp keys="snmp" src="m10-netmgmt.pdf:p21-p27; exams.pdf:p16,p56,p87,p94"}

::: terms
- {#t-m-snmp} **SNMP**: monitors, manages and configures network devices by exchanging management information.
  ع: الـ SNMP يراقب أجهزة الشبكة ويديرها ويضبطها، عن طريق تبادل معلومات الإدارة.
- {#t-m-manager} **SNMP manager**: the central system that requests and receives information.
  ع: الـ SNMP manager: النظام المركزي اللي يطلب المعلومات ويستقبلها.
- {#t-m-agent} **SNMP agent**: software on the managed device that collects and stores the device's data.
  ع: الـ SNMP agent: برنامج على الجهاز نفسه يجمع معلوماته ويخزّنها.
- {#t-m-mib} **MIB (Management Information Base)**: the database on the device that stores its data.
  ع: الـ MIB: قاعدة البيانات على الجهاز اللي فيها معلوماته.
- {#t-m-trap} **Trap**: an unsolicited message from the agent that alerts the manager to an event (for example high CPU), so less polling is needed.
  ع: الـ trap: رسالة يرسلها الـ agent بدون ما أحد يطلبها، تنبّه الأدمن على حدث مثل ارتفاع الـ CPU، فما نحتاج نسأل الجهاز كل شوي.
:::

ثلاث عناصر: [[t-m-manager|manager]] يسأل، و[[t-m-agent|agent]] يجاوب، و[[t-m-mib|MIB]] فيها المعلومات. والـ manager يسأل كل فترة (polling)، والـ agent يرسل [[t-m-trap|trap]] لحاله لو صار شي مهم.

::: q snmp
- الهدف: مراقبة أجهزة الشبكة وإدارتها وإعدادها.
- العناصر الثلاث: SNMP manager، و SNMP agent، و MIB.
- الـ MIB تحدد وش نقدر نراقب، والـ polling يجمع المعلومات كل فترة للتخطيط، والـ traps تنبيهات فورية لو صارت مشكلة.
:::

## الـ Syslog {#nm-syslog keys="syslog-central" src="m10-netmgmt.pdf:p33-p38; exams.pdf:p56"}

::: terms
- {#t-m-syslog} **Syslog**: sends the logs of all devices to one place, so you see all system events together.
  ع: الـ Syslog يجمع رسائل كل الأجهزة في مكان واحد، فتشوف كل الأحداث مع بعض.
- {#t-sl-seq} **Sequence number (seq no)**: an optional number at the start of the message that orders the messages.
  ع: الـ seq no: رقم اختياري في بداية الرسالة يرتّب الرسائل.
- {#t-sl-time} **Timestamp**: the date and time of the event (only if timestamps are turned on).
  ع: الـ timestamp: وقت وتاريخ الحدث، يطلع بس لو فعّلنا الوقت.
- {#t-sl-fac} **Facility**: the service or part of the device that made the message, for example OSPF, LINK, SYS, IP. It comes right after the %.
  ع: الـ Facility: الخدمة أو الجزء اللي طلّع الرسالة، مثل OSPF و LINK و SYS. تجي بعد علامة % مباشرة.
- {#t-sl-sev} **Severity**: a number from 0 to 7; a lower number means a more serious event (0-2 critical, 3-5 errors/warnings, 6-7 information/debug).
  ع: الـ Severity: رقم من 0 إلى 7. كل ما صغر الرقم كان الحدث أخطر.
- {#t-sl-mnem} **MNEMONIC**: a short code word for the event, for example ADJCHG, CHANGED, NBRCHANGE. It comes after the severity number.
  ع: الـ MNEMONIC: كلمة قصيرة ترمز للحدث، مثل ADJCHG و CHANGED. تجي بعد رقم الـ severity.
- {#t-sl-desc} **Description (message)**: the text after the last colon that explains the event.
  ع: الـ Description: النص اللي بعد آخر نقطتين، يشرح وش صار.
:::

[[t-m-syslog|الـ Syslog]] يجمع كل الأحداث في سيرفر واحد، فترتّب الشغل حسب الخطورة: من 0 إلى 2 تتصرف فوراً، ومن 3 إلى 5 تشيّك قريب، و 6 و 7 للمعلومات والتحليل. وشكل الرسالة دايماً نفسه، وكل جزء له اسم: [[t-sl-seq|seq no]]، [[t-sl-time|timestamp]]، ثم `%`[[t-sl-fac|FACILITY]]-[[t-sl-sev|SEVERITY]]-[[t-sl-mnem|MNEMONIC]]، ثم [[t-sl-desc|description]].

اضغط على أي جزء من الرسالة تحت ويقول لك وش اسمه:

::: syslog
January 2025 | *Mar 1 11:52:42: %LINK-5-CHANGED: Interface GigabitEthernet0/0/0, changed state to administratively down
:::

| Severity | Meaning | What to do |
|---|---|---|
| 0-2 | Emergencies / critical faults | Act immediately |
| 3-5 | Errors / warnings | Investigate soon |
| 6-7 | Informational / debug | Use for analysis |

::: q syslog-central
- كل الأجهزة ترسل رسائلها لمكان واحد، فتشوف كل الأحداث في مكان واحد وتربطها ببعض بسرعة.
- الـ severity يرتّب الشغل: 0 إلى 2 أعطال خطيرة (تصرّف فوراً)، 3 إلى 5 أخطاء وتحذيرات (شيّك قريب)، 6 و 7 معلومات و debug (للتحليل).
:::
