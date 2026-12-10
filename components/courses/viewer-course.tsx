import { KnowledgeCheck } from "@/components/knowledge-check";

type ScreenshotProps = {
  file: string;
  alt: string;
  caption: string;
};

function Screenshot({ file, alt, caption }: ScreenshotProps) {
  return (
    <figure className="course-figure">
      <img src={`/courses/viewer/${file}`} alt={alt} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function ViewerCourse() {
  return (
    <main className="course-page page-shell accent-yellow-orange">
      <a className="back-link" href="/learning-paths"><span aria-hidden="true">←</span> All learning paths</a>
      <figure className="course-cover viewers-cover">
        <img src="/courses/viewers-cover.jpg" alt="How to view MBD models course artwork" />
      </figure>

      <header className="course-intro">
        <div>
          <div className="course-brand-row">
            <img className="course-brand-logo" src="/design_elements/mbd-logo.png" alt="MBD" />
            <p className="eyebrow">Course 02 <span aria-hidden="true">&#183;</span> MBD Viewers</p>
          </div>
          <h1>How to view MBD models</h1>
          <p className="course-lede">Practice opening, inspecting, and navigating 3D product definition in Teamcenter Active Workspace and JT2Go.</p>
        </div>
        <aside className="course-start-card">
          <span className="course-start-label">In this course</span>
          <strong>3 practical modules</strong>
          <span>Teamcenter browser, design package PDF, and JT2Go</span>
          <a className="button button-primary" href="#teamcenter-browser">Start learning <span aria-hidden="true">↓</span></a>
        </aside>
      </header>

      <section className="prereq-panel" aria-labelledby="viewer-prep-title">
        <div>
          <p className="eyebrow">Before you begin</p>
          <h2 id="viewer-prep-title">Access and setup</h2>
          <p>Have Teamcenter Active Workspace access and JT2Go 2512 installed from your organization’s Software Center. The course uses part number <strong>LG1019918</strong> for its examples.</p>
        </div>
        <div className="prep-list">
          <div><span>01</span><p>Complete the MBD Fundamentals path first.</p></div>
          <div><span>02</span><p>Launch JT2Go once and accept its terms before opening a JT attachment.</p></div>
          <div><span>03</span><p>If JT2Go asks to copy settings from an earlier version, the guide selects “Do not ask again” and “No.”</p></div>
        </div>
      </section>

      <nav className="course-toc" aria-label="Course contents">
        <span>Course contents</span>
        <a href="#teamcenter-browser">01 · Teamcenter browser</a>
        <a href="#design-package">02 · Design package PDF</a>
        <a href="#jt2go">03 · Navigate JT2Go</a>
      </nav>

      <section className="course-section viewer-module" id="teamcenter-browser">
        <div className="course-section-heading">
          <span className="section-number">01</span>
          <div><p className="eyebrow">Module 01</p><h2>View a 3D model in Teamcenter</h2></div>
        </div>
        <div className="viewer-intro-grid">
          <p className="section-lede">Open a part fully, switch its content panel to the 3D viewer, and use the model views to review PMI.</p>
          <div className="mouse-key"><strong>Mouse controls</strong><span><b>MB1</b> rotate</span><span><b>MB2</b> pan</span><span><b>Wheel</b> zoom</span></div>
        </div>
        <ol className="viewer-steps">
          <li className="viewer-step"><span className="viewer-step-number">01</span><div><h3>Find and open the part</h3><p>Sign in to Teamcenter Active Workspace, search for <strong>LG1019918</strong>, and use the Open control to open the part fully. The cover sheet appears in the preview.</p></div></li>
          <li className="viewer-step"><span className="viewer-step-number">02</span><div><h3>Switch to the 3D viewer</h3><p>Select <strong>Content</strong>, then change the panel menu from <strong>Details</strong> to <strong>3D</strong>. The viewer displays the model beside the EBOM.</p></div></li>
          <li className="viewer-step"><span className="viewer-step-number">03</span><div><h3>Orient the model</h3><p>Click in the 3D window. Hold MB1 and drag to rotate; hold MB2 and drag to pan. Use the MB2 scroll wheel to zoom.</p></div></li>
          <li className="viewer-step"><span className="viewer-step-number">04</span><div><h3>Use full screen and show PMI</h3><p>Open full screen for more graphics space and the full viewer toolbar. Use the toolbar or the “three dots” menu to open PMI and model view controls. Exit full screen to return to the dual view.</p></div></li>
          <li className="viewer-step"><span className="viewer-step-number">05</span><div><h3>Inspect a model view</h3><p>Choose <strong>02-DATUM-REF-FRAME</strong> and select Datum A. Its associated faces highlight in the model; this visual response helps connect an annotation to the geometry it controls.</p></div></li>
        </ol>
        <div className="course-media-grid">
          <Screenshot file="viewer-page-03-02.png" alt="Teamcenter Active Workspace item page with the content preview" caption="Open the item fully to see its preview and 3D content." />
          <Screenshot file="viewer-page-04-01.png" alt="Teamcenter content panel menu with the 3D option selected" caption="Switch the Content panel from Details to 3D." />
          <Screenshot file="viewer-page-04-02.png" alt="Diagram showing JT2Go mouse controls for rotate, pan, and zoom" caption="MB1 rotates, MB2 pans, and the scroll wheel zooms." />
          <Screenshot file="viewer-page-05-03.png" alt="JT2Go PMI panel showing model views and visibility checkboxes" caption="Use the PMI panel to choose which model views are visible." />
          <Screenshot file="viewer-page-06-01.png" alt="3D component with geometry associated with Datum A highlighted" caption="Selecting Datum A highlights its associated faces." />
        </div>
        <KnowledgeCheck questions={[
          {
            question: "In Active Workspace, how do you switch from the item details to the 3D model?",
            options: [
              "Open the Content panel and change its view from Details to 3D.",
              "Open Attachments and download the EBOM as a PDF.",
              "Select a PMI callout in the cover sheet to open the model view.",
            ],
            correctIndex: 0,
            feedback: "In the item's Content panel, switch the panel view from Details to 3D to display the model beside the EBOM.",
          },
          {
            question: "When Datum A is selected and faces highlight, what does that visual response tell you?",
            options: [
              "It shows geometry associated with the selected PMI; the callout and requirements still define the control.",
              "It proves the part passes every requirement that references Datum A.",
              "It changes the model geometry so the selected faces become the datum feature.",
            ],
            correctIndex: 0,
            feedback: "The highlight helps connect PMI to associated geometry. It does not prove acceptance or change the part; interpret the full callout and applicable requirements.",
          },
        ]} />
      </section>

      <section className="course-section viewer-module" id="design-package">
        <div className="course-section-heading">
          <span className="section-number">02</span>
          <div><p className="eyebrow">Module 02</p><h2>Open the JT model from a design package</h2></div>
        </div>
        <p className="section-lede">A design package combines a cover sheet with attached product data. Open the downloaded PDF in a desktop reader so you can access its embedded JT file.</p>
        <ol className="viewer-steps">
          <li className="viewer-step"><span className="viewer-step-number">01</span><div><h3>Download the design package</h3><p>In Active Workspace, leave full screen and open the <strong>Attachments</strong> tab. In the Files area, locate <strong>Data Package LG1019918_A.pdf</strong> and download it.</p><p className="course-caution"><strong>Keep the PLM link in mind:</strong> a downloaded copy is temporary and is no longer tied to Teamcenter. Return to Active Workspace and download again when you need the latest files.</p></div></li>
          <li className="viewer-step"><span className="viewer-step-number">02</span><div><h3>Open the PDF from your Downloads folder</h3><p>Use <strong>Show in Folder</strong> and open the PDF in Adobe rather than inside the browser. Review the cover sheet, then select the PDF’s Attachments icon to see the embedded JT file.</p></div></li>
          <li className="viewer-step"><span className="viewer-step-number">03</span><div><h3>Open the JT attachment</h3><p>Double-click the JT attachment to open it in JT2Go. If a file-open prompt appears, follow your organization’s approved file-handling practice. On first use, launch JT2Go from the Start menu and accept its terms to initialize it.</p></div></li>
        </ol>
        <div className="course-media-grid">
          <Screenshot file="viewer-page-07-01.png" alt="Teamcenter Attachments tab showing the Data Package PDF in the Files area" caption="Find the current design package under Attachments → Files." />
          <Screenshot file="viewer-page-08-01.png" alt="Adobe PDF Attachments pane showing the embedded LG1019918 JT file" caption="Open the PDF’s Attachments pane to locate the JT file." />
          <Screenshot file="viewer-page-08-02.png" alt="File-open prompt for the embedded JT attachment" caption="JT2Go opens the embedded JT attachment after confirmation." />
        </div>
        <KnowledgeCheck questions={[
          {
            question: "Where do you find and open the JT file in the design package?",
            options: [
              "Download the PDF from Teamcenter, open it in a desktop PDF reader, and use the PDF's Attachments pane to open the JT file in JT2Go.",
              "Open the cover sheet in the browser and select its material property to launch JT2Go.",
              "Download the JT from the Teamcenter EBOM and rename it to match the PDF.",
            ],
            correctIndex: 0,
            feedback: "Find the PDF under the item's Attachments in Teamcenter. In a desktop PDF reader, open its Attachments pane and launch the embedded JT file in JT2Go.",
          },
          {
            question: "Why return to Teamcenter when you need the latest design package?",
            options: [
              "A downloaded copy is detached from Teamcenter and may not include later revisions.",
              "Teamcenter automatically deletes the PDF as soon as JT2Go opens it.",
              "The desktop PDF reader cannot display the cover sheet more than once.",
            ],
            correctIndex: 0,
            feedback: "A downloaded package is a snapshot and is no longer tied to the managed Teamcenter item. Download a current copy when you need the latest files.",
          },
        ]} />
      </section>

      <section className="course-section viewer-module" id="jt2go">
        <div className="course-section-heading">
          <span className="section-number">03</span>
          <div><p className="eyebrow">Module 03</p><h2>Navigate and inspect in JT2Go</h2></div>
        </div>
        <p className="section-lede">Use model views and the PMI tree to explore product definition, then move from PMI to geometry and take simple measurements.</p>
        <ol className="viewer-steps">
          <li className="viewer-step"><span className="viewer-step-number">01</span><div><h3>Show model views and PMI</h3><p>In Project Workspace, open <strong>Model Views</strong> or <strong>PMI</strong>. Use the view controls to turn views on or off, and double-click a model view to activate it in the graphics window.</p></div></li>
          <li className="viewer-step"><span className="viewer-step-number">02</span><div><h3>Review visual response and display instances</h3><p>In <strong>02-DATUM-REF-FRAME</strong>, select Datum E and inspect the highlighted surfaces. Then open <strong>04-INNER-FEATURES</strong> and select Datum E again. The same associated faces highlight because the PMI display instance is reused across model views.</p></div></li>
          <li className="viewer-step"><span className="viewer-step-number">03</span><div><h3>Find PMI from selected geometry</h3><p>Open <strong>01-MODEL-ONLY</strong>, select the Manufacturing toolbar, and make sure <strong>Enable PMI</strong> is on. Turn on <strong>Toggle Feature</strong> and select a hole. JT2Go displays related PMI, including the hole callout and surface finish callouts associated with the selected geometry. The result is temporary; use Clear or switch views to remove it.</p></div></li>
          <li className="viewer-step"><span className="viewer-step-number">04</span><div><h3>Measure a distance or diameter</h3><p>On the Analysis toolbar, enable 3D Measurement and choose a Simple Measurement. For distance, select two parallel faces on a rib; the guide prefers faces over edges for this measurement. For a hole diameter, select a connector through-hole. Use Clear All to remove measurements.</p></div></li>
        </ol>
        <div className="course-media-grid">
          <Screenshot file="viewer-page-09-01.png" alt="JT2Go Project Workspace with the Model Views panel active" caption="Open the Model Views tab in Project Workspace." />
          <Screenshot file="viewer-page-09-02.png" alt="JT2Go PMI tree and Model Views tree in Project Workspace" caption="The PMI tree and Model Views tree expose available annotations and views." />
          <Screenshot file="viewer-page-10-02.png" alt="JT model showing selected Datum E and its highlighted associated faces" caption="Selecting Datum E displays its visual response on the part." />
          <Screenshot file="viewer-page-11-01.png" alt="Same Datum E visual response shown from a different view of the component" caption="The same PMI can appear in more than one model view through a display instance." />
          <Screenshot file="viewer-page-11-02.png" alt="JT2Go Manufacturing toolbar with Toggle Feature highlighted" caption="Use Toggle Feature to find PMI associated with selected geometry." />
          <Screenshot file="viewer-page-12-02.png" alt="JT model with selected hole geometry and related PMI displayed" caption="Selecting a feature can reveal its related hole and surface finish PMI." />
          <Screenshot file="viewer-page-13-01.png" alt="JT2Go Analysis toolbar with Enable 3D Measurement, Simple Measurement, and Clear All controls visible" caption="Enable 3D Measurement and choose a measurement tool; use Clear All to remove the results." />
          <Screenshot file="viewer-page-13-02.png" alt="JT2Go distance measurement displayed on a rib" caption="Example distance measurement between parallel faces: 0.05 in." />
          <Screenshot file="viewer-page-13-03.png" alt="JT2Go diameter measurement displayed on a connector hole" caption="Example diameter measurement for a through-hole: 0.15 in." />
        </div>
        <KnowledgeCheck questions={[
          {
            question: "How do you activate a model view in JT2Go?",
            options: [
              "Open Model Views in Project Workspace and double-click the view you want to display.",
              "Choose Simple Measurement and click the view name twice.",
              "Select a face in the PMI tree to permanently change the active view.",
            ],
            correctIndex: 0,
            feedback: "Open Model Views in Project Workspace and double-click a view to activate it in the graphics window.",
          },
          {
            question: "Which command helps find PMI associated with selected geometry, and what simple measurements does this lesson demonstrate?",
            options: [
              "Enable PMI and use Toggle Feature; Simple Measurement can show a distance between faces or a hole diameter.",
              "Use Model Views to calculate a surface finish value and export it to QIF.",
              "Use Clear All to find related PMI, then use Toggle Feature to measure the hole.",
            ],
            correctIndex: 0,
            feedback: "With PMI enabled, Toggle Feature can reveal PMI related to selected geometry. Simple Measurement demonstrates a distance between parallel faces and a hole diameter; clear the results when finished.",
          },
        ]} />
      </section>

      <footer className="course-completion">
        <div><p className="eyebrow">Course complete</p><h2>Continue building your MBD skills</h2><p>Next, connect model-based definition to geometric dimensioning and tolerancing.</p></div>
        <a className="button button-primary" href="/learning-paths/gdt-training">Next course: GD&amp;T <span aria-hidden="true">→</span></a>
      </footer>
    </main>
  );
}
