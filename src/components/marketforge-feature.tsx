import Image from "next/image";
import Link from "next/link";
import { marketforge } from "@/content/marketforge";

export function MarketforgeFeature() {
  return (
    <section
      className="marketforge-feature"
      aria-labelledby="marketforge-feature-title"
    >
      <div>
        <p className="technical-label">
          Featured group project / AI + Commerce
        </p>
        <p className="mf-status">{marketforge.status}</p>
        <h2 id="marketforge-feature-title">MarketForge AI</h2>
        <p className="mf-feature-subtitle">
          From a creative brief
          <br />
          to a live storefront.
        </p>
        <p>
          Original AI artwork, source-linked research, exact-text
          personalization, and real Printify/Etsy integration. Built as an IS373
          group project with human review at the release boundary.
        </p>
        <p className="technical-label mf-feature-stack">
          Next.js / FastAPI / PostgreSQL + pgvector / OpenAI / LangGraph
        </p>
        <div className="project-actions">
          <Link className="text-link" href={marketforge.caseStudy}>
            Explore the MarketForge case study ↗
          </Link>
          <a
            className="text-link"
            href={marketforge.shop}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit the Etsy shop ↗<span className="sr-only"> (new tab)</span>
          </a>
        </div>
      </div>
      <Link
        href={marketforge.caseStudy}
        className="mf-feature-preview"
        aria-label="Open the MarketForge AI case study"
      >
        <Image
          loading="eager"
          src="/projects/marketforge/asset-library.jpg"
          width={925}
          height={600}
          sizes="(max-width: 760px) 100vw, 50vw"
          alt="Live MarketForge artwork library showing the original winter village, holiday market, and cabin personalization masters"
        />
        <span className="preview-caption">
          Actual application · original artwork library{" "}
          <span aria-hidden="true">↗</span>
        </span>
      </Link>
    </section>
  );
}
