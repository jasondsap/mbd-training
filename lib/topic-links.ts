import { LearningPath, LearningResource } from "@/lib/learning-paths";

const topicAnchors: Record<string, Record<string, string>> = {
  "mbd-fundamentals": {
    "What is Model-Based Definition?": "what-is-mbd",
    "What is PMI?": "what-is-pmi",
    "What is a JT file?": "what-is-jt",
    "What is a QIF file?": "what-is-qif",
    "What is a Staged Model?": "what-is-staged-model",
    "What are the 5 foundations of MBD?": "lesson-foundations",
  },
  "mbd-viewers": {
    "Viewing 3D Models Within the Teamcenter Browser Window": "teamcenter-browser",
    "Viewing a 3D Model From the Design Package PDF (Cover Sheet)": "design-package",
    "Navigating JT2Go": "jt2go",
  },
  "gdt-training": {
    "How GD&T is used in an MBD application": "mbd-why",
    "Design Intent": "design-intent",
    "In-process model and in-process GD&T": "in-process",
    Straightness: "straightness",
    Circularity: "circularity",
    Cylindricity: "cylindricity",
    Profile: "profile",
    Inspection: "inspection",
  },
};

export function getTopicLink(path: LearningPath, topic: string | LearningResource) {
  if (typeof topic !== "string") {
    return { href: topic.url, external: true };
  }

  const anchor = topicAnchors[path.slug]?.[topic];
  return {
    href: `/learning-paths/${path.slug}${anchor ? `#${anchor}` : ""}`,
    external: false,
  };
}
