---
num: 8
old: 0
slug: exams
topic: exams
label: FINAL BANK
en: Final *Bank*
ar: بنك الاختبارات: كل الخيارات وأهم النظري
block: Part I + Part II
exams: true
---

## كيف تستخدم هذا الملف · How to use {#x-intro src="All exam papers"}

هذا الملف للتدريب بعد ما تخلص المذاكرة. فيه جزئين:

1. **كل أسئلة الخيارات** (صح/خطأ و MCQ) من الاختبارات السابقة، مقسمة حسب كل اختبار زي ما جات. اختر وضغط Submit وتشوف الجواب والسبب.
2. **أهم الأسئلة النظرية** بنفس صيغة الاختبار، وكل جواب نقاط إنجليزية قصيرة وسهلة تكتبها في ورقة الإجابة وتجيب الدرجة.

كل سؤال فيه زر «انشرح في» يوديك للقسم اللي يشرحه لو نسيت الفكرة.

## كل أسئلة الخيارات · All choice questions {#x-choices src="True & False compilation; Final Q/A; Mocks"}

::: allchoices
:::

## أهم الأسئلة النظرية · Key theory questions {#x-theory src="Part II of every paper; Theory Review"}

الأسئلة مرتبة: اللي جا في الاختبارات أول (بعدد تكراره)، بعدها أهم أسئلة المراجعة. الجواب مختصر عمداً: كل نقطة سطر واحد، وهذا يكفي للدرجة.

### من الاختبارات · From past exams {#x-theory-exams}

::: exam Task 4 ×9 (every Part III) @m-compare | Compare developing the application as a web, native or hybrid app regarding the use of mobile hardware. Suggest hardware the app could use.
- Native: full use of the device hardware (GPS, camera, microphone, accelerometer); most efficient.
- Web: runs in the browser, so hardware access is limited and less efficient.
- Hybrid: one web code base; reaches some device functions through Cordova plug-ins.
- Suggested hardware: GPS (location / distance) or camera, depending on the story.
غيّر الزاوية حسب السؤال: المهارات، أو مميزات وعيوب الـ native، أو الاستجابة. البنك الكامل في الملف العملي.
:::

::: exam Mock 24-25 · Mock 25-26 @s-ca | Demonstrate the steps required to obtain a certificate for a web server signed by a Certificate Authority (CA).
- Generate a key pair (private + public key).
- Create a CSR with the public key and company/domain details.
- Submit the CSR to a CA.
- Prove identity / domain ownership; the CA verifies.
- The CA signs and issues the certificate.
- Install the certificate on the server and enable HTTPS.
:::

::: exam Final (Q/A) @s-auth | Discuss Basic and Digest authentication. Which one uses MD5, and why is it more secure?
- Basic: username:password sent in Base64 in the Authorization header; easy to decode.
- Digest: server sends a nonce; client sends an MD5 hash of username, password, nonce and URI.
- MD5 is used by Digest.
- Digest is more secure: the password never travels, and the nonce stops replay.
:::

::: exam Mock 24-25 @s-auth | Demonstrate the steps of basic authentication when a user tries to access a restricted URI.
- Client requests the restricted URI.
- Server replies 401 Unauthorized.
- User enters username and password.
- Client resends with "Authorization: Basic" + Base64 credentials.
- Server checks: 200 OK, or 401 again.
:::

::: exam Final (Q/A) @m-native | A company is choosing between a native app and a web app. Explain the characteristics of each.
- Native: built for one platform; from app stores; user ratings; efficient; full hardware use; slow to develop and port; needs specialised skills.
- Web: runs in the browser (HTML5, CSS3, JavaScript); cross-platform; needs less skill; slower; limited hardware; reveals source code.
:::

::: exam Final (Q/A) @d-openstack | Draw the OpenStack architecture and explain the Compute node and the Network node.
- Draw: controller node, network node, compute nodes, images, storage, database; management network + VM traffic network; internet.
- Compute node: hosts the VMs; loads the VM image when the controller asks; sets up the VM's network interfaces; gives ephemeral storage.
- Network node: assigns IP addresses to VMs; routes traffic between VMs and to the internet.
:::

::: exam Mock 24-25 @d-infra | Explain the Demilitarized Zone (DMZ) in securing the cloud architecture.
- A network area between two firewalls.
- Exterior firewall protects the whole network; interior firewall protects the intranet.
- Public services (e.g. web servers) are placed in the DMZ.
الرسم لحاله ياخذ درجتين بس من خمس، فاكتب الشرح.
:::

::: exam Mock 25-26 @c-service | Compare between the cloud service models.
- SaaS: ready apps over the internet; the user manages nothing; e.g. Gmail.
- PaaS: platform to build and run your app; provider manages the infrastructure; e.g. Google App Engine.
- IaaS: servers, storage and networks; the user manages the OS and apps; e.g. Amazon EC2.
:::

::: exam Mock 25-26 @s-dh | Show the steps to encrypt Unicode messages with Caesar using a key made by Diffie–Hellman (secrets 3 and 5, shared value 2; 144697 Unicode characters).
- Both sides use Diffie–Hellman to agree the same secret key K without sending it.
- Sender encrypts each character: c = (p + K) mod 144697.
- Receiver decrypts: p = (c − K) mod 144697.
- The modulus is 144697 (all Unicode characters), not 26.
:::

::: exam Final (Q/A) · Mock 24-25 · Mock 25-26 @p-xml | Provide the XML representation of the given JSON.
- One root element named after the array (e.g. PremierLeague).
- One element per array item (e.g. Club), with one child element per field.
- No spaces in element names: "Matches played" → MatchesPlayed.
:::

### من المراجعة · From the theory review {#x-theory-review}

::: exam Review q70, q74 @s-cia | Discuss the CIA triad.
- Confidentiality: only authorised people can see the data.
- Integrity: data is not changed without detection.
- Availability: the system works when authorised users need it.
:::

::: exam Review q8, q72, q76 @s-hash | Show the sender and receiver steps to confirm a message's integrity and the sender's identity (digital signature).
- Sender: hash the message, encrypt the hash with the sender's private key, send both.
- Receiver: decrypt the hash with the sender's public key, hash the message again, compare.
- Same hash = message is intact and from the sender.
:::

::: exam Review q10 @s-keys | Show the steps to keep a message confidential using asymmetric keys.
- Sender encrypts with the receiver's public key.
- Receiver decrypts with the receiver's private key.
:::

::: exam Review q7, q67 @m-hybrid | List the main advantages of hybrid apps.
- No native developer skills needed.
- Web skills give quick deployment to many platforms.
- One code base for all platforms.
- No need to know device-specific APIs.
:::

::: exam Review q41, q54 @m-native | List the main disadvantages of native apps.
- Time-consuming to develop.
- Hard to port to another platform.
- Needs specialised skills for each platform.
:::

::: exam Review q55, q65 @m-web | List the main disadvantages of web apps.
- Less efficient; slower and less responsive than native.
- Limited hardware access.
- Security issue: the source code is visible.
- Usually needs an internet connection.
:::

::: exam Review q68 @m-cordova | How does Cordova connect the web view to the device functions?
- Through Cordova JavaScript APIs.
- Part 1: a JavaScript library the app calls.
- Part 2: a library that turns the call into the native API call.
:::

::: exam Review q6, q35 @c-virt | What is the role of the hypervisor?
- Creates and manages the VMs.
- Protects each VM's memory from the others.
- Schedules the processors.
- Cleans up when a VM is deleted.
:::

::: exam Review q9, q18 @c-containers | Compare virtual machines and containers.
- VM: own guest OS; gigabytes; slow to start; fully isolated.
- Container: no separate OS; megabytes; fast; shares libraries with other containers.
:::

::: exam Review q28 @c-nist | List the five essential characteristics of the NIST cloud model.
- On-demand self-service.
- Broad network access.
- Resource pooling.
- Rapid elasticity.
- Measured service.
:::

::: exam Review q11, q33 @c-deploy | Compare the four NIST deployment models.
- Private: one organisation.
- Community: organisations with a shared concern.
- Public: open to everyone, run by a provider.
- Hybrid: a mix of two or more.
:::

::: exam Review q2, q5, q20 @d-infra | What is the role of the load balancer, the DNS server and the NTP server in a cloud system?
- Load balancer: shares incoming requests between the web servers.
- DNS: turns a domain name into an IP address.
- NTP: keeps all server clocks in sync.
:::

::: exam Review q15, q16, q17 @d-services | Explain the OpenStack services Nova, Neutron and Glance.
- Nova: compute; creates, schedules and deletes VMs.
- Neutron: networking; connects VMs to the outside world.
- Glance: images; stores and manages VM and disk images.
:::

::: exam Review q73, q78 @d-aws | Compare AWS and OpenStack in computing, networking and storage.
- Computing: OpenStack Nova vs AWS EC2.
- Networking: OpenStack Neutron vs AWS VPC / Route 53.
- Storage: OpenStack Swift + Cinder vs AWS S3 + EBS.
:::

::: exam Review q61, q63 @mw-rwd | Responsive web design relies on three techniques. List and explain them.
- Fluid design: widths in percentages, not fixed pixels.
- Flexible images: images shrink with the screen.
- CSS media queries: same HTML, different CSS for each screen width.
:::

::: exam Review q40, q59 @mw-strategies | What is browser sniffing and where is it used?
- Reading the user agent string sent with each request to detect the browser.
- Used to redirect mobile browsers to a separate mobile site.
:::

::: exam Review q50 @mw-spa | What is a single-page application (SPA)?
- The whole web app is one page.
- JavaScript fetches data in the background and updates the page (DOM) without reloading.
:::

::: exam Fall23 notes q1 @c-nist | Define cloud computing in your own words.
- On-demand network access to a shared pool of configurable resources (networks, servers, storage, apps, services).
- Resources are provisioned and released quickly.
- Little management effort or provider interaction is needed.
:::

::: exam Fall23 notes q15 @d-infra | What is the role of a firewall?
- It blocks (filters) unwanted data packets between the internet and the LAN.
- This protects the servers behind it.
:::

::: exam Fall23 notes q16 @d-openstack | OpenStack is an open-source IaaS project. What is it?
- A global collaboration of developers producing an open-standard cloud platform for public and private clouds.
- Aims: simple to implement, massively scalable, feature rich.
:::

::: exam Fall23 notes q19 @d-openstack | What does an image represent within the OpenStack project?
- Disk storage for VM images, managed by a service on the controller node.
- Tenants can load, remove, share or make images private.
:::

::: exam Fall23 notes q38 @m-native | List the main advantages of native apps.
- Quality control through user ratings and feedback.
- Distributed through app stores (Google, Apple, Windows).
- Work more efficiently with the target operating system.
- Full use of the device hardware.
:::

::: exam Fall23 notes q40 @m-web | List the main advantages of web apps.
- Work on all operating systems (cross-platform).
- Developers need less skill and experience.
- No download or installation; just a URL.
:::

::: exam Fall23 notes q45 @m-cordova | What is the main role of a Cordova plug-in?
- A JavaScript broker between browser events and native APIs (Java for Android, Objective-C for iOS).
- It frees programmers from the details of each native OS.
:::

::: exam Fall23 notes q31, q32 @mw-rwd | What is fluid design, and how are CSS media queries used?
- Fluid design: the opposite of fixed-width; widths are percentages of the viewport, not pixels.
- Media queries: the same HTML with different CSS for each screen width.
:::

::: exam Fall23 notes p.1 @wb-soap | Compare REST and SOAP.
- REST: a stateless style; request sent as a URI; response XML, JSON or text; intent from the URI + HTTP method.
- SOAP: a W3C standard; request and response are XML; can also use SMTP/FTP; the payload must be processed to know the intent.
:::

::: exam Review q1, q47 @wb-mvc | Explain the model-view-controller (MVC) pattern.
- Model: the data and logic.
- View: shows the data to the user.
- Controller: handles user input and updates the model and view.
:::
