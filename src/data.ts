/* =====================================================================
   YOUR CONTENT LIVES HERE. This is the only source file you need to edit.
   Everything below is SAMPLE data about a made-up person. Replace it all.
   Files to replace are listed in SETUP-GUIDE.md (public/ folder).
   ===================================================================== */

export const profile = {
  name: "Gangadhara Jithendra",
  first: "Jithendra",
  role: "CSE (AI & ML) Student",
  stack: ["Python", "C", "MySQL", "Flask", "NumPy/Pandas"],
  location: "Bhadradri Kothagudem, Telangana, India",
  /** IANA time zone, e.g. "Asia/Kolkata", "Europe/London", "America/New_York" */
  timezone: "Asia/Kolkata",
  /** Short label shown after the clock, e.g. "IST", "GMT", "EST" */
  timezoneLabel: "IST",
  intro:
    "B.Tech CSE (AI & ML) student interested in software development, AI, machine learning and data science, building practical projects and improving programming and problem-solving skills.",
  links: {
    github: "https://github.com/jithendragangadhara",
    linkedin: "https://www.linkedin.com/in/jithendra-gangadhara-413058363/",
    email: "jithendragangadhara@gmail.com",
    /** A PDF inside public/. Also replace public/images/resume-page.png */
    resume: "/resume.pdf",
  },
};

/** Meta tags (browser tab, search results, link previews). */
export const site = {
  url: "",
  title: "Gangadhara Jithendra · CSE (AI & ML) Student",
  description:
    "Portfolio of Gangadhara Jithendra, a B.Tech CSE (AI & ML) student building practical software, AI, and machine learning projects.",
};

/** Signature shown in the header, loading screen and book covers.
    It is drawn automatically from `text`. */
export const signature = {
  text: "Jithendra",
};

/** Headings and short sentences across the page. */
export const copy = {
  status: "Open to internships",
  headline: "Building practical software, AI, and ML projects.",
  work: {
    heading: "Three projects from my portfolio.",
    intro: "Problems I explored, how I built each solution, and what each system delivers.",
  },
  projects: {
    heading: "Software and AI projects I have built.",
    moreTitle: "More projects.",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I work with.",
  contactIntro:
    "Everything about me is on this desk. Drag things around, open the résumé book, copy my email, or open LinkedIn and GitHub.",
  deskNote: "Open to Internships & Entry-Level Software / AI-ML Roles",
  deskNoteSmall: "Bhadradri Kothagudem, Telangana",
  photoCaption: "Jithendra, 2026",
  year: "2026",
};

/** Text inside the book pages. Keep it short so it fits on a page. */
export const about = {
  paragraphs: [
    "B.Tech CSE (AI & ML) student at JNTUH UCE Manthani interested in software development, AI, machine learning, and data science.",
    "Completed internships with 1M1B × IBM SkillsBuild and Codec Technologies, plus AWS Cloud Practitioner Essentials, Forage AI in Action, and AWS Intro to ML. Languages: English, Telugu, Hindi.",
  ],
  values: [
    "Learn by building practical software and AI projects.",
    "Separate interface and workflow logic for clean, modular code.",
    "Apply AI and machine learning responsibly to real-world needs.",
    "Keep improving programming, database, and problem-solving skills.",
  ],
  /** Set to "" to hide */
  award: "",
};

/** The code that types itself on the 3D monitor. Keep values short. */
export const screenCode = {
  shipped: [
    { key: "projects", value: "4 built" },
    { key: "internships", value: "2" },
    { key: "cgpa", value: "7.40 / 10" },
  ],
};

/** The 4 big numbers under the hero. */
export const metrics = [
  { value: "7.40 / 10", label: "B.Tech CGPA" },
  { value: "92%", label: "Intermediate (Class XII)" },
  { value: "4", label: "AI & software projects" },
  { value: "2", label: "internships (1M1B × IBM, Codec)" },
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

export const caseStudies: CaseStudy[] = [
  {
    id: "mailguard",
    tag: "NLP · Flask",
    title: "MailGuard AI: Spam Email Classifier.",
    summary: "A Flask web app that classifies email text as spam or safe and logs prediction history.",
    problem: "Sorting spam from legitimate email text quickly and keeping track of past predictions.",
    approach: [
      "Extracted TF-IDF features from email text inside a Flask web application",
      "Classified email text as spam or safe using a Naive Bayes model",
      "Added prediction history and summary statistics with an SQLite database",
    ],
    result: [
      { value: "Spam / Safe", label: "Email classification" },
      { value: "SQLite", label: "Prediction history & stats" },
    ],
    stack: ["Python", "Flask", "Naive Bayes", "TF-IDF", "SQLite"],
    diagram: [
      { label: "Email text", kind: "in" },
      { label: "TF-IDF features", kind: "aws" },
      { label: "Naive Bayes", kind: "ai" },
      { label: "SQLite store", kind: "db" },
      { label: "Spam or safe", kind: "out" },
    ],
  },
  {
    id: "online-quiz",
    tag: "Web · MySQL",
    title: "Online Quiz System.",
    summary: "A responsive web quiz application with login, timers, and automatic scoring.",
    problem: "Running timed quizzes with user accounts and score calculation without manual checking.",
    approach: [
      "Built user authentication, timer-based quizzes, and automatic answer evaluation",
      "Used MySQL to manage user accounts, quiz questions, answers, and results",
      "Designed a responsive user interface with HTML and CSS",
    ],
    result: [
      { value: "Timed", label: "Authenticated quizzes" },
      { value: "Automatic", label: "Evaluation & scoring" },
    ],
    stack: ["Python", "MySQL", "HTML", "CSS"],
    diagram: [
      { label: "User login", kind: "in" },
      { label: "Timed quiz", kind: "aws" },
      { label: "MySQL store", kind: "db" },
      { label: "Auto evaluate", kind: "ai" },
      { label: "Score result", kind: "out" },
    ],
  },
  {
    id: "eco-sort",
    tag: "Concept · AI/ML",
    title: "Eco Sort AI (Application Concept).",
    summary: "An AI-based application concept to identify waste items and guide proper disposal.",
    problem: "People are often unsure how to segregate and dispose of waste items responsibly.",
    approach: [
      "Developed an application concept to identify waste items via Computer Vision",
      "Designed segregation and disposal guidance using Hugging Face and Flask",
      "Focused the AI-assisted user workflow on responsible waste management",
    ],
    result: [
      { value: "Concept", label: "AI-assisted workflow" },
      { value: "Guidance", label: "Segregation & disposal" },
    ],
    stack: ["Python", "AI/ML", "Computer Vision", "Hugging Face", "Flask"],
    diagram: [
      { label: "Waste item", kind: "in" },
      { label: "Computer Vision", kind: "ai" },
      { label: "Hugging Face", kind: "aws" },
      { label: "Flask workflow", kind: "db" },
      { label: "Disposal guide", kind: "out" },
    ],
  },
];

/** First entry = your current/main job. The rest = education and courses. */
export const experience = [
  {
    role: "Artificial Intelligence Intern",
    company: "Codec Technologies",
    period: "Nov – Dec 2026",
    place: "1-Month Internship",
    points: [
      "Completed a one-month Artificial Intelligence internship and industrial training program.",
      "Gained exposure to Artificial Intelligence concepts and their practical applications.",
    ],
  },
  {
    role: "AI for Sustainability Virtual Intern",
    company: "1M1B × IBM SkillsBuild",
    period: "Jul – Sep 2026",
    place: "Virtual",
    points: ["AICTE-supported internship covering AI, responsible AI, UN SDGs, Agentic AI, and RAG."],
  },
  {
    role: "B.Tech CSE (AI & ML)",
    company: "JNTUH UCE Manthani",
    period: "Expected 2028",
    place: "Manthani",
    points: ["CGPA: 7.40 / 10.0"],
  },
  {
    role: "Intermediate (Class XII), TGBIE",
    company: "Sri Chaitanya Jr. College, Khammam",
    period: "Class XII",
    place: "Khammam",
    points: ["Score: 92%"],
  },
];

/** The first project gets the large card. image: "" shows a built-in chat mock-up. */
export const projects = [
  {
    title: "MailGuard AI – Spam Email Classifier",
    tag: "Featured · NLP & Flask",
    description:
      "Built a web application that classifies email text as spam or safe using a Naive Bayes model and TF-IDF features, with prediction history and summary statistics stored in SQLite.",
    stack: ["Python", "Flask", "Naive Bayes", "TF-IDF", "SQLite"],
    repo: "",
    live: "",
    image: "",
  },
  {
    title: "Online Quiz System",
    tag: "Web · MySQL",
    description:
      "Developed a web-based quiz application with user authentication, timer-based quizzes, automatic answer evaluation and score calculation, backed by MySQL and responsive HTML/CSS.",
    stack: ["Python", "MySQL", "HTML", "CSS"],
    repo: "",
    live: "",
    image: "",
  },
];

/** One look per book: the 3D book on the desk and the reader's cover share it.
    Keep the keys; change titles, subtitles and colours. */
export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Gangadhara Jithendra", sub: "CSE (AI & ML) Student", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am and how I work", color: "#22396e" },
  work: { title: "Selected work", sub: "Projects and concepts", color: "#8a6420" },
  projects: { title: "Projects", sub: "Built to learn & apply", color: "#7a2a22" },
  journey: { title: "My journey", sub: "How I got here", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "The toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Let's connect", color: "#8f5a1e" },
};

/** The roadmap. 8 entries looks best. The first 4 and the rest fill two book pages. */
export const journey = [
  {
    year: "Earlier",
    title: "Secondary School (Class X)",
    place: "Excellent High School, Manuguru",
    text: "Completed Class X (BSE) with 85.5%.",
    tag: "Education",
  },
  {
    year: "Earlier",
    title: "Intermediate (Class XII)",
    place: "Sri Chaitanya Jr. College, Khammam",
    text: "Completed Class XII (TGBIE) with 92%.",
    tag: "Education",
  },
  {
    year: "B.Tech",
    title: "B.Tech CSE (AI & ML)",
    place: "JNTUH UCE Manthani",
    text: "Pursuing Computer Science & Engineering (AI & ML) with 7.40 / 10 CGPA.",
    tag: "Degree",
  },
  {
    year: "Jul '26",
    title: "Python & Data Science",
    place: "Infosys · Jul 2026",
    text: "Completed Introduction to Python and Introduction to Data Science.",
    tag: "Courses",
  },
  {
    year: "Jul–Sep",
    title: "AI for Sustainability Virtual Intern",
    place: "1M1B × IBM SkillsBuild · Jul–Sep 2026",
    text: "AICTE-supported internship on responsible AI, UN SDGs, Agentic AI, and RAG.",
    tag: "Internship",
  },
  {
    year: "Aug–Sep",
    title: "Cloud & AI Certifications",
    place: "Forage, HP LIFE, Microsoft, AWS · 2026",
    text: "AWS Cloud Practitioner Essentials, Forage AI in Action, and AWS Intro to ML.",
    tag: "Certifications",
  },
  {
    year: "Nov–Dec",
    title: "Artificial Intelligence Intern",
    place: "Codec Technologies · Nov–Dec 2026",
    text: "Completed a 1-month AI internship and industrial training program.",
    tag: "Internship",
  },
  {
    year: "2028",
    title: "Expected Graduation & Next",
    place: "Open to opportunities",
    text: "Expected B.Tech completion in 2028; open to internships and Software / AI-ML roles.",
    tag: "Next",
  },
];

export const moreRepos = [
  { name: "Eco Sort AI", note: "AI-based waste segregation and disposal concept (Python, Hugging Face, Flask)" },
  { name: "Movie Recommendation System", note: "Interactive recommendations from movie info and user selections (Python, Streamlit)" },
];

export const skills = [
  { group: "Programming", items: ["C", "Python"] },
  { group: "Web & Database", items: ["HTML", "CSS", "MySQL"] },
  { group: "AI/ML Libraries", items: ["NumPy", "Pandas", "SciPy", "Matplotlib"] },
  { group: "AI/ML Concepts", items: ["Machine Learning", "NLP", "Computer Vision", "Generative AI", "RAG"] },
  { group: "Tools & Cloud", items: ["Git", "GitHub", "VS Code", "AWS Cloud fundamentals"] },
];
