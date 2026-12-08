/* #practical view. */
export default function PracticalView() {
  return (
    <>
<section className="view band" id="v-practical"><div className="wrap">
  <h2 data-only="rsec02">Therapeutic skills practical</h2>
  <p className="mut" data-only="rsec02">A 30-minute carousel of three 10-minute stations. At electrotherapy and taping you’re given a scenario and allocated one option (TUS <i>or</i> TENS; athletic <i>or</i> kinesiology tape), so learn both. Expect questions on your rationale throughout.</p>
  <h2 data-only="rsec03">Practical clinical assessment</h2>
  <p className="mut" data-only="rsec03">30 minutes, individual. You get a client scenario, choose and justify your techniques, and treat safely. Massage, stretching and neuromuscular techniques are all named in the criteria, so learn each one.</p>
  <h2 data-only="rsec01">Health screening practical</h2>
  <p className="mut" data-only="rsec01">A 15-minute carousel of three stations. You'll be given one test per station (e.g. PEF <i>or</i> spirometry), so learn both options.</p>
  <div className="chips" id="stChips" style={{margin: '16px 0'}}></div>
  <div id="stBody"></div>
  <div className="grid2" data-only="rsec03" style={{marginTop: '10px'}}>
    <div className="panel"><h3>Contraindication triage</h3><div className="scroll" style={{marginTop: '8px'}}><table><tbody>
      <tr><td><b>Do not treat, refer</b></td><td>Suspected DVT, red flags (unexplained weight loss, night pain, cauda equina signs)</td></tr>
      <tr><td><b>Postpone</b></td><td>Fever or acute illness, contagious skin condition</td></tr>
      <tr><td><b>Avoid the area</b></td><td>Acute injury, open wound, bruise, varicose veins, recent fracture or surgery</td></tr>
      <tr><td><b>Modify and monitor</b></td><td>Anticoagulants, diabetes or reduced sensation, osteoporosis, pregnancy, controlled hypertension</td></tr></tbody></table></div></div>
    <div className="panel"><h3>MET and PNF at a glance</h3><div className="scroll" style={{marginTop: '8px'}}><table><thead><tr><th></th><th>Who contracts</th><th>Effort and hold</th></tr></thead><tbody>
      <tr><td><b>PIR (MET)</b></td><td>Target muscle</td><td>About 10–20%, 7–10 s, 3–5 reps</td></tr>
      <tr><td><b>RI (MET)</b></td><td>Antagonist</td><td>About 10–20%, 7–10 s; use if target is painful</td></tr>
      <tr><td><b>PNF CR</b></td><td>Target muscle</td><td>Submaximal, about 5–10 s</td></tr>
      <tr><td><b>PNF CRAC</b></td><td>Target, then antagonist</td><td>As CR, then antagonist pulls further</td></tr></tbody></table></div></div>
    <div className="panel"><h3>Massage strokes</h3><div className="scroll" style={{marginTop: '8px'}}><table><tbody>
      <tr><td><b>Effleurage</b></td><td>Gliding, towards the heart. Start and finish.</td></tr>
      <tr><td><b>Petrissage</b></td><td>Kneading, wringing, picking up. Mobilises muscle.</td></tr>
      <tr><td><b>Tapotement</b></td><td>Percussive. Stimulating, pre-event.</td></tr>
      <tr><td><b>Frictions</b></td><td>Deep, across the fibres. Chronic tissue only.</td></tr></tbody></table></div></div>
    <div className="panel"><h3>Pre- vs post-event</h3><div className="scroll" style={{marginTop: '8px'}}><table><thead><tr><th>Pre-event</th><th>Post-event</th></tr></thead><tbody>
      <tr><td>Short, about 10–15 min</td><td>Light, about 10–20 min</td></tr>
      <tr><td>Brisk, stimulating</td><td>Slow, flushing, relaxing</td></tr>
      <tr><td>Tapotement, quick petrissage</td><td>Effleurage, gentle petrissage</td></tr>
      <tr><td>No deep work</td><td>No deep work; screen for injury</td></tr></tbody></table></div></div>
  </div>
  <div className="grid2" data-only="rsec02" style={{marginTop: '10px'}}>
    <div className="panel"><h3>Ultrasound parameters</h3><div className="scroll" style={{marginTop: '8px'}}><table><tbody>
      <tr><td><b>3 MHz</b></td><td>Superficial, about 1–2 cm (e.g. ATFL, common extensor origin, patellar tendon)</td></tr>
      <tr><td><b>1 MHz</b></td><td>Deep, about 2–5 cm (e.g. hamstring belly, deep hip structures)</td></tr>
      <tr><td><b>Pulsed 20% (1:4)</b></td><td>Non-thermal; acute and early repair phases</td></tr>
      <tr><td><b>Continuous 100%</b></td><td>Thermal; later stages, chronic stiffness</td></tr>
      <tr><td><b>Intensity</b></td><td>Acute 0.1–0.3, sub-acute 0.3–0.5, chronic 0.5–1.0 W/cm²</td></tr>
      <tr><td><b>Time</b></td><td>1 min × pulse factor × number of ERAs over the lesion (1:4 = 5, continuous = 1)</td></tr>
      <tr><td><b>Area</b></td><td>No more than about 2× ERA; keep the head moving and perpendicular</td></tr></tbody></table></div></div>
    <div className="panel"><h3>TENS settings</h3><div className="scroll" style={{marginTop: '8px'}}><table><thead><tr><th></th><th>Conventional</th><th>Acupuncture-like</th></tr></thead><tbody>
      <tr><td><b>Frequency</b></td><td className="num">80–130 Hz</td><td className="num">2–10 Hz</td></tr>
      <tr><td><b>Pulse width</b></td><td className="num">50–80 µs</td><td className="num">150–300 µs</td></tr>
      <tr><td><b>Intensity</b></td><td>Comfortable tingling (A-beta)</td><td>Strong, as tolerated (A-delta)</td></tr>
      <tr><td><b>Mechanism</b></td><td>Pain gate</td><td>Endogenous opioids</td></tr></tbody></table></div></div>
    <div className="panel"><h3>Maitland grades</h3><div className="scroll" style={{marginTop: '8px'}}><table><thead><tr><th>Grade</th><th>Amplitude and position</th><th>Use</th></tr></thead><tbody>
      <tr><td><b>I</b></td><td>Small, at the start of range</td><td>Pain</td></tr>
      <tr><td><b>II</b></td><td>Large, within range, short of resistance</td><td>Pain</td></tr>
      <tr><td><b>III</b></td><td>Large, into resistance up to the limit</td><td>Stiffness</td></tr>
      <tr><td><b>IV</b></td><td>Small, at the limit of range</td><td>Stiffness</td></tr></tbody></table></div></div>
    <div className="panel"><h3>Convex–concave glides</h3><div className="scroll" style={{marginTop: '8px'}}><table><thead><tr><th>To improve</th><th>Glide</th></tr></thead><tbody>
      <tr><td>Ankle dorsiflexion</td><td>Talus posterior (AP)</td></tr><tr><td>Ankle plantarflexion</td><td>Talus anterior (PA)</td></tr>
      <tr><td>Shoulder abduction</td><td>Humeral head inferior</td></tr><tr><td>Shoulder flexion / IR</td><td>Humeral head posterior</td></tr>
      <tr><td>Shoulder extension / ER</td><td>Humeral head anterior</td></tr><tr><td>Knee extension</td><td>Tibia anterior</td></tr><tr><td>Knee flexion</td><td>Tibia posterior</td></tr></tbody></table></div>
      <p className="sm mut">Convex on concave: glide opposite to the movement. Concave on convex: glide the same way.</p></div>
  </div>
</div></section>

    </>
  );
}
