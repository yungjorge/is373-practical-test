// Live projects are verified against their UI, source, and deployment records.
// Internal summaries use owner-supplied facts; projects below remain teaching examples.
export const portfolio = {
  name: "Jorge Sanchez",
  role: "Business Systems Analyst + Systems Builder",
  intro:
    "I turn manual and disconnected business processes into practical systems, automations, applications, and integrations.",
  email: "sanchezrjorge0223@gmail.com",
  phone: "(973) 908-3972",
  phoneHref: "+19739083972",
  location: "Clifton, New Jersey",
  github: "",
};

export const liveProjects = [
  {
    slug: "stoic-companion",
    title: "Stoic Companion",
    category: "AI / Retrieval-augmented generation",
    summary: "Ancient wisdom. A system that shows its sources.",
    description:
      "A philosophical reflection app that connects everyday questions with Marcus Aurelius, Epictetus, and Seneca. The RAG pipeline retrieves passages from a curated corpus, checks quotations against their source text, and separates generated interpretation from evidence.",
    details:
      "Built with a FastAPI backend, PostgreSQL source records, Qdrant vector search, and a Next.js interface. The repository includes OpenAI embeddings and generation, a retrieval evaluation harness, and Docker Compose infrastructure.",
    stack: [
      "Next.js",
      "TypeScript",
      "Python / FastAPI",
      "PostgreSQL",
      "Qdrant",
      "OpenAI",
      "Docker",
    ],
    url: "https://stoic-companion-jet.vercel.app/",
    repository: "https://github.com/yungjorge/stoic-companion",
    image: "/projects/stoic-companion.jpg",
    imageAlt:
      "Stoic Companion reflection interface with suggested prompts and philosopher filters",
    previewLabel: "Public demo · reflection interface",
    note: "The live guest demo reports OpenAI embeddings and GPT-4.1-mini generation. Quotations remain linked to their source passages; generated prose is interpretation.",
    action: "Explore the demo",
  },
  {
    slug: "usa-doors-windows",
    title: "USA Doors & Windows",
    category: "Web development / Local business",
    summary: "A clearer path from browsing to a project estimate.",
    description:
      "A public website for a Clifton, New Jersey renovation and carpentry business. Service pages, a project gallery, and prominent estimate requests help homeowners understand the work and take the next step.",
    details:
      "A React site built with Vite and hosted on Vercel, bringing service information, completed-project photography, and contact paths into one responsive experience.",
    stack: ["React", "Vite", "Vercel"],
    url: "https://www.usadoorsandwindows.com/",
    repository: "",
    image: "/projects/usa-doors-windows.jpg",
    imageAlt:
      "USA Doors and Windows homepage with renovation photography and an estimate request",
    previewLabel: "Live website · homepage",
    note: "Service information, project photography, and a direct path to requesting an estimate for a North Jersey business.",
    action: "Visit the website",
  },
  {
    slug: "resumebutler",
    title: "ResumeButler",
    category: "Independent / AI application",
    summary: "A resume tailored to the opportunity.",
    description:
      "An AI-assisted resume tailoring application. Upload a resume and add a job description, review section-by-section suggestions and changes, then edit and export the result as PDF or DOCX.",
    details:
      "Built independently as solo founder and developer, with Next.js, TypeScript, Claude, Prisma, and PostgreSQL. The interface connects document handling, AI suggestions, editing, and export into a complete workflow.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Claude API",
      "Prisma",
      "PostgreSQL",
      "Vercel",
    ],
    url: "https://www.resumebutler.io/",
    repository: "",
    image: "/projects/resumebutler.jpg",
    imageAlt:
      "ResumeButler landing page introducing its resume tailoring workflow",
    previewLabel: "Live application · landing page",
    note: "Solo founder and developer, connecting document handling, AI assistance, editing, and export in one application.",
    action: "Visit ResumeButler",
  },
  {
    slug: "crt-pomodoro",
    title: "CRT Pomodoro",
    category: "Creative development / Productivity",
    summary: "A little retro character. A little more focus.",
    description:
      "A Pomodoro timer with a CRT-inspired interface, pixel mascots, and seven visual themes. Adjustable focus and break sessions, audio cues, and saved preferences make a familiar utility feel personal.",
    details:
      "A client-side Next.js and React application with TypeScript, Tailwind CSS, browser audio, and localStorage persistence. Timer phases and visual themes share one focused interaction model.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Web Audio",
      "localStorage",
    ],
    url: "https://crt-pomodoro.vercel.app/",
    repository: "https://github.com/yungjorge/crt-pomodoro",
    image: "/projects/crt-pomodoro.jpg",
    imageAlt:
      "CRT Pomodoro timer showing a 25-minute focus session in a green retro interface",
    previewLabel: "Live application · CRT theme",
    note: "Seven visual themes, adjustable sessions, and preferences that persist locally between visits.",
    action: "Try the timer",
  },
  {
    slug: "infinite-affinity-board",
    title: "Infinite Affinity Board",
    category: "Interactive tools / Visual thinking",
    summary: "Room for ideas. Space to find the patterns.",
    description:
      "An infinite canvas for organizing sticky notes into meaningful groups. Pan and zoom, select and group notes, undo changes, and move from scattered thoughts to a clearer picture.",
    details:
      "A local-first Next.js application with TypeScript and Tailwind CSS. Boards persist in the browser, with JSON import/export and shareable links that encode the board state. No account is required.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "localStorage",
      "Vercel",
    ],
    url: "https://infinite-affinity-board.vercel.app/",
    repository: "https://github.com/yungjorge/infinite-affinity-board",
    image: "/projects/infinite-affinity-board.jpg",
    imageAlt:
      "Infinite Affinity Board canvas with three example sticky notes arranged across a dotted grid",
    previewLabel: "Live application · sample board",
    note: "Preview uses demonstration notes created for this portfolio. Boards are stored locally in the visitor’s browser.",
    action: "Open the board",
  },
];

export const featuredProject = liveProjects[0];
export const projects = [
  {
    slug: "campus-compass",
    title: "Campus Compass",
    discipline: "UX research / Product design",
    image: "/styles/swiss.svg",
    imageAlt: "Swiss typographic study with black lettering and a red circle",
    summary: "Making the first week on campus a little less overwhelming.",
    problem:
      "New students need to find buildings and essential services while learning an unfamiliar campus.",
    process:
      "Start with interviews about the first-week experience. Map the most common tasks, sketch a location finder, then test the route instructions with classmates.",
    outcome:
      "This is a sample brief, not a completed study. Replace this section with your actual findings, screenshots, and measured outcomes.",
    reflection:
      "How would the experience work with limited connectivity or for someone using a screen reader?",
  },
  {
    slug: "independent-press",
    title: "Independent Press",
    discipline: "Visual identity / Front-end",
    image: "/styles/punk.svg",
    imageAlt: "DIY punk composition with cut-paper lettering",
    summary: "An expressive digital home for a student-run publication.",
    problem:
      "A campus publication wants its visual voice to stand out while keeping long articles easy to read.",
    process:
      "Define a typographic hierarchy, build a responsive article template, and compare an expressive cover with a calm reading view.",
    outcome:
      "Sample concept only. Add your own implemented pages and explain the decisions you tested.",
    reflection:
      "Where does expression help the story, and where does it get in the reader’s way?",
  },
  {
    slug: "everyday-objects",
    title: "Everyday Objects",
    discipline: "Creative coding / Design systems",
    image: "/styles/bauhaus.svg",
    imageAlt: "Bauhaus-inspired red circle, blue square, and yellow triangle",
    summary: "A small experiment in shape, rhythm, and reusable systems.",
    problem:
      "Can a limited set of geometric parts produce a flexible visual identity?",
    process:
      "Choose three shapes, two type sizes, and a restricted palette. Make a series of compositions, then turn repeated patterns into components.",
    outcome:
      "Sample exercise. Document your experiments and include the code that generates or displays them.",
    reflection: "Which constraints helped you create a more coherent system?",
  },
];

export const professionalProjects = [
  {
    slug: "freight-estimator",
    title: "Freight Estimator API",
    category: "Business logic / Integration",
    summary: "From SKU packaging to a shipping quote.",
    technology: "PHP 8.3 / MySQL / FedEx API",
    label: "Internal system",
    problem:
      "Shipping quotes need to account for SKU packaging configurations and mixed or multiple cartons.",
    system:
      "An API that calculates cartons and retrieves shipping rates using FedEx OAuth and Rates API, with US/Canada quoting, an admin tool, logging, testing, and security hardening.",
    role: "Sole developer at Peerless Umbrella. Coordinated with web development, CRM integration, and accounting.",
    status:
      "Built for internal use. Usage and performance metrics are not published.",
    evidence:
      "Company-owned work. Sanitized diagrams and written case-study material are pending review; proprietary code, pricing, and customer data are not shared.",
  },
  {
    slug: "prodtrack",
    title: "ProdTrack",
    category: "Production / Business applications",
    summary: "Connecting production activity with business data.",
    technology: "Power Apps / Power Automate / Dataverse",
    label: "Photo approval verified",
    problem:
      "Production work needs scanning, status tracking, and photo approval functionality.",
    system:
      "Power Apps Canvas functionality connected to Dataverse and Dynamics 365, with a two-flow Dataverse queue architecture.",
    role: "Built scanning, status, and photo approval functionality. Designed the queue architecture and diagnosed duplicate processing caused by trigger fan-out and non-atomic writes.",
    status:
      "Photo approval confirmed working. Daily adoption and usage metrics are not established.",
    evidence:
      "Internal work. Redacted screenshots and sanitized process diagrams are pending review.",
  },
  {
    slug: "printing-from-crm",
    title: "Printing from CRM",
    category: "Workflow / Process automation",
    summary: "Bringing production documents into the CRM workflow.",
    technology: "Dynamics 365 / Power Automate",
    label: "Deployment scope pending",
    problem: "Production document generation relied on the ERP workflow.",
    system:
      "Automation designed to generate production documents from CRM, with document generation, PDF merging, and a Business Process Flow including QA and rejection stages.",
    role: "Designed the automation and Business Process Flow; worked with document generation and PDF merging.",
    status:
      "Design and implementation work described here does not imply that unfinished portions were fully deployed.",
    evidence:
      "Internal work. Shareable artifacts and the precise deployment scope are pending confirmation.",
  },
];

export const skillGroups = [
  {
    title: "Business platforms",
    items: [
      "Power Apps / Power Fx",
      "Power Automate",
      "Dynamics 365 / Dataverse",
      "Copilot Studio",
      "Business Central",
    ],
  },
  {
    title: "Automation & integration",
    items: [
      "Event-driven approval flows",
      "SharePoint document workflows",
      "REST APIs / OAuth",
      "CRM / ERP integration",
    ],
  },
  {
    title: "Application development",
    items: [
      "C# / Azure Functions",
      "Python / PHP",
      "React / Next.js",
      "TypeScript",
    ],
  },
  {
    title: "Data & access",
    items: [
      "Dataverse data modeling",
      "Security roles / Row-level access",
      "Entra security groups",
      "MySQL",
      "Power BI / DAX",
    ],
  },
  {
    title: "Delivery & collaboration",
    items: [
      "Stakeholder requirements",
      "Solution ALM / Managed environments",
      "Jira / Git / GitHub",
      "AI-assisted development",
    ],
  },
  {
    title: "Design & systems",
    items: [
      "Responsive app layouts",
      "Adobe Creative Suite",
      "Ubuntu / Docker",
      "Technical troubleshooting",
    ],
  },
];

export const currentRole = {
  title: "Business Systems Analyst",
  organization: "Services for the Underserved (S:US)",
  period: "September 2026 — present",
  status:
    "Position Management · In development · Launch target: January 2, 2027",
  introduction:
    "I help move approval workflows from a legacy platform into the Microsoft ecosystem. My work connects Power Apps, Power Automate, Dataverse, SharePoint, and Azure: turning business requirements into applications, document workflows, and a reusable foundation for future approvals.",
  project:
    "A major focus is Position Management, an approval workflow for new and changed job positions. I contribute across notifications, supporting documents, the canvas app, and the platform that brings those pieces together.",
  contributions: [
    {
      title: "One place for notifications",
      description:
        "I built an event-driven Power Automate flow for submission, progression, return, rejection, cancellation, and completion. A shared set of templates keeps confirmations and next-approver actions consistent.",
    },
    {
      title: "Documents from request to packet",
      description:
        "I designed SharePoint folders for supporting documents and flows that generate a completion form. A C# Azure Function assembles the final PDF packet, keeping document processing within the Microsoft environment and preserving the original uploads.",
    },
    {
      title: "A foundation for the next workflow",
      description:
        "I designed Workflow Core: shared Dataverse request and approval-step models that support individual and group approvers. A common request summary supports approval and request-management views across workflows, reducing the need for hard-coded role mappings.",
    },
    {
      title: "Application delivery & access",
      description:
        "I work on reports and responsive canvas-app layouts, managed environments, and solution ALM. Current work includes Dataverse-level access controls and testing from a non-admin user's perspective as the solution moves toward launch.",
    },
  ],
};

export const earlierExperience = [
  {
    organization: "Peerless Umbrella",
    title: "Information Systems, Power Platform & CRM",
    description:
      "Built production-floor apps, order-routing tools, CRM document workflows, shipping integrations, and a Copilot Studio order-processing agent. Worked with operations and production teams to scope practical solutions, maintain CRM processes, and support a business-system migration.",
  },
  {
    organization: "Peerless Umbrella",
    title: "Graphic Designer / Customer Service Specialist",
    description:
      "Prepared and checked print-ready artwork, supported Windows and Mac users, and connected design, customer service, and production. Finding repetitive tasks and building small fixes led to my move into information systems.",
  },
  {
    organization: "Fidelity Industries",
    title: "Customer Service / IT Support",
    description:
      "Combined customer-facing work with computer setup, software maintenance, and hands-on troubleshooting. Learned to translate between the people using a system and the technical work needed to support them.",
  },
];

export const education = [
  {
    title: "B.S. Web and Information Systems",
    institution: "New Jersey Institute of Technology",
    detail: "2022 — present · In progress",
  },
  {
    title: "A.A.S. Graphic Design",
    institution: "Passaic County Community College",
    detail: "2021",
  },
];

export const certifications = [
  { title: "Microsoft Power Platform Fundamentals", detail: "PL-900 · 2026" },
  {
    title: "IT Fundamentals Certificate",
    detail: "Passaic County Community College · 2022",
  },
];
