import { KnowledgeCheck } from "@/components/knowledge-check";

type CourseFigureProps = {
  file: string;
  alt: string;
  caption: string;
};

function CourseFigure({ file, alt, caption }: CourseFigureProps) {
  return (
    <figure className="gdt-figure">
      <img src={`/courses/gdt/${file}`} alt={alt} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const objectives = [
  "Locate a PMI annotation in a 3D part, select its associated geometry, and confirm its visual response for a downstream use case.",
  "Identify which features and controls apply at each manufacturing stage by comparing an in-process model with a finished-part definition.",
  "Choose whether straightness, circularity, or cylindricity matches each form-control requirement, and state the scope of each tolerance zone.",
  "Identify controlled surfaces and datum references from a profile callout and its visual response in an MBD model.",
  "Identify missing setup, datum, measurement, or acceptance information in an inspection handoff, and prepare questions for the inspector.",
];

const courseQuestions = [
  {
    question: "Is the pin-and-indicator setup shown for the bushing checking axis straightness?",
    answer:
      "No. In the session, the instructor distinguishes that rotating pin setup from an axis-straightness evaluation and describes it as closer to a runout-style check. Choose the inspection setup from the actual control and drawing, and confirm it with inspection engineering."
  },
  {
    question: "Can cylindricity be measured on a spool?",
    answer:
      "Yes. The session demonstrates measurements at circular sections along the part using a Rondcom 54 to assess the cylindrical form over its length. It also discusses vision equipment when its software can evaluate the sections appropriately. Confirm the setup, equipment capability, and inspection method for the part."
  },
  {
    question: "Would a continuous feature modifier locate the separated spool lands to each other?",
    answer:
      "No. The discussion says it can address size treatment, but the separate lands can still be round and straight without being located to one another. Use a separate, appropriate control when their relationship matters."
  },
  {
    question: "How can I tell which surface a profile applies to in an MBD model?",
    answer:
      "Select or query the PMI in a 3D viewer and use its visual response to see the associated geometry highlighted. Check the highlighted surfaces against the complete annotation; the visual response shows association, while the callout and specification define the requirement."
  },
  {
    question: "Does the profile example control size?",
    answer:
      "The recording discusses this in the context of a particular spool example and how the callout is dimensioned and evaluated. It does not establish a universal rule for every profile callout. Confirm the intended size limits from the complete requirement, applicable standard, and GD&T subject matter review."
  },
  {
    question: "Was the example profile tolerance value validated against process data?",
    answer:
      "Participants asked how the example value was established, and the presenter called for reviewing the numbers. Treat it as a discussion example until design intent, process data, measurement capability, and technical review establish an approved value."
  },
  {
    question: "Does checking profile always require a CMM?",
    answer:
      "No. The session discusses CMMs, other measurement systems, and purpose-built gages. The method must evaluate the specified tolerance zone and datum setup, and it must follow the approved inspection process."
  },
  {
    question: "Can cylindricity be applied to a cone?",
    answer:
      "No. Cylindricity controls cylindrical form. The session points to profile for the conical surface example; choose the control from the design intent and verify the complete requirement against the applicable standard."
  }
];

export function GdtCourse() {
  return (
    <main className="course-page page-shell gdt-course accent-orange">
      <a className="back-link" href="/learning-paths"><span aria-hidden="true">←</span> All learning paths</a>

      <header className="gdt-hero">
        <div className="gdt-hero-copy">
          <div className="course-brand-row">
            <span className="gdt-brand-window"><img src="/courses/gdt/gdt-logo-source.png" alt="GD&amp;T" /></span>
            <p className="eyebrow">Course 03 &#183; Geometric Dimensioning and Tolerancing (GD&amp;T)</p>
          </div>
          <h1>Use GD&amp;T to communicate design intent in 3D</h1>
          <p className="course-lede">A practical, MBD-focused introduction to the GD&amp;T topics that help teams define, make, and inspect a part.</p>
        </div>
        <aside className="gdt-wiifm" aria-labelledby="gdt-wiifm-title">
          <span className="course-start-label">What you’ll get from this course</span>
          <h2 id="gdt-wiifm-title">Turn a requirement into a shared 3D understanding.</h2>
          <p>Connect the reason for a control to its PMI, the surfaces it applies to, and the inspection discussion that follows.</p>
          <a className="button button-primary" href="#mbd-why">Start learning <span aria-hidden="true">↓</span></a>
        </aside>
      </header>

      <section className="gdt-objectives" aria-labelledby="gdt-objectives-title">
        <div className="gdt-objectives-intro">
          <p className="eyebrow">After this course, you can</p>
          <h2 id="gdt-objectives-title">Put the ideas to work</h2>
          <p>This course applies GD&amp;T concepts in an MBD setting. It assumes you have basic familiarity with GD&amp;T; it is not a complete GD&amp;T fundamentals course.</p>
        </div>
        <ul className="gdt-objective-list">
          {objectives.map((objective, index) => (
            <li key={objective}><span>{String(index + 1).padStart(2, "0")}</span><p>{objective}</p></li>
          ))}
        </ul>
      </section>

      <nav className="course-toc gdt-toc" aria-label="Course contents">
        <span>Course contents</span>
        <a href="#mbd-why">01 · MBD application</a>
        <a href="#design-intent">02 · Design intent</a>
        <a href="#form-tolerances">03 · Tolerances of form</a>
        <a href="#profile">04 · Profile</a>
        <a href="#inspection">05 · Inspection</a>
        <a href="#course-questions">06 · Questions &amp; answers</a>
      </nav>

      <section className="course-section gdt-module" id="mbd-why">
        <div className="course-section-heading">
          <span className="section-number">01</span>
          <div><p className="eyebrow">MBD application · Why?</p><h2>Put product definition where the team can use it</h2></div>
        </div>
        <p className="section-lede">GD&amp;T states how a feature is allowed to vary. MBD connects those requirements to the 3D model and the geometry they describe.</p>
        <div className="gdt-card-grid gdt-two-cards">
          <article className="gdt-card">
            <span className="gdt-card-label">The purpose</span>
            <h3>Make the requirement clear</h3>
            <p>People can review the model, its PMI, and the associated geometry together. That gives design, manufacturing, and inspection a shared place to understand the definition.</p>
          </article>
          <article className="gdt-card">
            <span className="gdt-card-label">The MBD difference</span>
            <h3>Connect annotation to geometry</h3>
            <p>A 3D view can show which face or feature an annotation applies to. A drawing may still be part of a workflow; MBD makes the authoritative product definition and its digital use explicit.</p>
          </article>
        </div>
        <div className="gdt-takeaway"><strong>Keep in mind</strong><p>A model view helps people interpret PMI. It does not replace the applicable specification or the need to verify that a part meets its requirements.</p></div>
        <KnowledgeCheck questions={[
          {
            question: "What does viewing PMI together with the 3D model make easier to understand?",
            options: [
              "The relationship between an annotation and the geometry it applies to.",
              "Whether the part has passed inspection without reviewing the callout.",
              "Which measurement equipment must be used for every tolerance.",
            ],
            correctIndex: 0,
            feedback: "Viewing PMI with the model helps teams connect the annotation to its associated geometry. The callout and applicable specification still define the requirement.",
          },
          {
            question: "Does a highlighted surface by itself establish the complete GD&T requirement or acceptance decision?",
            options: [
              "No. Use the highlight to find associated geometry, then interpret the complete callout and specification.",
              "Yes. The highlighted color indicates the tolerance value and acceptance limit.",
              "Yes. A visual response replaces the datum references in the callout.",
            ],
            correctIndex: 0,
            feedback: "The visual response identifies associated geometry; it does not convey the full technical meaning or acceptance decision by itself. Check the complete callout and applicable requirements.",
          },
        ]} />
      </section>

      <section className="course-section gdt-module" id="design-intent">
        <div className="course-section-heading">
          <span className="section-number">02</span>
          <div><p className="eyebrow">Design intent</p><h2>Start with what the part must do</h2></div>
        </div>
        <p className="section-lede">Design intent links a part’s function to its geometry and requirements. A useful definition tells the next person what matters, where it matters, and how the requirement should be understood.</p>
        <div className="gdt-intent-grid">
          <div className="gdt-intent-step"><span>01</span><h3>Function</h3><p>What does this feature do in the assembly or process?</p></div>
          <div className="gdt-intent-step"><span>02</span><h3>Geometry</h3><p>Which surface, feature, or relationship carries that function?</p></div>
          <div className="gdt-intent-step"><span>03</span><h3>Requirement</h3><p>What characteristic needs control, and what references explain it?</p></div>
          <div className="gdt-intent-step"><span>04</span><h3>Verification</h3><p>What must manufacturing or inspection understand to check it?</p></div>
        </div>
        <aside className="gdt-process-panel" id="in-process">
          <div>
            <span className="gdt-card-label">In-process model · In-process GD&amp;T</span>
            <h3>Show the definition for the stage being worked</h3>
            <p>A manufacturing-stage model can communicate the features and controls relevant to an operation, while the completed-part definition communicates the final product requirements.</p>
          </div>
          <ol className="gdt-process-steps">
            <li><span>Stage model</span><strong>What is present and controlled now?</strong></li>
            <li><span>Process transition</span><strong>What changes in the next operation?</strong></li>
            <li><span>Finished definition</span><strong>What must the completed part satisfy?</strong></li>
          </ol>
        </aside>
        <p className="gdt-small-note">Use the organization’s approved method to identify process-stage models and requirements so they cannot be confused with the finished-part definition.</p>
        <KnowledgeCheck questions={[
          {
            question: "What sequence helps carry design intent into a useful requirement?",
            options: [
              "Connect function to geometry, state the requirement and references, then consider verification.",
              "Choose inspection equipment first, then assign geometry and function to match it.",
              "Select a tolerance symbol, then decide what the part is intended to do.",
            ],
            correctIndex: 0,
            feedback: "Start with feature function, identify the geometry that carries it, state the requirement and references, then consider what manufacturing or inspection needs to verify.",
          },
          {
            question: "How does an in-process model differ from the finished-part definition?",
            options: [
              "It communicates features and controls relevant to a manufacturing stage; the finished definition communicates final product requirements.",
              "It replaces the finished definition and removes controls that no longer need inspection.",
              "It is only a camera view and does not communicate stage-specific product information.",
            ],
            correctIndex: 0,
            feedback: "An in-process model can communicate the definition relevant to an operation, while the finished-part definition communicates requirements for the completed product.",
          },
        ]} />
      </section>

      <section className="course-section gdt-module" id="form-tolerances">
        <div className="course-section-heading">
          <span className="section-number">03</span>
          <div><p className="eyebrow">Tolerances of form</p><h2>Choose the control by the form you need to describe</h2></div>
        </div>
        <p className="section-lede">These controls describe different aspects of shape. Identify the feature and the extent being controlled before discussing how to inspect it.</p>
        <div className="gdt-form-grid">
          <article className="gdt-form-card" id="straightness">
            <span className="gdt-card-label">Straightness</span>
            <h3>How straight is a line element or axis?</h3>
            <p>Surface straightness concerns individual line elements on a surface. Axis straightness concerns the derived axis of a feature of size. The callout tells you which one applies.</p>
            <p className="gdt-example"><strong>Ask:</strong> Is the requirement attached to the surface, or to the feature’s axis?</p>
          </article>
          <article className="gdt-form-card" id="circularity">
            <span className="gdt-card-label">Circularity</span>
            <h3>How round is each circular section?</h3>
            <p>Circularity (roundness) addresses the form of circular line elements in cross-section. It does not, by itself, locate that feature relative to another feature.</p>
            <p className="gdt-example"><strong>Ask:</strong> Which cross-section or surface is identified by the requirement?</p>
          </article>
          <article className="gdt-form-card gdt-form-card-wide" id="cylindricity">
            <div>
              <span className="gdt-card-label">Cylindricity</span>
              <h3>How does the full cylindrical surface hold its form?</h3>
              <p>Cylindricity considers the surface over the length of the cylindrical feature, rather than a single circular section. Use the actual callout and governing standard to determine the requirement and its verification.</p>
            </div>
            <CourseFigure file="cylindricity-zone.jpeg" alt="Technical illustration of a cylindrical part and the cylindricity tolerance zone surrounding its surface" caption="Conceptual view: cylindricity evaluates the cylindrical surface as a whole. Interpret the specific requirement from its complete callout and governing standard." />
          </article>
        </div>
        <div className="gdt-takeaway"><strong>Compare the scope</strong><p>Straightness can address a line element or an axis; circularity addresses circular sections; cylindricity addresses the cylindrical surface along its length. These controls are not interchangeable.</p></div>
        <KnowledgeCheck questions={[
          {
            question: "Match each form control to its scope: straightness, circularity, and cylindricity.",
            options: [
              "Straightness: line element or axis; circularity: circular section; cylindricity: cylindrical surface over its length.",
              "Straightness: full cylindrical surface; circularity: axis location; cylindricity: one circular section.",
              "Straightness: position between datums; circularity: surface profile; cylindricity: angle between faces.",
            ],
            correctIndex: 0,
            feedback: "Straightness can address a line element or axis, circularity addresses circular sections, and cylindricity addresses the cylindrical surface along its length. Confirm the exact scope from the complete callout.",
          },
          {
            question: "Why should these controls not be treated as interchangeable?",
            options: [
              "They describe different features or extents of form, so the control must match the requirement.",
              "They all describe the same form, but use different symbols for different industries.",
              "They differ only in how the result is displayed in the 3D model.",
            ],
            correctIndex: 0,
            feedback: "Each control describes a different scope. Use design intent, the complete callout, and the governing specification to determine what is controlled.",
          },
        ]} />
      </section>

      <section className="course-section gdt-module" id="profile">
        <div className="course-section-heading">
          <span className="section-number">04</span>
          <div><p className="eyebrow">Profile</p><h2>Use profile to describe a surface relative to its definition</h2></div>
        </div>
        <p className="section-lede">A profile requirement sets a tolerance zone around the true profile of the identified surface. Datum references, when included, establish how that zone is oriented or located.</p>
        <div className="gdt-profile-layout">
          <div className="gdt-model-practice-preview">
            <div className="gdt-model-preview-stage">
              <div className="gdt-model-preview-bar">
                <span>JT model viewer slot</span>
                <span className="gdt-preview-badge">Sample layout</span>
              </div>
              <CourseFigure file="profile-model.png" alt="Static preview image of a 3D component model with a surface profile feature control frame and datum references" caption="Static preview image from the source deck. The planned JT model will let learners select PMI and inspect its associated geometry." />
              <p className="gdt-model-preview-note">Interactive model not connected yet</p>
            </div>
            <aside className="gdt-course-video-preview" aria-label="Core course video sample placement">
              <span className="gdt-video-play" aria-hidden="true">&#9654;</span>
              <div>
                <p className="eyebrow">Core lesson video</p>
                <h3>Read the profile callout</h3>
                <p>A short segment from the GD&amp;T course video, paired with this model activity and its transcript.</p>
              </div>
              <span className="gdt-preview-badge">Sample layout</span>
            </aside>
          </div>
          <div className="gdt-profile-copy">
            <div className="gdt-card">
              <span className="gdt-card-label">In the model</span>
              <h3>Read the complete profile callout</h3>
              <p>Find the profile feature control frame attached to the surface. Read its tolerance value and datum references, then use the model's visual response to confirm which geometry it applies to.</p>
              <ul className="gdt-check-list">
                <li>Which surface is controlled?</li>
                <li>What is the stated tolerance?</li>
                <li>Are datums referenced, and what do they establish?</li>
                <li>How does the model view identify the applicable geometry?</li>
              </ul>
            </div>
            <div className="gdt-caution"><strong>Profile is not a universal replacement</strong><p>Profile controls the shape of an identified surface. Other controls may be a better choice when the requirement concerns straightness, roundness, a cylinder&apos;s overall form, or alignment to another feature. Choose based on what the part needs and the complete callout; do not swap a control without engineering review.</p></div>
          </div>
        </div>
        <div className="gdt-takeaway"><strong>In an MBD review</strong><p>Select the PMI and confirm the intended geometry highlights. Then read the full annotation and references; visual association alone does not establish the technical meaning.</p></div>
        <KnowledgeCheck questions={[
          {
            question: "What should you inspect to understand which surface a profile requirement applies to?",
            options: [
              "Select or query the PMI, inspect its visual response, and read the complete callout and datum references.",
              "Use the highlight color alone to determine the tolerance zone and datums.",
              "Assume profile applies to every surface visible in the current model view.",
            ],
            correctIndex: 0,
            feedback: "The visual response helps identify associated geometry. The complete annotation and references establish the requirement and its scope.",
          },
          {
            question: "Can you assume every profile callout controls size?",
            options: [
              "No. It depends on the complete specification and its interpretation.",
              "Yes. Every profile tolerance automatically defines size limits.",
              "Yes, but only when the model view highlights the full part.",
            ],
            correctIndex: 0,
            feedback: "Do not assume profile always controls size. Confirm the intended limits from the complete specification and qualified technical review.",
          },
        ]} />
      </section>

      <section className="course-section gdt-module" id="inspection">
        <div className="course-section-heading">
          <span className="section-number">05</span>
          <div><p className="eyebrow">Inspection</p><h2>Carry the requirement through to verification</h2></div>
        </div>
        <p className="section-lede">Inspection starts with the specified characteristic and the complete requirement. The measurement approach must match the feature, tolerance, datum setup, and approved acceptance criteria.</p>
        <div className="gdt-inspection-grid">
          <div className="gdt-card">
            <span className="gdt-card-label">A useful handoff</span>
            <ol className="gdt-inspection-list">
              <li><span>01</span><p><strong>Find it.</strong> Locate the PMI and the geometry it applies to.</p></li>
              <li><span>02</span><p><strong>Understand it.</strong> Confirm the controlled feature, scope, datums, and governing specification.</p></li>
              <li><span>03</span><p><strong>Plan it.</strong> Agree with inspection on a method that evaluates the stated requirement.</p></li>
              <li><span>04</span><p><strong>Resolve gaps.</strong> Clarify ambiguous or incomplete definition before relying on a measurement result.</p></li>
            </ol>
          </div>
          <div className="gdt-inspection-aside">
            <span className="gdt-card-label">Keep the evidence aligned</span>
            <h3>One setup does not answer every question</h3>
            <p>A simple indicator check may help demonstrate a local condition, but it does not automatically evaluate every axis, surface, or full-length form requirement. Method selection belongs with the applicable specification and qualified inspection process.</p>
            <p className="gdt-example"><strong>Examples of methods:</strong> CMM, roundness/cylindricity equipment, vision systems, or suitable gages may be used depending on the requirement and approved process.</p>
          </div>
        </div>
        <div className="gdt-discussion-prompt"><span>Before handoff</span><p>Can the inspector find the requirement, identify the controlled geometry, understand its references, and determine how the result will be judged?</p></div>
        <KnowledgeCheck questions={[
          {
            question: "What information should an inspection handoff make clear?",
            options: [
              "The PMI and controlled geometry, tolerance scope, datums, governing requirements, and unresolved verification questions.",
              "Only the part number and preferred inspection equipment.",
              "A screenshot of the highlighted geometry, without the callout or acceptance criteria.",
            ],
            correctIndex: 0,
            feedback: "A useful handoff lets inspection find the PMI and geometry, understand the characteristic and references, plan a suitable method, and resolve gaps before relying on results.",
          },
          {
            question: "Does every GD&T requirement need to be checked on a CMM?",
            options: [
              "No. Use a method that evaluates the stated requirement and follows the approved process.",
              "Yes. A CMM is required for every geometric tolerance, regardless of feature or setup.",
              "No. A visual check is sufficient for every form and profile requirement.",
            ],
            correctIndex: 0,
            feedback: "A CMM is one possible method. The selected method must evaluate the actual requirement and follow the approved inspection process; suitable alternatives depend on the feature and specification.",
          },
        ]} />
      </section>

      <section className="gdt-advanced" aria-labelledby="gdt-advanced-title">
        <div>
          <p className="eyebrow">Optional practice · Advanced example</p>
          <h2 id="gdt-advanced-title">Return to the spool example</h2>
          <p>Use the spool/bushing case from the source material after the core topics. Treat it as a discussion exercise: identify the functional surfaces, state the design intent, find the PMI in the 3D view, and list the inspection questions that remain.</p>
        </div>
        <div className="gdt-advanced-card">
          <span>Discuss with your team</span>
          <ol>
            <li>Which surfaces interact in service?</li>
            <li>What requirement communicates that intent?</li>
            <li>Does the model view make the controlled geometry clear?</li>
            <li>What needs GD&amp;T or inspection SME confirmation?</li>
          </ol>
          <p>Do not treat example tolerance values as approved limits without confirming their basis.</p>
        </div>
        <div className="gdt-advanced-media">
          <CourseFigure
            file="spool-profile-example.png"
            alt="Spool model with four cylindrical surfaces highlighted in green and a profile control callout connected to the highlighted features"
            caption="Spool example from the source deck. The selected surfaces and associated PMI appear together; confirm the complete requirement before interpreting the shown values."
          />
          <CourseFigure
            file="bushing-section-example.png"
            alt="Sectioned bushing model with its inner cylindrical surface highlighted and alternative profile and circularity callouts"
            caption="Bushing example from the source deck. Compare the highlighted bore and callouts with function and the complete specification; sample values are illustrative."
          />
        </div>
      </section>

      <section className="course-section gdt-module" id="course-questions" aria-labelledby="course-questions-title">
        <div className="course-section-heading">
          <span className="section-number">06</span>
          <div><p className="eyebrow">Review the key distinctions</p><h2 id="course-questions-title">Questions &amp; answers</h2></div>
        </div>
        <p className="section-lede">These answers capture questions discussed in the recorded session. Items that need technical validation are called out in the answers.</p>
        <div className="gdt-faq-grid">
          {courseQuestions.map((item) => (
            <article className="gdt-faq-card" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
        <p className="gdt-faq-note">Use the complete requirement, applicable standard, and approved inspection process for engineering or acceptance decisions.</p>
      </section>

      <footer className="course-completion">
        <div><p className="eyebrow">Course complete</p><h2>Continue to PMI workflows</h2><p>Next, practice creating, organizing, and finding PMI in the Teamcenter Fundamentals path.</p></div>
        <a className="button button-primary" href="/learning-paths/teamcenter-fundamentals">Next course: Teamcenter <span aria-hidden="true">→</span></a>
      </footer>
    </main>
  );
}
