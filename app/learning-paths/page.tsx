import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PathCard } from "@/components/path-card";
import { PathSearch } from "@/components/path-search";
import { learningPaths } from "@/lib/learning-paths";

type LearningPathsPageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default function LearningPathsPage({ searchParams = {} }: LearningPathsPageProps) {
  const rawQuery = searchParams.q;
  const query = (Array.isArray(rawQuery) ? rawQuery[0] : rawQuery ?? "").trim();
  const normalizedQuery = query.toLowerCase();
  const queryTerms = normalizedQuery.split(/\s+/).filter(Boolean);
  const matchingPaths = normalizedQuery
    ? learningPaths.filter((path) => {
        const topicTitles = path.lessons.flatMap((lesson) =>
          lesson.topics.map((topic) => typeof topic === "string" ? topic : topic.title)
        );
        const searchableText = [
          path.title,
          path.level,
          path.audience,
          path.description,
          path.outcome,
          ...(path.searchTerms ?? []),
          ...path.lessons.flatMap((lesson) => [lesson.title, lesson.description]),
          ...topicTitles
        ].join(" ").toLowerCase();

        return queryTerms.every((term) => searchableText.includes(term));
      })
    : learningPaths;

  return (
    <>
      <SiteHeader active="paths" />
      <main className="page-shell listing-page" id="all-paths">
        <section className="listing-heading">
          <div>
            <p className="eyebrow">{query ? "Search results" : "Learning paths"}</p>
            <h1>{query ? "Find a learning path" : "Choose a path"}</h1>
          </div>
          <p>{query ? `Showing matches for “${query}”. Search course titles, lessons, and topics.` : "Select a path that fits the role, topic, or level of guidance you need. Each path is organized into lessons with focused topics."}</p>
        </section>
        <PathSearch id="learning-path-search" value={query} />
        {matchingPaths.length > 0 ? (
          <div className="path-grid listing-grid">
            {matchingPaths.map((path) => <PathCard path={path} key={path.slug} />)}
          </div>
        ) : (
          <section className="search-empty" aria-live="polite">
            <h2>No matching paths found</h2>
            <p>Try a broader term such as PMI, viewer, GD&amp;T, NX, or Teamcenter.</p>
          </section>
        )}
        <section className="listing-note">
          <span className="note-mark" aria-hidden="true">i</span>
          <p>Paths are self-paced. Follow the suggested order, or open a topic that matches the work you are doing today.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
