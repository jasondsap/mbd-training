import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PathCard } from "@/components/path-card";
import { PathSearch } from "@/components/path-search";
import { learningPaths } from "@/lib/learning-paths";

export default function HomePage() {
  return (
    <>
      <SiteHeader active="home" />
      <div className="brand-ribbon">
        <img src="/design_elements/mbd-learning.png" alt="MBD Learning" />
      </div>
      <main>
        <section className="home-hero page-shell">
          <div className="hero-copy">
            <p className="eyebrow">Model-Based Definition (MBD)</p>
            <h1>Got MBD?</h1>
            <p className="hero-intro">Build practical MBD skills through self-paced learning in product definition, 3D model review, Geometric Dimensioning and Tolerancing (GD&amp;T), and Product and Manufacturing Information (PMI) workflows.</p>
            <PathSearch id="home-path-search" />
            <a className="button button-primary" href="/learning-paths">Browse learning paths <span aria-hidden="true">→</span></a>
          </div>
          <div className="hero-visuals">
            <aside className="hero-objectives" aria-labelledby="hero-objectives-title">
              <p className="eyebrow">Learning path outcomes</p>
              <h2 id="hero-objectives-title">Overall course objectives</h2>
              <ul>
                {learningPaths.map((path) => (
                  <li className={`objective-${path.accent}`} key={path.slug}>
                    <h3>{path.title}</h3>
                    <p>{path.homeObjective}</p>
                  </li>
                ))}
              </ul>
            </aside>
            <figure className="hero-poster">
              <img
                src="/design_elements/got-mbd-copy.jpg"
                alt="Illustration of an MBD user showing four benefits: authoritative source of truth, digital traceability, faster execution, and cost savings."
              />
            </figure>
          </div>
        </section>

        <section className="home-paths section-shell" id="learning-paths">
          <div className="section-heading">
            <div><p className="eyebrow">Choose your next step</p><h2>Learning paths</h2></div>
            <a className="text-link" href="/learning-paths">View all paths <span aria-hidden="true">→</span></a>
          </div>
          <div className="path-grid home-path-grid">
            {learningPaths.map((path) => <PathCard path={path} key={path.slug} />)}
          </div>
        </section>
        <section className="home-callout section-shell">
          <div><p className="eyebrow">Not sure where to begin?</p><h2>Start with the MBD Fundamentals path.</h2></div>
          <a className="button button-outline" href="/learning-paths/mbd-fundamentals">Explore the fundamentals <span aria-hidden="true">→</span></a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
