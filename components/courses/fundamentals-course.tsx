import { KnowledgeCheck } from "@/components/knowledge-check";

const foundations = [
  {
    number: "01",
    title: "Geometry",
    label: "The master 3D model",
    text: "The definitive digital representation of the part’s shape and features. It is the foundation for downstream use."
  },
  {
    number: "02",
    title: "Annotations",
    label: "PMI on the model",
    text: "Dimensions, tolerances, GD&T, datums, and other requirements communicate design and manufacturing intent."
  },
  {
    number: "03",
    title: "Attributes",
    label: "Metadata and characteristics",
    text: "Non-visual data attached to the model can include feature, quality, lifecycle, and trade compliance information."
  },
  {
    number: "04",
    title: "Presentation states",
    label: "Views and PMI visibility",
    text: "Model views define orientation and what to show or hide, helping people interpret the model and its PMI."
  },
  {
    number: "05",
    title: "EBOM",
    label: "Engineering Bill of Materials",
    text: "The engineering view of parts and assemblies supports consistent identity, configuration management, and traceability."
  }
];

const maturityLevels = [
  { level: "M0", title: "Drawing-centric", text: "The drawing is the authority. A 3D model, if present, is trusted for spatial integration rather than part definition." },
  { level: "M1", title: "Model-centric", text: "A trusted, validated 3D model exists, but the drawing remains the authority." },
  { level: "M2", title: "Model-Based Definition", text: "The model becomes the sole authority and may drive downstream work. A manually created cover sheet carries non-geometric information." },
  { level: "M3", title: "Model-Based Enterprise", text: "The model remains the sole authority and drives downstream processes. The guide describes an automatically generated cover sheet and no drawing history." }
];

export function FundamentalsCourse() {
  return (
    <main className="course-page page-shell accent-red">
      <a className="back-link" href="/learning-paths"><span aria-hidden="true">←</span> All learning paths</a>
      <figure className="course-cover fundamentals-cover">
        <img src="/courses/fundamentals-cover.jpg" alt="Fundamentals of MBD course artwork" />
      </figure>

      <header className="course-intro">
        <div>
          <div className="course-brand-row">
            <img className="course-brand-logo" src="/design_elements/mbd-logo.png" alt="MBD" />
            <p className="eyebrow">Course 01 <span aria-hidden="true">&#183;</span> MBD Fundamentals</p>
          </div>
          <h1>MBD Fundamentals</h1>
          <p className="course-lede">Learn the concepts and fundamentals of Model-Based Definition, Product and Manufacturing Information, and the digital product data used across the lifecycle.</p>
        </div>
        <aside className="course-start-card">
          <span className="course-start-label">In this course</span>
          <strong>3 lessons · 6 topics</strong>
          <span>Plus key MBD context from the course guide</span>
          <a className="button button-primary" href="#lesson-mbd">Start learning <span aria-hidden="true">↓</span></a>
        </aside>
      </header>

      <nav className="course-toc" aria-label="Course contents">
        <span>Course contents</span>
        <a href="#lesson-mbd">MBD &amp; PMI</a>
        <a href="#lesson-formats">Model data</a>
        <a href="#lesson-foundations">Five foundations</a>
        <a href="#more-context">More MBD concepts</a>
      </nav>

      <section className="course-section" id="lesson-mbd">
        <div className="course-section-heading">
          <span className="section-number">01</span>
          <div><p className="eyebrow">Lesson 01</p><h2>Start with the model and its information</h2></div>
        </div>
        <div className="lesson-pair">
          <article className="lesson-card" id="what-is-mbd">
            <span className="lesson-label">Topic 01</span>
            <h3>What is Model-Based Definition?</h3>
            <p>MBD uses a master CAD model and its validated derivatives as the authoritative product definition in place of a traditional 2D drawing. It changes how product data is authored, managed, communicated, and used across the value chain.</p>
            <div className="key-takeaway"><strong>Key idea</strong><span>The model is the single source of truth for design, manufacturing, inspection, and downstream automation.</span></div>
          </article>
          <article className="lesson-card" id="what-is-pmi">
            <span className="lesson-label">Topic 02</span>
            <h3>What is PMI?</h3>
            <p>Product and Manufacturing Information is the set of annotations defined on a 3D model to describe design intent and manufacturing and inspection requirements.</p>
            <div className="pmi-modes">
              <div><span className="mode-symbol" aria-hidden="true">Aa</span><div><strong>Visual PMI</strong><p>Human-readable dimensions, GD&amp;T, datums, surface finish callouts, and notes displayed with the model.</p></div></div>
              <div><span className="mode-symbol mode-symbol-machine" aria-hidden="true">01</span><div><strong>Semantic PMI</strong><p>Machine-readable data embedded in the model for software interpretation and automation, such as CAM.</p></div></div>
            </div>
          </article>
        </div>
        <KnowledgeCheck questions={[
          {
            question: "What makes an MBD model the authoritative product definition?",
            options: [
              "The validated master model and its derivatives carry the product definition used across design and downstream work.",
              "A separate 2D drawing always remains the sole authority, while the model is only for viewing shape.",
              "The PDF cover sheet replaces the model and contains all product geometry and PMI.",
            ],
            correctIndex: 0,
            feedback: "MBD uses the validated model and its derivatives as the authoritative product definition; the model carries geometry and product information for downstream use.",
          },
          {
            question: "A model shows a datum callout and also stores a material property. Which is visual PMI, and what is PMI for?",
            options: [
              "The datum callout is visual PMI; the material property is typically a model attribute.",
              "The material property is visual PMI; the datum callout is an attribute.",
              "Both are visual PMI because both are associated with the same model.",
            ],
            correctIndex: 0,
            feedback: "A datum callout is a human-readable PMI annotation. PMI communicates design intent and manufacturing or inspection requirements; a material property is typically stored as an attribute.",
          },
        ]} />
      </section>

      <section className="course-section" id="lesson-formats">
        <div className="course-section-heading">
          <span className="section-number">02</span>
          <div><p className="eyebrow">Lesson 02</p><h2>Recognize common MBD data</h2></div>
        </div>
        <div className="concept-grid">
          <article className="concept-card concept-jt" id="what-is-jt">
            <span className="concept-tag">Topic 03 · 3D exchange</span>
            <h3>What is a JT file?</h3>
            <p>JT is a lightweight 3D file format for storing and sharing CAD models with PMI. The guide describes it as a “PDF of 3D data”: a shareable 3D model with its PMI and presentation states.</p>
            <span className="concept-note">JT means Jupiter Tessellation. It is widely used for lightweight model exchange and visualization.</span>
            <div className="concept-type-row" role="group" aria-label="Teamcenter part item and part revision icons">
              <span className="concept-type-context">Teamcenter</span>
              <span className="concept-type-item"><img src="/courses/fundamentals/icons/part-item.svg" alt="" /><span>Part item</span></span>
              <span className="concept-type-separator" aria-hidden="true">&rarr;</span>
              <span className="concept-type-item"><img src="/courses/fundamentals/icons/part-item-revision.svg" alt="" /><span>Revision</span></span>
            </div>
          </article>
          <article className="concept-card concept-qif" id="what-is-qif">
            <span className="concept-tag">Topic 04 · Quality data</span>
            <h3>What is a QIF file?</h3>
            <p>QIF (Quality Information Framework) is a standard for representing and exchanging quality and metrology data for inspection and measurement plans.</p>
            <span className="concept-note">A QIF file can include semantic PMI for use with coordinate measuring machines (CMMs).</span>
            <div className="concept-type-row" role="group" aria-label="Teamcenter QIF dataset icon">
              <span className="concept-type-context">Teamcenter</span>
              <span className="concept-type-item"><img src="/courses/fundamentals/icons/qif-dataset.svg" alt="" /><span>QIF dataset</span></span>
            </div>
          </article>
          <article className="concept-card concept-stage" id="what-is-staged-model">
            <span className="concept-tag">Topic 05 · Manufacturing</span>
            <h3>What is a Staged Model?</h3>
            <p>A staged model is a manufacturing derivative that represents a specific stage in the manufacturing process. It can include reference and basic dimensions to help communicate each step.</p>
            <span className="concept-note">The guide describes staged models as created in NX and linked to the design model.</span>
            <div className="concept-type-row" role="group" aria-label="Teamcenter manufacturing staged model item and revision icons">
              <span className="concept-type-context">Teamcenter</span>
              <span className="concept-type-item"><img src="/courses/fundamentals/icons/staged-model-item.svg" alt="" /><span>Staged model item</span></span>
              <span className="concept-type-separator" aria-hidden="true">&rarr;</span>
              <span className="concept-type-item"><img src="/courses/fundamentals/icons/staged-model-item-revision.svg" alt="" /><span>Revision</span></span>
            </div>
          </article>
        </div>
        <KnowledgeCheck questions={[
          {
            question: "How does a JT file differ from a QIF file?",
            options: [
              "JT shares lightweight 3D model content; QIF represents quality and metrology information.",
              "JT is an inspection plan format; QIF is a lightweight 3D visualization format.",
              "JT and QIF are two names for the same type of 3D model file.",
            ],
            correctIndex: 0,
            feedback: "JT is used to share lightweight 3D model content, including PMI and presentation states. QIF represents and exchanges quality and metrology information for inspection and measurement workflows.",
          },
          {
            question: "What does a staged model represent, and why might it include reference or basic dimensions?",
            options: [
              "A specific manufacturing stage, with dimensions that help communicate the features and relationships relevant at that stage.",
              "The final inspection report, with dimensions used only to record measured results.",
              "A presentation state that changes the camera view but does not represent process-stage information.",
            ],
            correctIndex: 0,
            feedback: "A staged model is a manufacturing derivative for a specific process stage. It can use reference or basic dimensions to communicate what matters at that stage.",
          },
        ]} />
      </section>

      <section className="course-section foundations-section" id="lesson-foundations">
        <div className="course-section-heading">
          <span className="section-number">03</span>
          <div><p className="eyebrow">Lesson 03 · Topic 06</p><h2>What are the five foundations of MBD?</h2></div>
        </div>
        <p className="section-lede">Together, these elements make the model an authoritative, useful product definition.</p>
        <div className="foundation-grid">
          {foundations.map((item) => (
            <article className="foundation-card" key={item.number}>
              <span className="foundation-number">{item.number}</span>
              <h3>{item.title}</h3>
              <span className="foundation-label">{item.label}</span>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <KnowledgeCheck questions={[
          {
            question: "Name the five foundations that work together in an MBD definition.",
            options: [
              "Geometry, annotations, attributes, presentation states, and the engineering bill of materials (EBOM).",
              "Geometry, drawings, inspection reports, process plans, and supplier records.",
              "Geometry, annotations, file names, revision history, and PDF cover sheets.",
            ],
            correctIndex: 0,
            feedback: "The five foundations are geometry, annotations, attributes, presentation states, and the EBOM.",
          },
          {
            question: "What does a presentation state help a reviewer understand?",
            options: [
              "A useful model orientation and which geometry or PMI is visible.",
              "Which manufacturing operation created each feature and its inspection result.",
              "The quality data exchange standard used to store metrology results.",
            ],
            correctIndex: 0,
            feedback: "Presentation states define an orientation and what to show or hide, helping reviewers interpret the model and its PMI.",
          },
        ]} />
      </section>

      <section className="course-section more-context" id="more-context">
        <div className="course-section-heading">
          <span className="section-number">04</span>
          <div><p className="eyebrow">More from the guide</p><h2>How MBD fits into the enterprise</h2></div>
        </div>

        <div className="subsection-heading"><h3>MBD maturity levels</h3><p>The guide describes a progression from drawing-centric work to an integrated Model-Based Enterprise.</p></div>
        <div className="maturity-grid">
          {maturityLevels.map((item) => (
            <article className="maturity-card" key={item.level}>
              <span>{item.level}</span><h4>{item.title}</h4><p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="subsection-heading"><h3>Cover sheet and data package</h3><p>These carry human-readable and supporting information alongside the 3D definition.</p></div>
        <div className="lesson-pair">
          <article className="info-card">
            <span className="lesson-label">Document</span>
            <h4>MBD Cover Sheet</h4>
            <p>A PDF containing human-readable information such as material specifications, required PLM attributes, trade compliance, export control, notes, parts lists, and approvals.</p>
            <p className="muted-note">The guide describes the current cover sheet as manually created in NX, with a future state rendered in Teamcenter through a designated workflow.</p>
          </article>
          <article className="info-card">
            <span className="lesson-label">Package</span>
            <h4>MBD Data Package</h4>
            <p>The cover sheet plus the files needed to manufacture or procure a part. Depending on the package, these may include a validated JT or STEP file and an Excel AS9102 form.</p>
          </article>
        </div>

        <div className="lesson-pair context-bottom">
          <article className="info-card">
            <span className="lesson-label">Quality planning</span>
            <h4>Bill of Characteristics</h4>
            <p>A structured list of product dimensions, features of size, and GD&amp;T requirements to validate against design and quality standards. A Bill of Materials lists components; a Bill of Characteristics lists measurable requirements.</p>
          </article>
          <article className="info-card why-mbd-card">
            <span className="lesson-label">Enterprise use</span>
            <h4>MBD and MBE</h4>
            <p>MBD is the product definition. Model-Based Enterprise (MBE) is the organizational reuse of that definition across engineering, manufacturing, inspection, and other downstream work.</p>
            <ul className="benefit-list">
              <li>Reduce manual re-entry and interpretation errors</li>
              <li>Improve data consistency and revision control</li>
              <li>Support automation in CAM, inspection, and CMM programming</li>
              <li>Improve collaboration across teams and suppliers</li>
            </ul>
          </article>
        </div>
      </section>

      <footer className="course-completion">
        <div><p className="eyebrow">Course complete</p><h2>Ready to explore MBD models?</h2><p>Continue with the MBD Viewers course to practice opening and navigating models.</p></div>
        <a className="button button-primary" href="/learning-paths/mbd-viewers">Next course <span aria-hidden="true">→</span></a>
      </footer>
    </main>
  );
}
