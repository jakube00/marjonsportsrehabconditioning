/* #home view. */
export default function HomeView() {
  return (
    <>
<section className="view band" id="v-home"><div className="wrap">
  <div className="grid2">
    <div>
      <h2>Question readiness</h2>
      <p className="mut sm">Bars show how many questions in each area your last answer got right.<span data-only="rsec01"> Weightings are from the assessment brief.</span></p>
      <div id="ready" style={{marginTop: '18px'}}></div>
      <div className="row" style={{marginTop: '8px'}}><button className="pri" type="button" data-go="quiz" data-mode="weak">Practise weak spots</button><button type="button" data-go="mock" data-only="rsec01">Start a mock exam</button></div>
    </div>
    <div>
      <h2 data-only="rsec01">Practical readiness</h2><h2 data-only="rsec02">Practical readiness</h2><h2 data-only="rsec03">Practical readiness</h2><h2 data-only="sthc02">Palpation readiness</h2>
      <p className="mut sm" data-only="rsec01">Best score on each “put the steps in order” drill. Stations 1–3 are 30% each, professional practice 10%.</p>
      <p className="mut sm" data-only="rsec02">Best score on each “put the steps in order” drill. Electrotherapy, mobilisation and taping are 30% each, professional practice 10%.</p>
      <p className="mut sm" data-only="rsec03">Best score on each “put the steps in order” drill. Professional practice and safety 30%, technique 35%, reasoning and conversation 35%.</p>
      <p className="mut sm" data-only="sthc02">Best score on each palpation “put the steps in order” drill.</p>
      <div id="pready" style={{marginTop: '18px'}}></div>
      <div className="row" style={{marginTop: '8px'}}><button className="sec" type="button" data-go="practical" data-only="rsec01">Rehearse a station</button><button className="sec" type="button" data-go="practical" data-only="rsec02">Rehearse a station</button><button className="sec" type="button" data-go="practical" data-only="rsec03">Rehearse a technique</button><button type="button" data-go="viva" data-only="rsec03">Practise the conversation</button><button className="sec" type="button" data-go="palpation" data-only="sthc02">Open the palpation guides</button></div>
    </div>
  </div>
  <div className="panel" style={{marginTop: '28px'}}>
    <h3>Your January assessments</h3>
    <div className="tl" id="jan"></div>
  </div>
  <div className="panel" style={{marginTop: '20px'}} data-only="rsec02">
    <div className="row" style={{justifyContent: 'space-between'}}><h3>Group presentation checklist</h3><span className="num sm mut" id="presN"></span></div>
    <p className="sm mut">What the brief asks your group to cover. Tick each one off as your slides include it.</p>
    <div className="cols2" id="presList" style={{marginTop: '8px'}}></div>
  </div>
  <div className="panel" style={{marginTop: '20px'}} data-only="rsec01">
    <h3>Where your time goes</h3>
    <div className="grid3" style={{marginTop: '12px'}}>
      <div><b>Weeks 1–2</b><p className="sm">Flashcards for terms, bones, joints and muscle actions every day. Practice questions by topic.</p></div>
      <div><b>Weeks 3–4</b><p className="sm">Weak-spot questions and one 30-question mock a week. Learn the screening procedures out loud.</p></div>
      <div><b>Final week</b><p className="sm">Full 60-question mock under time. After 12 Jan, switch fully to the practical: scripts, values and step order.</p></div>
    </div>
  </div>
  <div className="panel" style={{marginTop: '20px'}} data-only="rsec03">
    <h3>How the day runs</h3>
    <ol className="sm" style={{margin: '10px 0 0'}}>
      <li><b>Arrive</b> in clinical uniform and follow the briefing.</li>
      <li><b>Scenario:</b> you’re given a structured client scenario.</li>
      <li><b>Part A practical:</b> safe, appropriate soft tissue treatment (30 minutes in total).</li>
      <li><b>Professional conversation</b> (10 minutes, during or after): reasoning, safety, reflection.</li>
      <li><b>Part B SOAP notes:</b> write them on your own afterwards.</li>
      <li><b>Submit to Turnitin</b> within 24 hours. Both parts must be completed; the module is non-condonable.</li>
    </ol>
    <p className="sm mut" style={{marginTop: '8px'}}>Straight after the practical, jot down the client’s details, your findings and the techniques you used, so your SOAP notes are accurate.</p>
  </div>
  <div className="panel" style={{marginTop: '28px'}} data-only="rsec01">
    <h3>Partner challenge</h3>
    <p className="sm">From the STHC02 pelvis slides: choose five bony points and ask your partner to find them, then swap. Use this to pick five at random.</p>
    <div className="row" style={{marginTop: '10px'}}><button type="button" className="pri" id="pick5">Pick 5 bony points</button></div>
    <ol id="five" className="sm" style={{margin: '12px 0 0'}}></ol>
  </div>
  <p className="mut sm" style={{marginTop: '18px'}} data-only="rsec02">RSEC02 content is built from your assessment briefs and slides so far: module introduction, injury classification and mechanisms, Maitland mobilisations (upper body, lower body and spine), soft tissue healing, fracture repair and bone healing, injury psychology, therapeutic ultrasound, shoulder injuries, TENS, tendinopathies, thoracolumbar and lumbosacral injuries, pain and pain science, ankle and foot injuries, elbow and wrist injuries, cervical and craniofacial injuries, hip and thigh injuries, and knee injuries. Cryotherapy, thermotherapy and crutch walking use standard teaching.</p>
  <p className="mut sm" style={{marginTop: '18px'}} data-only="rsec03">RSEC03 content is built from your assessment brief, the module introduction and clinical note taking slides, the clinic consultation form, the red flags, contraindications and precautions session, the postural assessment practical slides and Marjon Postural Assessment Form, the clinical abbreviations list, the taught lower and upper limb soft tissue routines and aftercare, the session overviews (physiological systems for soft tissue interventions, postural assessment, soft tissue and neuromuscular techniques, the soft tissue techniques workshop, therapeutic stretching, the stretching workshop, the neuromuscular techniques workshop, soft tissue techniques of the foot and calf, thigh and hip, trunk and shoulder, and chest, arm and hand, the lower and upper limb stretching recaps, and sports massage at events with its practical) and standard Level 4 soft tissue content.</p>
  <p className="mut sm" style={{marginTop: '18px'}} data-only="rsec01">Content from your RSEC01 slides so far: introduction and body mapping, joint classification, wrist and hand, elbow, shoulder, cervical spine and head, thoracolumbar spine, knee, ankle and foot, muscle physiology, the cardiovascular system, the respiratory system, respiratory function and testing, macro- and micronutrients, and metabolism and energy systems. Pelvis, hip and shoulder content from your STHC02 slides is also included here: questions and flashcards under musculoskeletal anatomy, and palpation guides in Practical anatomy. Questions are built from the brief and standard Level 4 anatomy and physiology content. Where your lecture slides give different values or bands, go with the slides.</p>
  <div className="row" style={{marginTop: '6px'}}><button type="button" id="reset" className="sm">Reset all progress</button><span id="resetMsg" className="mut sm"></span></div>
</div></section>

    </>
  );
}
