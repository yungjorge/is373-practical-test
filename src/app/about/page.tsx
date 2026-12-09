import Link from "next/link";
import {
  portfolio,
  currentRole,
  earlierExperience,
  education,
  certifications,
} from "@/content/portfolio";
export const metadata = { title: "About" };
export default function About() {
  return (
    <div className="portfolio-section">
      <div className="editorial-heading">
        <p className="technical-label">About / Jorge Sanchez</p>
        <h1 className="editorial-title">
          Design thinking.
          <br />
          Systems building.
        </h1>
        <p>{portfolio.role}</p>
      </div>
      <div className="biography-grid">
        <div className="about-emblem" aria-hidden="true">
          <span>JS</span>
          <small>FORM / FUNCTION</small>
        </div>
        <div className="biography-copy">
          <h2>A practical connection.</h2>
          <p>{portfolio.intro}</p>
          <p>
            I earned an A.A.S. in Graphic Design and worked in graphic design
            and prepress before moving into information systems. That background
            shapes how I organize information and think about the people using a
            system.
          </p>
          <p>
            I’m a Business Systems Analyst at Services for the Underserved
            (S:US), building approval workflows and business applications across
            Microsoft’s Power Platform and Azure. Before S:US, I built internal
            tools and integrations at Peerless Umbrella.
          </p>
          <p>
            My work spans operational tools, business applications, and
            integrations. I also build independently as the solo founder and
            developer of ResumeButler.
          </p>
          <Link className="text-link" href="/work">
            Explore my work ↗
          </Link>
        </div>
      </div>
      <section className="current-role" aria-labelledby="current-role-title">
        <div className="role-heading">
          <div>
            <p className="technical-label">Now / {currentRole.period}</p>
            <h2 id="current-role-title">{currentRole.title}</h2>
            <p className="role-organization">{currentRole.organization}</p>
          </div>
          <p className="role-status">{currentRole.status}</p>
        </div>
        <div className="role-introduction">
          <p>{currentRole.introduction}</p>
          <p>{currentRole.project}</p>
        </div>
        <div className="role-contributions">
          {currentRole.contributions.map((contribution, i) => (
            <section key={contribution.title}>
              <span className="technical-label">0{i + 1}</span>
              <h3>{contribution.title}</h3>
              <p>{contribution.description}</p>
            </section>
          ))}
        </div>
        <div className="development-approach">
          <p className="technical-label">How I build</p>
          <p>
            I use Claude Code to work with unpacked canvas-app source, Dataverse
            definitions, and C# code. I pack and import changes, review the
            result, and test the behavior. AI assists implementation; I own the
            technical choices, review, and delivery discipline.
          </p>
        </div>
      </section>
      <section
        className="experience-section"
        aria-labelledby="experience-title"
      >
        <div className="about-section-heading">
          <p className="technical-label">Earlier / Experience</p>
          <h2 id="experience-title">A practical path into systems.</h2>
        </div>
        <div className="experience-list">
          {earlierExperience.map((experience) => (
            <article key={experience.title}>
              <p className="technical-label">{experience.organization}</p>
              <div>
                <h3>{experience.title}</h3>
                <p>{experience.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section
        className="credentials-section"
        aria-labelledby="credentials-title"
      >
        <div className="about-section-heading">
          <p className="technical-label">
            Foundation / Education & credentials
          </p>
          <h2 id="credentials-title">Learning that connects the work.</h2>
        </div>
        <div className="credentials-grid">
          <section aria-labelledby="education-title">
            <h3 id="education-title">Education</h3>
            {education.map((item) => (
              <article key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.institution}</p>
                <p className="technical-label">{item.detail}</p>
              </article>
            ))}
          </section>
          <section aria-labelledby="certifications-title">
            <h3 id="certifications-title">Certifications</h3>
            {certifications.map((item) => (
              <article key={item.title}>
                <h4>{item.title}</h4>
                <p className="technical-label">{item.detail}</p>
              </article>
            ))}
          </section>
        </div>
      </section>
    </div>
  );
}
