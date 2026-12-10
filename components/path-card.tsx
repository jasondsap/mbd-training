import { getTopicCount, LearningPath } from "@/lib/learning-paths";

export function PathCard({ path }: { path: LearningPath }) {
  const lessons = path.lessons.length;
  const topics = getTopicCount(path);

  return (
    <a className={`path-card accent-${path.accent}`} href={`/learning-paths/${path.slug}`}>
      <div className="card-meta">
        <div className="card-level">
          <span className={`path-course-logo${path.slug === "gdt-training" ? " path-course-logo-gdt" : ""}`} aria-hidden="true">
            <img src={path.logoSrc} alt="" />
          </span>
          <span>{path.level}</span>
        </div>
        <span>{lessons} {lessons === 1 ? "lesson" : "lessons"}</span>
      </div>
      <h3>{path.title}</h3>
      <p>{path.description}</p>
      <div className="card-footer">
        <span>{topics} {topics === 1 ? "topic" : "topics"}</span>
        <span>{path.audience}</span>
      </div>
      <span className="card-link">Open learning path <span aria-hidden="true">→</span></span>
    </a>
  );
}
