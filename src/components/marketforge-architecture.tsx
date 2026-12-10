export function MarketforgeArchitecture() {
  const nodes = [
    {
      x: 30,
      y: 35,
      w: 230,
      title: "Next.js dashboard",
      text: "Reviewable product workspace",
    },
    {
      x: 330,
      y: 35,
      w: 230,
      title: "Auth0",
      text: "Sign-in · API access tokens",
    },
    {
      x: 30,
      y: 165,
      w: 230,
      title: "FastAPI",
      text: "JWT + shop authorization",
    },
    {
      x: 330,
      y: 165,
      w: 230,
      title: "PostgreSQL / pgvector",
      text: "Sources · vectors · jobs · reviews",
    },
    {
      x: 630,
      y: 165,
      w: 240,
      title: "Permitted evidence",
      text: "ETL · source versions · retrieval",
    },
    {
      x: 30,
      y: 305,
      w: 230,
      title: "Worker + LangGraph",
      text: "Authorize → agent → record",
    },
    {
      x: 330,
      y: 305,
      w: 230,
      title: "Redis + scheduler",
      text: "Wake-up signals · queued work",
    },
    {
      x: 630,
      y: 305,
      w: 240,
      title: "OpenAI",
      text: "Artwork · briefs · embeddings",
    },
    {
      x: 30,
      y: 445,
      w: 230,
      title: "Human approval",
      text: "QA · exact text · release review",
    },
    {
      x: 330,
      y: 445,
      w: 230,
      title: "Printify",
      text: "Product · placement · mockup",
    },
    {
      x: 630,
      y: 445,
      w: 240,
      title: "Etsy storefront",
      text: "Native connected sales channel",
    },
  ];
  return (
    <figure className="mf-architecture">
      <div
        className="mf-diagram-scroll"
        role="region"
        aria-label="MarketForge architecture diagram"
        tabIndex={0}
      >
        <svg
          viewBox="0 0 900 660"
          role="img"
          aria-labelledby="mf-architecture-title mf-architecture-description"
        >
          <title id="mf-architecture-title">
            MarketForge AI architecture and human release checkpoints
          </title>
          <desc id="mf-architecture-description">
            The Next.js dashboard signs in with Auth0 and calls FastAPI. The API
            authorizes shop access and stores sources, vectors, reviews, and
            canonical job state in PostgreSQL with pgvector. Workers execute
            LangGraph steps, with Redis wake-up signals and a scheduler. OpenAI
            supplies artwork, briefs, and embeddings. Human review precedes
            Printify product preparation and Etsy release through the native
            sales channel. Buyer instructions return through manual order
            preparation and production approval; end-to-end fulfillment
            automation is unfinished.
          </desc>
          <defs>
            <marker
              id="mf-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill="currentColor" />
            </marker>
          </defs>
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            markerEnd="url(#mf-arrow)"
          >
            <path d="M260 75 H330" />
            <path d="M145 115 V165" />
            <path d="M260 205 H330" />
            <path d="M630 205 H560" />
            <path d="M145 245 V305" />
            <path d="M330 345 H260" />
            <path d="M260 345 H290 V280 H750 V305" />
            <path d="M145 385 V445" />
            <path d="M260 485 H330" />
            <path d="M560 485 H630" />
            <path d="M750 525 V585 H145 V525" strokeDasharray="6 5" />
          </g>
          {nodes.map((node) => (
            <g key={node.title}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={80}
                fill="var(--card)"
                stroke="currentColor"
              />
              <text
                x={node.x + 16}
                y={node.y + 31}
                fontSize="16"
                fontWeight="700"
                fill="currentColor"
              >
                {node.title}
              </text>
              <text
                x={node.x + 16}
                y={node.y + 55}
                fontSize="11"
                fill="currentColor"
              >
                {node.text}
              </text>
            </g>
          ))}
          <text x="280" y="615" fontSize="13" fill="currentColor">
            Buyer instructions → manual personalization → production approval
          </text>
          <text x="280" y="638" fontSize="11" fill="currentColor">
            Dashed route: manual operations; autonomous fulfillment remains
            unfinished.
          </text>
        </svg>
      </div>
      <figcaption>
        PostgreSQL is the canonical record. Redis signals work; it does not
        replace durable job history. Public release and paid production remain
        human decisions.
      </figcaption>
    </figure>
  );
}
