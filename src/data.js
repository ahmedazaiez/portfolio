// All site content lives here. Edit this file, not the components.
// Professional work is described at product level only: no internal architecture or client details.

export const profile = {
  name: "Ahmed Azaiez",
  firstName: "Ahmed",
  lastName: "Azaiez",
  initials: "AA",
  title: "Full Stack Software Engineer",
  location: "Monastir, Tunisia",
  tagline:
    "I build multi-tenant SaaS with C# .NET and React, from the data model to the screen. I'm drawn to putting computer vision and AI into practical products.",
  cvFile: "Ahmed_Azaiez_CV.pdf",
  stack: [
    { label: "now", value: "Full Stack Engineer, EBS" },
    { label: "backend", value: "C# · .NET · SQL Server" },
    { label: "frontend", value: "React · Redux · TypeScript" },
    { label: "also", value: "Python · OpenCV · TensorFlow · C++" },
  ],
  about: [
    "I'm a full stack engineer with hands-on experience across C# .NET and React. At EBS I work on an ERP and SaaS platform for restaurants and canteens, from backend features to the screens people use every day.",
    "I graduated from ENICarthage in Infotronics Systems Engineering (software and embedded systems). My internships were in industrial computer vision, and my side projects keep me close to machine learning: emotion recognition, gesture control and energy optimization.",
  ],
};

export const contact = {
  email: "ahmed.azaiez@enicar.ucar.tn",
  github: "https://github.com/ahmedazaiez",
  linkedin: "https://www.linkedin.com/in/ahmed-azaiez",
  // Contact form: paste your Formspree form ID here (the part after /f/ in the form URL).
  // While empty, the form opens the visitor's email app with the message filled in.
  formEndpoint: "",
};

export const projectFilters = ["All", "Professional", "AI & vision", "Web"];

export const projects = [
  {
    kind: "Professional · EBS · 2026",
    name: "Tablineo",
    featured: true,
    groups: ["Professional", "Web"],
    summary:
      "A multi-tenant ERP and SaaS platform for the restaurant and canteen sector, with stock, purchasing and point-of-sale modules and a separate customer-facing portal.",
    points: [
      "Full stack work across the C# .NET backend and the React frontend.",
      "Features for floor and table management, canteen menus and reservations, subscription billing and a customer portal.",
      "Part of a team shipping to many customer companies on one platform.",
    ],
    tags: ["C# .NET", "React", "Redux", "Ant Design", "SQL Server"],
  },
  {
    kind: "Professional · ARMA Consulting · 2024–2025",
    name: "XVision Inspection",
    groups: ["Professional", "AI & vision"],
    summary:
      "A C# .NET 8 desktop application for configuring and running automated visual inspections of mechanical and electronic components, built on a C++ OpenCV vision library.",
    tags: ["C# .NET 8", "C++", "OpenCV", "WinForms"],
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
  { group: "Backend", items: ["C#", ".NET 8/9", "ASP.NET Core", "Entity Framework Core", "SQL Server", "REST APIs"] },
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
      "Design and develop features for a multi-tenant ERP/SaaS platform for restaurants and canteens, across the C# .NET backend and the React frontend.",
      "Work on modules for floor management, canteen management, billing and a customer portal.",
    ],
    tags: ["C# .NET", "React", "Redux", "Ant Design", "SQL Server"],
  },
  {
    dates: "Feb – Jun 2025",
    role: "End-of-Studies Intern, C#/.NET and Computer Vision",
    org: "ARMA Consulting",
    mode: "On-site",
    points: [
      "Designed and developed XVision Inspection, a C# .NET 8 desktop app that configures and runs automated visual inspections of industrial components.",
      "Integrated a C++ OpenCV vision library and helped deploy the application.",
    ],
    tags: ["C# .NET 8", "C++", "OpenCV", "WinForms"],
  },
  {
    dates: "Jul – Aug 2024",
    role: "Summer Intern, C#/.NET and C++",
    org: "ARMA Consulting",
    mode: "On-site",
    points: [
      "Designed and developed XVision-GUI, a desktop app for configuring industrial computer-vision inspection jobs.",
      "Structured the application around reusable components and design patterns for maintainability.",
    ],
    tags: ["C# .NET 8", "C++", "OpenCV", "WinForms", "Design patterns"],
  },
  {
    dates: "Jun – Jul 2022",
    role: "Full-Stack Summer Intern",
    org: "SFM Technologies",
    mode: "On-site",
    points: [
      "Developed a web application with AngularJS and Spring Boot that handled user logins and integrated multi-channel communication into a price tracking tool.",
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

// Content of the /uses page (open it with #uses). Add hardware, OS or editor settings
// by adding groups or items here.
export const uses = [
  {
    group: "Languages I reach for",
    items: [
      { name: "C#", note: "Backend and desktop work" },
      { name: "TypeScript and JavaScript", note: "React frontends" },
      { name: "Python", note: "Computer vision and machine learning projects" },
      { name: "C++", note: "Native vision libraries" },
    ],
  },
  {
    group: "Editors and IDEs",
    items: [
      { name: "Visual Studio", note: "C# and .NET" },
      { name: "IntelliJ IDEA", note: "Java and Spring Boot" },
      { name: "PyCharm", note: "Python and Django" },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React with Redux", note: "State and data flow" },
      { name: "Ant Design", note: "Component library for data-heavy screens" },
    ],
  },
  {
    group: "Vision and ML",
    items: [
      { name: "OpenCV", note: "Image processing and detection" },
      { name: "MediaPipe", note: "Hand tracking for gesture control" },
      { name: "TensorFlow and Keras", note: "Model training" },
    ],
  },
  {
    group: "Workflow",
    items: [
      { name: "Git and GitLab", note: "Version control" },
      { name: "CMake", note: "C++ builds" },
      { name: "n8n", note: "Automation experiments" },
    ],
  },
];
