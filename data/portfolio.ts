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

export const learning = {
  c: {
    title: "C programming",
    status: "Currently practicing",
    description: "I’m working through small programs to understand control flow and break problems into smaller steps. These are topics on my learning path.",
    topics: ["Structures", "Pointers", "Arrays", "Functions", "File handling"],
  },
  python: {
    title: "Python",
    status: "Learning next",
    description: "My next step is to get comfortable with Python syntax and use it to write small scripts.",
  },
  future: {
    title: "AI & Machine Learning",
    status: "Future career direction",
    description: "I want to explore the foundations of AI and machine learning, then apply what I learn in a small experiment.",
  },
};

export const projects: Project[] = [
  { title: "C programming project", description: "A space for a C project, its source code, and a walkthrough.", tags: ["C", "Fundamentals"], theme: "blue" },
  { title: "Python project", description: "A space for a Python project that explores scripting or automation.", tags: ["Python", "Scripting"], theme: "violet" },
  { title: "AI & ML project", description: "A space for an introductory AI or machine learning experiment.", tags: ["AI", "Machine Learning"], theme: "teal" },
];
