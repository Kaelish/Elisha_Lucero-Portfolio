export const profile = {
  name: "Elisha Glaikha P. Lucero",
  shortName: "Elisha Lucero",
  email: "elishalucero611@gmail.com",
  location: "Cebu City, Philippines",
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
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "UI/UX design",
    icon: "layers",
    skills: ["Figma", "Wireframing", "Prototyping", "Interface design"],
  },
  {
    title: "Programming & data",
    icon: "database",
    skills: ["Python · Basic", "SQL · Basic"],
  },
  {
    title: "Tools & platforms",
    icon: "terminal",
    skills: ["Git", "GitHub", "Visual Studio Code"],
  },
  {
    title: "How I work",
    icon: "users",
    skills: ["Project management", "Technical documentation", "Team collaboration"],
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
    image: "/images/jkl-vince-preview.svg",
    imageAlt: "Illustrated preview of a furniture inventory dashboard",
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
    image: "/images/mindpulse-preview.svg",
    imageAlt: "Illustrated preview of the MindPulse wellbeing dashboard",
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
