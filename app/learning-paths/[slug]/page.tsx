import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { KnowledgeCheck } from "@/components/knowledge-check";
import type { KnowledgeQuestion } from "@/components/knowledge-check";
import { FundamentalsCourse } from "@/components/courses/fundamentals-course";
import { GdtCourse } from "@/components/courses/gdt-course";
import { ViewerCourse } from "@/components/courses/viewer-course";
import { getTopicCount, learningPaths } from "@/lib/learning-paths";

const teamcenterKnowledgeChecks: KnowledgeQuestion[][] = [
  [
    {
      question: "What is PMI intended to communicate with a 3D product definition?",
      options: [
        "Requirements such as dimensions, tolerances, datums, and notes that communicate design intent and support downstream work.",
        "Only the model's file name, revision, and storage location.",
        "A replacement for all 3D geometry in the product definition.",
      ],
      correctIndex: 0,
      feedback: "PMI communicates product requirements and design intent with the 3D model so downstream users can interpret and use the definition.",
    },
    {
      question: "Why review a PMI annotation together with its associated geometry?",
      options: [
        "It helps identify which feature or surface the requirement applies to.",
        "It proves that the feature has passed inspection without checking the requirement.",
        "It changes the model geometry to match the annotation.",
      ],
      correctIndex: 0,
      feedback: "Reviewing the annotation with its geometry helps downstream users understand the intended association and reduces ambiguity.",
    },
  ],
  [
    {
      question: "Which kinds of content are covered in the create-and-organize lesson group?",
      options: [
        "PMI dimensions, annotation objects, and supplemental geometry.",
        "JT2Go camera controls, model-view activation, and distance measurement.",
        "MBD maturity levels, EBOM management, and QIF inspection plans.",
      ],
      correctIndex: 0,
      feedback: "This lesson group covers creating and editing PMI dimensions and annotation objects, plus working with supplemental geometry.",
    },
    {
      question: "What should you confirm when creating or editing PMI?",
      options: [
        "That it communicates the intended requirement and is associated with the relevant model geometry.",
        "That the annotation is hidden in every presentation state.",
        "That the supplemental geometry replaces the authoritative product geometry.",
      ],
      correctIndex: 0,
      feedback: "PMI should communicate the intended requirement and remain understandable in relation to the relevant geometry for downstream users.",
    },
  ],
  [
    {
      question: "What does a section view help you review in a 3D model?",
      options: [
        "Internal geometry, so relevant features and their PMI can be reviewed in context.",
        "The exact inspection result for every internal feature.",
        "The software's search history and report permissions.",
      ],
      correctIndex: 0,
      feedback: "Section views expose internal geometry for review. They help reveal context, but they do not replace the requirement or inspection evidence.",
    },
    {
      question: "How do validation and search/reporting support different review tasks?",
      options: [
        "Validation checks product information against workflow rules; search and reporting help locate and review targeted information.",
        "Validation measures geometry; search/reporting changes the model's design intent.",
        "Both tools only change the visibility of PMI in a presentation state.",
      ],
      correctIndex: 0,
      feedback: "Validation supports checking information against applicable workflow rules, while search and reporting help find and review specific product information.",
    },
  ],
];

export function generateStaticParams() {
  return learningPaths.map((path) => ({ slug: path.slug }));
}

export default async function LearningPathDetailPage({ params }: { params: { slug: string } }) {
  const path = learningPaths.find((item) => item.slug === params.slug);
  if (!path) notFound();

  if (path.slug === "mbd-fundamentals") {
    return <><SiteHeader active="paths" /><FundamentalsCourse /><SiteFooter /></>;
  }
  if (path.slug === "mbd-viewers") {
    return <><SiteHeader active="paths" /><ViewerCourse /><SiteFooter /></>;
  }
  if (path.slug === "gdt-training") {
    return <><SiteHeader active="paths" /><GdtCourse /><SiteFooter /></>;
  }

  const topicCount = getTopicCount(path);
  const firstTeamcenterCourse = path.lessons[0]?.topics.find((topic) => typeof topic !== "string");

  return (
    <>
      <SiteHeader active="paths" />
      <main className={`detail-page page-shell accent-${path.accent}`}>
        <a className="back-link" href="/learning-paths"><span aria-hidden="true">←</span> All learning paths</a>
        <section className={`detail-hero accent-${path.accent}`}>
          <div className="detail-intro">
            <div className="course-brand-row">
              <img className="course-brand-logo teamcenter-brand-logo" src="/courses/teamcenter-icon.jpg" alt="Teamcenter" />
              <p className="eyebrow">Learning path <span aria-hidden="true">&#183;</span> {path.level}</p>
            </div>
            <h1>{path.title}</h1>
            <p className="detail-description">{path.description}</p>
          </div>
          <aside className="stats-card" aria-label={`${path.title} overview`}>
            <div><span>Lessons</span><strong>{path.lessons.length}</strong></div>
            <div><span>Topics</span><strong>{topicCount}</strong></div>
            <div><span>Level</span><strong>{path.level}</strong></div>
            <div><span>Format</span><strong>Self-paced</strong></div>
            <div className="stats-audience"><span>Audience</span><strong>{path.audience}</strong></div>
          </aside>
        </section>

        <section className="detail-content">
          <aside className="outcome-block">
            <p className="eyebrow">The outcome</p>
            <h2>What you will be able to do</h2>
            <p>{path.outcome}</p>
            <div className="outcome-rule" />
            <a className="text-link" href="/learning-paths">Explore another path <span aria-hidden="true">→</span></a>
          </aside>
          <div className="sequence-block">
            <p className="eyebrow">Lesson sequence</p>
            <div className="group-list">
              {path.lessons.map((lesson, lessonIndex) => (
                <article className="group-card" key={lesson.title}>
                  <div className="group-index">{String(lessonIndex + 1).padStart(2, "0")}</div>
                  <div className="group-body">
                    <h3>{lesson.title}</h3>
                    <p className="group-description">{lesson.description}</p>
                    <ol className="topic-list">
                      {lesson.topics.map((topic, topicIndex) => {
                        const title = typeof topic === "string" ? topic : topic.title;

                        return (
                          <li key={title}>
                            <span className="topic-index">{String(topicIndex + 1).padStart(2, "0")}</span>
                            {typeof topic === "string" ? (
                              <span>{topic}</span>
                            ) : (
                              <a
                                className="topic-resource-link"
                                href={topic.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${topic.title} in Siemens Learning (opens in a new tab)`}
                              >
                                <span className="topic-resource-title">{topic.title}</span>
                                <span className="topic-resource-meta">
                                  Siemens Learning · {topic.moduleId} · {topic.durationMinutes} min · {topic.level} · {topic.priority} priority
                                </span>
                                <span className="topic-resource-action">Open course</span>
                              </a>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                    <span className="topic-count">{lesson.topics.length} {lesson.topics.length === 1 ? "topic" : "topics"}</span>
                    {path.slug === "teamcenter-fundamentals" && (
                      <KnowledgeCheck questions={teamcenterKnowledgeChecks[lessonIndex] ?? []} />
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        {path.slug === "teamcenter-fundamentals" && (
          <p className="learning-resource-note">
            This path links to seven Siemens Learning courses on PMI workflows in Siemens NX X, with an estimated total of 7 hours 15 minutes. Select a course to open it.
          </p>
        )}
        {path.slug === "teamcenter-fundamentals" && firstTeamcenterCourse && typeof firstTeamcenterCourse !== "string" && (
          <footer className="course-completion">
            <div><p className="eyebrow">Learning path complete</p><h2>Start the Teamcenter PMI courses</h2><p>Begin with the linked Siemens course, then continue through the remaining PMI workflows.</p></div>
            <a className="button button-primary" href={firstTeamcenterCourse.url} target="_blank" rel="noopener noreferrer">Start first course <span aria-hidden="true">&#8599;</span></a>
          </footer>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
