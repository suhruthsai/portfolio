// ─────────────────────────────────────────────────────────────
// All your personal content lives in this one file.
// Edit it and the whole site updates. Empty strings are hidden.
// Project facts and numbers are taken from each project's GitHub README and code.
// ─────────────────────────────────────────────────────────────

import portrait from "../assets/portrait.webp";

export const profile = {
  firstName: "Suhruth",
  lastName: "Sai",
  fullName: "K. Suhruth Sai",
  initials: "KSS",
  role: "AI/ML Engineer",
  tagline: "I build multi-agent AI, digital twins and tools people can try.",
  photo: portrait, // background-removed portrait: replace src/assets/portrait.webp
  location: "Hyderabad, India",
  status: "Internships from Jan 2027 · Full-time from May 2027",

  links: {
    github: "https://github.com/suhruthsai",
    linkedin: "https://www.linkedin.com/in/kallutlasuhruthsai/",
    email: "suhruthsai1111@gmail.com",
    resume: "Suhruth_Sai_AI_ML_Engineer_Resume.pdf", // lives in public/; replace the PDF to update it
  },

  about:
    "I'm a final-year Information Technology student at MVSR Engineering College who likes problems where software meets the physical world. I turn real places and machines into live 3D digital twins, and I build AI agents that check their own work: every claim traced to a source, and no answer when the evidence is weak. Hackathons are where I do my best work: fast, with a team, against a real problem.",
};

// the three figures under the About statement
export const stats = [
  { label: "SIH 2026 · college round", value: "Top 50" },
  { label: "KLH Hackathon · 247 teams", value: "Top 37" },
  { label: "AI/ML internships", value: "2" },
];

// the three results under the hero buttons; each one jumps to its project card (by project code)
export const proof = [
  { value: "50+", label: "Students have tried my live 3D campus twin", name: "CampusSphere", code: "CS-10" },
  { value: "98%", label: "Medical search hit rate on my tests, up from 62%", name: "MARA", code: "MARA" },
  { value: "96.5%", label: "Engine faults caught in simulation, 0 false alarms", name: "GarudaTwin", code: "SIH26054" },
];

// id of a project's card in the Work section
export const projectAnchor = (code: string) => `project-${code.toLowerCase()}`;

export const services = [
  {
    title: "Multi-Agent AI",
    blurb:
      "Teams of LLM agents that search, critique, write and verify: hybrid retrieval underneath, a source behind every sentence, and a refusal when the evidence is weak.",
    tags: ["LangGraph", "LangChain", "RAG", "Hybrid search", "Tool calling", "Groq", "ChromaDB", "BM25", "FastAPI", "WebSockets"],
  },
  {
    title: "Digital Twins",
    blurb:
      "Live 3D replicas of real systems: a GPS-anchored campus that runs on the real timetable, and an aero engine whose health is diagnosed in real time.",
    tags: ["Three.js", "React Three Fiber", "React", "Zustand", "Node.js", "Socket.IO", "CAN bus", "PostgreSQL"],
  },
  {
    title: "Applied ML & NLP",
    blurb:
      "Models tested honestly, on held-out data against simple baselines with calibrated uncertainty, plus evaluation sets that show whether a search or an AI answer is any good.",
    tags: ["XGBoost", "scikit-learn", "PyTorch", "SHAP", "Conformal prediction", "RAG evaluation", "Pytest"],
  },
];

export type Project = {
  code: string;
  name: string;
  kind: string;
  summary: string;
  points: string[]; // 3–4 key points, about 150 characters each, so the card fits a laptop screen
  status: string;
  team?: string;
  link?: string;
  demo?: string; // public live demo, shown as the main button
  image?: string; // screenshot in public/shots/, 16:10 (1600×1000 WebP)
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    code: "CS-10",
    name: "CampusSphere",
    kind: "React · Three.js · FastAPI · PostgreSQL · scikit-learn · Groq",
    summary: "A live 3D twin of my college with its student services built in, tried by 50+ students.",
    points: [
      "Every building at its real GPS position, with live weather and class markers from the real timetable, on 300+ FastAPI endpoints.",
      "Mitra, a voice guide in English, Hindi and Telugu, answers from official college documents and walks you to the right office.",
      "Ask Mitra for a certificate in plain words: she checks the college records, and nothing is sent until the student confirms.",
      "A gradient-boosting model forecasts class attendance with calibrated 80% ranges to flag full rooms (simulated history).",
    ],
    status: "Live demo",
    team: "Built solo · team: M. Ritesh, V. Chanti · guide: D. Muninder",
    demo: "https://campus-sphere-tau-seven.vercel.app/",
    link: "https://github.com/suhruthsai/campusSphere",
    image: "shots/campussphere.webp",
    imageAlt: "CampusSphere live demo: 3D twin of the MVSR Engineering College campus by day, with Mitra, the AI campus guide, open for a question",
  },
  {
    code: "MARA",
    name: "Medical Research Assistant",
    kind: "LangGraph · ChromaDB · BM25 · FastAPI · Next.js",
    summary: "Six agents that answer diabetes and asthma questions from 2,000 research papers, with a source for every sentence.",
    points: [
      "A verifier removes sentences the papers don't support and matches every number to the source text.",
      "Declines to answer when the evidence is weak: it needs 3 papers, at least 1 of them a trial or systematic review.",
      "Hybrid search with medical synonyms finds a right paper in the top 8 for 98% of 87 test questions; keywords alone, 62%.",
      "34,000+ searchable passages, papers graded by study design, and 92 automated tests.",
    ],
    status: "Agentic RAG",
    link: "https://github.com/suhruthsai/mara",
    image: "shots/mara.webp",
    imageAlt: "MARA: a question box, and an example answer sentence beside the highlighted text of the systematic review that supports it",
  },
  {
    code: "SIH26054",
    name: "GarudaTwin",
    kind: "PHM · XGBoost · FastAPI · Node.js · React Three Fiber",
    summary:
      "A real-time digital twin and AI health monitor for the Rotax 915 iS engine that powers long-endurance (MALE) drones.",
    points: [
      "A physics “golden twin” predicts every sensor; a Mahalanobis detector and a 12-class XGBoost model diagnose faults from the residuals, explained with TreeSHAP.",
      "On held-out simulator flights it catches 96.5% of fault samples with zero false alarms in 15,225 healthy ones (tuned limits alone: 68.3%). Fault-naming F1 0.98.",
      "Remaining-life estimates with conformal 95% intervals, a 6-DOF autopilot, CAN telemetry, a 5-drone fleet view and exact flight replay in a 3D ground station.",
    ],
    status: "SIH 2026",
    team: "Built solo · for Team GarudaAstra (6 members)",
    link: "https://github.com/suhruthsai/GarudaTwin-Propulsion-Intelligence",
    image: "shots/garudatwin.webp",
    imageAlt: "GarudaTwin ground station: 3D model of the Rotax 915 iS engine with cylinder 3 flagged for a misfire, next to live sensor readings",
  },
  {
    code: "HEALTH",
    name: "HurtBeat",
    kind: "React 19 · TypeScript · FastAPI · Alembic · Playwright",
    summary: "A symptom tracker that turns a month of entries into one page a patient can take to their doctor.",
    points: [
      "Works offline: entries wait on the device and sync once the connection returns, without ever saving twice.",
      "Tap where it hurts on a body map. Fixed rules, not AI, prompt people to seek care for signs like chest pain.",
      "An optional AI summary for the doctor writes only the words; the app supplies every number and date.",
      "451 automated tests, including accessibility scans in a real browser, run on every push.",
    ],
    status: "Hiring task",
    team: "Directed and verified by me · coded with Claude Code",
    link: "https://github.com/suhruthsai/hurtbeat",
    image: "shots/hurtbeat.webp",
    imageAlt: "HurtBeat dashboard: symptom form with a body map, a 30-day severity chart and plain-language insights",
  },
  {
    code: "SIH26130",
    name: "AnumatiOne",
    kind: "GovTech · Next.js · TypeScript · RAG · D3.js",
    summary: "A single-window clearance and compliance system for new industries in Maharashtra.",
    points: [
      "Models all 11 state clearances as a dependency graph and runs independent approvals in parallel: about 240 days down to 78 in simulation.",
      "A 5,000-run Monte Carlo simulation forecasts delays before an entrepreneur applies; pre-checks of GSTIN, PAN and Udyam numbers stop repeated queries.",
      "A RAG assistant on Groq answers legal questions in English, Hindi or Marathi, citing the exact act and section.",
    ],
    status: "SIH 2026",
    link: "https://github.com/suhruthsai/AnumatiOne",
    image: "shots/anumatione.webp",
    imageAlt: "AnumatiOne approval journey: five-phase dependency graph of state clearances with the critical path and bottlenecks marked",
  },
];

export const timeline = [
  {
    when: "Sep 2026",
    title: "SIH 2026 — College Round Cleared",
    place: "Team GarudaAstra",
    text: "Selected in the top 50 of 150 teams in the college round for the UAV engine digital-twin problem (GarudaTwin). Also built AnumatiOne for a second SIH problem statement.",
  },
  {
    when: "May — Jun 2026",
    title: "AI/ML Intern",
    place: "Ananth Technologies Pvt Ltd, Hyderabad",
    text: "Built a Python EDA agent that reads CSV, JSON and image data and combines OCR with sentiment analysis to write insight reports automatically. Also prototyped A* robot navigation with a semantic-similarity heuristic.",
  },
  {
    when: "Mar 2026",
    title: "Top 37 of 247 Teams",
    place: "KLH Hackathon",
    text: "Ranked in the top 15% of 247 teams.",
  },
  {
    when: "2025 — Now",
    title: "Event Coordinator & Technical Head",
    place: "AIMERS, MVSR Engineering College",
    text: "Leading the IT department's technical events, including Althon 2.0, a 24-hour hackathon (Oct 2026), and PromptWars, a prompt-engineering contest.",
  },
  {
    when: "Apr — Jun 2025",
    title: "AI-ML Virtual Intern",
    place: "Google for Developers",
    text: "Built SmartHire AI, a placement-prediction model with about 85% accuracy, owning preprocessing, feature engineering and evaluation (Pandas, NumPy, scikit-learn).",
  },
  {
    when: "2023 — 2027",
    title: "B.Tech, Information Technology",
    place: "MVSR Engineering College, Hyderabad",
    text: "CGPA 8.1. Major project: CampusSphere. Certified in Oracle Agentic AI Foundations, AWS Foundations of Prompt Engineering, Anthropic AI Fluency and Claude Code 101.",
  },
  {
    when: "2021 — 2023",
    title: "Intermediate",
    place: "Narayana Junior College, Banjara Hills, Hyderabad",
    text: "Scored 872 / 1000.",
  },
  {
    when: "2012 — 2020",
    title: "Schooling · CBSE",
    place: "P. Obul Reddy Public School, Hyderabad",
    text: "Scored 80% in the CBSE board exams. Rose to the rank of Sergeant in the NCC.",
  },
];
