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
  ع: OpenStack: مشروع IaaS مفتوح المصدر لبناء سحابات عامة وخاصة.
- {#t-ctrlnode} **Controller node**: runs the management services, including the images and storage services.
  ع: عقدة التحكم: تشغّل خدمات الإدارة، ومنها خدمة الصور وخدمة التخزين.
- {#t-compute} **Compute node**: the host computer for the VMs. It loads the VM image when the controller asks, configures the VM's network interfaces, and gives it ephemeral (temporary) storage.
  ع: عقدة الحوسبة: الجهاز المضيف للـ VMs. لما تطلب منها عقدة التحكم، تحمّل صورة الـ VM، وتجهّز واجهات الشبكة حقها، وتعطيها تخزين مؤقت (ephemeral).
- {#t-netnode} **Network node**: gives VMs their IP addresses and routes traffic between VMs and to the internet.
  ع: عقدة الشبكة: تعطي الـ VMs عناوين IP، وتوجّه الترافيك بين الـ VMs وللإنترنت.
- {#t-images} **Images block**: disk storage for VM images, managed by a service on the controller node.
  ع: بلوك الصور: تخزين على القرص لصور الـ VMs، وتديره خدمة على عقدة التحكم.
- {#t-storage} **Storage block**: persistent disk storage, attached to a VM as a virtual disk.
  ع: بلوك التخزين: تخزين دائم على القرص، ينربط بالـ VM كأنه قرص افتراضي.
:::

[[t-openstack|OpenStack]] مشروع IaaS مفتوح المصدر. الرسم فيه: [[t-ctrlnode|عقدة تحكم]]، و[[t-netnode|عقدة شبكة]]، وعدة [[t-compute|عقد حوسبة]]، و[[t-images|Images]]، و[[t-storage|Storage]]، وقاعدة بيانات، وشبكتين: وحدة للإدارة ووحدة لترافيك الـ VMs، والكل متصل بالإنترنت.

الـ [[t-compute|Compute node]] هو البيت حق الـ VMs، والـ [[t-netnode|Network node]] مسؤول عن العناوين والتوجيه.

::: q essay-openstack-nodes
- ارسم: عقدة التحكم، وعقدة الشبكة، وعقد الحوسبة، والصور، والتخزين، وشبكتين (للإدارة ولترافيك الـ VMs)، والإنترنت.
- عقدة الحوسبة: بيت الـ VMs. لما تطلب منها عقدة التحكم تحمّل صورة الـ VM، وتجهّز شبكتها، وتعطيها تخزين مؤقت.
- عقدة الشبكة: تعطي الـ VMs عناوين IP، وتوجّه الترافيك بينها وبين الإنترنت.
:::

::: q essay-openstack-arch
- مقدمة: OpenStack منصة IaaS مفتوحة المصدر للسحابات العامة والخاصة.
- عقدة التحكم: مركز الإدارة، تشغّل الخدمات الأساسية، وفيها الـ APIs ولوحة التحكم.
- عقدة الشبكة: تعطي الـ VMs عناوين IP وتوجّه وتربط الترافيك.
- عقدة الحوسبة: تستضيف الـ VMs، وتحمّل الصور، وتعطي تخزين مؤقت.
- أي ثلاث عقد تكفي للدرجة، ولو تبي تزيد: تخزين الصور وعقدة التخزين.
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
  ع: سيرفر NTP: يزامن ساعات كل السيرفرات. مهم لما بيانات تنصنع في سيرفر وتنحفظ في سيرفر ثاني.
- {#t-dns} **DNS server**: turns a domain name (www.open.ac.uk) into an IP address (137.108.198.32) so browsers can find the site.
  ع: سيرفر DNS: يحوّل اسم الموقع (www.open.ac.uk) لعنوان IP (137.108.198.32) عشان المتصفح يلاقي الموقع.
- {#t-router} **Router**: converts packets between network types (Ethernet to ADSL) and connects different networks; then it is called a gateway.
  ع: الراوتر: يحوّل الحزم بين أنواع الشبكات (من Ethernet إلى ADSL)، ويربط شبكات مختلفة، وفي هذا الدور يسمّونه gateway.
- {#t-firewall} **Firewall**: blocks (filters) unwanted packets between the internet and the local network.
  ع: الجدار الناري: يحجب (يفلتر) الحزم اللي ما نبيها بين الإنترنت والشبكة المحلية.
- {#t-lb} **Load balancer**: receives all requests and shares them between several web servers.
  ع: موزّع الأحمال: يستقبل كل الطلبات ويقسمها على عدة سيرفرات ويب.
- {#t-dmz} **DMZ (demilitarised zone)**: the network area between two firewalls, an exterior one protecting the whole network and an interior one protecting the intranet. Public services such as web servers sit there.
  ع: الـ DMZ: منطقة الشبكة بين جدارين ناريين: الخارجي يحمي الشبكة كلها، والداخلي يحمي الشبكة الداخلية (intranet). والخدمات العامة مثل سيرفرات الويب تنحط فيها.
:::

كل عنصر في البنية له دور، وكل دور يجي سؤال قصير: [[t-ntp|NTP]] يزامن الساعات، و[[t-dns|DNS]] يحوّل الاسم لعنوان، و[[t-router|الراوتر]] يحوّل بين أنواع الشبكات ويربطها، و[[t-firewall|الجدار الناري]] يحجب الحزم، و[[t-lb|موزّع الأحمال]] يقسم الطلبات على السيرفرات. وقاعدة البيانات محمية بجدار ناري داخلي لو انخترق سيرفر ويب.

الـ [[t-dmz|DMZ]] منطقة بين جدارين ناريين، والخدمات اللي لازم تنوصل من برّا تنحط فيها.

::: ex
الإنترنت ← جدار خارجي ← DMZ (سيرفرات الويب) ← جدار داخلي ← الشبكة الداخلية.
:::

::: q essay-dmz
- الـ DMZ منطقة في الشبكة بين جدارين ناريين.
- الجدار الخارجي يحمي الشبكة كلها، والداخلي يحمي الشبكة الداخلية.
- الخدمات اللي لازم تنوصل من برّا، مثل سيرفرات الويب، تنحط في هذي المنطقة.
- لا تكتفي بالرسم، لأنه لحاله ياخذ درجتين بس من خمس.
:::

::: q essay-infra-design
- ارسم بالترتيب: الإنترنت، ثم الجدار الخارجي، ثم الـ DMZ وفيها سيرفرات الويب، ثم الجدار الداخلي، ثم الشبكة الداخلية وفيها قاعدة البيانات.
- أضف سيرفر DNS المحلي.
- ارسم الخطوط اللي تربط كل العناصر، لأنها عليها ربع الدرجة. والتوزيع: DMZ وقاعدة البيانات و DNS والخطوط، كل واحد أربع درجات.
:::

## سحابة Amazon · AWS {#d-aws old="s4-3,s4-3-1" keys="essay-aws-openstack" src="B2P2:p18-p29; Review:q14,q73,q78; T/F:p2-p6; 3in1:p10-p11; part2-examples:p6-p7"}

::: terms
- {#t-vpc} **VPC (Virtual Private Cloud)**: the starting point of an AWS solution; a logically isolated, single-tenant space inside the AWS public cloud.
  ع: الـ VPC: نقطة البداية لأي حل في AWS، مساحة معزولة منطقياً ولعميل واحد داخل سحابة AWS العامة.
- {#t-route53} **Route 53**: Amazon's DNS service.
  ع: Route 53: خدمة الـ DNS حق Amazon.
- {#t-s3} **S3**: object storage for static content; each object has its own URL.
  ع: S3: تخزين كائنات للمحتوى الثابت، وكل كائن له رابط خاص فيه.
- {#t-cloudfront} **CloudFront**: edge caching; content is delivered from the edge of the AWS network.
  ع: CloudFront: كاش على الأطراف، يعني المحتوى يوصل للمستخدم من طرف شبكة AWS القريب منه.
- {#t-elb} **ELB**: elastic load balancing; it shares requests and checks server health.
  ع: ELB: موزّع أحمال مرن، يقسم الطلبات ويتأكد إن السيرفرات شغّالة.
- {#t-ec2} **EC2**: the servers (compute), the AWS equivalent of a VM. Its image format is AMI.
  ع: EC2: السيرفرات (الحوسبة)، وهي بديل الـ VM في AWS، وصيغة صورها اسمها AMI.
- {#t-rds} **RDS**: managed database with a standby copy in another availability zone.
  ع: RDS: قاعدة بيانات مُدارة، ومعها نسخة احتياطية جاهزة في availability zone ثانية.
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
- الحوسبة: في AWS خدمة EC2 (وصورها بصيغة AMI)، وفي OpenStack خدمة Nova.
- الشبكة: في AWS خدمة Route 53 للـ DNS، وفي OpenStack خدمة Neutron.
- التخزين: في AWS خدمة S3 للمحتوى الثابت و CloudFront للكاش، وفي OpenStack خدمة Swift للكائنات و Cinder للبلوكات.
- في كل خانة اكتب اسم الخدمة وجملة قصيرة وش تسوي.
:::

## خدمات OpenStack · OpenStack services {#d-services old="s4-2-2,s4-2-3" src="Review:q15-17,q39; T/F:p2,p5,p6; FQA-Answers:p2; part1-examples:p2; 3in1:p2"}

::: terms
- {#t-horizon} **Horizon**: the web dashboard to manage OpenStack compute, storage and networking.
  ع: Horizon: لوحة التحكم على الويب لإدارة الحوسبة والتخزين والشبكة في OpenStack.
- {#t-nova} **Nova**: the compute service; it creates, schedules and deletes VMs.
  ع: Nova: خدمة الحوسبة، تنشئ الـ VMs وتجدولها وتحذفها.
- {#t-neutron} **Neutron**: the networking service; it connects VMs to the outside world.
  ع: Neutron: خدمة الشبكة، تربط الـ VMs بالعالم الخارجي.
- {#t-glance} **Glance**: the image service; it stores and manages VM and disk images.
  ع: Glance: خدمة الصور، تخزّن وتدير صور الـ VMs والأقراص.
- {#t-cinder} **Cinder**: block storage. **Swift**: object storage.
  ع: Cinder: تخزين بلوكات. و Swift: تخزين كائنات.
- {#t-access} **Four access approaches**: web dashboard (Horizon), command line (CLI), API, and declarative YAML scripts.
  ع: أربع طرق وصول: لوحة الويب (Horizon)، وسطر الأوامر (CLI)، والـ API، وسكربتات YAML.
- {#t-ceilometer} **Ceilometer**: the OpenStack component that provides usage measurement information (from an exam key; not in the course books).
  ع: Ceilometer: جزء في OpenStack يعطي معلومات قياس الاستخدام. المعلومة من مفتاح إجابة، مو من كتب المادة.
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
