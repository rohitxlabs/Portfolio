/* =====================================================================
   ALL CONTENT LIVES HERE. Replace the sample text below with your own.
   Every value is a placeholder: names, links, numbers and projects.
   ===================================================================== */

/** The two résumés. Each has its PDF and a picture of page 1 that the 3D monitor shows.
    Replace the files in public/ with your own (keep the paths or update them here). */
export const resumes = {
  sde: { label: "SDE", title: "Software / Full-Stack", pdf: "/resume-sde.pdf", image: "/images/resume-sde.png" },
  ml: { label: "ML", title: "AI / ML", pdf: "/resume-ml.pdf", image: "/images/resume-ml.png" },
} as const;
export type ResumeKind = keyof typeof resumes;

export const profile = {
  name: "Rohit singh",
  first: "Rohit",
  role: "Software Engineer",
  stack: ["TypeScript", "React", "Node.js", "Python", "Three.js"],
  location: "Jamshedpur, Jharkhand",
  /** IANA time zone, e.g. "Asia/Kolkata", "Europe/London", "America/New_York" */
  timezone: "UTC",
  /** Short label shown after the clock, e.g. "IST", "GMT", "EST" */
  timezoneLabel: "UTC",
  intro: "A short line about what you build and who you build it for.",
  links: {
    github: "https://github.com/rohitxlabs",
    linkedin: "https://www.linkedin.com/in/rohit-singh0405/",
    email: "rs21rohit@gmail.com",
    /** Default résumé. Both are listed in `resumes` above. */
    resume: resumes.sde.pdf,
  },
};

/** Meta tags (browser tab, search results, link previews). */
export const site = {
  url: "https://example.com",
  title: "Rohit singh · Software Engineer",
  description: "Portfolio of Rohit singh: a 3D desk you can explore.",
};

/** Signature shown in the header, loading screen and book covers. Drawn automatically from `text`. */
export const signature = {
  text: "Rohit singh",
};

/** Headings and short sentences across the page. */
export const copy = {
  status: "Open to work",
  headline: "I build things for the web.",
  work: {
    heading: "Problems I owned end to end.",
    intro: "A few builds I'm proud of.",
  },
  projects: {
    heading: "More things I've shipped.",
    moreTitle: "More on GitHub.",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I reach for.",
  contactIntro: "Everything about me is on this desk.",
  deskNote: "Open to new roles",
  deskNoteSmall: "Jamshedpur",
  photoCaption: "Jamshedpur, 2026",
  year: "2026",
};

/** Text inside the book pages. Keep it short so it fits on a page. */
export const about = {
  paragraphs: [
    "A couple of sentences about your background: what you studied, where you work and what you enjoy building.",
    "A second short paragraph: communities, side projects or what you're learning now.",
  ],
  values: [
    "Ship small, ship often.",
    "Measure before optimising.",
    "Write code the next person can read.",
    "Design for real users and real constraints.",
  ],
  /** Set to "" to hide */
  award: "",
};

/** The code that types itself on the 3D monitor. Keep values short. */
export const screenCode = {
  shipped: [
    { key: "projects", value: "12 shipped" },
    { key: "uptime", value: "99.9%" },
    { key: "latency", value: "800ms -> 120ms" },
    { key: "users", value: "1k+ active" },
  ],
};

/** 4 big numbers (shown in the book). */
export const metrics = [
  { value: "12", label: "projects shipped" },
  { value: "800ms → 120ms", label: "API response time" },
  { value: "1k+", label: "active users" },
  { value: "3", label: "internships" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

const sampleCase = (n: number): CaseStudy => ({
  id: `case-${n}`,
  tag: "Full-stack",
  title: `Case study ${n}: the headline result.`,
  summary: "One sentence on what you built and why it mattered.",
  problem: "The problem the users or the team had before.",
  approach: ["First key decision", "Second key decision", "How you measured it"],
  result: [
    { value: "−60%", label: "load time" },
    { value: "2x", label: "throughput" },
    { value: "500+", label: "users" },
  ],
  stack: ["React", "Node.js", "PostgreSQL"],
  diagram: [
    { label: "Input", kind: "in" },
    { label: "Service", kind: "aws" },
    { label: "Model", kind: "ai" },
    { label: "Database", kind: "db" },
    { label: "Output", kind: "out" },
  ],
});
export const caseStudies: CaseStudy[] = [sampleCase(1), sampleCase(2), sampleCase(3)];

/** First entry = your current/main job. The rest = other roles and education. */
export const experience = [
  {
    role: "Software Engineer",
    company: "Company Name",
    period: "2025 – Present",
    place: "Remote",
    points: ["What you built", "The impact, with a number", "The stack you used"],
  },
  {
    role: "Intern",
    company: "Another Company",
    period: "2024",
    place: "On-site",
    points: ["One line on what you did"],
  },
  {
    role: "B.Tech / B.Sc, Computer Science",
    company: "Your University",
    period: "2021 – 2025",
    place: "Your City",
    points: ["Grade or highlight"],
  },
];

/** The first project gets the large card. A project with `stats` and no `image` shows its numbers instead. */
export const projects = [
  {
    title: "Featured Project",
    tag: "Featured · Research",
    description: "Two lines on the problem, what you built and the result.",
    stack: ["Python", "PyTorch", "FastAPI"],
    repo: "https://github.com/your-username/featured-project",
    live: "",
    stats: [
      ["95%", "accuracy"],
      ["3", "datasets"],
      ["120 ms", "inference"],
      ["1", "paper"],
    ],
  },
  {
    title: "Project Two",
    tag: "Web app",
    description: "Two lines on the problem, what you built and the result.",
    stack: ["React", "Node.js", "PostgreSQL"],
    repo: "https://github.com/your-username/project-two",
    live: "https://example.com",
    image: "/images/project-1.png",
  },
  {
    title: "Project Three",
    tag: "Tooling",
    description: "Two lines on the problem, what you built and the result.",
    stack: ["TypeScript", "Vite"],
    repo: "https://github.com/your-username/project-three",
    live: "",
    image: "/images/project-2.png",
  },
  {
    title: "Project Four",
    tag: "Mobile",
    description: "Two lines on the problem, what you built and the result.",
    stack: ["React Native", "Firebase"],
    repo: "https://github.com/your-username/project-four",
    live: "",
    image: "/images/project-3.png",
  },
];

/** One look per book: the 3D book on the desk and the reader's cover share it.
    Keep the keys; change titles, subtitles and colours. */
export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Your Name", sub: "Software Engineer", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am and how I work", color: "#22396e" },
  work: { title: "Selected work", sub: "Problems I owned", color: "#8a6420" },
  projects: { title: "Projects", sub: "Things I've shipped", color: "#7a2a22" },
  journey: { title: "My journey", sub: "How I got here", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "The toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Let's build something", color: "#8f5a1e" },
};

/** The roadmap. 8 entries looks best: the first 4 and the rest fill two book pages. */
export const journey = [
  { year: "2021", title: "Started university", place: "Your University", text: "Computer Science.", tag: "Education" },
  { year: "2022", title: "First project", place: "Side project", text: "What you built and learned.", tag: "Build" },
  { year: "2023", title: "First internship", place: "Company", text: "One line on the work.", tag: "Internship" },
  { year: "2023", title: "Hackathon", place: "Event name", text: "What you made, how it placed.", tag: "Hackathon" },
  { year: "2024", title: "Second internship", place: "Company", text: "One line on the work.", tag: "Engineering" },
  { year: "2024", title: "Shipped a product", place: "example.com", text: "Users and impact.", tag: "Impact" },
  { year: "2025", title: "Graduated", place: "Your University", text: "Degree and highlight.", tag: "Education" },
  { year: "Next", title: "Your team?", place: "SDE · Full-Stack", text: "Looking for engineering roles.", tag: "Open to work" },
];

export const moreRepos = [
  { name: "Another repo", note: "One line about it" },
  { name: "This desk", note: "React, Three.js and GSAP" },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "Python", "Go", "SQL"] },
  { group: "Backend", items: ["Node.js", "FastAPI", "REST APIs", "PostgreSQL"] },
  { group: "Frontend", items: ["React", "Vite", "Tailwind CSS", "Three.js"] },
  { group: "Tools", items: ["Git", "Docker", "GitHub Actions", "Vercel"] },
];
