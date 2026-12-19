// All site content lives here. Edit this file, not the components.

export const profile = {
  name: "Ahmed Azaiez",
  firstName: "Ahmed",
  lastName: "Azaiez",
  title: "Full Stack Software Engineer",
  location: "Monastir, Tunisia",
  tagline:
    "I build multi-tenant SaaS with C# .NET and React, from domain model to real-time frontend. I'm drawn to putting computer vision and AI into practical products.",
  cvFile: "Ahmed_Azaiez_CV.pdf",
  now: "Full Stack Engineer at EBS since February 2026",
  stack: [
    { label: "now", value: "Full Stack Engineer, EBS" },
    { label: "backend", value: "C# · .NET 8/9 · EF Core · SQL Server · SignalR" },
    { label: "frontend", value: "React · Redux · TypeScript · Ant Design" },
    { label: "also", value: "Python · OpenCV · TensorFlow · C++" },
  ],
  about: [
    "I'm a full stack engineer with hands-on experience across C# .NET and React. At EBS I work on an ERP and SaaS platform for restaurants and canteens, covering domain modeling, backend architecture, secure authentication and real-time, data-driven screens.",
    "I graduated from ENICarthage in Infotronics Systems Engineering (software and embedded systems). My internships were in industrial computer vision, and my side projects keep me close to machine learning: emotion recognition, gesture control and energy optimization.",
  ],
};

export const contact = {
  email: "ahmed.azaiez@enicar.ucar.tn",
  github: "https://github.com/ahmedazaiez",
  linkedin: "https://www.linkedin.com/in/ahmed-azaiez",
};

export const projectFilters = ["All", "Professional", "AI & vision", "Web"];

export const projects = [
  {
    kind: "Professional · EBS · 2026",
    name: "Tablineo",
    featured: true,
    groups: ["Professional", "Web"],
    summary:
      "A multi-tenant ERP and SaaS platform for the restaurant and canteen sector. Stock, purchasing and POS modules sit next to a separate customer-facing portal.",
    points: [
      "Real-time floor management: live table occupancy over SignalR and MassTransit, with a canvas-based floor plan.",
      "Canteen management: menus, reservations, student groups per school year, and parents linked to several children.",
      "Flexible billing: price- or meal-count-based subscriptions and an unlimited monthly plan per beneficiary, built as an isolated module.",
      "Customer portal: access and refresh token authentication, a weekly menu view, and payment and transaction history for each child.",
      "Allergen safety: staff get a warning at the point of sale when a product conflicts with a customer's declared allergy.",
    ],
    tags: ["C# .NET", "React", "Redux", "Ant Design", "SQL Server", "EF Core", "SignalR", "MassTransit", "JWT"],
  },
  {
    kind: "Professional · ARMA Consulting · 2024–2025",
    name: "XVision Inspection",
    groups: ["Professional", "AI & vision"],
    summary:
      "A C# .NET 8 desktop application that configures and runs automated visual inspections of mechanical and electronic components, on top of a C++ OpenCV library for filtering, contour detection and measurement.",
    points: [
      "TCP link between the GUI and the vision service for camera setup and job execution, with JSON job serialization.",
      "Role-based access control through Active Directory and LDAP, deployed as a Windows service.",
    ],
    tags: ["C# .NET 8", "C++", "OpenCV", "TCP/IP", "WinForms", "Basler Pylon"],
  },
  {
    kind: "Personal · Deep learning",
    name: "Real-time emotion recognition",
    groups: ["AI & vision", "Web"],
    summary:
      "A web app that detects human emotions from uploaded images and live webcam streams. A VGG16 transfer-learning model trained on FER2013 classifies seven emotions, served through Flask and OpenCV.",
    tags: ["Python", "Flask", "TensorFlow/Keras", "VGG16", "OpenCV"],
  },
  {
    kind: "Personal · Computer vision",
    name: "Gesture-based PC control",
    groups: ["AI & vision"],
    summary:
      "Hands-free control of the PC from a webcam: volume, brightness, page and slide navigation, and mouse movement and clicks. A finger-sign vocabulary tells left and right hands apart for increase and decrease actions.",
    tags: ["Python", "OpenCV", "MediaPipe", "pycaw"],
  },
  {
    kind: "Personal · Machine learning",
    name: "Air conditioner energy optimization",
    groups: ["AI & vision"],
    summary:
      "A CNN model compares indoor and outdoor temperature to adjust an air conditioner and save power, with a people-detection model that regulates comfort based on occupancy.",
    tags: ["Python", "Deep learning", "CNN"],
  },
  {
    kind: "Personal · On hold",
    name: "Web ERP and analytics",
    groups: ["Web"],
    summary:
      "A modular Django ERP for users, inventory and business workflows, with a REST backend, secure authentication, CRUD operations and dashboards that track KPIs and system usage.",
    tags: ["Django", "DRF", "PostgreSQL", "JavaScript", "Data visualization"],
  },
  // Add a repo link to any project to show a "View on GitHub" link:
  // repo: "https://github.com/ahmedazaiez/<repo-name>",
];

export const skills = [
  { group: "Backend", items: ["C#", ".NET 8/9", "ASP.NET Core", "Entity Framework Core", "SQL Server", "SignalR", "MassTransit", "JWT", "REST APIs"] },
  { group: "Frontend", items: ["React", "Redux", "Ant Design", "TypeScript", "JavaScript", "HTML", "CSS", "Angular"] },
  { group: "Other languages and web", items: ["Python", "C++", "Java", "Spring Boot", "Django", "FastAPI", "MongoDB"] },
  { group: "Artificial intelligence", items: ["Supervised and unsupervised learning", "Deep learning", "Computer vision", "OpenCV", "MediaPipe", "LLMs and agents"] },
  { group: "Tools", items: ["Git", "GitLab", "Visual Studio", "IntelliJ", "PyCharm", "CMake", "LabVIEW"] },
];

export const experience = [
  {
    dates: "Feb 2026 – Present",
    role: "Full Stack Software Engineer, C# .NET / React",
    org: "Expert Business Solutions (EBS)",
    mode: "On-site",
    points: [
      "Design and develop a multi-tenant ERP/SaaS platform for restaurants and canteens: stock, purchasing and sales (POS) modules plus a separate customer portal.",
      "Implemented a real-time floor management module and a canteen module with menus, reservations, student groups and multi-child parents.",
      "Built flexible canteen billing, including an unlimited monthly meal plan, as an isolated module that leaves the existing billing logic untouched.",
      "Built the customer portal with token-based authentication, and contributed to super-admin tenant management: companies, licensing, validation and subscriptions.",
      "Designed an allergen and dietary warning at the point of sale to prevent unsafe purchases.",
    ],
    tags: ["C# .NET", "React", "Redux", "Ant Design", "SQL Server", "EF Core", "SignalR", "MassTransit", "JWT", "Multi-tenancy"],
  },
  {
    dates: "Feb – Jun 2025",
    role: "End-of-Studies Intern, C#/.NET and Computer Vision",
    org: "ARMA Consulting",
    mode: "On-site",
    points: [
      "Designed and developed XVision Inspection, a C# .NET 8 desktop app that configures and runs automated visual inspections, integrating a C++ OpenCV library.",
      "Implemented TCP communication between the GUI and the vision service, with JSON job serialization.",
      "Added role-based access control through Active Directory/LDAP and helped deploy the app as a Windows service.",
    ],
    tags: ["C# .NET 8", "C++", "OpenCV", "TCP/IP", "Active Directory/LDAP", "WinForms", "Basler Pylon"],
  },
  {
    dates: "Jul – Aug 2024",
    role: "Summer Intern, C#/.NET and C++",
    org: "ARMA Consulting",
    mode: "On-site",
    points: [
      "Designed and developed XVision-GUI, a desktop app for configuring industrial computer-vision inspection jobs, with the communication layer to the native vision library.",
      "Implemented C#/C++ JSON serialization for inspection jobs and parameters, and structured the app around reusable components and design patterns.",
    ],
    tags: ["C# .NET 8", "C++", "OpenCV", "JSON", "WinForms", "Design patterns"],
  },
  {
    dates: "Jun – Jul 2022",
    role: "Full-Stack Summer Intern",
    org: "SFM Technologies",
    mode: "On-site",
    points: [
      "Developed a web application with AngularJS and Spring Boot that handled user logins and integrated multi-channel communication (OTT) into a price tracking tool.",
    ],
    tags: ["AngularJS", "Spring Boot", "Java", "MySQL", "Scrum"],
  },
];

export const education = [
  {
    dates: "Sep 2021 – Jun 2025",
    school: "National School of Engineers of Carthage (ENICarthage)",
    detail: "Infotronics Systems Engineering, Software and Embedded Systems",
  },
  {
    dates: "Sep 2019 – Jul 2021",
    school: "Higher School of Science and Technology of Hammam Sousse (ESSTHS)",
    detail: "Preparatory cycle for engineering studies",
  },
];

export const languages = [
  { name: "English", level: "TOEIC 895/990" },
  { name: "French", level: "Professional" },
  { name: "Arabic", level: "Proficient" },
];

export const certificates = [
  "The Python and Django Learning Guide",
  "Social Media Bots with Python",
  "Python for beginners: learn all the basics of Python",
  "Beginners Guide to Apache Kafka with SpringBoot",
  "The Java Learning Guide",
].map((title) => ({ issuer: "Udemy", title }));
