import Link from "next/link";
import {
  portfolio,
  liveProjects,
  featuredProject,
  skillGroups,
} from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import { ProjectPreview } from "@/components/project-preview";
import { MarketforgeFeature } from "@/components/marketforge-feature";
export default function Home() {
  return (
    <>
      <section
        className="editorial-hero portfolio-opening"
        aria-labelledby="home-title"
      >
        <div className="folio-line">
          <span>Independent thinking. Connected systems.</span>
          <span>Portfolio / 2026</span>
        </div>
        <div className="opening-identity">
          <h1 id="home-title" className="name-display">
            JORGE
            <span>
              SANCHEZ<span className="name-period">.</span>
            </span>
          </h1>
          <div className="opening-copy">
            <p className="technical-label">
              Business Systems Analyst + Systems Builder
            </p>
            <p>{portfolio.intro}</p>
            <Link className="text-link" href="/about">
              About Jorge ↗
            </Link>
          </div>
        </div>
        <section className="featured-project" aria-labelledby="featured-title">
          <div className="featured-copy">
            <p className="technical-label">
              <span className="feature-indicator" aria-hidden="true" /> 01 /
              Featured build · Stoic Companion
            </p>
            <h2 id="featured-title">
              Ancient wisdom.
              <br />
              <span>Modern retrieval.</span>
            </h2>
            <p className="feature-lead">A RAG system that shows its sources.</p>
            <p>
              Everyday questions, grounded in Stoic texts. A full-stack
              reflection app built around traceable passages, vector search, and
              a clear line between quotation and AI interpretation.
            </p>
            <div className="feature-stack">
              Next.js <span> / </span> FastAPI <span> / </span> Qdrant{" "}
              <span> / </span> OpenAI
            </div>
            <div className="button-row">
              <Button asChild>
                <a
                  href={featuredProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore Stoic Companion <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (new tab)</span>
                </a>
              </Button>
              <Link className="text-link" href="/work#stoic-companion">
                Inside the project ↗
              </Link>
            </div>
            <p className="feature-demo-note">
              Live guest demo · OpenAI-powered, source-grounded reflections.
            </p>
          </div>
          <ProjectPreview project={featuredProject} preload />
        </section>
      </section>
      <div className="discipline-strip" aria-label="Areas of work">
        {["Business", "Systems", "Automation", "Development"].map((item, i) => (
          <span key={item}>
            <small>0{i + 1}</small>
            {item}
            <b aria-hidden="true">+</b>
          </span>
        ))}
      </div>
      <div className="portfolio-section mf-home-feature">
        <MarketforgeFeature />
      </div>
      <section className="portfolio-section" aria-labelledby="work-title">
        <div className="editorial-heading">
          <p className="technical-label">02 / Selected work</p>
          <h2 id="work-title">
            Built to be used.
            <br />
            <span className="muted-title">Ready to explore.</span>
          </h2>
          <Link className="text-link" href="/work">
            View all work ↗
          </Link>
        </div>
        <div className="selected-work">
          {liveProjects.map((project, i) => (
            <Link
              className="work-row"
              href={`/work#${project.slug}`}
              key={project.slug}
            >
              <span className="work-number">0{i + 1}</span>
              <div>
                <p className="technical-label">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="work-summary">{project.summary}</p>
              </div>
              <div className="work-row-meta">
                <p>{project.stack.slice(0, 3).join(" / ")}</p>
                <span>Open project details</span>
              </div>
              <span className="row-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
        <p className="evidence-note">
          Live applications, independent builds, and a business website. Explore
          the demos and the decisions behind them. Internal business systems
          work is documented on the Work page.
        </p>
      </section>
      <section
        id="skills"
        className="systems-section"
        aria-labelledby="skills-title"
      >
        <div className="editorial-heading">
          <p className="technical-label">03 / Technical ecosystem</p>
          <h2 id="skills-title">
            Different tools.
            <br />
            One connected picture.
          </h2>
          <p>
            Across business platforms, application development, and the
            connections between them.
          </p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <section key={group.title}>
              <span className="technical-label">0{i + 1}</span>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <section
        className="portfolio-section about-preview"
        aria-labelledby="about-title"
      >
        <p className="technical-label">04 / Perspective</p>
        <div>
          <h2 id="about-title">
            Designed to make sense.
            <br />
            Built to do the work.
          </h2>
          <p>
            My path started in graphic design and prepress. It moved into
            information systems, then business systems analysis. I care about
            how a system works and how people find their way through it.
          </p>
          <Link href="/about" className="text-link">
            Read my background ↗
          </Link>
        </div>
      </section>
    </>
  );
}
