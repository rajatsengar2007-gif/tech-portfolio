type Project = {
  title: string;
  description: string;
  tags: string[];
  theme: "blue" | "violet" | "teal";
  githubUrl?: string;
  screenshot?: { src: string; alt: string };
};

export const portfolio = {
  name: "Rajat Sengar",
  initials: "RS",
  role: "BTech Student",
  description: "BTech student learning C programming and exploring software development, Python, and AI/ML.",
  introduction: "I’m a BTech student building a foundation in software development and exploring what’s possible with AI and machine learning.",
  about: "I’m learning C to understand how programs work from the ground up. I’m also exploring Python and the fundamentals of artificial intelligence and machine learning.",
  goal: "My goal is to turn what I learn into practical projects and grow as a software developer.",
  github: "https://github.com/rajatsengar2007-gif",
  email: "rajatsengar2007@gmail.com",
  linkedin: "https://www.linkedin.com/in/rajat-sengar-878b78415",
  siteUrl: "",
  resumePath: "/resume-placeholder.pdf",
  resumeIsPlaceholder: true,
  education: {
    degree: "Bachelor of Technology (BTech)",
    academicYear: "First year",
    institution: "IILM University, Greater Noida",
    admissionYear: 2026,
    expectedGraduationYear: 2030,
    description: "I’m pursuing a BTech while developing my programming and problem-solving skills."
  },
};

export const skills = [
  { title: "Practicing now", items: [
    { name: "C Programming", detail: "Syntax, control flow, and functions" },
    { name: "Programming Fundamentals", detail: "Breaking problems into smaller steps" },
  ] },
  { title: "Exploring next", items: [
    { name: "Python", detail: "Language basics and scripting" },
    { name: "Artificial Intelligence & Machine Learning", detail: "Introductory concepts and applications" },
  ] },
];

export const projects: Project[] = [
  { title: "C programming project", description: "A space for a C project, its source code, and a walkthrough.", tags: ["C", "Fundamentals"], theme: "blue" },
  { title: "Python project", description: "A space for a Python project that explores scripting or automation.", tags: ["Python", "Scripting"], theme: "violet" },
  { title: "AI & ML project", description: "A space for an introductory AI or machine learning experiment.", tags: ["AI", "Machine Learning"], theme: "teal" },
];

export const journey = [
  { title: "Build a foundation in C", status: "Practicing", description: "Work through small programs to get comfortable with core programming concepts." },
  { title: "Explore Python", status: "Exploring", description: "Get familiar with Python syntax and how it can be used to write scripts." },
  { title: "Study the basics of AI and ML", status: "Exploring", description: "Learn foundational concepts before applying them to a small experiment." },
];
