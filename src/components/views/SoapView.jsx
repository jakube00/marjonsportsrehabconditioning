/* #soap view. */
export default function SoapView() {
  return (
    <>
<section className="view band" id="v-soap"><div className="wrap">
  <h2>SOAP notes (Part B)</h2>
  <p className="mut">Compulsory Pass/Fail. Written on your own after the practical and submitted to Turnitin within 24 hours. Keep them professional, concise, accurate and clinically useful, with no confidential details beyond the scenario.</p>
  <div className="grid2" style={{marginTop: '18px', alignItems: 'start'}}>
    <div className="panel"><h3>What goes where (from the brief)</h3><div className="scroll" style={{marginTop: '8px'}}><table><tbody>
      <tr><td><b>S</b></td><td>What the client or scenario tells you: reason for treatment, symptoms, goals, consent, key screening information.</td></tr>
      <tr><td><b>O</b></td><td>What you observe or measure: observations, assessment findings, movement or palpation findings, client response during treatment.</td></tr>
      <tr><td><b>A</b></td><td>Your brief clinical impression, safety considerations, suitability for treatment and rationale for your approach.</td></tr>
      <tr><td><b>P</b></td><td>Treatment provided, client response, aftercare, onward recommendations, reflection and follow-up.</td></tr></tbody></table></div></div>
    <div className="panel"><div className="row" style={{justifyContent: 'space-between'}}><h3>Sort the statement</h3><span className="num sm mut" id="soapScore"></span></div>
      <p id="soapQ" style={{marginTop: '10px', fontSize: '18px', fontWeight: '600'}}></p>
      <div className="soapb" id="soapB"><button type="button" data-s="0">S</button><button type="button" data-s="1">O</button><button type="button" data-s="2">A</button><button type="button" data-s="3">P</button></div>
      <p id="soapFb" className="sm" style={{marginTop: '10px', minHeight: '1.5em'}}></p></div>
  </div>
  <div className="panel" style={{marginTop: '20px'}}><h3>Example SOAP note</h3>
    <p className="sm mut">An example for a made-up scenario. Yours should describe your own scenario and treatment.</p>
    <div className="sm" style={{marginTop: '10px', display: 'grid', gap: '8px'}}>
      <div><b>S:</b> 24-year-old recreational runner. Right hamstring tightness (4/10 when bending) since a 10 km race 3 days ago. Goal: half marathon in 6 weeks. No red flags; no history of DVT, recent injury, surgery or medication. Informed verbal consent for massage and MET.</div>
      <div><b>O:</b> ASLR right 65°, left 80°. Increased tone in right biceps femoris, mid-belly; no swelling or bruising. Slump negative bilaterally. Client tolerated moderate pressure (5/10).</div>
      <div><b>A:</b> Findings consistent with post-exercise hamstring tightness, likely muscular (slump negative). No contraindications; suitable for treatment. Massage chosen to reduce tone and perceived stiffness; PIR MET as contraction was pain-free and the goal is improved range.</div>
      <div><b>P:</b> 20 min to right posterior thigh: effleurage, petrissage, STR, PIR MET ×3. Post-treatment ASLR right 75°; tightness 2/10. Aftercare: hydrate, gentle walk, no hard training for 24 h. Reassess ASLR next session; refer to GP if not improving in 2 weeks. Reflection: lower the plinth for more consistent pressure.</div>
    </div></div>
</div></section>

    </>
  );
}
