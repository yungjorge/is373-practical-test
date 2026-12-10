import Link from "next/link";
import {
  liveProjects,
  professionalProjects,
  projects,
} from "@/content/portfolio";
import { ProjectPreview } from "@/components/project-preview";
import { MarketforgeFeature } from "@/components/marketforge-feature";
export const metadata = { title: "Work" };
export default function Work() {
  return (
    <div className="portfolio-section">
      <div className="editorial-heading">
        <p className="technical-label">Work / Project index</p>
        <h1 className="editorial-title">
          Practical problems.
          <br />
          Purposeful systems.
        </h1>
        <p>
          A featured commerce-platform case study, five projects you can
          explore, and the business systems behind my professional work.
        </p>
      </div>
      <MarketforgeFeature />
      <div className="live-projects">
        {liveProjects.map((project, i) => (
          <article
            className="live-project"
            id={project.slug}
            key={project.slug}
            aria-labelledby={`${project.slug}-title`}
          >
            <ProjectPreview project={project} preload={i === 0} />
            <div className="live-project-copy">
              <p className="technical-label">
                <span className="project-index">0{i + 1}</span>{" "}
                {project.category}
              </p>
              <h2 id={`${project.slug}-title`}>{project.title}</h2>
              <p className="live-project-summary">{project.summary}</p>
              <p>{project.description}</p>
              <p>{project.details}</p>
              <ul
                className="project-stack"
                aria-label={`${project.title} technology stack`}
              >
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="project-actions">
                <a
                  className="text-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.action} ↗<span className="sr-only"> (new tab)</span>
                </a>
                {project.repository && (
                  <a
                    className="text-link source-link"
                    href={project.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source on GitHub ↗
                    <span className="sr-only"> (new tab)</span>
                  </a>
                )}
              </div>
              <p className="evidence-note">{project.note}</p>
            </div>
          </article>
        ))}
      </div>
      <section
        aria-labelledby="internal-work-title"
        className="internal-work-heading"
      >
        <p className="technical-label">06—08 / Business systems</p>
        <h2 id="internal-work-title">The work behind the workflow.</h2>
        <p>
          Internal systems, integrations, and automation. Public summaries with
          clear boundaries around company-owned work.
        </p>
      </section>
      <div className="project-records">
        {professionalProjects.map((project, i) => (
          <article
            className="project-record"
            id={project.slug}
            key={project.slug}
          >
            <div className="record-heading">
              <span className="work-number">
                0{i + liveProjects.length + 1}
              </span>
              <div>
                <p className="technical-label">{project.category}</p>
                <h2>{project.title}</h2>
              </div>
              <span className="record-label">{project.label}</span>
            </div>
            <dl>
              {[
                ["Problem", project.problem],
                ["System", project.system],
                ["My role", project.role],
                ["Technology", project.technology],
                ["Outcome / status", project.status],
              ].map(([term, text]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <p className="evidence-note">{project.evidence}</p>
          </article>
        ))}
      </div>
      <aside className="course-archive" aria-labelledby="archive-title">
        <p className="technical-label">IS373 / Learning archive</p>
        <h2 id="archive-title">Starter teaching examples</h2>
        <p>Course examples, separate from my professional work.</p>
        <div>
          {projects.map((project) => (
            <Link
              className="text-link"
              key={project.slug}
              href={`/work/${project.slug}`}
            >
              {project.title} ↗
            </Link>
          ))}
        </div>
      </aside>
    </div>
  );
}
