import 'package:material_ui/material_ui.dart';
import 'package:portfolio/models/portfolio_models.dart';

/// Complete, structured resume dataset extracted from Nikhil_Rathore_Flutter.pdf.
/// Update contact links (githubUrl / linkedinUrl) here without touching UI code.
abstract final class ResumeData {
  static const ProfileSummary profile = ProfileSummary(
    name: 'Nikhil Rathore',
    title: 'Senior Flutter Engineer',
    tagline:
        'Architecting secure, offline-first, 60 FPS cross-platform mobile ecosystems for Android & iOS.',
    summary:
        'Senior Flutter Engineer with 6+ years of full-lifecycle experience in architecting robust, '
        'cross-platform mobile solutions for Android and iOS. Proficient in bridging native '
        'functionalities through custom Method Channels and developing modular, white-labeled '
        'frameworks for multi-tenant enterprise applications. Deep expertise in integrating complex '
        'third-party services, including Google Maps, Supabase/Azure AD authentication, and '
        'advanced monetization via RevenueCat. Dedicated to engineering excellence through '
        'performance profiling, TDD, and optimizing UI/UX to a consistent 60 FPS in '
        'high-concurrency environments.',
    location: 'Indore, MP, India',
    email: 'nikhil8989@outlook.com',
    resumeAssetWebPath: 'resume/Nikhil_Rathore_Flutter.pdf',
    // Set your GitHub and LinkedIn profile URLs below when ready:
    githubUrl: null,
    linkedinUrl: null,
    metrics: [
      HighlightMetric(
        value: '6+ Years',
        label: 'Full-Lifecycle Mobile Engineering',
        icon: Icons.timeline_rounded,
      ),
      HighlightMetric(
        value: '4+ Domains',
        label: 'CRM, Fintech, AI Health & Delivery',
        icon: Icons.layers_rounded,
      ),
      HighlightMetric(
        value: '60 FPS',
        label: 'Performance Profiling & TDD Focus',
        icon: Icons.speed_rounded,
      ),
      HighlightMetric(
        value: 'Enterprise',
        label: 'Security, Method Channels & CI/CD',
        icon: Icons.verified_user_rounded,
      ),
    ],
    coreCompetencies: [
      'Custom Method Channels & Native Plugins',
      'White-Labeled Multi-Tenant Frameworks',
      'Offline-First Architecture & Background Sync',
      'OAuth 2.0, Azure AD, Supabase & Biometrics',
      'SSL/HTTP Certificate Pinning & Root Detection',
      'RevenueCat Monetization & Payment Gateways',
      'Test Automation (TDD) & CI/CD (GitHub Actions / Fastlane)',
    ],
  );

  static const List<ExperienceItem> experiences = [
    ExperienceItem(
      company: 'Qlambda',
      role: 'Software Engineer',
      location: 'Indore, MP',
      period: 'Oct. 2024 – Current',
      isCurrent: true,
      highlights: [
        'Demonstrated advanced capability in building robust Flutter applications for 4 projects by applying modern software design patterns such as Riverpod, MVVM, Bloc, Provider, and MVC to create clean, scalable, and testable codebases.',
        'Delivered high-quality cross-platform apps for iOS and Android, leveraging Dart and Flutter to optimize smooth user experiences and platform-specific performance tailored to each project.',
        'Practiced implementing and managing state using Riverpod, Bloc, Provider, and GetX tailored to project requirements, ensuring efficient UI updates and app responsiveness.',
        'Engineered secure authentication flows by integrating Supabase with Google and Apple sign-in, implemented on-device face recognition using FaceNet, and integrated RevenueCat for in-app purchase management across multiple releases.',
        'Developed AI-powered features including food calorie tracking and pet health analysis using data analysis and machine learning techniques to provide actionable insights.',
        'Connected applications extensively to external APIs and third-party platforms including Google Maps, Mapbox, RazorPay, Stripe, Firebase (Firestore, Authentication, Cloud Messaging), and various RESTful services enhancing user functionality.',
        'Developed and maintained offline-first applications integrating native device capabilities such as biometric face and fingerprint authentication and customer support via Method Channels for superior user experience.',
        'Enforced stringent security measures including OAuth 2.0, biometric identity verification, end-to-end encryption, root detection, and anti-tampering safeguards across all projects; conducted code reviews, championed test automation, and automated CI/CD pipelines with GitHub Actions and Fastlane.',
        'Collaborated cross-functionally with design, backend, and product teams to deliver business-centric technology solutions aligned with client goals and deadlines.',
      ],
      techTags: [
        'Flutter',
        'Riverpod',
        'BLoC',
        'Supabase',
        'FaceNet',
        'RevenueCat',
        'Method Channels',
        'Google Maps',
        'Mapbox',
        'Stripe',
        'RazorPay',
        'GitHub Actions',
        'Fastlane',
      ],
    ),
    ExperienceItem(
      company: 'Codiant Software Technologies',
      role: 'Software Engineer',
      location: 'Indore, MP',
      period: 'Feb. 2022 – Oct. 2024',
      isCurrent: false,
      highlights: [
        'Applied advanced Flutter development techniques including Flutter SDK, MVC, Provider, MVVM, and Bloc architecture to craft scalable and maintainable mobile applications.',
        'Utilized Dart and Flutter framework efficiently to build seamless cross-platform apps optimized for both Android and iOS platforms.',
        'Expertly managed application state using Bloc, Provider, and GetX, alongside configuring Flutter flavors and robust app architecture for enhanced code maintainability.',
        'Integrated diverse third-party services and APIs such as Google Maps, Mapbox, RazorPay, Stripe, Firebase (Realtime Database, Firestore, Authentication, Cloud Messaging), and RESTful services to extend app capabilities.',
        'Leveraged powerful Flutter packages including Dio for networking, Hive and Sqflite for local storage, Flutter Secure Storage for sensitive data protection, and GetX for state management.',
        'Engineered offline-first applications with deep native integrations including biometric authentication (fingerprint and face recognition) and customer support via Method Channels.',
        'Implemented comprehensive security protocols including OAuth 2.0, biometric authentication, encryption, root detection, and anti-tampering measures to protect app integrity.',
        'Delivered feature-rich applications addressing multiple domains such as e-commerce, food delivery, cryptocurrency trading, live classrooms, on-demand services, and pharmaceutical CRM.',
        'Led project development end-to-end, collaborating closely with cross-functional teams to translate business objectives into innovative and effective technical solutions.',
        'Enhanced team productivity and code quality by championing test automation, conducting code reviews, and automating software delivery pipelines with CI/CD tools including GitHub Actions and Fastlane.',
      ],
      techTags: [
        'Flutter SDK',
        'BLoC',
        'Provider',
        'GetX',
        'Flutter Flavors',
        'Dio',
        'Hive',
        'Sqflite',
        'Secure Storage',
        'OAuth 2.0',
        'CI/CD',
      ],
    ),
    ExperienceItem(
      company: 'Imaginar Technologies',
      role: 'Junior Software Engineer',
      location: 'Bhopal, India',
      period: 'Jan. 2021 – Feb. 2022',
      isCurrent: false,
      highlights: [
        'Actively contributed to diverse Flutter and Android projects, leveraging expertise in Flutter, Kotlin, Django, Dart, Python, and REST API integration.',
        'Developed and deployed Flutter applications for both Android and iOS, ensuring seamless performance across platforms.',
        'Built Android applications using Kotlin, leveraging Jetpack components (LiveData, ViewModel, Room), Retrofit for API calls, and Material Design for UI consistency.',
        'Integrated Google Maps and Google Places APIs for advanced mapping, location services, and dynamic address search features within Flutter and Android apps.',
        'Utilized third-party packages such as Flutter Bloc, Riverpod, Google Fonts, and Cached Network Image to enhance UI/UX and app performance.',
        'Built custom Flutter packages to improve development speed, enhance reusability, and streamline integration with third-party services.',
        'Integrated Firebase services for authentication, push notifications (Firebase Cloud Messaging), and real-time database management.',
        'Conducted thorough testing using Mockito and Flutter Test frameworks to ensure app reliability and maintainability.',
        'Collaborated with cross-functional teams to analyze project requirements, troubleshoot technical challenges, and deliver high-performance solutions.',
      ],
      techTags: [
        'Flutter',
        'Kotlin',
        'Jetpack',
        'Django',
        'Python',
        'Google Places API',
        'Custom Packages',
        'Mockito',
        'Flutter Test',
      ],
    ),
    ExperienceItem(
      company: 'TechHelper Technologies',
      role: 'Junior Software Engineer',
      location: 'Bhopal, India',
      period: 'Jul. 2020 – Dec. 2020',
      isCurrent: false,
      highlights: [
        'Contributed to projects involving Django, Flutter, and Native Android development, assisting in API integration and mobile application development.',
        'Developed mobile applications using Flutter and Native Android, implementing UI components and optimizing app performance.',
        'Built Android applications using Kotlin with MVVM architecture, integrating REST APIs using Retrofit and managing local data using Room Database.',
        'Assisted in implementing token-based authentication using Django and FastAPI, ensuring secure user authentication and seamless data communication.',
        'Gained hands-on experience with Android SDK, Jetpack components (MVVM, LiveData, Room), and Flutter third-party packages such as Dio, Retrofit, and Image Picker.',
        'Built and optimized cross-platform Flutter applications using Firebase, integrating features like push notifications and real-time updates.',
        'Conducted debugging and testing of Flutter and Native Android applications, ensuring reliability, security, and performance improvements.',
        'Maintained documentation of the codebase, APIs, and project specifications while staying updated with the latest developments in Flutter, Android native development, Django, and FastAPI.',
      ],
      techTags: [
        'Flutter',
        'Native Android',
        'Kotlin',
        'MVVM',
        'Room DB',
        'Retrofit',
        'Django',
        'FastAPI',
        'Firebase',
      ],
    ),
  ];

  static const List<ProjectItem> projects = [
    ProjectItem(
      id: 'pharma-crm',
      title: 'Pharma CRM',
      subtitle: 'Enterprise Daily Reporting & Detailing Ecosystem',
      domain: 'Enterprise Pharmaceutical CRM',
      accentColorHex: 0xFF38BDF8,
      icon: Icons.medical_services_rounded,
      overview:
          'An enterprise-scale Daily Reporting ecosystem built for Medical Representatives (MRs) and '
          'Managers to automate field operations, customer interactions, and interactive digital product '
          'detailing across multi-tenant pharmaceutical clients.',
      keyHighlights: [
        'Engineered an offline-first architecture leveraging Hive as a local database to guarantee uninterrupted field functionality and high-performance persistence in low-connectivity areas.',
        'Implemented high-precision Geo-Fencing modules using location intelligence to validate physical clinic presence, ensuring compliance and data integrity for field visit logs.',
        'Developed a robust Detailing engine rendering interactive HTML5 presentations, high-resolution PDFs, and video assets with full offline support.',
        'Architected a white-labeling and multi-tenant framework supporting deployment across multiple pharmaceutical clients with dynamic branding and feature flags.',
        'Designed and integrated background synchronization mechanisms for DCR (Daily Call Report) and Leave modules to reconcile data seamlessly once network stability returns.',
        'Orchestrated the migration of legacy code to a modular package-based architecture, improving code reusability, testability, and parallel development workflows.',
      ],
      technicalContributions: [
        'Designed and implemented Microsoft Azure AD authentication using OAuth 2.0 and OpenID Connect for secure, enterprise-level user identity management.',
        'Hardened application security by integrating root detection, hardware-level screenshot prevention, and screen-recording restrictions via custom platform channels.',
        'Developed custom platform-specific plugins to bridge native functionalities, ensuring seamless integration with Android and iOS system-level features.',
      ],
      techStack: [
        'Flutter',
        'Hive',
        'Geo-Fencing',
        'Azure AD',
        'OAuth 2.0 / OIDC',
        'White-Label Multi-Tenant',
        'Platform Channels',
        'HTML5 / PDF / Video Detailing',
        'Background Sync',
      ],
    ),
    ProjectItem(
      id: 'vitbite',
      title: 'VitBite',
      subtitle: 'AI Calorie Management & Personalized Nutrition App',
      domain: 'AI Health & Wellness',
      accentColorHex: 0xFF34D399,
      icon: Icons.restaurant_menu_rounded,
      overview:
          'An intelligent calorie management mobile application powered by AI for detailed food '
          'analysis, macro/micronutrient breakdowns, personalized meal planning, and subscription-based '
          'wellness coaching.',
      keyHighlights: [
        'Developed AI-powered food analysis delivering comprehensive insights into fats, proteins, carbohydrates, and micronutrients.',
        'Designed personalized nutrition and meal plans enabling users to set weight loss or weight gain goals with AI-driven recommendations.',
        'Integrated secure authentication with Supabase enabling Google and Apple sign-in for seamless cross-platform onboarding.',
        'Implemented RevenueCat subscription monetization supporting weekly and yearly plans to drive recurring revenue streams.',
        'Enhanced user engagement with detailed progress dashboards, goal management, and customized dietary advice.',
      ],
      technicalContributions: [
        'Led end-to-end mobile development for the AI-driven nutrition app, mentoring two junior developers and coordinating with design and product to deliver on schedule and to spec.',
        'Integrated Supabase OAuth for Google and Apple sign-in, managing client-side session lifecycle and route guards for seamless onboarding.',
        'Implemented RevenueCat subscriptions (weekly/yearly), configuring offerings and entitlements while handling renewals, refunds, and grace periods in client flows.',
        'Designed a scalable Flutter architecture using Riverpod for state and dependency management, feature-based modules, and the repository pattern to separate UI, domain, and data layers.',
        'Collaborated with UI/UX to present complex nutrition data via clear macro/micro breakdowns, progress dashboards, and goal-based recommendations aligned to user weight targets.',
      ],
      techStack: [
        'Flutter',
        'Riverpod',
        'Supabase OAuth',
        'Google & Apple Sign-In',
        'RevenueCat',
        'AI Nutrition Analysis',
        'Feature-Based Modules',
        'Repository Pattern',
      ],
    ),
    ProjectItem(
      id: 'square',
      title: 'Square',
      subtitle: 'High-Performance Cryptocurrency Trading Ecosystem',
      domain: 'Fintech & Crypto Trading',
      accentColorHex: 0xFF818CF8,
      icon: Icons.currency_bitcoin_rounded,
      overview:
          'A high-performance cryptocurrency trading ecosystem for iOS and Android, crafted to serve '
          'both entry-level retail investors and professional traders with low-latency order books and '
          'enterprise-grade mobile security.',
      keyHighlights: [
        'Implemented a multi-tier security architecture featuring Biometric Authentication (FaceID/TouchID) with a robust PIN-based fallback system and AES-256 encryption for sensitive credentials and transactions.',
        'Orchestrated DigiLocker API integration for automated KYC compliance and document verification, streamlining user onboarding to financial regulatory standards.',
        'Developed a custom Flutter package bridging the Zendesk SDK via platform-specific Method Channels for native-performance in-app customer support.',
        'Hardened application integrity with HTTP Certificate Pinning (MITM prevention) and proactive root/jailbreak detection on compromised devices.',
        'Optimized real-time data streaming and order book updates using efficient state management and optimized socket connections for low-latency trading.',
      ],
      technicalContributions: [
        'Designed and developed a library of custom Flutter widgets and complex animations for a brand-consistent, native feel across high-density trading dashboards.',
        'Engineered a secure communication layer using RESTful APIs secured with SSL/TLS and custom headers for device integrity validation.',
        'Developed a modular Zendesk integration package, decoupling support logic from core UI for maintainability and independent SDK bridge versioning.',
        'Implemented high-performance state management using BLoC and Provider to ensure predictable data flow and minimize widget rebuilds during volatile market price fluctuations.',
        'Integrated comprehensive Android Network Security Configuration and iOS App Transport Security settings alongside custom-built certificate validation logic.',
      ],
      techStack: [
        'Flutter',
        'BLoC / Provider',
        'WebSockets',
        'AES-256',
        'FaceID / TouchID',
        'HTTP Certificate Pinning',
        'DigiLocker KYC',
        'Zendesk Method Channel',
        'SSL/TLS',
      ],
    ),
    ProjectItem(
      id: 'oh-demand-food-delivery',
      title: 'Oh Demand Food Delivery',
      subtitle: 'Tripartite Customer, Driver & Restaurant Ecosystem',
      domain: 'On-Demand Food Delivery',
      accentColorHex: 0xFFF59E0B,
      icon: Icons.delivery_dining_rounded,
      overview:
          'A comprehensive three-app Food Delivery ecosystem built with Flutter for Customers, Delivery '
          'Partners, and Restaurant Partners—unified by a shared modular core library, live GPS '
          'tracking, and real-time WebSocket order orchestration.',
      keyHighlights: [
        'Architected three distinct high-performance Flutter apps (Customer, Delivery Partner, Restaurant Partner) backed by a shared modular core library for business logic, networking, and UI components.',
        'Integrated advanced Google Maps API capabilities including real-time GPS tracking, dynamic polyline rendering for route optimization, and custom marker animations.',
        'Implemented real-time notifications and order management using WebSockets and Firebase Cloud Messaging for instantaneous updates across hotel, driver, and customer.',
        'Developed complex BLoC state management for multi-step order workflows, live status transitions, and synchronized tripartite updates.',
        'Optimized the Customer app with high-performance image caching and lazy-loading lists to sustain 60 FPS scrolling across large menus.',
      ],
      technicalContributions: [
        'Designed and implemented a custom location-tracking service for the Driver app that optimizes battery consumption while providing high-accuracy background updates.',
        'Built a dynamic Menu Management interface for the Restaurant app allowing partners to update availability, pricing, and categories in real time.',
        'Secured mobile payment gateway integrations supporting multiple providers with PCI-compliant transaction handling.',
        'Hardened the applications with SSL Pinning and secure local storage for sensitive user session data and order histories.',
        'Developed a library of reusable, theme-driven Flutter widgets for rapid UI updates and brand consistency across all three apps.',
        'Conducted rigorous performance tuning and memory leak audits using Flutter DevTools to ensure stability during peak traffic and high-concurrency order periods.',
      ],
      techStack: [
        'Flutter SDK',
        'Shared Core Library',
        'BLoC',
        'Google Maps & Polylines',
        'WebSockets',
        'FCM',
        'SSL Pinning',
        'PCI Payment Gateways',
        'Flutter DevTools',
      ],
    ),
  ];

  static const List<SkillCategory> skillCategories = [
    SkillCategory(
      title: 'Programming Languages & SDKs',
      icon: Icons.code_rounded,
      skills: [
        'Dart',
        'Flutter SDK',
        'React Native',
        'Kotlin',
        'C',
        'C++',
        'Python',
        'Django',
        'FastAPI',
      ],
    ),
    SkillCategory(
      title: 'State Management & Architecture',
      icon: Icons.account_tree_rounded,
      skills: [
        'Riverpod',
        'BLoC',
        'Provider',
        'GetX',
        'Stacked',
        'MVVM',
        'MVC',
        'Modular Package Architecture',
        'Repository Pattern',
      ],
    ),
    SkillCategory(
      title: 'Databases & Local Storage',
      icon: Icons.storage_rounded,
      skills: [
        'Firebase Realtime Database',
        'Cloud Firestore',
        'SQLite / Sqflite',
        'Hive',
        'Realm',
        'Room Database',
        'Flutter Secure Storage',
        'Shared Preferences',
      ],
    ),
    SkillCategory(
      title: 'Security, Auth & Integrations',
      icon: Icons.security_rounded,
      skills: [
        'OAuth 2.0 / OpenID Connect',
        'Microsoft Azure AD',
        'Supabase Auth',
        'Biometric (FaceID / TouchID)',
        'AES-256 & SSL Pinning',
        'Root / Jailbreak Detection',
        'RevenueCat',
        'Google Maps & Mapbox',
        'Stripe & RazorPay',
        'WebSockets & FCM',
        'Method Channels',
      ],
    ),
    SkillCategory(
      title: 'Version Control, Testing & CI/CD',
      icon: Icons.rocket_launch_rounded,
      skills: [
        'Git',
        'GitHub',
        'GitLab',
        'GitHub Actions',
        'Fastlane',
        'Flutter Test & TDD',
        'Mockito',
        'Flutter DevTools',
        'Flutter Flavors',
      ],
    ),
  ];

  static const EducationItem education = EducationItem(
    institution: 'Sagar Institute of Science and Technology',
    university: 'RGPV University',
    location: 'Bhopal, India',
    degree: 'BE (Computer Science)',
    period: 'Aug. 2016 – Sep. 2020',
    gpa: '7.6 / 10',
  );
}
