// All site content lives here. Edit this file, not the components.

export const profile = {
  name: "Ahmed",
  title: "Full stack engineer",
  location: "Monastir, Tunisia",
  headline: ["I build software that ", "runs", " restaurants, canteens and plants."],
  lead:
    "I work on a multi-tenant SaaS for restaurants and school canteens, with a .NET backend and a React frontend. Before that I programmed PLCs on a factory floor, so I care about systems that have to keep working.",
  facts: ["EBS, Expert Business Solutions", "ENICarthage, class of 2025"],
  about: [
    "I'm a full stack engineer at EBS, a nearshore digital services company in Monastir. My day-to-day is Tablineo: a .NET/C# API and a React, Redux and Ant Design client, shared by many customer companies on one platform.",
    "My degree is in software and embedded systems engineering, and my first job was as an automation engineer writing Siemens PLC programs. That background shows in how I work: I read the data model before the UI, and I like features that fail in predictable ways.",
  ],
};

// Fill in any of these to show the Contact section. Empty values stay hidden.
export const contact = {
  email: "",
  github: "", // e.g. "https://github.com/your-username"
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
};

export const projects = [
  {
    kind: "Professional · EBS",
    name: "Tablineo",
    featured: true,
    summary:
      "A multi-tenant SaaS platform for restaurant and POS management that also serves school canteens. Each customer company has its own data, users and licence on shared infrastructure.",
    points: [
      "Meal subscriptions: an unlimited-meal plan billed at month end, built apart from the existing subscription code.",
      "Customer portal: separate customer login, weekly canteen menus, and payment and transaction history for each child.",
      "Parents and students: parents linked to several children, lookup by phone number to prefill a sibling, and student groups per school year.",
      "Tenant administration: a company list with licences, validation and subscriptions for the platform's super-admin.",
    ],
    tags: ["C# / .NET", "React", "Redux", "Ant Design", "Multi-tenant"],
  },
  {
    kind: "Personal · Computer vision",
    name: "Gesture control for the PC",
    summary:
      "Hand gestures read from a webcam control the computer: system volume, screen brightness, page navigation and the mouse pointer.",
    tags: ["Python", "OpenCV", "MediaPipe", "pycaw"],
    // repo: "https://github.com/your-username/gesture-control",
  },
  {
    kind: "Personal · Automation",
    name: "Job listing finder",
    summary:
      "An n8n workflow that collects job listings in France and sends the relevant ones to me on Telegram.",
    tags: ["n8n", "Telegram", "Workflow automation"],
    // repo: "https://github.com/your-username/job-finder",
  },
];

export const skills = [
  { group: "Backend", items: ["C# and .NET", "REST APIs, token authentication", "Multi-tenant data design"] },
  { group: "Frontend", items: ["React", "Redux", "Ant Design"] },
  { group: "Embedded and automation", items: ["Siemens TIA Portal, Step 7", "PLC programming", "n8n workflows"] },
  { group: "Vision and scripting", items: ["Python", "OpenCV, MediaPipe"] },
];

export const experience = [
  {
    role: "Full Stack Engineer",
    org: "EBS · Monastir, Tunisia",
    text: "Building and extending Tablineo across the .NET API and the React client, from data model to screen.",
  },
  {
    role: "Automation Engineer",
    org: "Industrie Ideal Brique",
    text: "Programmed industrial automation with Siemens TIA Portal and Step 7.",
  },
];

export const education = {
  degree: "Infotronics Systems Engineering",
  track: "Software and Embedded Systems track",
  school: "ENICarthage · Graduated 2025",
};
