export type LearningLesson = {
  title: string;
  description: string;
  topics: Array<string | LearningResource>;
};

export type LearningResource = {
  title: string;
  moduleId: string;
  durationMinutes: number;
  level: string;
  priority: string;
  url: string;
};

export type LearningPath = {
  slug: string;
  title: string;
  level: string;
  audience: string;
  accent: string;
  logoSrc: string;
  description: string;
  homeObjective: string;
  outcome: string;
  searchTerms?: string[];
  lessons: LearningLesson[];
};

export const learningPaths: LearningPath[] = [
  {
    slug: "mbd-fundamentals",
    title: "MBD Fundamentals",
    level: "Beginner",
    audience: "Anyone getting started with MBD",
    accent: "red",
    logoSrc: "/design_elements/mbd-logo.png",
    description:
      "Build a shared foundation in Model-Based Definition, product manufacturing information, and the digital formats used to communicate product definition.",
    homeObjective:
      "Identify PMI, data formats, and the information that defines a product in a model package.",
    outcome:
      "Identify visual and semantic PMI in a 3D model package; distinguish JT, QIF, and staged-model data; and explain how geometry, annotations, attributes, presentation states, and the EBOM support an authoritative product definition.",
    searchTerms: ["JT", "QIF", "Jupiter Tessellation", "Quality Information Framework", "staged model", "MBD maturity", "geometry", "annotations", "attributes", "presentation states", "EBOM", "cover sheet", "data package", "Bill of Characteristics", "MBE", "Model-Based Enterprise"],
    lessons: [
      {
        title: "MBD and PMI",
        description: "Start with Model-Based Definition and the product information carried by the model.",
        topics: ["What is Model-Based Definition?", "What is PMI?"]
      },
      {
        title: "Model data",
        description: "Recognize common formats and how product information is organized.",
        topics: ["What is a JT file?", "What is a QIF file?", "What is a Staged Model?"]
      },
      {
        title: "Five foundations of MBD",
        description: "Identify the core elements that make a model an authoritative product definition.",
        topics: ["What are the 5 foundations of MBD?"]
      }
    ]
  },
  {
    slug: "mbd-viewers",
    title: "MBD Viewers",
    level: "Beginner",
    audience: "Design, manufacturing, and inspection teams",
    accent: "yellow-orange",
    logoSrc: "/design_elements/mbd-logo.png",
    description:
      "Learn practical ways to open, inspect, and navigate 3D product definition using the viewers already available in your workflow.",
    homeObjective:
      "Open and navigate models, inspect PMI, activate presentation states, and take basic measurements.",
    outcome:
      "Open a model in Teamcenter Active Workspace or JT2Go, activate presentation states, trace PMI to associated geometry, and take sample distance or diameter measurements.",
    searchTerms: ["Active Workspace", "AWC", "JT2Go", "EBOM", "Model Views", "PMI tree", "visual response", "design package", "measurements", "distance", "diameter"],
    lessons: [
      {
        title: "View models in Teamcenter",
        description: "Open a model from the Teamcenter browser and orient yourself in the viewer.",
        topics: ["Viewing 3D Models Within the Teamcenter Browser Window"]
      },
      {
        title: "Open and navigate JT models",
        description: "Use a design package or JT2Go to review model content.",
        topics: ["Viewing a 3D Model From the Design Package PDF (Cover Sheet)", "Navigating JT2Go"]
      }
    ]
  },
  {
    slug: "gdt-training",
    title: "GD&T Training",
    level: "Intermediate",
    audience: "People with basic GD&T familiarity in design, manufacturing, or inspection",
    accent: "orange",
    logoSrc: "/courses/gdt/gdt-logo-source.png",
    description:
      "Connect geometric dimensioning and tolerancing concepts to model-based definition, from design intent through common form and profile controls.",
    homeObjective:
      "Interpret form and profile controls against geometry and prepare a clear inspection handoff.",
    outcome:
      "Identify controlled geometry in a model-based part definition; distinguish straightness, circularity, cylindricity, and profile by scope; and prepare an inspection handoff listing datums, setup, and unresolved questions.",
    searchTerms: ["GDT", "Geometric Dimensioning and Tolerancing", "PMI", "straightness", "surface straightness", "axis straightness", "circularity", "cylindricity", "profile", "inspection", "form tolerance", "surface control", "design intent", "in-process GD&T", "spool", "bushing", "datum", "datum reference frame", "runout", "continuous feature", "composite profile", "CMM", "gage"],
    lessons: [
      {
        title: "MBD application — why?",
        description: "Understand why GD&T and PMI belong with the 3D product definition.",
        topics: ["How GD&T is used in an MBD application"]
      },
      {
        title: "Design intent",
        description: "Connect part function, geometry, requirements, and process-stage definition.",
        topics: ["Design Intent", "In-process model and in-process GD&T"]
      },
      {
        title: "Tolerances of form",
        description: "Compare controls by the feature and extent of form they describe.",
        topics: ["Straightness", "Circularity", "Cylindricity"]
      },
      {
        title: "Profile",
        description: "Read profile requirements in context and understand where the control applies.",
        topics: ["Profile"]
      },
      {
        title: "Inspection",
        description: "Connect PMI to a clear handoff and an appropriate verification discussion.",
        topics: ["Inspection"]
      }
    ]
  },
  {
    slug: "teamcenter-fundamentals",
    title: "Teamcenter Fundamentals",
    level: "Beginner",
    audience: "Teamcenter users working with PMI",
    accent: "green",
    logoSrc: "/courses/teamcenter-icon.jpg",
    description:
      "Follow a PMI learning path with linked Siemens NX X courses for creating and organizing annotations, reviewing section views, and using validation and search tools.",
    homeObjective:
      "Create, organize, validate, and locate PMI using the linked NX X course workflows.",
    outcome:
      "Create and edit PMI dimensions and annotation objects; add supplemental geometry and section views; run validation; and locate PMI with search and reporting tools in the linked Siemens NX X courses.",
    searchTerms: ["NX X", "Siemens Learning", "PMI dimensions", "annotation objects", "supplemental geometry", "section views", "validation", "search and reporting"],
    lessons: [
      {
        title: "Get started with PMI",
        description: "Begin with the PMI workflow in Siemens NX X.",
        topics: [
          {
            title: "Getting Started with PMI",
            moduleId: "NX-101",
            durationMinutes: 45,
            level: "Beginner",
            priority: "High",
            url: "https://learn.sw.siemens.com/player/library/enterprise-learning-membership/YCuNPepWq/learning-paths/model-based-definition-using-pmi-nx-x/92a4fd0a-bb5d-3726-8c44-bc0b29bdbeec/chapters/getting-started-with-pmi/a5400685-bcec-350e-9531-78986099728b"
          }
        ]
      },
      {
        title: "Create and organize PMI",
        description: "Work with PMI dimensions, annotation objects, and supplemental geometry.",
        topics: [
          {
            title: "Create and Edit PMI Dimensions",
            moduleId: "NX-105",
            durationMinutes: 60,
            level: "Beginner",
            priority: "High",
            url: "https://learn.sw.siemens.com/player/library/enterprise-learning-membership/YCuNPepWq/learning-paths/model-based-definition-using-pmi-nx-x/92a4fd0a-bb5d-3726-8c44-bc0b29bdbeec/chapters/create-and-edit-pmi-dimensions/2e314800-e4e4-3f7c-b9cb-1e0df0564bfd"
          },
          {
            title: "Create PMI Annotation Objects",
            moduleId: "NX-201",
            durationMinutes: 105,
            level: "Intermediate",
            priority: "High",
            url: "https://learn.sw.siemens.com/player/library/enterprise-learning-membership/YCuNPepWq/learning-paths/model-based-definition-using-pmi-nx-x/92a4fd0a-bb5d-3726-8c44-bc0b29bdbeec/chapters/create-pmi-annotation-objects/9615a2c9-046e-30a0-ada0-cb81a71f2c47"
          },
          {
            title: "Supplemental Geometry",
            moduleId: "NX-205",
            durationMinutes: 90,
            level: "Intermediate",
            priority: "High",
            url: "https://learn.sw.siemens.com/player/library/enterprise-learning-membership/YCuNPepWq/learning-paths/model-based-definition-using-pmi-nx-x/92a4fd0a-bb5d-3726-8c44-bc0b29bdbeec/chapters/supplemental-geometry/80d93e1f-f1a1-3b91-9ef4-b8d32d6561f2?topic=0"
          }
        ]
      },
      {
        title: "Review and find product information",
        description: "Review PMI in section views, then validate and locate information.",
        topics: [
          {
            title: "Create PMI Section Views",
            moduleId: "NX-210",
            durationMinutes: 30,
            level: "Intermediate",
            priority: "High",
            url: "https://learn.sw.siemens.com/player/library/enterprise-learning-membership/YCuNPepWq/learning-paths/model-based-definition-using-pmi-nx-x/92a4fd0a-bb5d-3726-8c44-bc0b29bdbeec/chapters/create-pmi-section-views/c903d009-8001-3f7d-9a7f-f0109c847ca7?topic=0"
          },
          {
            title: "Validation",
            moduleId: "NX-220",
            durationMinutes: 60,
            level: "Intermediate",
            priority: "High",
            url: "https://learn.sw.siemens.com/player/library/enterprise-learning-membership/YCuNPepWq/learning-paths/model-based-definition-using-pmi/93cd77a5-cc39-33b2-aaba-f9975b94074f/chapters/validation/8d3777b3-104a-3bcd-96c5-0ab12808189a"
          },
          {
            title: "Search and Reporting",
            moduleId: "NX-225",
            durationMinutes: 45,
            level: "Intermediate",
            priority: "High",
            url: "https://learn.sw.siemens.com/player/library/enterprise-learning-membership/YCuNPepWq/learning-paths/model-based-definition-using-pmi-nx-x/92a4fd0a-bb5d-3726-8c44-bc0b29bdbeec/chapters/search-%26-reporting/cc51ccd0-24b7-35b7-a51a-89dada982e4e?topic=0"
          }
        ]
      }
    ]
  }
];

export function getTopicCount(path: LearningPath): number {
  return path.lessons.reduce((total, lesson) => total + lesson.topics.length, 0);
}
