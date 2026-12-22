---
num: 3
old: 4
slug: design
topic: design
label: CLOUD DESIGN
en: Cloud *Design*
ar: تصميم السحابة: OpenStack و AWS
block: Block 2 · Part 2
---

## عُقد OpenStack · OpenStack nodes {#d-openstack old="s4-2,s4-2-1" keys="essay-openstack-nodes,essay-openstack-arch" src="B2P2:p8-p14; FQA-Answers:p4; Review:q24-26,q42; Fall2025-26-KSA; part2-examples:p2"}

::: terms
- {#t-openstack} **OpenStack**: an open-source IaaS project for building public and private clouds.
- {#t-ctrlnode} **Controller node**: runs the management services, including the images and storage services.
- {#t-compute} **Compute node**: the host computer for the VMs. It loads the VM image when the controller asks, configures the VM's network interfaces, and gives it ephemeral (temporary) storage.
- {#t-netnode} **Network node**: gives VMs their IP addresses and routes traffic between VMs and to the internet.
- {#t-images} **Images block**: disk storage for VM images, managed by a service on the controller node.
- {#t-storage} **Storage block**: persistent disk storage, attached to a VM as a virtual disk.
:::

[[t-openstack|OpenStack]] مشروع IaaS مفتوح المصدر. الرسم فيه: [[t-ctrlnode|عقدة تحكم]]، و[[t-netnode|عقدة شبكة]]، وعدة [[t-compute|عقد حوسبة]]، و[[t-images|Images]]، و[[t-storage|Storage]]، وقاعدة بيانات، وشبكتين: وحدة للإدارة ووحدة لترافيك الـ VMs، والكل متصل بالإنترنت.

الـ [[t-compute|Compute node]] هو البيت حق الـ VMs، والـ [[t-netnode|Network node]] مسؤول عن العناوين والتوجيه.

::: q essay-openstack-nodes
السؤال يبي رسم + دور عقدتين. ارسم كل العقد والشبكتين، وبعدين اشرح [[t-compute|Compute]] (يحمّل الصورة، ويجهّز الشبكة، وتخزين مؤقت) و[[t-netnode|Network]] (عناوين IP وتوجيه).
:::

::: q essay-openstack-arch
نسخة أكبر من نفس السؤال في Fall 2025/2026 (10 درجات): درجتين ونص للمقدمة ([[t-openstack|OpenStack]] منصة IaaS مفتوحة المصدر)، ودرجتين ونص لكل عقدة، **وأي ثلاث عقد تكفي**. أسهل ثلاث: [[t-ctrlnode|Controller]] و[[t-netnode|Network]] و[[t-compute|Compute]].
:::

وفي سؤال اختيار من Summer 2020/2021: «OpenStack basically intended to offer...» والجواب IaaS.

::: trick
Q: In OpenStack the images block is disk storage for VM images and it is not managed by one of the services running on the controller node.
A: False. The images block is managed by a service running on the controller node.

كلمة «not» هي الفخ. الصور تديرها خدمة على [[t-ctrlnode|عقدة التحكم]].
:::

## البنية التقليدية و DMZ · Traditional infrastructure {#d-infra old="s4-1,s4-1-1" keys="essay-dmz,essay-infra-design" src="B2P2:p3-p7; Mock24-25-Solved:p3; Review:q2,q5,q19-23; 3in1:p6"}

::: terms
- {#t-ntp} **NTP server**: keeps the clocks of all servers in sync. This matters when data made on one server is stored on another.
- {#t-dns} **DNS server**: turns a domain name (www.open.ac.uk) into an IP address (137.108.198.32) so browsers can find the site.
- {#t-router} **Router**: converts packets between network types (Ethernet to ADSL) and connects different networks; then it is called a gateway.
- {#t-firewall} **Firewall**: blocks (filters) unwanted packets between the internet and the local network.
- {#t-lb} **Load balancer**: receives all requests and shares them between several web servers.
- {#t-dmz} **DMZ (demilitarised zone)**: the network area between two firewalls, an exterior one protecting the whole network and an interior one protecting the intranet. Public services such as web servers sit there.
:::

كل عنصر في البنية له دور، وكل دور يجي سؤال قصير: [[t-ntp|NTP]] يزامن الساعات، و[[t-dns|DNS]] يحوّل الاسم لعنوان، و[[t-router|الراوتر]] يحوّل بين أنواع الشبكات ويربطها، و[[t-firewall|الجدار الناري]] يحجب الحزم، و[[t-lb|موزّع الأحمال]] يقسم الطلبات على السيرفرات. وقاعدة البيانات محمية بجدار ناري داخلي لو انخترق سيرفر ويب.

الـ [[t-dmz|DMZ]] منطقة بين جدارين ناريين، والخدمات اللي لازم تنوصل من برّا تنحط فيها.

::: ex
الإنترنت ← جدار خارجي ← DMZ (سيرفرات الويب) ← جدار داخلي ← الشبكة الداخلية.
:::

::: q essay-dmz
لا تكتفي بالرسم: التصحيح يعطي درجتين بس لو رسمت بدون شرح. اذكر الجدارين ([[t-dmz|الخارجي والداخلي]]) ومين ينحط في المنطقة اللي بينهم.
:::

::: q essay-infra-design
هنا السؤال رسم بس (سيناريو باص المدرسة، 15 درجة). نموذج الإجابة يوزّع الدرجات أربع أربع: [[t-dmz|DMZ]]، وقاعدة البيانات، و[[t-dns|سيرفر DNS محلي]]، والخطوط اللي تربطهم. يعني لو رسمت العناصر ونسيت الأسهم بينها، تخسر ربع الدرجة.
:::

## سحابة Amazon · AWS {#d-aws old="s4-3,s4-3-1" keys="essay-aws-openstack" src="B2P2:p18-p29; Review:q14,q73,q78; T/F:p2-p6; 3in1:p10-p11; part2-examples:p6-p7"}

::: terms
- {#t-vpc} **VPC (Virtual Private Cloud)**: the starting point of an AWS solution; a logically isolated, single-tenant space inside the AWS public cloud.
- {#t-route53} **Route 53**: Amazon's DNS service.
- {#t-s3} **S3**: object storage for static content; each object has its own URL.
- {#t-cloudfront} **CloudFront**: edge caching; content is delivered from the edge of the AWS network.
- {#t-elb} **ELB**: elastic load balancing; it shares requests and checks server health.
- {#t-ec2} **EC2**: the servers (compute), the AWS equivalent of a VM. Its image format is AMI.
- {#t-rds} **RDS**: managed database with a standby copy in another availability zone.
:::

أي حل في AWS يبدأ بـ [[t-vpc|VPC]]. الربط بين الخدمة وشغلها هو كل الأسئلة: الـ DNS هو [[t-route53|Route 53]]، والتخزين الثابت [[t-s3|S3]]، والكاش على الأطراف [[t-cloudfront|CloudFront]]، والحوسبة [[t-ec2|EC2]].

| | OpenStack | AWS |
|---|---|---|
| الحوسبة | Nova | EC2 |
| الشبكة | Neutron | VPC و Route 53 |
| التخزين | Swift و Cinder | S3 و EBS |

::: trick
Q: EC2 service is used for storing static content in AWS for VPC.
A: False. Static content is stored in Amazon S3; EC2 is the compute service.

جا ثلاث مرات بـ EC2 ومرة بـ Cinder، وCinder أصلاً تبع OpenStack. الجواب دايماً [[t-s3|S3]]. وفيه فخ ثاني يقول إن S3 خدمة DNS، والصح إن الـ DNS هو [[t-route53|Route 53]].
:::

::: q essay-aws-openstack
مرة جا سؤال مقالي، ومرة جدول تعبّيه (درجتين لكل خانة، 12 درجة). اكتب لكل خانة الخدمة ووش تسوي بجملة: الحوسبة [[t-ec2|EC2]] (و AMI) مقابل [[t-nova|Nova]]، والشبكة [[t-route53|Route 53]] مقابل [[t-neutron|Neutron]]، والتخزين [[t-s3|S3]] و [[t-cloudfront|CloudFront]] مقابل Swift و [[t-cinder|Cinder]].
:::

## خدمات OpenStack · OpenStack services {#d-services old="s4-2-2,s4-2-3" src="Review:q15-17,q39; T/F:p2,p5,p6; FQA-Answers:p2; part1-examples:p2; 3in1:p2"}

::: terms
- {#t-horizon} **Horizon**: the web dashboard to manage OpenStack compute, storage and networking.
- {#t-nova} **Nova**: the compute service; it creates, schedules and deletes VMs.
- {#t-neutron} **Neutron**: the networking service; it connects VMs to the outside world.
- {#t-glance} **Glance**: the image service; it stores and manages VM and disk images.
- {#t-cinder} **Cinder**: block storage. **Swift**: object storage.
- {#t-access} **Four access approaches**: web dashboard (Horizon), command line (CLI), API, and declarative YAML scripts.
- {#t-ceilometer} **Ceilometer**: the OpenStack component that provides usage measurement information (from an exam key; not in the course books).
:::

احفظ كل خدمة مع شغلها: [[t-horizon|Horizon]] لوحة التحكم، و[[t-nova|Nova]] الحوسبة، و[[t-neutron|Neutron]] الشبكة، و[[t-glance|Glance]] الصور، و[[t-cinder|Cinder و Swift]] للتخزين. وكل خدمة لها [[t-access|أربع طرق وصول]]. وجا في ورقة اسم خدمة ما في الكتب: [[t-ceilometer|Ceilometer]] لقياس الاستخدام.

::: ex
مثال الـ CLI من المراجعة: glance image-list
مثال الـ API: glance.images.list()
:::

::: trick
Q: There are only two approaches to access each service in OpenStack.
A: False. There are four: web dashboard, CLI, API and YAML scripting.

العدد هو الفخ: [[t-access|أربع]] مو ثنتين.
:::

::: essay Review q4, q13 @d-services | How can an admin manage/control the OpenStack cloud system?
A: Through a web-based interface and a set of RESTful APIs, to launch and review instances, create flavors, load images, create storage volumes and monitor usage.

طريقتين في الكتاب: واجهة ويب و RESTful APIs.
:::

::: essay Review q22 @d-infra | The router element fulfils two essential functions. What are they?
A: It converts the signals and packets of one network type into another (e.g. Ethernet to ADSL), and it interconnects different networks, acting as a gateway.

وظيفتين: تحويل بين أنواع الشبكات، وربط الشبكات ببعض.
:::

::: essay Review q20 @d-infra | What is the role of the global NTP server within a cloud system?
A: It synchronises the clocks of all servers so data made on one server and stored on another share a common time.

جملة وحدة: مزامنة الساعات، مع السبب.
:::

::: essay Review q14 @d-aws | What is the starting point to building an AWS solution?
A: Creating a Virtual Private Cloud (VPC): a logically isolated, single-tenant space inside the AWS public cloud.

الجواب كلمة وحدة مع وصفها: VPC.
:::
