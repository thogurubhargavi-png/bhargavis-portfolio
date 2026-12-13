import blinkitShot from "@/assets/blinkit-sales-dashboard.jpg.asset.json";
import careerHubShot from "@/assets/student-career-hub.jpg.asset.json";

export const profile = {
  name: "Thoguru Bhargavi",
  headline: "Aspiring Software Developer | Data Analytics Enthusiast",
  intro:
    "Passionate about programming, problem-solving and technology. I enjoy building practical projects, exploring new technologies and continuously improving my technical and analytical skills.",
  about:
    "I am a motivated and dedicated technology enthusiast with an interest in Software Development and Data Analytics. I have knowledge of Java, Python, SQL and database concepts, along with experience working on practical projects. I enjoy learning new technologies, solving problems and transforming ideas into useful solutions.",
  email: "thogurubhargavi@gmail.com",
  github: "https://github.com/thogurubhargavi-png",
  linkedin: "https://linkedin.com/in/bhargavi-thoguru-797151376",
  // Set to the resume PDF's URL to turn on the Download Resume button.
  resumeUrl: null as string | null,
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const interests = [
  "Software Development",
  "Programming and Problem Solving",
  "Data Analytics",
  "Database Management",
  "Continuous Learning",
] as const;

export const skillGroups = [
  { title: "Programming Languages", icon: "code", items: ["Java", "Python", "SQL"] },
  { title: "Core Concepts", icon: "concepts", items: ["Basics of Data Structures", "DBMS"] },
  {
    title: "Tools and Technologies",
    icon: "tools",
    items: [
      "MySQL Workbench",
      "Microsoft Excel",
      "Power BI",
      "MATLAB",
      "Git",
      "GitHub",
      "VS Code",
      "NI LabVIEW",
      "QNX (RTOS)",
    ],
  },
  {
    title: "Soft Skills",
    icon: "people",
    items: ["Good Communication", "Problem Solving", "Teamwork"],
  },
] as const;

export type Project = {
  title: string;
  description: string;
  tags: string[];
  features?: string[];
  visual: "screenshot" | "routes" | "analytics";
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  // Overrides the default "GitHub" button label.
  githubLabel?: string;
  comingSoon?: boolean;
};

export const projects: Project[] = [
  {
    title: "Student Career Hub",
    description:
      "Developed a responsive career-preparation website with coding practice, aptitude, roadmaps, skill tracking and resume-building features.",
    tags: ["Responsive Web", "Coding Practice", "Roadmaps", "Skill Tracking"],
    visual: "screenshot",
    image: careerHubShot.url,
    liveUrl: "https://thogurubhargavi-png.github.io/Student-Career-Hub/",
    githubUrl: "https://github.com/thogurubhargavi-png/Student-Career-Hub",
  },
  {
    title: "Quantum-Inspired Intelligent Traffic Route Optimization",
    description:
      "Developed a web-based traffic route optimization system using Quantum Particle Swarm Optimization (QPSO) based on traffic, travel time and distance.",
    tags: ["QPSO", "Optimization", "Web-based"],
    features: [
      "Route comparison",
      "Before-vs-after optimization visualization",
      "Traffic-based route optimization",
    ],
    visual: "routes",
  },
  {
    title: "Blinkit Sales Analysis Dashboard",
    description:
      "Developed an interactive sales analysis dashboard using Microsoft Power BI to analyze Blinkit's sales performance, outlet performance, item categories, customer ratings, and sales trends.",
    tags: ["Microsoft Power BI", "Power Query", "DAX", "Data Visualization"],
    visual: "screenshot",
    image: blinkitShot.url,
    githubUrl: "https://github.com/thogurubhargavi-png/Blinkit-Sales-Analysis-PowerBI",
    githubLabel: "View on GitHub",
  },
  {
    title: "Power BI Data Analytics Project",
    description: "An upcoming data analytics project built with Power BI. Details will be added here once it is ready.",
    tags: ["Power BI", "Data Analytics"],
    visual: "analytics",
    comingSoon: true,
  },
];

export const experience = [
  {
    title: "AICTE | IBM SkillsBuild Big Data & Business Management Internship",
    org: "BharatCares",
    meta: "June 2026",
    description:
      "Gained practical exposure to Big Data concepts, data-driven business practices and business management fundamentals through IBM SkillsBuild.",
  },
];

export const education = [
  { title: "Vishnu Institute of Technology", org: "Bachelor of Technology", meta: "CGPA: 9.32" },
  { title: "Narayana Junior College", org: "Intermediate", meta: "Percentage: 96.1%" },
  { title: "Mana Sasi High School", org: "SSC", meta: "Percentage: 93.5%" },
];

// Add `url` (a certificate link) or `image` (a certificate picture) to any entry to show it on the card.
export const certifications: { title: string; url?: string; image?: string }[] = [
  { title: "Java Programming" },
  { title: "Deloitte Data Analytics" },
  { title: "Oracle Dev Gym – Database for Developers" },
  { title: "Simulink Onramp – MATLAB" },
  { title: "IBM SkillsBuild Big Data & Business Management" },
];

export const achievements = [
  "Participated in technical projects and collaborative hackathon activities.",
  "Continuously developed problem-solving and technical skills through coding practice, certifications and project development.",
];
