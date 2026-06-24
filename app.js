// --- قاعدة بيانات الترجمة للموقع (Arabic & English Translations) ---
const translations = {
    ar: {
        // Navbar
        "nav-brand": "كي إن دي سوفت",
        "nav-home": "الرئيسية",
        "nav-about": "من أنا",
        "nav-services": "خدماتنا",
        "nav-skills": "المهارات",
        "nav-projects": "المشاريع",
        "nav-contact": "اتصل بي",

        // Hero Section
        "hero-greet": "مرحباً بك في عالمي البرمجي",
        "hero-title-prefix": "أنا ",
        "hero-title-name": "خالد الميرابي", // اسم المستخدم الفعلي
        "hero-desc": "مطور برمجيات شغوف، متخصص في بناء الأنظمة المحاسبية المتكاملة، تطبيقات الهواتف الذكية (أندرويد و iOS)، وبرمجة الأنظمة والتطبيقات المكتبية بلغات C# و Java و C++.",
        "hero-btn-portfolio": "عرض أعمالي",
        "hero-btn-contact": "تواصل معي",

        // About Section
        "about-title": "نبذة عني",
        "about-p1": "أنا مهندس برمجيات ومطور حلول رقمية أملك خبرة واسعة في تحليل وتصميم الأنظمة البرمجية المختلفة. أركز دائماً على تقديم أكواد برمجية نظيفة وأداء فائق مع تجارب مستخدم فريدة وسلسة.",
        "about-p2": "متخصص في تلبية احتياجات الشركات والجهات المختلفة عبر تصميم وتطوير أنظمة محاسبية عامة ومخصصة بالكامل لتتوافق مع طبيعة العمل الداخلي والمحاسبي، مما يضمن أتمتة كاملة للعمليات وتسهيل اتخاذ القرارات المالية.",
        "about-info-age-label": "العمر:",
        "about-info-age-val": "27 عاماً",
        "about-info-loc-label": "الموقع:",
        "about-info-loc-val": "السعودية / عن بعد",
        "about-info-job-label": "العمل الحر:",
        "about-info-job-val": "متاح للمشاريع",
        "about-info-exp-label": "الخبرة:",
        "about-info-exp-val": "+4 سنوات",

        // Experience Timeline
        "timeline-title-1": "مطور أنظمة محاسبية حر",
        "timeline-sub-1": "مشاريع مخصصة | 2024 - الحالي",
        "timeline-desc-1": "تصميم وتطوير أنظمة محاسبية مخصصة للمحلات التجارية والشركات الصغيرة والمتوسطة باستخدام C# وقواعد بيانات SQL Server، مع مراعاة تفاصيل الدورة المستندية وجرد المستودعات.",

        "timeline-title-2": "مطور تطبيقات هواتف (Android & iOS)",
        "timeline-sub-2": "مستقل | 2022 - 2024",
        "timeline-desc-2": "تطوير تطبيقات الهواتف الذكية لنظامي أندرويد وآيفون مع ربطها بقواعد البيانات وتوفير لوحات تحكم متقدمة وسهلة الاستخدام للعملاء.",

        "timeline-title-3": "برمجة النظم والتطبيقات المكتبية",
        "timeline-sub-3": "مشاريع تقنية | 2020 - 2022",
        "timeline-desc-3": "تطوير خوارزميات معالجة بيانات وهياكل بيانات معقدة باستخدام C++ وتطبيقات مكتبية متكاملة بلغة Java لعدد من العملاء.",

        // Skills Section
        "skills-title": "مهاراتي التقنية",
        "skills-cat-web": "تطوير المواقع والويب",
        "skills-cat-mobile": "تطبيقات الهواتف",
        "skills-cat-desktop": "برمجة الأنظمة والمكتبي",
        "skills-cat-systems": "الأنظمة وقواعد البيانات",

        // Projects Section
        "projects-title": "معرض المشاريع",
        "filter-all": "الكل",
        "filter-accounting": "أنظمة محاسبية",
        "filter-flutter": "تطبيقات هواتف (Android & iOS)",
        "filter-systems": "برمجة نظم (C#/Java/C++)",
        "filter-web": "مواقع ويب",

        // Modal Links & Info
        "modal-client-label": "العميل:",
        "modal-date-label": "التاريخ:",
        "modal-tech-label": "التقنيات:",
        "modal-btn-github": "كود GitHub",
        "modal-btn-live": "معاينة حية",

        // Contact Section
        "contact-title": "تواصل معي",
        "contact-subtitle": "دعنا نتحدث عن مشروعك القادم!",
        "contact-desc": "هل تحتاج لنظام محاسبي مخصص لشركتك؟ أو تطبيق هاتف تفاعلي؟ يسعدني جداً العمل معك ومناقشة متطلبات مشروعك بدقة.",
        "contact-email-label": "البريد الإلكتروني",
        "contact-phone-label": "الهاتف / الواتساب",
        "contact-form-name": "الاسم الكامل",
        "contact-form-email": "البريد الإلكتروني",
        "contact-form-phone": "رقم الهاتف للتواصل",
        "contact-form-subject": "الموضوع",
        "contact-form-msg": "تفاصيل رسالتك...",
        "contact-form-send": "إرسال الرسالة",
        "contact-form-sending": "جاري الإرسال...",
        "contact-success": "شكراً لك! تم إرسال رسالتك بنجاح. سأتواصل معك قريباً.",
        "contact-error": "عذراً، حدث خطأ ما. يرجى المحاولة مرة أخرى لاحقاً.",

        // Services Section
        "services-title": "ما يمكننا القيام به / خدماتنا",
        "services-subtitle": "نصمم ونطور أرقى الحلول والأنظمة الرقمية المخصصة لتلبية رغباتك وأهداف عملك بالكامل بأعلى المعايير البرمجية.",
        "service-erp-title": "أنظمة ERP والأنظمة الإدارية",
        "service-erp-desc": "تخطيط وبناء أنظمة ERP وحلول مؤسسية متكاملة لربط الحسابات، المستودعات، المبيعات والمشتريات، والموارد البشرية في مكان واحد.",
        "service-ecommerce-title": "منصات التجارة الإلكترونية",
        "service-ecommerce-desc": "تطوير أسواق ومتاجر إلكترونية متطورة تدعم حجز وطلب المنتجات، الدفع الإلكتروني، وتفاعل التجار والزبائن بسلاسة مطلقة.",
        "service-accounting-title": "تطبيقات محاسبية وخدمية مخصصة",
        "service-accounting-desc": "تطوير تطبيقات هواتف (Android & iOS) وبرمجيات كاشير (POS) تفاعلية لتسهيل الفواتير، التحصيلات، والتقارير المالية اليومية والسنوية.",
        "service-custom-title": "حلول برمجية حسب الطلب",
        "service-custom-desc": "نصمم ونبرمج أي نظام مخصص بالكامل بناءً على احتياجك ودورتك المستندية الخاصة وأفكارك لتسريع وأتمتة وتطوير أعمالك.",
        "service-web-title": "تصميم المواقع بأحدث الأطر والأدوات",
        "service-web-desc": "تصميم وتطوير المواقع بأحدث المعايير والتقنيات لضمان أداء فائق وتجاوب تام وتحسين الـ SEO باستخدام: React, Next.js, Django, Laravel, Node.js, Flutter Web, SQL Server, PostgreSQL, MySQL.",

        // Footer
        "footer-desc": "تصميم وتطوير بأعلى معايير البرمجة والجودة الجمالية الكلاسيكية."
    },
    en: {
        // Navbar
        "nav-brand": "KND-SOFT",
        "nav-home": "Home",
        "nav-about": "About",
        "nav-services": "Services",
        "nav-skills": "Skills",
        "nav-projects": "Projects",
        "nav-contact": "Contact",

        // Hero Section
        "hero-greet": "Welcome to my development world",
        "hero-title-prefix": "I am ",
        "hero-title-name": "Khaled Al-Mirabi",
        "hero-desc": "A passionate software engineer specialized in building integrated accounting systems, mobile applications (Android & iOS), and systems programming with C#, Java, and C++.",
        "hero-btn-portfolio": "View Portfolio",
        "hero-btn-contact": "Contact Me",

        // About Section
        "about-title": "About Me",
        "about-p1": "I am a software engineer and digital solutions developer with extensive experience in software systems analysis and design. I focus on delivering clean code, high performance, and outstanding user experiences.",
        "about-p2": "Specialized in meeting company workflows by designing and developing fully-customized accounting ERP systems, ensuring seamless operations automation and aiding financial decision-making.",
        "about-info-age-label": "Age:",
        "about-info-age-val": "27 Years",
        "about-info-loc-label": "Location:",
        "about-info-loc-val": "Saudi Arabia / Remote",
        "about-info-job-label": "Freelance:",
        "about-info-job-val": "Available for Projects",
        "about-info-exp-label": "Experience:",
        "about-info-exp-val": "+4 Years",

        // Experience Timeline
        "timeline-title-1": "Freelance Accounting Systems Dev",
        "timeline-sub-1": "Custom ERPs | 2024 - Present",
        "timeline-desc-1": "Designed and developed customized bookkeeping and inventory management software for medium and small enterprises using C# and SQL Server database systems.",

        "timeline-title-2": "Android & iOS Mobile Developer",
        "timeline-sub-2": "Freelancer | 2022 - 2024",
        "timeline-desc-2": "Developed high-performance mobile applications for Android and iOS devices, integrating backend databases and providing user-friendly dashboards.",

        "timeline-title-3": "Systems & Desktop Programmer",
        "timeline-sub-3": "Technical Projects | 2020 - 2022",
        "timeline-desc-3": "Developed data processing algorithms and complex data structures using C++, alongside fully functional GUI applications with Java.",

        // Skills Section
        "skills-title": "Technical Skills",
        "skills-cat-web": "Web Development",
        "skills-cat-mobile": "Mobile Apps",
        "skills-cat-desktop": "Systems & Desktop",
        "skills-cat-systems": "Databases & ERPs",

        // Projects Section
        "projects-title": "My Projects",
        "filter-all": "All",
        "filter-accounting": "Accounting",
        "filter-flutter": "Mobile Apps (Android/iOS)",
        "filter-systems": "Systems (C#/Java/C++)",
        "filter-web": "Websites",

        // Modal Links & Info
        "modal-client-label": "Client:",
        "modal-date-label": "Date:",
        "modal-tech-label": "Technologies:",
        "modal-btn-github": "GitHub Code",
        "modal-btn-live": "Live Preview",

        // Contact Section
        "contact-title": "Contact Me",
        "contact-subtitle": "Let's build something great!",
        "contact-desc": "Need a customized accounting system for your business? Or a dynamic mobile app? Let's discuss your project details and requirements.",
        "contact-email-label": "Email Address",
        "contact-phone-label": "Phone / WhatsApp",
        "contact-form-name": "Full Name",
        "contact-form-email": "Email Address",
        "contact-form-phone": "Contact Phone Number",
        "contact-form-subject": "Subject",
        "contact-form-msg": "Message details...",
        "contact-form-send": "Send Message",
        "contact-form-sending": "Sending...",
        "contact-success": "Thank you! Your message was sent successfully. I will get in touch soon.",
        "contact-error": "Sorry, something went wrong. Please try again later.",

        // Services Section
        "services-title": "What We Can Do / Our Services",
        "services-subtitle": "We design and build premium custom software solutions to perfectly fit your business goals and expectations.",
        "service-erp-title": "ERP & Enterprise Systems",
        "service-erp-desc": "Custom-engineered ERP systems to seamlessly integrate accounting, inventory, purchasing, sales, and HR into one secure portal.",
        "service-ecommerce-title": "E-Commerce Platforms",
        "service-ecommerce-desc": "Development of advanced multi-vendor and retail stores featuring online shopping, secure cart flows, payment integration, and analytics dashboards.",
        "service-accounting-title": "Accounting & Service Applications",
        "service-accounting-desc": "High-performance mobile applications (Android & iOS) and POS cashier software designed for fast billing, statements, and live financial bookkeeping.",
        "service-custom-title": "Bespoke Tailor-made Solutions",
        "service-custom-desc": "We build custom software entirely tailored to your unique requirements, business workflow, and specialized ideas to automate operations.",
        "service-web-title": "Modern Web Design & Technologies",
        "service-web-desc": "Stunning responsive websites using the latest standards and stacks for lightning-fast speeds and high SEO ranks: React, Next.js, Django, Laravel, Node.js, Flutter Web, SQL Server, PostgreSQL, MySQL.",

        // Footer
        "footer-desc": "Designed & developed with high coding standards and premium classic aesthetics."
    }
};

// --- قائمة المشاريع البرمجية الحقيقية المستخلصة من السيرة الذاتية ---
const projectsData = [
    {
        id: "project-1",
        category: "flutter",
        titleAr: "تطبيق حساباتي المحاسبي المتكامل (Hesabaty)",
        titleEn: "Hesabaty - Integrated Accounting App",
        descAr: "تطبيق أندرويد متكامل لإدارة العملاء، الموردين، المخازن، الصناديق، المبيعات والمشتريات، والتقارير المالية والمزيد.",
        descEn: "An integrated Android application to manage clients, suppliers, warehouses, cash funds, sales, purchases, and financial reports.",
        detailsAr: "نظام محاسبي متقدم ومتكامل مصمم لإدارة وتسهيل الأعمال التجارية المختلفة. يتيح التطبيق متابعة تفصيلية لحسابات العملاء والموردين، وجرد المخازن وحركة الأصناف، وإدارة الصناديق والسيولة المالية، مع تسجيل فواتير المبيعات والمشتريات وإصدار التقارير المالية المتنوعة وكشوفات الحساب الفورية لتحسين كفاءة اتخاذ القرارات المالية.",
        detailsEn: "A comprehensive mobile accounting system built for business owners to seamlessly manage daily operations. It features detailed tracking of clients and suppliers, warehouse inventory records, cash funds and liquidity controls, sales/purchase invoice registering, and instant generation of account statements and analytical financial reports.",
        tags: ["Android", "Java", "SQLite", "ERP & Accounting", "Inventory", "Financial Reports"],
        clientAr: "مشروع تطوعي وتجاري متكامل",
        clientEn: "Bespoke & Community Financial App",
        date: "2023",
        image: "assets/project_hesabaty.png",
        github: "https://github.com",
        live: "https://youtu.be/DGBQszBOrug"
    },
    {
        id: "project-2",
        category: "systems",
        titleAr: "أداة تفليش وبرمجة الهواتف الذكية لمختلف الشركات (Multi-Brand Mobile Tool)",
        titleEn: "Multi-Brand Mobile Flashing & Unlocker Tool",
        descAr: "برنامج مكتبي متطور للتواصل مع الهواتف الذكية (سامسونج، شاومي، إل جي، وغيرها) لتثبيت اللغة العربية وتفعيل 4G/VoLTE وفك الشفرات بكبسة زر.",
        descEn: "An advanced Windows desktop application communicating with Android smartphones (Samsung, Xiaomi, LG, etc.) via USB to install Arabic, flash networks, and unlock carriers.",
        detailsAr: "برنامج مكتبي قوي مخصص لمبرمجي الهواتف ومحلات الصيانة للتواصل مع مختلف أنواع وماركات هواتف أندرويد عبر منفذ الـ USB لتثبيت اللغة العربية بضغطة زر واحدة على الأجهزة الأمريكية التي لا تدعم العربية افتراضياً، بالإضافة لفك شفرات الشبكات وتفعيل شبكات الـ 4G و الـ VoLTE، وتحويل الفيرموار وتعديل ملفات النظام لشبكات الاتصالات الأمريكية والعالمية الكبرى.",
        detailsEn: "Built a Windows desktop application that communicates with various Android smartphone brands (Samsung, Xiaomi, LG, Motorola, etc.) via USB (Port Interface). It enables one-click installation of the Arabic language on US devices that do not support Arabic by default, featuring carrier unlocking, 4G/VoLTE activation, firmware conversion, and system type modifications.",
        tags: ["C#", ".NET WinForms", "USB Port", "Multi-Brand Tool", "KND-SOFT"],
        clientAr: "أداة مجانية لمجتمع مبرمجي الهواتف",
        clientEn: "Mobile Programmers Community",
        date: "2022",
        image: "assets/project_multibrand_tool.png",
        github: "https://github.com",
        live: "https://youtu.be/8Pxd_QF5AjA"
    },
    {
        id: "project-3",
        category: "flutter",
        titleAr: "تطبيق محاسبة النقل والرحلات البرية",
        titleEn: "Trip & Transport Accounting App",
        descAr: "تطبيق هاتف لتسيير وتتبع حسابات الرحلات البرية ومصاريف النقل والإيرادات والتقارير المالية التفصيلية.",
        descEn: "A Flutter app to manage transport trips, expenses, revenues, driver records, and detailed financial reports.",
        detailsAr: "تطبيق هاتف ذكي مصمم لمساعدة شركات النقل والمطورين لتتبع أداء السائقين، تكاليف الوقود والرحلات، الأرباح، وإصدار كشوفات مالية وتقارير تفصيلية لتسهيل الإدارة المالية للنقليات.",
        detailsEn: "Built a cross-platform mobile application using Flutter to manage trips, expenses, and revenues. It tracks driver and trip records, fuel costs, and generates detailed financial reports for transport operations.",
        tags: ["Android & iOS", "Flutter", "Firebase", "Trip Accounting"],
        clientAr: "عمل حر",
        clientEn: "Freelance Project",
        date: "2023",
        image: "assets/project_trip_acc.png",
        github: "https://github.com",
        live: "#"
    },
    {
        id: "project-4",
        category: "accounting",
        titleAr: "نظام إدارة الكاشير والمبيعات للمطاعم",
        titleEn: "Restaurant Cashier & Sales System",
        descAr: "نظام كاشير متكامل مبني بلغة C# مع قاعدة بيانات SQL Server لإدارة الطلبات والوجبات وطباعة فواتير البيع.",
        descEn: "A desktop cashier and POS system built with C# and SQL Server to manage orders, products, and print sales invoices.",
        detailsAr: "نظام نقاط بيع (POS) متقدم للمطاعم يتيح إضافة وتعديل الوجبات وتحديد الأسعار، وإدارة عمليات الكاشير وإصدار الفواتير المطبوعة بشكل فوري مع نظام تقارير شامل للمبيعات اليومية والأرباح والمبيعات حسب المنتج والوقت لتعزيز الإنتاجية.",
        detailsEn: "Developed a desktop-based cashier system using C# with SQL Server as the backend database. Implemented core features: meal/product creation with pricing, edit, delete, and sell products, invoice printing, and sales and meal reports with detailed summaries.",
        tags: ["C#", "SQL Server", "Cashier System", "POS"],
        clientAr: "مشروع تدريبي متقدم",
        clientEn: "Advanced Course Project",
        date: "2024",
        image: "assets/project_cashier.png",
        github: "https://github.com",
        live: "#"
    },
    {
        id: "project-5",
        category: "web",
        titleAr: "منصة إيلاف للتجارة الإلكترونية (Eilaf Market)",
        titleEn: "Eilaf E-Commerce Web Platform",
        descAr: "موقع ويب تجاري متكامل يربط بين البائعين والمشترين مع نظام مجتمع تفاعلي للمشاركات والتعليقات.",
        descEn: "A full-featured e-commerce web platform connecting customers and verified store owners with an interactive community.",
        detailsAr: "مشروع تخرج جامعي متميز، وهو عبارة عن منصة ويب تجارية متكاملة تتيح للتجار المعتمدين عرض وإدارة منتجاتهم والبيع المباشر للزبائن. يشتمل على نظام مجتمعي تفاعلي (Eilaf Community) يتيح للمستخدمين مشاركة المنشورات والتعليقات لزيادة التفاعل على الموقع لخدمة رواد الأعمال.",
        detailsEn: "Collaborated with a development team to design and build a full-featured e-commerce web platform acting as a trusted intermediary between customers and verified store owners. Developed a community system (Eilaf Community) allowing users to share posts/comments, increasing user engagement.",
        tags: ["HTML5 & CSS3", "Bootstrap", "PHP", "Laravel"],
        clientAr: "مشروع التخرج الجامعي",
        clientEn: "Graduation Project",
        date: "2022",
        image: "assets/project_eilaf.png",
        github: "https://github.com",
        live: "https://youtu.be/Q-qB092R0FE"
    },
    {
        id: "project-6",
        category: "web",
        titleAr: "نظام إدارة توصيل طلبات المطاعم (Delivo Backend)",
        titleEn: "Delivo - Restaurant Delivery System",
        descAr: "نظام ويب وخلفية متكاملة (Backend) لإدارة طلبات توصيل الأغذية والربط مع تطبيقات التوصيل للزبائن والسائقين.",
        descEn: "A complete backend system and REST APIs to manage food delivery workflows, connecting customers and drivers.",
        detailsAr: "نظام شامل يعتمد على Django لإدارة وتتبع عمليات التوصيل للمطاعم. يسهل إدارة طلبات الوجبات وتنسيق السائقين وتحديث حالات الطلبات لحظياً مع توفير واجهات برمجية لربط تطبيقات الهواتف وتسهيل التواصل وإخراج تقارير الأرباح والعمولات.",
        detailsEn: "Designed and developed a Django-based backend. Built robust REST APIs to connect customer and driver mobile apps, managing orders, deliveries, and commission calculations in real-time.",
        tags: ["Django", "REST APIs", "PostgreSQL", "Delivery System"],
        clientAr: "سلسلة مطاعم كبرى",
        clientEn: "Leading Restaurant Chain",
        date: "2024",
        image: "assets/project_delivo.png",
        github: "https://github.com",
        live: "#"
    },
    {
        id: "project-7",
        category: "flutter",
        titleAr: "تطبيق نقليات وتخزين الأثاث (TransMove)",
        titleEn: "TransMove - Furniture Shipping & Storage App",
        descAr: "تطبيق هاتف ذكي لإدارة وتنسيق خدمات نقل وتغليف وتخزين الأثاث المنزلي والمكتبي وتتبع الشحنات.",
        descEn: "A mobile application to coordinate furniture moving, packaging, and warehousing services with real-time shipment tracking.",
        detailsAr: "تطبيق متعدد المنصات (أندرويد وآيفون) تم تطويره للشركات اللوجستية لتسهيل حجز خدمات نقل العفش والأثاث وتخزينه في مستودعات مخصصة. يتضمن حساب التكلفة بناءً على المسافة والقطع، وجدولة الرحلات، وتتبع الشحنات، ونظام جرد رقمي متكامل للأثاث المخزن في المستودعات مع إشعارات التذكير.",
        detailsEn: "Built a cross-platform mobile application for logistics companies to manage furniture relocation and storage services. Features include pricing calculators based on items and distance, real-time tracking, job scheduling, and a digital warehouse inventory tracking system with Firebase integration.",
        tags: ["Android & iOS", "Flutter", "Firebase", "Logistics"],
        clientAr: "البكري للنقليات والخدمات",
        clientEn: "Al-Bakre Logistics & Services",
        date: "2024",
        image: "assets/project_transmove.png",
        github: "https://github.com",
        live: "#"
    },
    {
        id: "project-8",
        category: "systems",
        titleAr: "نظام أرشفة وإدارة المستندات الرقمية (DocuVault)",
        titleEn: "DocuVault - Document Management System",
        descAr: "برنامج سطح مكتب متكامل لإدارة وأرشفة مستندات الشركات إلكترونياً وتشفيرها مع إدارة الصلاحيات بدقة.",
        descEn: "A desktop document archiving and management system built with C# and SQL Server to secure and classify enterprise files.",
        detailsAr: "حل برمجي متكامل للشركات والجهات الكبرى لتنظيم المستندات الورقية وأرشفتها رقمياً مع دعم تشفير الملفات الحساسة وإدارتها بواسطة مستويات صلاحيات متعددة للموظفين لتسريع الأداء وحماية البيانات المالية والإدارية.",
        detailsEn: "Developed a high-security desktop application for enterprise document archiving. Built using C# and SQL Server, it includes role-based access control, file encryption, and full-text document search filters to optimize administrative workflows.",
        tags: ["C#", "SQL Server", "Cryptography", "Desktop App"],
        clientAr: "مؤسسة تجارية كبرى",
        clientEn: "Major Enterprise",
        date: "2023",
        image: "assets/project_docuvault.png",
        github: "https://github.com",
        live: "#"
    },
    {
        id: "project-9",
        category: "web",
        titleAr: "تصميم وتطوير مواقع الويب التعريفية المتكاملة",
        titleEn: "Corporate Web Design & Portals Portfolio",
        descAr: "باقة من المواقع التعريفية المتكاملة والمصممة خصيصاً للشركات لتعزيز حضورها الرقمي وجلب العملاء وتجاوبها بالكامل.",
        descEn: "A collection of fully customized corporate websites and interactive portals optimized for conversions and search engines.",
        detailsAr: "تصميم وتطوير مواقع ويب متكاملة للشركات والجهات الخدمية والمحلات التجارية تعتمد على تجربة مستخدم UX حديثة وتجاوب تام مع الشاشات كافة. تم التركيز على سرعة التحميل الفائقة وأرشفة الـ SEO الاحترافية لضمان الظهور في محركات البحث وتسهيل تواصل العملاء مع لوحات التحكم.",
        detailsEn: "Designed and built responsive corporate websites and portals for multiple service providers and commercial entities. Every portal features modern UX, lightweight CSS, SEO optimization, and interactive forms to drive leads.",
        tags: ["UI/UX Design", "HTML5 & CSS3", "JavaScript", "SEO & Performance"],
        clientAr: "جهات تجارية وخدمية متعددة",
        clientEn: "Multiple Commercial Entities",
        date: "2024",
        image: "assets/project_corporate_web.png",
        github: "https://github.com",
        live: "#"
    }
];

// --- قائمة المهارات الحقيقية المحدثة ---
const skillsData = {
    web: [
        { name: "HTML5 / CSS3 / Bootstrap", level: 95 },
        { name: "PHP / Laravel Framework", level: 85 },
        { name: "Django REST APIs (Python)", level: 80 }
    ],
    mobile: [
        { name: "Android App Dev (Java)", level: 92 },
        { name: "Flutter Cross-Platform", level: 90 },
        { name: "Mobile Maintenance Software", level: 95 },
        { name: "Firebase Backend integration", level: 85 }
    ],
    desktop: [
        { name: "C# / .NET WinForms", level: 95 },
        { name: "C++ / Qt Framework", level: 85 },
        { name: "Windows Systems Utilities", level: 90 }
    ],
    systems: [
        { name: "SQL Server / MySQL Databases", level: 92 },
        { name: "Smartphone Flashing & Unlocking", level: 95 },
        { name: "Database Design & Analysis", level: 90 }
    ]
};

// --- المنطق البرمجي للموقع (App Logic) ---
document.addEventListener("DOMContentLoaded", () => {
    // 1. تعريف المتغيرات والتحكم في عناصر DOM
    let currentLang = localStorage.getItem("lang") || "ar";
    let currentTheme = localStorage.getItem("theme") || "dark";

    const themeBtn = document.getElementById("theme-toggle");
    const langBtn = document.getElementById("lang-toggle");

    // عناصر التنقل للجوال
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    // المودال
    const modal = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close");
    const modalOverlay = document.getElementById("modal-overlay");

    // 2. تفعيل الإعدادات المحفوظة
    applyTheme(currentTheme);
    applyLanguage(currentLang);

    // 3. أزرار تبديل السمة واللغة
    themeBtn.addEventListener("click", () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        applyTheme(currentTheme);
    });

    langBtn.addEventListener("click", () => {
        currentLang = currentLang === "ar" ? "en" : "ar";
        applyLanguage(currentLang);
    });

    // 4. قائمة الجوال التفاعلية
    navToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        const icon = navToggle.querySelector("i");
        if (navMenu.classList.contains("active")) {
            icon.className = "fas fa-times";
        } else {
            icon.className = "fas fa-bars";
        }
    });

    // غلق القائمة عند الضغط على أي رابط
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            navToggle.querySelector("i").className = "fas fa-bars";

            // تغيير الرابط الفعال
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        });
    });

    // 5. تأثير الكتابة التلقائية (Typewriter Effect)
    initTypewriter();

    // 6. تهيئة المهارات ديناميكياً
    renderSkills();

    // 7. تهيئة المشاريع والفلترة
    renderProjects("all");
    initPortfolioFilters();

    // 8. التحكم بنموذج التواصل
    initContactForm();

    // 9. غلق النافذة المنبثقة
    modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });
});

// --- الوظائف المساعدة (Helper Functions) ---

// تطبيق وضع المظهر (Theme Application)
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);

    const btn = document.getElementById("theme-toggle");
    if (btn) {
        if (theme === "dark") {
            btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: block;"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
        } else {
            btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: block;"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
        }
    }

    // تحديث مسار الشعار ديناميكياً بناءً على الوضع
    const logoImgs = document.querySelectorAll(".logo img");
    logoImgs.forEach(img => {
        if (theme === "dark") {
            img.src = "assets/1.png";
        } else {
            img.src = "assets/app_icon.png";
        }
    });
}

// تطبيق اللغة والاتجاه (Language & Direction Application)
function applyLanguage(lang) {
    document.body.setAttribute("lang", lang);
    document.body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    localStorage.setItem("lang", lang);

    // تحديث زر اللغة
    const langBtn = document.getElementById("lang-toggle");
    langBtn.textContent = lang === "ar" ? "EN" : "العربية";

    // ترجمة جميع العناصر التي تحتوي على data-i18n
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // ترجمة حقول الإدخال (Placeholders)
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.getAttribute("data-i18n-placeholder");
        if (translations[lang] && translations[lang][key]) {
            element.setAttribute("placeholder", translations[lang][key]);
        }
    });

    // إعادة رسم المهارات والمشاريع والتايب رايتر باللغة الجديدة
    renderSkills();
    const activeFilter = document.querySelector(".filter-btn.active")?.getAttribute("data-filter") || "all";
    renderProjects(activeFilter);
    initTypewriter();
}

// تأثير الكتابة التلقائية (Bilingual Typewriter)
let typewriterTimeout;
function initTypewriter() {
    const typewriterEl = document.getElementById("typewriter");
    if (!typewriterEl) return;

    // تنظيف أي دورة سابقة في حال تبديل اللغة
    if (typewriterTimeout) clearTimeout(typewriterTimeout);

    const lang = localStorage.getItem("lang") || "ar";

    const wordsAr = [
        "مصمم ومبرمج مواقع تفاعلية",
        "مطور تطبيقات هواتف ذكية (أندرويد و iOS)",
        "مبرمج أنظمة محاسبية متخصصة",
        "خبير في لغات C# و C++ و Java"
    ];

    const wordsEn = [
        "Web Designer & Developer",
        "Android & iOS Mobile Apps Developer",
        "Custom ERP & Accounting Architect",
        "C#, C++, and Java Specialist"
    ];

    const words = lang === "ar" ? wordsAr : wordsEn;
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterEl.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // وقت توقف عند اكتمال الكلمة
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // وقت توقف بسيط قبل الكلمة الجديدة
        }

        typewriterTimeout = setTimeout(type, typeSpeed);
    }

    type();
}

// رسم المهارات ديناميكياً (Skills Rendering)
function renderSkills() {
    const lang = localStorage.getItem("lang") || "ar";

    for (const [category, list] of Object.entries(skillsData)) {
        const container = document.getElementById(`skills-${category}`);
        if (!container) continue;

        container.innerHTML = ""; // مسح القديم

        list.forEach(skill => {
            const skillItem = document.createElement("div");
            skillItem.className = "skill-item";

            skillItem.innerHTML = `
                <div class="skill-info">
                    <span class="skill-name">${skill.name}</span>
                    <span class="skill-level">${skill.level}%</span>
                </div>
                <div class="skill-bar">
                    <div class="skill-progress" style="width: ${skill.level}%"></div>
                </div>
            `;
            container.appendChild(skillItem);
        });
    }
}

// رسم المشاريع ديناميكياً (Projects Rendering)
function renderProjects(filter) {
    const container = document.getElementById("projects-grid");
    if (!container) return;

    container.innerHTML = "";
    const lang = localStorage.getItem("lang") || "ar";

    const filteredProjects = filter === "all"
        ? projectsData
        : projectsData.filter(p => p.category === filter);

    filteredProjects.forEach(project => {
        const title = lang === "ar" ? project.titleAr : project.titleEn;
        const desc = lang === "ar" ? project.descAr : project.descEn;
        const tagsHtml = project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join("");

        const card = document.createElement("div");
        card.className = "project-card silver-card";
        card.setAttribute("data-id", project.id);

        card.innerHTML = `
            <div class="project-img-wrapper">
                <img src="${project.image}" alt="${title}" class="project-img" loading="lazy">
            </div>
            <div class="project-info">
                <div class="project-tags">${tagsHtml}</div>
                <h3 class="project-title">${title}</h3>
                <p class="project-desc">${desc}</p>
                <div class="project-link">
                    <span data-i18n="${lang === 'ar' ? 'hero-btn-portfolio' : 'hero-btn-portfolio'}">${lang === 'ar' ? 'عرض التفاصيل' : 'View Details'}</span>
                    <i class="fas ${lang === 'ar' ? 'fa-arrow-left' : 'fa-arrow-right'}"></i>
                </div>
            </div>
        `;

        card.addEventListener("click", () => openModal(project.id));
        container.appendChild(card);
    });
}

// تهيئة أزرار الفلترة
function initPortfolioFilters() {
    const filters = document.querySelectorAll(".filter-btn");

    filters.forEach(btn => {
        btn.addEventListener("click", () => {
            filters.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");
            renderProjects(filterValue);
        });
    });
}

// إدارة فتح النافذة المنبثقة للتفاصيل (Modal Open)
function openModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;

    const lang = localStorage.getItem("lang") || "ar";
    const modal = document.getElementById("project-modal");

    // تعبئة البيانات في المودال
    const title = lang === "ar" ? project.titleAr : project.titleEn;
    const details = lang === "ar" ? project.detailsAr : project.detailsEn;
    const client = lang === "ar" ? project.clientAr : project.clientEn;

    document.getElementById("modal-img").src = project.image;
    document.getElementById("modal-img").alt = title;
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-desc").textContent = details;

    // الوسوم والتقنيات
    const tagsContainer = document.getElementById("modal-tags");
    tagsContainer.innerHTML = project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join("");

    // الميتا
    document.getElementById("modal-client").textContent = client;
    document.getElementById("modal-date").textContent = project.date;

    // الأزرار والروابط
    const githubBtn = document.getElementById("modal-github");
    const liveBtn = document.getElementById("modal-live");

    githubBtn.href = project.github;
    liveBtn.href = project.live;

    // عرض أو إخفاء زر المعاينة الحية إذا لم تكن متوفرة
    if (project.live === "#" || !project.live) {
        liveBtn.style.display = "none";
    } else {
        liveBtn.style.display = "inline-flex";
    }

    // تفعيل النافذة
    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // منع سكرول الخلفية
}

// غلق النافذة المنبثقة
function closeModal() {
    const modal = document.getElementById("project-modal");
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
}

// إدارة نموذج التواصل والتحقق الفعلي عبر FormSubmit
function initContactForm() {
    const form = document.getElementById("requirementsForm");
    const statusEl = document.getElementById("form-status");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const lang = localStorage.getItem("lang") || "ar";
        const submitBtn = form.querySelector("button[type='submit']");

        // تغيير حالة الزر إلى جاري الإرسال
        submitBtn.disabled = true;
        submitBtn.textContent = translations[lang]["contact-form-sending"];

        // جمع البيانات
        const nameVal = document.getElementById("form-name").value;
        const emailVal = document.getElementById("form-email").value;
        const phoneVal = document.getElementById("form-phone").value;
        const subjectVal = document.getElementById("form-subject").value;
        const messageVal = document.getElementById("form-message").value;

        // إرسال البيانات كطلب AJAX إلى FormSubmit
        fetch("https://formsubmit.co/ajax/khalidalshamere7375@gmail.com", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                name: nameVal,
                email: emailVal,
                phone: phoneVal,
                subject: subjectVal,
                message: messageVal
            })
        })
            .then(response => {
                if (response.ok) {
                    return response.json();
                }
                throw new Error("Submission failed");
            })
            .then(data => {
                // نجاح الإرسال
                statusEl.style.display = "block";
                statusEl.className = "form-status success";
                statusEl.textContent = translations[lang]["contact-success"];
                form.reset();
            })
            .catch(err => {
                // فشل الإرسال
                statusEl.style.display = "block";
                statusEl.className = "form-status error";
                statusEl.textContent = translations[lang]["contact-error"];
            })
            .finally(() => {
                // إعادة تعيين الزر
                submitBtn.disabled = false;
                submitBtn.innerHTML = `${translations[lang]["contact-form-send"]} <i class="fas fa-paper-plane"></i>`;

                // إخفاء إشعار الحالة بعد 5 ثوانٍ
                setTimeout(() => {
                    statusEl.style.display = "none";
                }, 5000);
            });
    });
}
