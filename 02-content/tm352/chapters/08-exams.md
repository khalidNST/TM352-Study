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

1. **كل أسئلة الخيارات** (صح/خطأ و MCQ) من الاختبارات السابقة، مقسمة حسب كل اختبار زي ما جات. اختر وضغط Submit وتشوف الجواب والسبب. وفي آخرها ملف الـ MCQ كامل (69 سؤال).
2. **أهم الأسئلة النظرية** بنفس صيغة الاختبار، وكل جواب نقاط إنجليزية قصيرة وسهلة تكتبها في ورقة الإجابة وتجيب الدرجة.

كل سؤال فيه زر «انشرح في» يوديك للقسم اللي يشرحه لو نسيت الفكرة.

## كل أسئلة الخيارات · All choice questions {#x-choices src="True & False compilation; MCQ compilation; Final Q/A; Mocks"}

::: allchoices
:::

## أهم الأسئلة النظرية · Key theory questions {#x-theory src="Part II of every paper; Theory Review"}

الأسئلة مرتبة: اللي جا في الاختبارات أول (بعدد تكراره)، بعدها أهم أسئلة المراجعة. الجواب مختصر عمداً: كل نقطة سطر واحد، وهذا يكفي للدرجة.

### من الاختبارات · From past exams {#x-theory-exams}

::: exam Task 4 ×13 (every Part III) @m-compare | Compare developing the application as a web, native or hybrid app regarding the use of mobile hardware. Suggest hardware the app could use.
- Native: full use of the device hardware (GPS, camera, microphone, accelerometer); most efficient.
- Web: runs in the browser, so hardware access is limited and less efficient.
- Hybrid: one web code base; reaches some device functions through Cordova plug-ins.
- Suggested hardware: GPS (location / distance) or camera, depending on the story.
غيّر الزاوية حسب السؤال: المهارات، أو مميزات وعيوب الـ native، أو الاستجابة، أو web مقابل mobile (COVID-19). البنك الكامل في الملف العملي.
:::

::: exam ×8: Final (Q/A) · Mocks · Summer 21/22 · Fall 25/26 KSA · Examples @p-xml | Provide the XML representation of the given JSON.
- One root element named after the array (e.g. PremierLeague).
- One element per array item (e.g. Club), with one child element per field.
- Named objects (HPVictus16, trip1) become elements with that name; nested objects become nested elements.
- No spaces in element names: "Matches played" → MatchesPlayed.
:::

::: exam ×4: Summer 20/21 · Spring 21/22 · Fall 25/26 KSA · Examples fig=ds @s-hash | Demonstrate the steps to confirm the integrity and the sender's identity of a message sent by Alia to Dina (digital signature), separating sender and receiver.
- Sender: write the message and hash it.
- Sender: encrypt the message digest with the sender's private key.
- Sender: send the plaintext message and the encrypted digest.
- Receiver: decrypt the digest with the sender's public key.
- Receiver: hash the plaintext again and compare the two digests.
- Any difference: the message was tampered with, or it did not come from the sender.
:::

::: exam ×2: Mock 24-25 · Mock 25-26 fig=ca @s-ca | Demonstrate the steps required to obtain a certificate for a web server signed by a Certificate Authority (CA).
- Generate a key pair (private + public key).
- Create a CSR with the public key and company/domain details.
- Submit the CSR to a CA.
- Prove identity / domain ownership; the CA verifies.
- The CA signs and issues the certificate.
- Install the certificate on the server and enable HTTPS.
:::

::: exam ×2: Mock 24-25 · Examples fig=basic @s-auth | Demonstrate the steps of basic authentication when a user tries to access a restricted URI.
- Client requests the restricted URI.
- Server replies 401 Unauthorized.
- User enters username and password.
- Client resends with "Authorization: Basic" + Base64 credentials.
- Server checks: 200 OK, or 401 again.
:::

::: exam ×2: Final (Q/A) · Examples fig=openstack @d-openstack | Draw the OpenStack architecture and explain the Compute node and the Network node.
- Draw: controller node, network node, compute nodes, images, storage, database; management network + VM traffic network; internet.
- Compute node: hosts the VMs; loads the VM image when the controller asks; sets up the VM's network interfaces; gives ephemeral storage.
- Network node: assigns IP addresses to VMs; routes traffic between VMs and to the internet.
:::

::: exam ×2: Spring 21/22 · Examples fig=aws @d-aws | Compare AWS and OpenStack regarding computing, networking and storage services.
- Computing: AWS EC2 (VMs, image format AMI) | OpenStack Nova (creates, schedules, removes VMs).
- Networking: AWS Route 53 (DNS) | OpenStack Neutron (network connectivity as a service).
- Storage: AWS S3 (static content, each object has a URL) + CloudFront (edge caching) | OpenStack Swift (object storage) + Cinder (block storage).
:::

::: exam ×2: Summer 20/21 · Summer 21/22 fig=vm-containers @c-containers | Compare virtual machines and containers.
- VM: each VM needs its own guest OS, even when two VMs run the same app.
- Container: uses the host OS, no guest OS.
- Containers running the same app share common Bin/Libs.
:::

::: exam ×2: Summer 20/21 · Examples @mw-rwd | List and describe the three main techniques used for responsive design.
- Fluid design: widths in percentages, not pixels.
- Flexible images: the whole image shrinks instead of being cropped.
- CSS media queries: different CSS for different widths; the widths are breakpoints.
:::

::: exam ×2: Fall 25/26 KSA · Examples @mw-strategies | Describe the three solutions mobile web designers can choose to address the screen size issue.
- Do nothing.
- Maintain separate websites for desktop and mobile devices.
- Have one website that works for both desktop and mobile devices.
:::

::: exam ×2: Summer 20/21 · Spring 21/22 @p-xml | Provide the JSON for the given XML (bookstore) or table (Trips, '_' = composition).
- The root becomes an object; a repeated element (book, author) becomes an array.
- An attribute (category="COOKING") becomes a normal name/value pair.
- Trip_driver_name means "driver": { "name": … } inside the trip.
:::

::: exam Fall 25/26 KSA fig=openstack @d-openstack | Explain the key components and management structure of the OpenStack cloud architecture.
- OpenStack: an open-source IaaS platform for public and private clouds.
- Controller node: central management; core services and orchestration; APIs and dashboard.
- Network node: IP addresses, routing and bridging for the VMs.
- Compute node: hosts the VMs; loads images; configures VM networking; ephemeral storage.
- (Any three nodes are enough; image storage and storage node also count.)
:::

::: exam Fall 25/26 KSA fig=ds @s-hash | Explain the keys used in public key encryption. How is a digital signature achieved with a public key system?
- Two related keys: the public key encrypts, the private key decrypts (or vice versa).
- Signature: encrypt with the sender's private key; anyone decrypts with the related public key.
- This identifies the author, like a written signature.
:::

::: exam Spring 21/22 fig=digest @s-auth | Demonstrate the steps for digest authentication.
- Client requests a restricted resource; server answers "unauthorised" with a unique nonce.
- Client sends the user name (not the password) with an MD5 hash of the credentials and the nonce.
- Server looks up the password and computes the same MD5 hash with its nonce.
- Equal hashes: access granted; otherwise denied. The password is never sent.
:::

::: exam Summer 21/22 fig=keys @s-keys | Demonstrate the sender and receiver steps to keep a message from Omar to Ahmed confidential using the symmetric key method.
- Sender: plaintext + encryption algorithm + common secret key → ciphertext.
- Receiver: ciphertext + decryption algorithm + the same secret key → plaintext.
:::

::: exam Examples fig=keys @s-keys | Compare the two methods of key encryption regarding their process and disadvantages.
- Symmetric: the same key encrypts and decrypts; disadvantage: key exchange is difficult.
- Asymmetric: two related keys made in pairs; one encrypts, the other decrypts; disadvantage: more time and processing.
:::

::: exam Examples @s-cia | Discuss C – I – A in the CIA triad.
- Confidentiality: data confidentiality (not disclosed to unauthorised people) + privacy (you control what is collected about you).
- Integrity: data integrity (changed only in an authorised way) + system integrity (works as intended, free from unauthorised manipulation).
- Availability: systems work promptly and service is not denied to authorised users.
:::

::: exam Examples fig=ucsb @c-ucsb | Compare the UCSB+IBM and NIST models regarding the available services and layers.
- NIST: three services (SaaS, PaaS, IaaS) over one physical layer.
- UCSB+IBM: five layers (two more than NIST) and five services: SaaS, PaaS, IaaS, DaaS, CaaS.
- UCSB+IBM splits the physical layer: software kernels and middleware, then firmware/hardware (HaaS).
:::

::: exam Summer 20/21 fig=infra @d-infra | Suggest a traditional infrastructure design that supports a DMZ, a database and a local DNS server, and show the connections.
- Draw the exterior firewall, the DMZ with the public servers, the interior firewall and the intranet with the database.
- Add the local DNS server and draw every connection (connections carry a quarter of the marks).
:::

::: exam Final (Q/A) @s-auth | Discuss Basic and Digest authentication. Which one uses MD5, and why is it more secure?
- Basic: username:password sent in Base64 in the Authorization header; easy to decode.
- Digest: server sends a nonce; client sends an MD5 hash of username, password, nonce and URI.
- MD5 is used by Digest.
- Digest is more secure: the password never travels, and the nonce stops replay.
:::

::: exam Final (Q/A) @m-native | A company is choosing between a native app and a web app. Explain the characteristics of each.
- Native: built for one platform; from app stores; user ratings; efficient; full hardware use; slow to develop and port; needs specialised skills.
- Web: runs in the browser (HTML5, CSS3, JavaScript); cross-platform; needs less skill; slower; limited hardware; reveals source code.
:::

::: exam Mock 24-25 fig=dmz @d-infra | Explain the Demilitarized Zone (DMZ) in securing the cloud architecture.
- A network area between two firewalls.
- Exterior firewall protects the whole network; interior firewall protects the intranet.
- Public services (e.g. web servers) are placed in the DMZ.
الرسم لحاله ياخذ درجتين بس من خمس، فاكتب الشرح.
:::

::: exam Mock 25-26 fig=nist @c-service | Compare between the cloud service models.
- SaaS: ready apps over the internet; the user manages nothing; e.g. Gmail.
- PaaS: platform to build and run your app; provider manages the infrastructure; e.g. Google App Engine.
- IaaS: servers, storage and networks; the user manages the OS and apps; e.g. Amazon EC2.
:::

::: exam Mock 25-26 fig=dh @s-dh | Show the steps to encrypt Unicode messages with Caesar using a key made by Diffie–Hellman (secrets 3 and 5, shared value 2; 144697 Unicode characters).
- Diffie–Hellman with x = 2: sender sends 2^3 = 8, receiver sends 2^5 = 32.
- Same key: sender 32^3 = 32768, receiver 8^5 = 32768. K is never sent.
- Sender encrypts each character: c = (p + K) mod 144697.
- Receiver decrypts: p = (c − K) mod 144697.
- The modulus is 144697 (all Unicode characters), not 26.
- Example, letter A (p = 65): c = 65 + 32768 = 32833, and back p = 32833 − 32768 = 65.
:::

::: exam Final Part 7 @s-dh | Apply Diffie–Hellman with sender secret a = 3, receiver secret b = 4 and value 7. Generate the common key and show it is the same on both sides.
- Sender sends 7^3 = 343.
- Receiver sends 7^4 = 2401.
- Sender computes 2401^3 = 13,841,287,201.
- Receiver computes 343^4 = 13,841,287,201.
- Both sides have the same key.
:::

### من المراجعة · From the theory review {#x-theory-review}

::: exam Review q10 fig=keys @s-keys | Show the steps to keep a message confidential using asymmetric keys.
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

::: exam Review q68 fig=cordova @m-cordova | How does Cordova connect the web view to the device functions?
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

::: exam Review q1, q47 fig=mvc @wb-mvc | Explain the model-view-controller (MVC) pattern.
- Model: the data and logic.
- View: shows the data to the user.
- Controller: handles user input and updates the model and view.
:::
