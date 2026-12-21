---
num: 4
slug: design
topic: design
label: CLOUD DESIGN
en: Cloud *Design*
ar: تصميم السحابة: OpenStack و AWS
block: Block 2 · Part 2
---

## 4.1 البنية التقليدية · Traditional infrastructure {#s4-1 src="B2P2:p3-p7; Review:q2,q5,q19-23" keys="essay-dmz"}

قبل السحابة، تطبيق الويب يحتاج هذي العناصر. كل واحد له **دور** يجي كسؤال قصير:

- **NTP server** (عالمي): يزامن **ساعات كل السيرفرات**. مهم لما بيانات من سيرفر تنحفظ في سيرفر ثاني (مثل طلبات العملاء من الويب للداتابيس).
- **DNS server** (عالمي): يحوّل **اسم الدومين** (www.open.ac.uk) إلى **IP** (137.108.198.32) عشان المتصفح يلقى الموقع.
- **Router/NAT**: وظيفتين: (1) يحوّل إشارات وحزم نوع شبكة لنوع ثاني (Ethernet ← ADSL)، (2) يربط شبكات مختلفة، وهنا يسمّى **gateway**.
- **Firewall**: **يحجب (filtering)** الحزم غير المرغوبة بين الإنترنت والـ LAN.
- **Load balancer**: يوزّع الطلبات على عدة web servers. ممكن يكون هاردوير أو برنامج.
- **Database**: يحفظ بيانات المستخدمين والطلبات، ومحمي بـ **internal firewall** لو انخترق web server.

### 4.1.1 المنطقة منزوعة السلاح · DMZ {#s4-1-1 src="B2P2:p6; Mock24-25-Solved:p3"}

**DMZ** = المنطقة **بين جدارين ناريين**: **exterior firewall** يحمي الشبكة كلها، و**interior firewall** يحمي الـ intranet. **الخدمات اللي لازم تنوصل من برّا** (مثل web servers) تنحط في الـ DMZ.

::: ex
الإنترنت ← [exterior firewall] ← DMZ (web servers) ← [interior firewall] ← intranet
:::

::: def
A DMZ is the region between two firewalls, an exterior one protecting the whole network and an interior one protecting the intranet; externally accessible services are located there.
:::

## 4.2 OpenStack {#s4-2 src="B2P2:p8-p17; Review:q24" keys=""}

**OpenStack** مشروع **IaaS مفتوح المصدر**: تعاون عالمي لإنتاج منصة سحابة بمعايير مفتوحة، **للسحابة العامة والخاصة**، وهدفه يكون بسيط التطبيق وقابل للتوسع بشكل كبير.

### 4.2.1 العُقد · Nodes {#s4-2-1 src="B2P2:p10-p14; FQA-Answers:p4" keys="essay-openstack-nodes,images-block"}

الرسم: **Controller Node** + **Network Node** + **Compute Nodes** (عدة) + **Images** + **Storage** + **Database**، وفيه شبكتين: **Management** و **VM traffic**، ومتصل بالـ Internet.

- **Compute node**: **الجهاز المضيف للـ VMs**. لما تنطلب VM جديدة، الـ controller يرسل رسالة للـ compute node، وهو **يحمّل الـ image من الـ image storage**. يشغّل كمان خدمة شبكة تجهّز الواجهات والـ bridges، ويعطي كل VM **ephemeral storage** (تخزين مؤقت للإقلاع والبيانات المؤقتة).
- **Network node**: يدير عناصر الشبكة اللي تستخدمها الـ VMs للإنترنت: **يعطي IP للـ VMs** و**يوجّه الترافيك** بينها وبين الإنترنت.
- **Images**: تخزين صور الـ VMs، و**يديره خدمة على الـ controller node**. الـ tenant يضيف ويحذف ويشارك أو يخليها private.
- **Storage**: تخزين **دائم (persistent)** للـ VMs على شكل **virtual disk** ينربط بـ VM (صفحات ثابتة، سكربتات PHP، logs).

::: def
Compute node: the host for the guest VMs; it loads the VM image when the controller asks, configures the VM's network interfaces and gives it ephemeral storage. Network node: assigns IP addresses to VMs and routes traffic among VMs and to the internet.
:::

::: trap
«The images block … is **not** managed by one of the services running on the controller node» ← **False**.
:::

### 4.2.2 خدمات OpenStack {#s4-2-2 src="Review:q15-17,q39; T/F:p2,p5,p6; FQA-Answers:p2" keys="horizon,glance,openstack-access"}

| الخدمة | الدور |
|---|---|
| **Horizon** | **Dashboard** بالويب لإدارة الحوسبة والتخزين والشبكة |
| **Nova** | **Compute**: يدير الـ VM instances (إنشاء، جدولة، حذف) |
| **Neutron** | **Networking**: يربط الـ VMs بالعالم الخارجي |
| **Glance** | **Images**: يخزّن ويدير صور الـ VMs والأقراص |
| **Cinder** | **Block storage** |
| **Swift** | **Object storage** |

::: ex
Glance يستخدم Cinder (block) و Swift (object) للتخزين.
:::

### 4.2.3 أربع طرق للوصول {#s4-2-3 src="Review:q39; B2P2:p15"}

كل خدمة في OpenStack لها **أربع طرق** وصول:
1. **Web dashboard (Horizon)**
2. **CLI**: مثل glance image-list
3. **API**: Python أو REST clients، مثل glance.images.list()
4. **Declarative scripting (YAML)**

::: trap
«There are only **two** approaches to access each service in OpenStack» ← **False** (أربع). وفي الكتاب: السحابة تتدار بـ **web interface + RESTful APIs**.
:::

::: def
Horizon is OpenStack's web dashboard; Glance stores VM images; Nova manages VM instances; Neutron provides networking. Each service can be accessed by web dashboard, CLI, API, or declarative YAML scripting.
:::

## 4.3 سحابة Amazon · AWS {#s4-3 src="B2P2:p18-p29; Review:q14,q73,q78; T/F:p2-p6" keys="static-content-aws,cloudfront,s3-route53,aws-platform"}

**AWS** = منصة السحابة حق **Amazon** (بدأت 2006).

- **VPC**: **نقطة البداية** لأي حل AWS. سحابة **معزولة منطقياً** لـ tenant واحد داخل سحابة AWS العامة (مو نفس الـ private cloud حق NIST).
- **Route 53**: خدمة **DNS** حق Amazon.
- **S3**: **تخزين object** للمحتوى الثابت، وكل object له HTTP URL.
- **CloudFront**: **edge caching**؛ يقدّم المحتوى من **طرف الشبكة**. مو داخل الـ VPC.
- **ELB**: موزّع أحمال مرن، يراقب صحة السيرفرات ويزيد/ينقص.
- **EC2**: **السيرفرات (compute)** = مقابل الـ VM. صورتها **AMI**.
- **RDS**: قاعدة بيانات (MySQL وغيره) مع نسخة احتياطية في availability zone ثانية.
- **IAM**: حسابات المستخدمين والصلاحيات.

::: ex
تخزين ثابت ← S3 (مو EC2، ومو Cinder لأنه OpenStack)
DNS ← Route 53 (مو S3)
كاش على الـ edge ← CloudFront
حوسبة ← EC2
:::

::: trap
«EC2 service is used for storing static content» ← **False**، جا ×3 + مرة بـ Cinder. الجواب الصحيح **S3**.
:::

### 4.3.1 مقارنة AWS و OpenStack {#s4-3-1 src="Review:q73,q78"}

| | OpenStack | AWS |
|---|---|---|
| Computing | Nova | EC2 (AMI) |
| Networking | Neutron | VPC / Route 53 (DNS) |
| Storage | Swift (object) + Cinder (block) | S3 (object) + EBS (block) |

::: def
In AWS, S3 stores static content, Route 53 is the DNS service, CloudFront provides edge caching, and EC2 provides compute instances. The starting point of an AWS solution is a VPC.
:::

::: essay Review q4, q13 | How can an admin manage/control the OpenStack cloud system?
Through a web-based interface and a set of RESTful APIs, to launch and review instances, create flavors, load images, create storage volumes and monitor usage.
:::

::: essay Review q22 | The router element fulfils two essential functions. What are they?
It converts the signals and packets of one network type into another (e.g. Ethernet to ADSL), and it interconnects different networks, acting as a gateway.
:::

::: essay Review q20 | What is the role of the global NTP server within a cloud system?
It synchronises the clocks of all servers so data generated on one server and stored on another share a common time.
:::

::: essay Review q14 | What is the starting point to building an AWS solution?
Creating a Virtual Private Cloud (VPC): logically isolated, single-tenant space inside the AWS public cloud.
:::
