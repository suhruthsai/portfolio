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
  tagline: "I build digital twins and multi-agent AI systems.",
  photo: portrait, // background-removed portrait: replace src/assets/portrait.webp
  location: "Hyderabad, India",
  status: "Open to AI/ML internships & 2027 roles",

  links: {
    github: "https://github.com/suhruthsai",
    linkedin: "https://www.linkedin.com/in/kallutlasuhruthsai/",
    email: "suhruthsai1111@gmail.com",
    resume: "Suhruth_Sai_AI_ML_Engineer_Resume.pdf", // lives in public/; replace the PDF to update it
  },

  about:
    "I'm an Information Technology student at MVSR Engineering College who likes problems where software meets the physical world. I turn real places and machines into live 3D digital twins, and I build teams of AI agents that search, reason, critique and write together. Hackathons are where I do my best work: fast, with a team, against a real problem.",
};

// the three figures under the About statement
export const stats = [
  { label: "SIH 2026 · college round", value: "Top 50" },
  { label: "KLH Hackathon · 247 teams", value: "Top 37" },
  { label: "AI/ML internships", value: "2" },
];

// the three results under the hero buttons; each one jumps to its project card (by project code)
export const proof = [
  { value: "96.5%", label: "Faults caught in tests, with 0 false alarms", name: "GarudaTwin", code: "SIH26054" },
  { value: "3D", label: "Live digital twin of my college campus", name: "CampusSphere", code: "CS-10" },
  { value: "6", label: "AI agents that search, critique and write", name: "MARA", code: "MARA" },
];

// id of a project's card in the Work section
export const projectAnchor = (code: string) => `project-${code.toLowerCase()}`;

export const services = [
  {
    title: "Multi-Agent AI",
    blurb:
      "Pipelines of specialised LLM agents that plan, search, critique and write, with confidence-gated loops, retrieval and knowledge graphs underneath.",
    tags: ["LangGraph", "LangChain", "RAG", "Groq · Llama 3.3", "ChromaDB", "BM25", "NetworkX", "FastAPI", "WebSockets"],
  },
  {
    title: "Digital Twins",
    blurb:
      "Live 3D replicas of real systems: a GPS-anchored campus that runs on the real timetable, and an aero engine whose health is diagnosed in real time.",
    tags: ["Three.js", "React Three Fiber", "React", "Zustand", "Node.js", "Socket.IO", "CAN bus", "SQLAlchemy"],
  },
  {
    title: "Applied ML & NLP",
    blurb:
      "Models tested honestly, on held-out data against simple baselines with calibrated uncertainty, plus OCR and NLP that turn messy documents into structured data.",
    tags: ["XGBoost", "scikit-learn", "PyTorch", "SHAP", "Conformal prediction", "Tesseract OCR", "Streamlit"],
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
  image?: string; // screenshot in public/shots/, 16:10 (1600×1000 WebP)
  imageAlt?: string;
};

export const projects: Project[] = [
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
    code: "CS-10",
    name: "CampusSphere",
    kind: "React · Three.js · FastAPI · scikit-learn · Groq",
    summary: "A 3D digital twin of MVSR Engineering College with the college's student services built into it.",
    points: [
      "Every building at its real GPS position, with live weather and class markers driven by the real timetable (468 classes a week).",
      "Certificate requests move desk to desk through real approval chains on the 3D map and end in a QR-verifiable PDF.",
      "Mitra, a talking 3D guide, answers in English, Hindi or Telugu and walks you to the right office along the real paths.",
      "A scikit-learn model forecasts next week's room use with calibrated 80% ranges, tested against non-ML baselines.",
    ],
    status: "Major project",
    team: "Built solo · team: M. Ritesh, V. Chanti · guide: D. Muninder",
    link: "https://github.com/suhruthsai/campusSphere",
    image: "shots/campussphere.webp",
    imageAlt: "CampusSphere: night-time 3D twin of the MVSR Engineering College campus with lit walkways and buildings",
  },
  {
    code: "MARA",
    name: "Multi-Agent Research Assistant",
    kind: "LangGraph · Groq Llama 3.3 · FastAPI · Next.js",
    summary: "Six AI agents that plan, search, critique and write a literature review, then suggest new hypotheses.",
    points: [
      "A LangGraph pipeline (planner → search → critic → synthesis → writer → hypothesis) that goes back to search when confidence is below 0.75.",
      "Searches Semantic Scholar, arXiv, OpenAlex and CrossRef in parallel, removes duplicates and ranks the results with BM25.",
      "Upload PDFs for per-paper analysis and cross-paper comparison, explore a knowledge graph of papers and topics, and watch the agents work live over WebSockets.",
    ],
    status: "Agentic AI",
    link: "https://github.com/suhruthsai/multi-agent-research-assistant",
    image: "shots/mara.webp",
    imageAlt: "MARA start page: research search box with its hybrid retrieval, six agents, full-text PDFs and knowledge graph features",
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
  {
    code: "DEET",
    name: "DEET Smart Registration",
    kind: "OCR · NLP · Python · Streamlit",
    summary: "An AI résumé parser for Telangana's Digital Employment Exchange (DEET).",
    points: [
      "Reads PDF and image résumés with Tesseract OCR, then extracts contact details, skills, education and experience with pattern-based NLP rules.",
      "Flags suspicious entries such as invalid phone numbers or emails, and scores résumé completeness from 0 to 100.",
      "Editable preview, optional voice input and a JSON payload in the DEET API format. Its built-in test extracts 94% of fields correctly (47 of 50).",
    ],
    status: "Hackathon",
    link: "https://github.com/suhruthsai/hackathon",
    image: "shots/deet.webp",
    imageAlt: "DEET Smart Registration accuracy evaluation: 94% overall field accuracy, 47 of 50 fields correct",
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
    text: "CGPA 7.5. Major project: CampusSphere. Certified in Oracle Agentic AI Foundations, AWS Foundations of Prompt Engineering, Anthropic AI Fluency and Claude Code 101.",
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
