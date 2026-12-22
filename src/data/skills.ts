import { activityHours } from "@/data/activities"

export type SkillEvidence =
  | "repeated-project-use"
  | "practical-experience"
  | "project-exposure"
  | "coursework-exposure"
  | "learning-now"

export type TechnicalSkill = {
  name: string
  evidence: Exclude<SkillEvidence, "learning-now">
}

export type SkillCategory = {
  title: string
  description: string
  skills: TechnicalSkill[]
  projectExamples: { label: string; slug: string }[]
  evidenceNote?: string
}

export type SoftSkill = {
  title: string
  evidence: string
}

export type LearningArea = {
  title: string
  focus: string
}

export const evidenceGuide: {
  level: SkillEvidence
  label: string
  description: string
}[] = [
  {
    level: "repeated-project-use",
    label: "Repeated project use",
    description: "Used in more than one documented personal, academic, or team build.",
  },
  {
    level: "practical-experience",
    label: "Hands-on work exposure",
    description: "Used in freelance, customer-facing, leadership, or operational responsibilities.",
  },
  {
    level: "project-exposure",
    label: "Project exposure",
    description: "Used hands-on in at least one working project or prototype.",
  },
  {
    level: "coursework-exposure",
    label: "Coursework exposure",
    description: "Introduced and practised through guided study or academic exercises.",
  },
  {
    level: "learning-now",
    label: "Learning now",
    description: "An area I am actively studying, testing, or strengthening.",
  },
]

export const skillCategories: SkillCategory[] = [
  {
    title: "Software Engineering Foundations",
    description:
      "I start with what a user needs, compare possible designs and decide how to test whether the software meets those requirements.",
    skills: [
      { name: "Software Engineering", evidence: "coursework-exposure" },
      { name: "Data Structures & Algorithms", evidence: "coursework-exposure" },
      { name: "System Analysis & Design", evidence: "coursework-exposure" },
      { name: "ICT Project Management", evidence: "coursework-exposure" },
      { name: "Quality Assurance", evidence: "coursework-exposure" },
      { name: "Requirements & Modeling", evidence: "coursework-exposure" },
      { name: "Architecture & Design", evidence: "coursework-exposure" },
      { name: "Verification & Validation", evidence: "coursework-exposure" },
    ],
    projectExamples: [
      { label: "Cloud Storage", slug: "cloud-storage" },
      { label: "REMS", slug: "rems-full-stack-system" },
      { label: "Flower Classifier", slug: "lap-flower-classifier" },
    ],
    evidenceNote:
      "I first studied software engineering in my Computer Science degree. At PSU Phuket, I combined requirements, design and testing with coursework in project management and quality assurance.",
  },
  {
    title: "Containers & Service Integration",
    description:
      "In coursework and labs, I’ve run applications in containers and connected services through API calls and message queues.",
    skills: [
      { name: "Docker & Docker Compose", evidence: "repeated-project-use" },
      { name: "Docker Hub", evidence: "repeated-project-use" },
      { name: "Nginx", evidence: "repeated-project-use" },
      { name: "gRPC & Protocol Buffers", evidence: "repeated-project-use" },
      { name: "RabbitMQ", evidence: "project-exposure" },
      { name: "Redis", evidence: "project-exposure" },
      { name: "WebSockets", evidence: "coursework-exposure" },
    ],
    projectExamples: [
      { label: "Simple Shop", slug: "simple-shop" },
      { label: "Temperature Notifications", slug: "temperature-notifications" },
      { label: "Redis Visit Counter", slug: "redis-visit-counter" },
    ],
  },
  {
    title: "Testing & Recovery",
    description:
      "I’ve written browser and API tests for web applications and practised checking that data and permissions survive a restore.",
    skills: [
      { name: "Playwright", evidence: "repeated-project-use" },
      { name: "Supertest", evidence: "project-exposure" },
      { name: "GitHub Actions", evidence: "project-exposure" },
      { name: "Backup & Restore Testing", evidence: "project-exposure" },
      { name: "Unit, Integration & System Testing", evidence: "project-exposure" },
    ],
    projectExamples: [
      { label: "Cloud Storage", slug: "cloud-storage" },
      { label: "Simple Shop", slug: "simple-shop" },
    ],
  },
  {
    title: "Web Interfaces",
    description:
      "Tools and practices I have used to build responsive interfaces across personal, coursework, and team projects.",
    skills: [
      { name: "React", evidence: "repeated-project-use" },
      { name: "Next.js", evidence: "repeated-project-use" },
      { name: "TypeScript", evidence: "repeated-project-use" },
      { name: "JavaScript", evidence: "repeated-project-use" },
      { name: "Tailwind CSS", evidence: "repeated-project-use" },
      { name: "HTML", evidence: "repeated-project-use" },
      { name: "CSS", evidence: "repeated-project-use" },
      { name: "shadcn/ui", evidence: "project-exposure" },
      { name: "Responsive UI", evidence: "repeated-project-use" },
    ],
    projectExamples: [
      { label: "Portfolio", slug: "portfolio-website" },
      { label: "REMS", slug: "rems-full-stack-system" },
      { label: "Noodle Town", slug: "noodle-town" },
    ],
  },
  {
    title: "APIs & Backend",
    description:
      "Backend tools I have explored while connecting interfaces, application logic, authentication, and data.",
    skills: [
      { name: "Node.js", evidence: "repeated-project-use" },
      { name: "REST APIs", evidence: "repeated-project-use" },
      { name: "API Integration", evidence: "repeated-project-use" },
      { name: "Express.js", evidence: "repeated-project-use" },
      { name: "NestJS", evidence: "repeated-project-use" },
      { name: "FastAPI", evidence: "repeated-project-use" },
      { name: "Keycloak & OpenID Connect", evidence: "project-exposure" },
      { name: "Flask", evidence: "project-exposure" },
      { name: "Authentication Flows", evidence: "repeated-project-use" },
    ],
    projectExamples: [
      { label: "REMS", slug: "rems-full-stack-system" },
      { label: "Cloud Storage", slug: "cloud-storage" },
      { label: "Cupidy", slug: "cupidy" },
      { label: "Portfolio Builder", slug: "lap-portfolio-builder-platform" },
    ],
  },
  {
    title: "Data & Web Systems",
    description:
      "Database and server-rendered web experience from CRUD, POS, management, and collaborative application projects.",
    skills: [
      { name: "SQL", evidence: "repeated-project-use" },
      { name: "MySQL", evidence: "repeated-project-use" },
      { name: "PHP", evidence: "repeated-project-use" },
      { name: "CRUD Workflows", evidence: "repeated-project-use" },
      { name: "PostgreSQL", evidence: "repeated-project-use" },
      { name: "MongoDB & Mongoose", evidence: "repeated-project-use" },
      { name: "Laravel", evidence: "project-exposure" },
      { name: "Database Modelling", evidence: "coursework-exposure" },
    ],
    projectExamples: [
      { label: "Simple Shop", slug: "simple-shop" },
      { label: "Inventory System", slug: "inventory-management-system" },
      { label: "Mini Cafe POS", slug: "mini-cafe-pos-system" },
      { label: "Cupidy", slug: "cupidy" },
    ],
  },
  {
    title: "AI & Data Projects",
    description:
      "Hands-on academic and group-project exposure to preparing data, training models, evaluating results, and building small demos.",
    skills: [
      { name: "Python", evidence: "repeated-project-use" },
      { name: "Jupyter Notebook", evidence: "project-exposure" },
      { name: "pandas", evidence: "project-exposure" },
      { name: "scikit-learn", evidence: "project-exposure" },
      { name: "TensorFlow", evidence: "project-exposure" },
      { name: "Keras", evidence: "project-exposure" },
      { name: "Streamlit", evidence: "project-exposure" },
      { name: "Model Training & Evaluation", evidence: "project-exposure" },
      { name: "Statistics & Probability", evidence: "coursework-exposure" },
      { name: "Linear Algebra", evidence: "coursework-exposure" },
    ],
    projectExamples: [
      { label: "Flower Classifier", slug: "lap-flower-classifier" },
      { label: "Movie Recommendation", slug: "movie-recommendation-system" },
    ],
  },
  {
    title: "IoT & Digital Engineering",
    description:
      "Early project and coursework experience connecting code, simulation, prototypes, and engineering-system concepts.",
    skills: [
      { name: "C++", evidence: "project-exposure" },
      { name: "PlatformIO", evidence: "project-exposure" },
      { name: "Wokwi", evidence: "project-exposure" },
      { name: "IoT Simulation", evidence: "project-exposure" },
      { name: "Systems Thinking", evidence: "coursework-exposure" },
      { name: "Prototyping", evidence: "coursework-exposure" },
      { name: "Engineering Design", evidence: "coursework-exposure" },
    ],
    projectExamples: [{ label: "Smart HVAC", slug: "iot-project" }, { label: "Temperature Notifications", slug: "temperature-notifications" }],
  },
  {
    title: "Systems, Networks & Security Foundations",
    description:
      "Completed Computer Science coursework and further Digital Engineering study in systems, networking, and security.",
    skills: [
      { name: "Networking Fundamentals", evidence: "coursework-exposure" },
      { name: "Advanced Networking Coursework", evidence: "coursework-exposure" },
      { name: "System Administration Fundamentals", evidence: "coursework-exposure" },
      { name: "Data Communications", evidence: "coursework-exposure" },
      { name: "Network & Security Concepts", evidence: "coursework-exposure" },
      { name: "Cybersecurity Fundamentals", evidence: "coursework-exposure" },
      { name: "Cryptography Fundamentals", evidence: "coursework-exposure" },
      { name: "Computer Architecture & OS", evidence: "coursework-exposure" },
    ],
    projectExamples: [],
    evidenceNote:
      "My coursework at the Myanmar Institute of Theology included System Administration, Operating Systems, Introduction to Networking, Advanced Networking, and ICT Security. PSU adds further networking, security, and cryptography study.",
  },
  {
    title: "PC Hardware, Equipment Resale & Customer Support",
    description:
      "Practical experience from building and troubleshooting gaming PCs, independently reselling computer and camera equipment, and supporting customers and family-business operations.",
    skills: [
      { name: "Component Selection", evidence: "practical-experience" },
      { name: "Compatibility Planning", evidence: "practical-experience" },
      { name: "Custom PC Assembly", evidence: "practical-experience" },
      { name: "Hardware Diagnostics", evidence: "practical-experience" },
      { name: "Troubleshooting", evidence: "practical-experience" },
      { name: "Parts Sourcing & Resale", evidence: "practical-experience" },
      { name: "Camera & Lens Resale", evidence: "practical-experience" },
      { name: "Customer Needs Assessment", evidence: "practical-experience" },
      { name: "Basic After-Sales Support", evidence: "practical-experience" },
    ],
    projectExamples: [],
    evidenceNote:
      "Evidence comes from independent PC building and PC/camera equipment resale alongside separate family-business responsibilities from 2022 to 2024.",
  },
  {
    title: "Java & Application Foundations",
    description:
      "Java experience developed through backend, desktop GUI, and small game projects focused on programming fundamentals.",
    skills: [
      { name: "Java", evidence: "repeated-project-use" },
      { name: "Object-Oriented Programming", evidence: "repeated-project-use" },
      { name: "GUI & Event Handling", evidence: "repeated-project-use" },
      { name: "Spring Boot", evidence: "project-exposure" },
      { name: "Game Logic", evidence: "project-exposure" },
    ],
    projectExamples: [
      { label: "Hotel Administration", slug: "hotel-administration-system" },
      { label: "Hotel Booking GUI", slug: "java-gui-project" },
      { label: "Flappy Bird", slug: "java-flappy-bird" },
    ],
  },
  {
    title: "Development Tools & AI-Assisted / Agentic Workflow",
    description:
      "Tools and review habits I use for version control, local development, API testing, deployment, and responsible AI-assisted or agentic implementation.",
    skills: [
      { name: "Git", evidence: "repeated-project-use" },
      { name: "GitHub", evidence: "repeated-project-use" },
      { name: "npm", evidence: "repeated-project-use" },
      { name: "Vercel", evidence: "project-exposure" },
      { name: "Postman", evidence: "project-exposure" },
      { name: "AI-Assisted & Agentic Development", evidence: "project-exposure" },
      { name: "Self-review & Automated Validation", evidence: "project-exposure" },
    ],
    projectExamples: [
      { label: "Portfolio", slug: "portfolio-website" },
      { label: "REMS", slug: "rems-full-stack-system" },
      { label: "Portfolio Builder", slug: "lap-portfolio-builder-platform" },
    ],
    evidenceNote:
      "I use coding agents to help plan, implement and debug changes. I review the code and check the result with automated tests and a visual walkthrough.",
  },
]

export const softSkills: SoftSkill[] = [
  {
    title: "Leadership & group facilitation",
    evidence:
      `Developed as president of the PSU Phuket International Student Club and through ${activityHours.recorded} recorded university activity hours. The AUS 2026 credential also records group facilitation and leadership learning.`,
  },
  {
    title: "Cross-cultural collaboration",
    evidence:
      "In Living in a Diverse Society, I studied how different backgrounds shape people’s perspectives. I’ve practised listening to those perspectives in teams at AUS 2026, the Tokyo design workshop and two data visualization exchanges.",
  },
  {
    title: "Communication & public speaking",
    evidence:
      "Seminar presentations and English coursework gave me practice explaining ideas in writing and responding to questions in English. I also serve on the AUS Fellows Society’s Media & Communication committee and spoke on the Youth & Mental Health podcast.",
  },
  {
    title: "Practical problem-solving & customer awareness",
    evidence:
      "Applied while diagnosing PC hardware, balancing budgets and compatibility, debugging software, and responding to changing customer needs.",
  },
  {
    title: "Teamwork & constructive feedback",
    evidence:
      "Practised in team software projects, academic research, international workshops, club coordination, and event teams where listening and incorporating feedback improved the outcome.",
  },
  {
    title: "Organization, ownership & follow-through",
    evidence:
      `Developed by balancing two degrees, project deadlines, ${activityHours.recorded} recorded activity hours, customer commitments, and responsibilities that required clear next steps and reliable completion.`,
  },
  {
    title: "Adaptability & self-directed learning",
    evidence:
      "Strengthened by moving between web, data, Java, security, hardware, and IoT work, and by learning new tools or workflows when each project required them.",
  },
  {
    title: "Social awareness & ethical perspective",
    evidence:
      "Computer ethics and sustainability at PSU built on my earlier study of human rights, counselling and wellbeing. I’ve also explored creative ways to communicate through Art Creation Using Touch Typing and video editing for One Billion Rising.",
  },
]

export const learningAreas: LearningArea[] = [
  {
    title: "Problem understanding & software design",
    focus: "Improving how I clarify needs, define scope, model system behaviour, divide responsibilities, and explain technical trade-offs before implementation.",
  },
  {
    title: "Maintainable full-stack systems",
    focus: "Strengthening how interfaces, APIs, authentication, data models, deployment, and documentation fit together across an end-to-end application.",
  },
  {
    title: "Testing, debugging & software quality",
    focus: "Choosing what to test, finding the cause of failures and documenting bugs so teammates can reproduce them.",
  },
  {
    title: "Delivery, deployment & observability",
    focus: "Learning how to release software, monitor it and restore service when something goes wrong.",
  },
  {
    title: "Responsible AI-assisted & agentic development",
    focus: "Using AI coding tools and agents to support exploration and iteration while keeping human judgement, self-review, automated checks, and final responsibility central.",
  },
  {
    title: "Collaborative engineering practice",
    focus: "Improving task breakdown, version-control discipline, feedback, documentation, technical communication, and reliable follow-through in team settings.",
  },
  {
    title: "Digital Engineering breadth",
    focus: "Continuing to connect software with networks, security, hardware diagnostics, IoT, and hardware–software integration without presenting those areas as specialist expertise.",
  },
]
