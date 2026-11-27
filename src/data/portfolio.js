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
  // Replace these platform homepages with your personal profile URLs.
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
};

export const skillGroups = [
  {
    title: "Frontend development",
    icon: "code",
    description: "Building clear, responsive interfaces with the tools I use.",
    skills: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
    ],
  },
  {
    title: "UI/UX design",
    icon: "layers",
    description: "Exploring ideas through layouts and interactive prototypes.",
    skills: [
      { name: "Figma", icon: "figma" },
      { name: "Wireframing", icon: "pen" },
      { name: "Prototyping", icon: "prototype" },
      { name: "Interface design", icon: "design" },
    ],
  },
  {
    title: "Programming & data",
    icon: "database",
    description: "Basic Python and SQL knowledge from academic work.",
    skills: [
      { name: "Python · Basic", icon: "python" },
      { name: "SQL · Basic", icon: "database" },
    ],
  },
  {
    title: "Tools & platforms",
    icon: "terminal",
    description: "Version control and the tools I use to build and collaborate.",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Visual Studio Code", icon: "vscode" },
    ],
  },
  {
    title: "How I work",
    icon: "users",
    description: "Keeping project work clear, considered, and collaborative.",
    skills: [
      { name: "Project management", icon: "project" },
      { name: "Technical documentation", icon: "documentation" },
      { name: "Team collaboration", icon: "team" },
    ],
  },
];

export const projects = [
  {
    id: "jkl-vince",
    number: "01",
    eyebrow: "OPERATIONS · WEB APPLICATION",
    title: "JKL Vince Furniture",
    subtitle: "Client Services & Inventory Management System",
    role: "Project Manager · Frontend Developer · Documentation",
    description:
      "A web-based system designed to bring furniture business operations together—from customer services and appointments to projects, materials, and inventory.",
    image: "/images/jkl-vince-screenshot.png",
    imageAlt: "JKL Vince Furniture website screenshot",
    location: "JKL Vince Furniture, Brgy. Rizal, Pinamungajan, Cebu",
    accessUrl: null,
    accessStatus: "Access pending · system still in progress",
    tags: ["React", "JavaScript", "UI design", "Project management"],
    contributions: [
      "Led and coordinated the development team and project progress.",
      "Contributed to frontend development and refined user interfaces.",
      "Prepared project documentation, system requirements, and workflows.",
      "Coordinated team tasks and took part in system planning.",
    ],
  },
  {
    id: "mindpulse",
    number: "02",
    eyebrow: "WELLBEING · AI-ASSISTED CONCEPT",
    title: "MindPulse",
    subtitle: "Emotional Stress Detection Through Facial Analysis",
    role: "Hacker / Programmer · Frontend Development · UI/UX Design",
    description:
      "An AI-based system concept for detecting emotional stress through facial analysis, with companion web and mobile application interfaces.",
    image: "/images/mindpulse-screenshot.png",
    imageAlt: "MindPulse website screenshot",
    location: "Cebu Technological University – Main Campus",
    accessUrl: "https://mindpulse-web.pages.dev/",
    accessStatus: "Live system",
    tags: ["Frontend", "Prototyping", "Interface design", "Team collaboration"],
    contributions: [
      "Participated in programming and system development.",
      "Built web page layouts and contributed frontend features.",
      "Designed application screens and created interface prototypes.",
      "Worked with teammates to improve usability and refine the experience.",
    ],
  },
];

export const socialLinks = [
  { name: "GitHub", url: profile.github },
  { name: "LinkedIn", url: profile.linkedin },
];
