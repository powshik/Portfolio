export const profile = {
  firstName: "Powshik Reddy",
  lastName: "Kotamreddy",
  fullName: "Kotamreddy Powshik Reddy",
  location: "Nellore, Andhra Pradesh",
  headline: ["B.Tech CSE '27", "Python Developer", "Ex-GeeksforGeeks Campus Ambassador"],
  tagline: "Building Intelligent Software",
  taglineWords: ["Curiosity", "Creativity", "Code"],
  email: "powshik.linkedin@gmail.com",
  linkedin: "https://www.linkedin.com/in/kotamreddy-powshik-reddy-93a4b4300/",
  github: "https://github.com/",
  resumeUrl: "/resume.pdf",
};

export const about = {
  eyebrow: "Signal 01 — About",
  paragraphs: [
    "I'm a Computer Science student passionate about software engineering, AI, frontend development, and problem solving.",
    "My journey started with Java and Python through Data Structures & Algorithms.",
    "I later expanded into frontend engineering, where I enjoy transforming ideas into beautiful digital experiences.",
    "Today I'm exploring AI, Retrieval-Augmented Generation, Prompt Engineering, and intelligent systems while continuously learning modern technologies.",
  ],
  stats: [
    { label: "Focus", value: "AI + Full-Stack" },
    { label: "Based in", value: "Nellore, IN" },
    { label: "Status", value: "Open to opportunities" },
  ],
};

export const education = {
  eyebrow: "Signal 02 — Education",
  items: [
    {
      institution: "Geethanjali Institute of Science and Technology",
      degree: "Bachelor of Technology",
      field: "Computer Science and Engineering",
      period: "2023 – 2027",
    },
  ],
};

export const experience = {
  eyebrow: "Signal 03 — Experience",
  items: [
    {
      company: "GeeksforGeeks",
      role: "Campus Ambassador",
      period: "Dec 2024 – Present",
      description:
        "Representing GeeksforGeeks on campus — driving technical events, community growth, and student engagement around DSA and problem solving.",
    },
    {
      company: "Nexzera",
      role: "Product Manager",
      period: "May 2024 – June 2024",
      description:
        "Worked across product strategy and execution, translating ideas into structured, buildable requirements.",
    },
  ],
};

export type Skill = {
  name: string;
  category: "Language" | "Web" | "AI" | "Tooling" | "Core";
};

export const skills: Skill[] = [
  { name: "Python", category: "Language" },
  { name: "Java", category: "Language" },
  { name: "C", category: "Language" },
  { name: "HTML", category: "Web" },
  { name: "CSS", category: "Web" },
  { name: "JavaScript", category: "Web" },
  { name: "React", category: "Web" },
  { name: "Next.js", category: "Web" },
  { name: "TailwindCSS", category: "Web" },
  { name: "Git", category: "Tooling" },
  { name: "GitHub", category: "Tooling" },
  { name: "AI", category: "AI" },
  { name: "Prompt Engineering", category: "AI" },
  { name: "RAG", category: "AI" },
  { name: "Leadership", category: "Core" },
  { name: "Problem Solving", category: "Core" },
];

export const skillsMeta = {
  eyebrow: "Signal 04 — Skills Galaxy",
  title: "Every skill, a point of light.",
  subtitle: "Hover a node to expand it. Drag to explore the galaxy.",
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  color: "blue" | "violet" | "cyan";
};

export const projects: Project[] = [
  {
    slug: "ai-resume-analyzer",
    title: "AI Resume Analyzer",
    description:
      "An AI-powered tool that parses resumes, scores them against a target role, and suggests concrete improvements.",
    tags: ["Python", "AI", "NLP"],
    color: "blue",
  },
  {
    slug: "student-learning-platform",
    title: "Student Learning Platform",
    description:
      "A platform for students to track courses, progress, and resources in one focused, distraction-free space.",
    tags: ["React", "Next.js", "TailwindCSS"],
    color: "violet",
  },
  {
    slug: "python-automation",
    title: "Python Automation",
    description:
      "A suite of scripts that automate repetitive workflows — from file handling to scheduled data tasks.",
    tags: ["Python", "Automation"],
    color: "cyan",
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    description:
      "This site — a cinematic, scroll-driven 3D experience built to feel like a digital universe, not a resume.",
    tags: ["Next.js", "Three.js", "R3F"],
    color: "blue",
  },
  {
    slug: "rag-assistant",
    title: "RAG Assistant",
    description:
      "A retrieval-augmented assistant that grounds LLM answers in a custom knowledge base for accurate, sourced responses.",
    tags: ["RAG", "LLMs", "Python"],
    color: "violet",
  },
  {
    slug: "prompt-engineering-lab",
    title: "Prompt Engineering Lab",
    description:
      "A sandbox for testing, comparing, and refining prompt strategies across different tasks and models.",
    tags: ["Prompt Engineering", "AI"],
    color: "cyan",
  },
];

export const journey = {
  eyebrow: "Signal 05 — Journey",
  milestones: [
    { year: "2023", label: "Started B.Tech CSE", detail: "Began the Computer Science journey — first lines of Java." },
    { year: "2024", label: "Product Manager @ Nexzera", detail: "First taste of shipping product, not just code." },
    { year: "2024", label: "GfG Campus Ambassador", detail: "Started representing GeeksforGeeks on campus." },
    { year: "2025", label: "Deep dive into AI + RAG", detail: "Moved from web fundamentals into intelligent systems." },
    { year: "2027", label: "Graduation", detail: "B.Tech complete — next signal incoming." },
  ],
};

export const contact = {
  eyebrow: "Signal 06 — Contact",
  title: "Let's build something intelligent.",
  subtitle:
    "Open to opportunities, collaborations, and interesting problems. Reach out — I read everything.",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];
