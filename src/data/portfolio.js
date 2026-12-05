export const profile = {
  name: "Elisha Glaikha P. Lucero",
  shortName: "Elisha Lucero",
  email: "elishalucero611@gmail.com",
  phone: "+639460244349",
  formattedPhone: "+63 946 024 4349",
  location: "Basak San Nicolas, Cebu City, Philippines",
  education: "BS Information Technology",
  school: "Cebu Technological University – Main Campus",
  graduation: "July 2027",
  ojtHours: 729,
  ojtStartDate: "January 2027",
  preferredPositions: [
    "Web Development Intern",
    "Software Development Intern",
    "UI/UX Design Intern",
  ],
  github: "https://github.com/Kaelish",
  linkedin: "https://www.linkedin.com/",
};

export const skillGroups = [
  {
    title: "Frontend development",
    icon: "code",
    description: "Building responsive web interfaces and implementing frontend features.",
    skills: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
      { name: "Responsive Web Design", icon: "design" },
    ],
  },
  {
    title: "Backend & application logic",
    icon: "database",
    description: "Working with application functionality and basic database operations.",
    skills: [
      { name: "Python", icon: "python" },
      { name: "Application Logic", icon: "project" },
      { name: "SQL · Basic", icon: "database" },
      { name: "Database Operations", icon: "database" },
    ],
  },
  {
    title: "UI/UX design",
    icon: "layers",
    description: "Designing layouts and prototypes with a focus on usability.",
    skills: [
      { name: "Figma", icon: "figma" },
      { name: "Wireframing", icon: "pen" },
      { name: "Prototyping", icon: "prototype" },
      { name: "Usability Improvements", icon: "design" },
    ],
  },
  {
    title: "Tools & platforms",
    icon: "terminal",
    description: "Version control and development tools used in project work.",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Visual Studio Code", icon: "vscode" },
    ],
  },
  {
    title: "Documentation & collaboration",
    icon: "users",
    description: "Organizing project work and communicating requirements clearly.",
    skills: [
      { name: "System Requirements", icon: "documentation" },
      { name: "Project Coordination", icon: "project" },
      { name: "Technical documentation", icon: "documentation" },
      { name: "Teamwork", icon: "team" },
    ],
  },
];

export const projects = [
  {
    id: "jkl-vince",
    number: "01",
    eyebrow: "ACADEMIC PROJECT · 2026",
    title: "JKL Vince Furniture",
    subtitle: "Client Services and Inventory Management System",
    role: "Project Manager · Frontend Developer · Documentation · 2026",
    description:
      "A client services and inventory management system developed as an academic project, supporting furniture business operations and data management.",
    image: "/images/jkl-vince-screenshot.png",
    imageAlt: "JKL Vince Furniture website screenshot",
    location: "JKL Vince Furniture, Brgy. Rizal, Pinamungajan, Cebu",
    accessUrl: null,
    accessStatus: "Source available on request",
    languages: [
      "CSS",
      "PostgreSQL",
      "JavaScript",
      "HTML",
    ],
    tags: ["Frontend development", "Application functionality", "Documentation", "Team coordination"],
    contributions: [
      "Coordinated team tasks and monitored project progress.",
      "Developed website layouts and implemented system features.",
      "Participated in application functionality and data management.",
      "Prepared system requirements, workflows, and documentation.",
    ],
  },
  {
    id: "mindpulse",
    number: "02",
    eyebrow: "ACADEMIC PROJECT · NOVEMBER 2026",
    title: "MindPulse",
    subtitle: "AI-Based Emotional Stress Detection System Using Facial Analysis",
    role: "Programmer · Frontend Development · UI/UX · November 2026",
    description:
      "An AI-based emotional stress detection system using facial analysis, developed with web and mobile application interfaces.",
    image: "/images/mindpulse-screenshot.png",
    imageAlt: "MindPulse website screenshot",
    location: "Cebu Technological University – Main Campus",
    accessUrl: "https://mindpulse-web.pages.dev/",
    accessStatus: "Live system",
    languages: [
      "TypeScript",
      "CSS",
      "PostgreSQL",
      "Python",
      "JavaScript",
    ],
    tags: ["Frontend development", "UI/UX design", "Application functionality", "Teamwork"],
    contributions: [
      "Contributed to frontend development and application functionality.",
      "Designed user interface layouts, screens, and prototypes.",
      "Participated in frontend and backend programming tasks.",
      "Assisted in reviewing system functionality and improving usability.",
    ],
  },
  {
    id: "velmore",
    number: "03",
    eyebrow: "CLIENT PROJECT · 2026",
    title: "Velmore Arts & Printing Services",
    subtitle: "Order & Production Management System",
    role: "Programmer · User Accounts & Receipts · 2026",
    description:
      "An online order and production management system for a printing business, centralizing pre-orders, custom bookings, inventory, production workflow, payments, receipts, and customer communication with an AI-powered chatbot.",
    image: "/images/velmore-screenshot.png",
    imageAlt: "Velmore Arts & Printing Services website screenshot",
    location: "Velmore Arts & Printing Services, 116 V.Gullas Street, Cebu City, Philippines",
    accessUrl: null,
    accessStatus: "Source available on request",
    languages: ["Python", "Django", "PostgreSQL", "JavaScript"],
    tags: ["Backend development", "Application functionality", "Database management", "Documentation"],
    contributions: [
      "Developed the User Accounts Management module with login and authentication, role-based access control, and account profiles.",
      "Built the Receipt Generation module for completed bookings, including viewable and downloadable receipts.",
      "Implemented automatic receipt redirection for pre-orders converted into bookings.",
      "Contributed to system requirements, modules, and technical documentation.",
    ],
  },
  {
    id: "multicoop",
    number: "04",
    eyebrow: "ACADEMIC PROJECT · 2026",
    title: "MultiCoop",
    subtitle: "Member Profiling & Loan Management System",
    role: "Prototype · UI/UX · Documentation · 2026",
    description:
      "A member profiling system for a cooperative that manages fingerprint-based registration and login, loan requests, admin approvals, loan payments, and complete loan history.",
    image: "/images/multicoop-screenshot.png",
    imageAlt: "MultiCoop login page screenshot",
    location: "Cebu Technological University – Main Campus",
    accessUrl: null,
    accessStatus: "Source available on request",
    languages: ["HTML", "C#", "PLpgSQL"],
    tags: ["Prototyping", "UI/UX design", "Use case documentation", "Fingerprint authentication"],
    contributions: [
      "Designed and built the working prototype for the member profiling and loan management system.",
      "Contributed to the use case narrative and system flow documentation.",
      "Prototyped fingerprint-based registration and login screens.",
      "Mapped member, loan, and payment flows into interactive screens.",
    ],
  },
];

export const repositories = [
  {
    name: "Velmore",
    url: "https://github.com/Kaelish/Velmore",
    description:
      "A Django web application for Velmore Arts & Printing Services with PostgreSQL, user authentication, an admin dashboard, chat, and inventory management.",
    languages: ["Python", "Django", "PostgreSQL", "JavaScript"],
  },
  {
    name: "JKL",
    url: "https://github.com/Kaelish/JKL",
    description: "Project source code and files available on GitHub.",
    languages: [],
  },
  {
    name: "MultiCoop",
    url: "https://github.com/Kaelish/MultiCoop",
    description: "Project source code and files available on GitHub.",
    languages: [],
  },
  {
    name: "Printing_Services",
    url: "https://github.com/Kaelish/Printing_Services",
    description:
      "A web-based printing services management system for online print orders, file uploads, product selection, and order tracking.",
    languages: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
  },
  {
    name: "Elisha_Lucero-Portfolio",
    url: "https://github.com/Kaelish/Elisha_Lucero-Portfolio",
    description:
      "The source code for this portfolio website, built with React and Vite.",
    languages: ["React", "JavaScript", "CSS", "HTML"],
  },
];

export const socialLinks = [
  { name: "GitHub", url: profile.github },
  { name: "LinkedIn", url: profile.linkedin },
];
