export const marketforge = {
  title: "MarketForge AI",
  subtitle: "Agentic Commerce Automation Platform",
  status: "Live Pilot, Active Development",
  verified: "December 10, 2026",
  dashboard: "https://marketforge-159-223-171-193.sslip.io/",
  shop: "https://www.etsy.com/shop/MarketForgeAI",
  caseStudy: "/work/marketforge-ai",
  evidence:
    "https://github.com/yungjorge/is373-practical-test/blob/feat/marketforge-portfolio-case-study/docs/marketforge-evidence.md",
  description:
    "An AI-powered commerce platform that researches product opportunities, generates original merchandise designs, personalizes customer products, integrates with Printify and Etsy, and coordinates reviewable publishing and fulfillment workflows.",
};

export const marketforgeStack = [
  { title: "Frontend", tools: ["Next.js", "React", "TypeScript"] },
  {
    title: "Backend",
    tools: ["Python", "FastAPI", "Pydantic", "SQLAlchemy", "Alembic"],
  },
  {
    title: "AI & orchestration",
    tools: [
      "OpenAI image generation",
      "Embeddings",
      "Creative briefs & vision QA",
      "LangGraph",
    ],
  },
  {
    title: "Data & retrieval",
    tools: [
      "PostgreSQL",
      "pgvector",
      "Semantic search / RAG",
      "Source provenance & ETL",
    ],
  },
  {
    title: "Identity",
    tools: [
      "Auth0",
      "OAuth / OIDC",
      "API JWT verification",
      "Shop-scoped authorization",
    ],
  },
  {
    title: "Background work",
    tools: [
      "Durable SQL jobs",
      "Redis wake-up signals",
      "Workers & scheduler",
      "Approval checkpoints",
    ],
  },
  {
    title: "Commerce",
    tools: [
      "Printify API",
      "Native Printify–Etsy channel",
      "Etsy storefront",
      "Manual order personalization",
    ],
  },
  {
    title: "Infrastructure",
    tools: [
      "DigitalOcean / Ubuntu",
      "Docker / Compose",
      "Traefik / HTTPS",
      "GitHub Actions",
      "Encrypted backups",
    ],
  },
];

export const marketforgeWorkflow = [
  {
    title: "Product research",
    state: "Implemented · limited",
    description:
      "Permitted source observations are saved with provenance and retrieved as context. Supplier catalogs and editorial sources inform briefs; automatic discovery of proven Etsy bestsellers and Etsy research ingestion remain unfinished.",
  },
  {
    title: "Creative direction",
    state: "Implemented · reviewed",
    description:
      "A structured brief connects the product, audience hypothesis, visual direction, palette, and personalization zones. Research context informs a creative proposal; it does not prove demand.",
  },
  {
    title: "Original artwork",
    state: "Live capability",
    description:
      "OpenAI creates original artwork from approved direction. Source artwork and its recorded version are retained so later personalization does not require regenerating the illustration.",
  },
  {
    title: "Quality assurance",
    state: "Implemented · limited",
    description:
      "Vision assessment and deterministic checks inspect composition, text boundaries, and template constraints. AI scores are review aids, not physical print certification or independent market validation.",
  },
  {
    title: "Personalization",
    state: "Implemented · reviewed",
    description:
      "The illustration stays locked while headings and names are rendered deterministically into bounded text zones. Unsupported text or overflow fails visibly instead of silently changing the buyer’s wording.",
  },
  {
    title: "Supplier integration",
    state: "Live connection",
    description:
      "Printify supplies product specifications, print placement, configuration, and actual supplier mockups. Provider readback is checked against the reviewed configuration before the next step.",
  },
  {
    title: "Etsy publishing",
    state: "Live · manual approval",
    description:
      "Three reviewed products are publicly listed through the connected Printify/Etsy channel and owner-directed marketplace preparation. Application-wide autonomous publication remains disabled.",
  },
  {
    title: "Order fulfillment",
    state: "Manual · automation planned",
    description:
      "Buyers provide heading and name instructions on Etsy. Each real order still requires file preparation, inspection, and separate production approval. Synthetic file handoff passed; real customer delivery is unverified.",
  },
];

export const marketforgeProducts = [
  {
    title: "Christmas Cabin Shirt",
    price: "$29.95",
    url: "https://www.etsy.com/listing/4637047338",
    image: "/projects/marketforge/christmas-cabin-shirt.jpg",
    description:
      "Black cotton tee with an original snowy cabin illustration and two personalized text zones.",
    alt: "Actual Printify mockup of the black Christmas Cabin Club shirt personalized with the example name Jessica",
  },
  {
    title: "Christmas Market Tote",
    price: "$27.95",
    url: "https://www.etsy.com/listing/4637047478",
    image: "/projects/marketforge/christmas-market-tote.jpg",
    description:
      "Natural canvas tote featuring a holiday storefront, custom heading, and name.",
    alt: "Actual Printify mockup of a natural Christmas Market Crew canvas tote with the example name Jessica",
  },
  {
    title: "Winter Village Mug",
    price: "$29.95",
    url: "https://www.etsy.com/listing/4637047604",
    image: "/projects/marketforge/winter-village-mug.jpg",
    description:
      "White 11oz ceramic mug with a panoramic winter village and editable sign text.",
    alt: "Actual Printify mockup of the white Winter Village Club mug personalized with the example name Jessica",
  },
];

export const marketforgeDecisions = [
  {
    title: "Real generation, explicit provider modes",
    description:
      "An early version used simulated images. Real OpenAI artwork replaced that path, while external integrations remain independently configurable. A successful image request does not imply a connected supplier or an approved release.",
  },
  {
    title: "Better briefs before more images",
    description:
      "Generic prompts and disconnected name text produced weak early designs. Structured briefs, product-specific compositions, integrated text zones, and inspectable QA made the design process easier to direct and review.",
  },
  {
    title: "Locked art, deterministic text",
    description:
      "Original artwork is separated from editable text layers. This preserves the chosen composition across customer names, avoids repeated image generation, and makes spelling, fitting, and placement testable.",
  },
  {
    title: "Verify external writes",
    description:
      "Printify introduces product variants, print areas, placements, and uncertain network outcomes. Durable receipts, idempotency, and provider readback reduce duplicate operations and keep mismatches in review.",
  },
  {
    title: "Durable work, bounded autonomy",
    description:
      "PostgreSQL holds canonical job state; Redis signals available work. LangGraph executes authorization, agent work, and recording steps. Uncertain paid actions require reconciliation rather than automatic retries.",
  },
  {
    title: "Deploy the system, then qualify operations",
    description:
      "The application moved from local development to Docker on DigitalOcean behind HTTPS. Workers, scheduling, and encrypted backups exist, while full alerting, recovery validation, physical samples, and real customer delivery remain separate milestones.",
  },
];

export const marketforgeEvidenceImages = [
  {
    src: "/projects/marketforge/workflow-stages.jpg",
    width: 865,
    height: 230,
    alt: "Stored MarketForge workflow stages show completed research and creative steps with final measured master review still awaiting candidate review",
    title: "Recorded workflow, visible review boundary",
    caption:
      "An actual saved run shows stage-level results and an unfinished final review. These internal states do not replace separate verification of the published Etsy collection.",
  },
  {
    src: "/projects/marketforge/source-research.jpg",
    width: 865,
    height: 170,
    alt: "Actual source record links a Printify holiday guide and explicitly limits what supplier editorial can establish",
    title: "Source-linked research with limits",
    caption:
      "Supplier editorial is recorded as context. It is neither private sales evidence nor proof of design demand; Etsy research ingestion remains unauthorized and unfinished.",
  },
  {
    src: "/projects/marketforge/creative-brief.jpg",
    width: 865,
    height: 150,
    alt: "Cropped live MarketForge creative brief defining the panoramic village artwork and separate heading and name fields",
    title: "Structured creative direction",
    caption:
      "A real brief from the authenticated dashboard, cropped to the design requirements.",
  },
  {
    src: "/projects/marketforge/personalization-variants.jpg",
    width: 865,
    height: 512,
    alt: "Live MarketForge previews comparing the original mug illustration with Jessica, John, and a changed heading",
    title: "One illustration, multiple exact-text versions",
    caption:
      "Actual stored previews use example names, not customer records. Changing the heading or name preserves the underlying artwork.",
  },
  {
    src: "/projects/marketforge/quality-review.jpg",
    width: 865,
    height: 642,
    alt: "Cropped live quality assessment table with category scores, reasons, revisions, and pending physical print checks",
    title: "Inspectable quality assessment",
    caption:
      "AI-generated scores and revision notes support review. They do not certify physical quality, originality, or demand.",
  },
  {
    src: "/projects/marketforge/etsy-storefront.jpg",
    width: 710,
    height: 345,
    alt: "MarketForgeAI Etsy storefront displaying the shirt, tote, and mug with listed prices",
    title: "A real storefront, a manual operating model",
    caption:
      "The three buyer-facing listings were inspected on December 10, 2026. Listing availability is distinct from a verified sale or delivery.",
  },
];
