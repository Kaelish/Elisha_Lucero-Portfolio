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
  // Replace these platform homepages with your personal profile URLs.
  github: "https://github.com/",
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
      { name: "CSS", percentage: "33.9%" },
      { name: "PHP", percentage: "23%" },
      { name: "SCSS", percentage: "17.9%" },
      { name: "JavaScript", percentage: "15.6%" },
      { name: "HTML", percentage: "9.6%" },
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
      { name: "TypeScript", percentage: "76%" },
      { name: "CSS", percentage: "14%" },
      { name: "PLpgSQL", percentage: "7.1%" },
      { name: "Python", percentage: "2.1%" },
      { name: "JavaScript", percentage: "0.5%" },
      { name: "PowerShell", percentage: "0.2%" },
      { name: "Other", percentage: "0.1%" },
    ],
    tags: ["Frontend development", "UI/UX design", "Application functionality", "Teamwork"],
    contributions: [
      "Contributed to frontend development and application functionality.",
      "Designed user interface layouts, screens, and prototypes.",
      "Participated in frontend and backend programming tasks.",
      "Assisted in reviewing system functionality and improving usability.",
    ],
  },
];

export const socialLinks = [
  { name: "GitHub", url: profile.github },
  { name: "LinkedIn", url: profile.linkedin },
];
