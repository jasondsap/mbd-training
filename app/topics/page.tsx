import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { learningPaths } from "@/lib/learning-paths";
import { getTopicLink } from "@/lib/topic-links";

export default function TopicsPage() {
  return (
    <>
      <SiteHeader active="topics" />
      <main className="page-shell topics-page">
        <header className="topics-page-heading">
          <div>
            <p className="eyebrow">Browse the curriculum</p>
            <h1>Topics</h1>
          </div>
          <p>Find a specific subject across the MBD learning paths and open it directly in its course.</p>
        </header>

        <div className="topics-course-list">
          {learningPaths.map((path) => (
            <section className={`topics-course-card accent-${path.accent}`} key={path.slug}>
              <header className="topics-course-header">
                <div>
                  <div className="topics-course-level">
                    <span className={`path-course-logo${path.slug === "gdt-training" ? " path-course-logo-gdt" : ""}`} aria-hidden="true">
                      <img src={path.logoSrc} alt="" />
                    </span>
                    <p className="eyebrow">{path.level}</p>
                  </div>
                  <h2>{path.title}</h2>
                </div>
                <a className="text-link" href={`/learning-paths/${path.slug}`}>
                  Course overview <span aria-hidden="true">&rarr;</span>
                </a>
              </header>

              <div className="topics-lesson-grid">
                {path.lessons.map((lesson, lessonIndex) => (
                  <section className="topics-lesson" key={lesson.title}>
                    <p className="topics-lesson-number">Lesson {String(lessonIndex + 1).padStart(2, "0")}</p>
                    <h3>{lesson.title}</h3>
                    <ul>
                      {lesson.topics.map((topic) => {
                        const title = typeof topic === "string" ? topic : topic.title;
                        const { href, external } = getTopicLink(path, topic);

                        return (
                          <li key={title}>
                            <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                              <span>{title}</span>
                              <span className="topics-link-action">
                                {external ? <>Open Siemens course &#8599;</> : <>Open topic &rarr;</>}
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
