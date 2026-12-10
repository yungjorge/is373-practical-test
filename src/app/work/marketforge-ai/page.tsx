import Image from "next/image";
import Link from "next/link";
import {
  marketforge,
  marketforgeStack,
  marketforgeWorkflow,
  marketforgeProducts,
  marketforgeDecisions,
  marketforgeEvidenceImages,
} from "@/content/marketforge";
import { MarketforgeArchitecture } from "@/components/marketforge-architecture";

export const metadata = {
  title: "MarketForge AI — Agentic Commerce Automation",
  description:
    "A source-grounded case study of MarketForge AI: original artwork, deterministic personalization, PostgreSQL/pgvector, durable workflows, and a live Printify/Etsy pilot.",
};

export default function MarketforgeCaseStudy() {
  return (
    <article className="portfolio-section mf-case">
      <Link className="text-link" href="/work">
        ← All work
      </Link>
      <header className="mf-case-hero">
        <div>
          <p className="technical-label">
            Case study / NJIT IS373 group project
          </p>
          <p className="mf-status">{marketforge.status}</p>
          <h1>{marketforge.title}</h1>
          <p className="mf-subtitle">{marketforge.subtitle}</p>
          <p className="mf-intro">{marketforge.description}</p>
          <div className="project-actions">
            <a
              className="text-link"
              href={marketforge.dashboard}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open authenticated dashboard ↗
              <span className="sr-only"> (new tab)</span>
            </a>
            <a
              className="text-link"
              href={marketforge.shop}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit MarketForgeAI on Etsy ↗
              <span className="sr-only"> (new tab)</span>
            </a>
          </div>
          <p className="evidence-note">
            Dashboard login required. Live storefront; customer personalization
            and production still require manual review. Status checked{" "}
            {marketforge.verified}.
          </p>
        </div>
        <figure className="mf-hero-image">
          <Image
            src="/projects/marketforge/asset-library.jpg"
            width={925}
            height={600}
            sizes="(max-width: 760px) 100vw, 50vw"
            alt="The live MarketForge artwork library with original winter village, Christmas market, and cabin template artwork"
            preload
          />
          <figcaption>
            Actual application capture. Locked artwork masters remain separate
            from editable text; marketplace publication is verified
            independently of these saved review states.
          </figcaption>
        </figure>
      </header>
      <dl className="mf-project-facts">
        <div>
          <dt>Project</dt>
          <dd>
            Full-stack application · Multi-agent AI system · E-commerce
            automation · Cloud-hosted commercial pilot
          </dd>
        </div>
        <div>
          <dt>Team</dt>
          <dd>
            Jorge Sanchez + Peter Balasis
            <br />
            NJIT IS373 group project
          </dd>
        </div>
        <div>
          <dt>My focus</dt>
          <dd>
            Product direction, architecture, AI-assisted implementation,
            integrations, testing, and delivery
          </dd>
        </div>
      </dl>
      <nav className="mf-case-nav" aria-label="MarketForge case study sections">
        {[
          ["overview", "The problem"],
          ["architecture", "Architecture"],
          ["workflow", "Workflow"],
          ["products", "Products"],
          ["contributions", "Contributions"],
          ["status", "Current state"],
        ].map(([id, label]) => (
          <a href={`#${id}`} key={id}>
            {label}
          </a>
        ))}
      </nav>

      <section
        className="mf-section mf-two-column"
        id="overview"
        aria-labelledby="mf-problem-title"
      >
        <div>
          <p className="technical-label">01 / Problem & motivation</p>
          <h2 id="mf-problem-title">
            Connect the work.
            <br />
            Keep the decisions visible.
          </h2>
        </div>
        <div className="mf-prose">
          <p>
            Print-on-demand work spans research, artwork, supplier requirements,
            listing copy, and customer instructions. Each handoff can lose
            context: an attractive image may not fit a product, an editable name
            may drift outside its boundaries, or a published listing may get
            mistaken for a completed fulfillment system.
          </p>
          <p>
            The idea behind MarketForge was to bring these steps into one
            inspectable workflow. It connects permitted evidence and original
            creative direction to reviewable products, with explicit checks
            before external writes and release.
          </p>
          <p>
            I worked on the business requirements and engineering decisions
            together: what the seller needs to accomplish, what can be
            automated, and where approval, provenance, and exception handling
            must remain visible.
          </p>
        </div>
      </section>

      <section className="mf-section" aria-labelledby="mf-built-title">
        <div className="mf-section-heading">
          <p className="technical-label">02 / What we built</p>
          <h2 id="mf-built-title">
            A workflow platform,
            <br />
            not just an image generator.
          </h2>
        </div>
        <div className="mf-capabilities">
          {[
            [
              "Evidence to brief",
              "Source-linked research and a structured creative brief guide the product idea.",
            ],
            [
              "Artwork to template",
              "Original OpenAI artwork is preserved while names and headings change deterministically.",
            ],
            [
              "Draft to supplier",
              "Printify configurations, print placements, and real mockups make the handoff inspectable.",
            ],
            [
              "Review to release",
              "Recorded approvals and manual operations connect the application to a real Etsy storefront.",
            ],
          ].map(([title, copy]) => (
            <section key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </section>
          ))}
        </div>
      </section>

      <section className="mf-section" aria-labelledby="mf-stack-title">
        <div className="mf-section-heading">
          <p className="technical-label">03 / Verified implementation stack</p>
          <h2 id="mf-stack-title">Across the application boundary.</h2>
        </div>
        <div className="mf-stack-grid">
          {marketforgeStack.map((group) => (
            <section key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <section
        className="mf-section"
        id="architecture"
        aria-labelledby="mf-architecture-heading"
      >
        <div className="mf-section-heading">
          <p className="technical-label">04 / System architecture</p>
          <h2 id="mf-architecture-heading">
            Persistent state.
            <br />
            Reviewable agent work.
          </h2>
        </div>
        <MarketforgeArchitecture />
        <div className="mf-two-column mf-architecture-notes">
          <section>
            <h3>Data, ETL & retrieval</h3>
            <p>
              PostgreSQL stores products, source records, chunks, opportunities,
              artwork versions, review decisions, and job state. Permitted
              inputs retain provenance and version information; compatible
              embeddings support pgvector cosine search. Retrieved context can
              inform briefs without turning similarity into a demand claim.
            </p>
            <p>
              Ordinary relational records connect artifacts to their evidence. A
              separate graph database was deferred because the current source
              and workflow relationships do not justify another datastore.
            </p>
          </section>
          <section>
            <h3>Identity, jobs & infrastructure</h3>
            <p>
              The Next.js workspace uses Auth0 sign-in, while FastAPI validates
              API tokens and shop membership. Workers recheck authorization and
              persist execution results. The scheduler queues work; Redis
              wake-up signals complement durable SQL job state.
            </p>
            <p>
              Docker Compose services run on a DigitalOcean Ubuntu host behind
              Traefik and HTTPS. GitHub Actions checks and encrypted backups
              support delivery. Those components do not, by themselves,
              establish operational recovery readiness or an autonomous
              business.
            </p>
          </section>
        </div>
      </section>

      <section
        className="mf-section"
        id="workflow"
        aria-labelledby="mf-workflow-title"
      >
        <div className="mf-section-heading">
          <p className="technical-label">05 / End-to-end workflow</p>
          <h2 id="mf-workflow-title">How MarketForge Works</h2>
          <p>
            Live capabilities, implemented limits, and manual steps are
            deliberately distinct.
          </p>
        </div>
        <ol className="mf-workflow">
          {marketforgeWorkflow.map((stage, i) => (
            <li key={stage.title}>
              <span className="work-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="mf-stage-state">{stage.state}</p>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="mf-section"
        id="products"
        aria-labelledby="mf-products-title"
      >
        <div className="mf-section-heading">
          <p className="technical-label">06 / Live product pilot</p>
          <h2 id="mf-products-title">
            Three products.
            <br />A real marketplace connection.
          </h2>
          <p>
            Actual supplier mockups from our approved collection. Listings and
            USD prices checked {marketforge.verified}; Etsy may change
            availability and pricing.
          </p>
        </div>
        <div className="mf-product-grid">
          {marketforgeProducts.map((product) => (
            <article key={product.title}>
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${product.title} on Etsy (new tab)`}
              >
                <Image
                  src={product.image}
                  width={1200}
                  height={1200}
                  sizes="(max-width: 760px) 100vw, 33vw"
                  alt={product.alt}
                />
              </a>
              <div className="mf-product-heading">
                <h3>{product.title}</h3>
                <span>{product.price}</span>
              </div>
              <p>{product.description}</p>
              <p className="evidence-note">
                Buyer supplies heading and name instructions. Example text is
                shown; Etsy does not provide an interactive personalized
                preview.
              </p>
              <a
                className="text-link"
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View live Etsy listing ↗
                <span className="sr-only"> (new tab)</span>
              </a>
            </article>
          ))}
        </div>
        <p className="evidence-note">
          Supplier mockups show the configured product, not an inspected
          physical sample. No sales, revenue, adoption, or completed customer
          delivery is claimed.
        </p>
      </section>

      <section className="mf-section" aria-labelledby="mf-evidence-title">
        <div className="mf-section-heading">
          <p className="technical-label">07 / Actual system evidence</p>
          <h2 id="mf-evidence-title">Show the working parts.</h2>
          <p>
            Live captures are cropped to exclude account identifiers, budgets,
            customer data, and administrative release controls. Open an image to
            inspect the full capture.
          </p>
        </div>
        <div className="mf-evidence-grid">
          {marketforgeEvidenceImages.map((item) => (
            <figure key={item.src}>
              <a
                href={item.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${item.title} screenshot (new tab)`}
              >
                <Image
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 760px) 100vw, 50vw"
                  alt={item.alt}
                />
              </a>
              <figcaption>
                <strong>{item.title}</strong>
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mf-section" aria-labelledby="mf-decisions-title">
        <div className="mf-section-heading">
          <p className="technical-label">08 / Engineering decisions</p>
          <h2 id="mf-decisions-title">
            The difficult parts shaped the design.
          </h2>
        </div>
        <div className="mf-decision-grid">
          {marketforgeDecisions.map((item) => (
            <section key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </section>
          ))}
        </div>
      </section>

      <section
        className="mf-section mf-two-column"
        id="contributions"
        aria-labelledby="mf-contributions-title"
      >
        <div>
          <p className="technical-label">
            09 / My contribution & collaboration
          </p>
          <h2 id="mf-contributions-title">
            Direction, implementation,
            <br />
            and honest attribution.
          </h2>
        </div>
        <div className="mf-prose">
          <p>
            This is an NJIT IS373 group project with Peter Balasis. I drove the
            product vision, business requirements, architecture and technology
            decisions, database/retrieval design, integration work,
            infrastructure, GitHub workflows, and product/workflow testing.
            Development was AI-assisted; I do not claim to have independently
            hand-written every part of the application.
          </p>
          <p>
            Repository history records Peter’s contributions to synthetic
            product fixtures, a listing-evaluation runner, local demo QA notes,
            and peer-review documentation. These are specific development
            contributions, separate from owner-led commercial release and hosted
            provider checks.
          </p>
          <p>
            AI-assisted implementation and technical critique supported the
            work. Automated tests, CI success, owner artwork approval, supplier
            readback, and actual buyer-page observations are different evidence
            types. None establishes independent physical print quality or a
            successfully delivered customer order.
          </p>
        </div>
      </section>

      <section
        className="mf-section"
        id="status"
        aria-labelledby="mf-status-title"
      >
        <div className="mf-section-heading">
          <p className="technical-label">10 / Current state & priorities</p>
          <h2 id="mf-status-title">
            Live pilot.
            <br />
            Clear next milestones.
          </h2>
        </div>
        <div className="mf-state-grid">
          <section>
            <h3>Live</h3>
            <ul>
              <li>DigitalOcean-hosted application and Auth0 login</li>
              <li>OpenAI artwork generation</li>
              <li>PostgreSQL/pgvector and running job infrastructure</li>
              <li>Printify connection and three public Etsy listings</li>
            </ul>
          </section>
          <section>
            <h3>Implemented with limitations</h3>
            <ul>
              <li>Permitted research and evidence retrieval</li>
              <li>
                Structured briefs, AI quality assessment, and deterministic text
              </li>
              <li>Supplier preparation, review records, and background jobs</li>
              <li>
                Synthetic supplier file handoff; manual customer personalization
              </li>
            </ul>
          </section>
          <section>
            <h3>Remaining</h3>
            <ol>
              <li>Verify a real customer order through delivery.</li>
              <li>Inspect physical samples and print quality.</li>
              <li>Automate order-specific artwork and fulfillment safely.</li>
              <li>
                Validate demand with permitted research and real sales evidence.
              </li>
              <li>Complete alerting and operational recovery validation.</li>
              <li>Expand research and automation after the pilot.</li>
            </ol>
          </section>
        </div>
        <p className="mf-boundary">
          Automatic discovery of proven Etsy bestsellers, authorized Etsy
          research ingestion, direct MarketForge Etsy OAuth, autonomous
          publication, and automatic paid fulfillment are not verified live
          capabilities. The live sales channel is Printify’s native Etsy
          connection, with human approval.
        </p>
      </section>

      <section
        className="mf-section"
        id="evidence"
        aria-labelledby="mf-links-title"
      >
        <div className="mf-section-heading">
          <p className="technical-label">11 / Project links & evidence</p>
          <h2 id="mf-links-title">Explore the pilot.</h2>
        </div>
        <div className="mf-link-grid">
          <a
            href={marketforge.dashboard}
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>Authenticated dashboard ↗</strong>
            <span>Live application · login required</span>
          </a>
          <a href={marketforge.shop} target="_blank" rel="noopener noreferrer">
            <strong>MarketForgeAI Etsy shop ↗</strong>
            <span>Buyer-facing storefront</span>
          </a>
          <a
            href={marketforge.evidence}
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>Public technical evidence ↗</strong>
            <span>
              Sanitized architecture, attribution, and verification notes
            </span>
          </a>
        </div>
        <p className="evidence-note">
          The MarketForge source repository and development PR are private. This
          public case study summarizes verified behavior and engineering
          decisions without publishing private source, credentials, operational
          exports, or customer information.
        </p>
        <Link className="text-link" href="/work">
          ← Back to all work
        </Link>
      </section>
    </article>
  );
}
