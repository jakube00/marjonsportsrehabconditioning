/* #palpation view. */
export default function PalpationView() {
  return (
    <>
<section className="view band" id="v-palpation"><div className="wrap">
  <h2>Practical anatomy</h2>
  <p className="mut">Palpation guides and bony-point checklists from your practical sessions. Each guide follows the slides: position, steps, attachments and why it matters. Use “Put the steps in order” to rehearse.</p>
  <div className="grid2" style={{marginTop: '18px'}}>
    <div className="panel"><h3>Palpation technique</h3><ol className="steps sm" style={{marginTop: '8px'}}>
      <li><span>Use your fingers, usually index and middle</span></li><li><span>Apply light pressure, then gradually increase as tolerated</span></li><li><span>Move slowly and systematically</span></li><li><span>Compare both sides</span></li><li><span>Ask the client about any tenderness or discomfort</span></li><li><span>Identify and confirm the bony landmark</span></li></ol>
      <p className="sm" style={{marginTop: '10px'}}><span className="mark">Always</span> use clear communication, gain consent, and palpate in a safe, respectful and professional manner.</p></div>
    <div className="panel"><div className="row" style={{justifyContent: 'space-between'}}><h3>Find on the skeleton</h3><span className="num sm mut" id="ptsCount"></span></div>
      <p className="sm mut">Tick each point once you can find it on a skeleton or model, in anterior and posterior views.</p><div id="ptsList" style={{marginTop: '6px'}}></div></div>
  </div>
  <div className="chips" id="lmChips" style={{margin: '24px 0 16px'}}></div>
  <div className="lmgrid" id="palBody"></div>
  <div className="grid2" style={{marginTop: '26px'}}>
    <div className="panel"><h3>Femoral triangle</h3><div className="scroll" style={{marginTop: '8px'}}><table><tbody>
      <tr><td><b>Borders (SAIL)</b></td><td><b>S</b>uperior: inguinal ligament · L<b>A</b>teral: sartorius · Med<b>I</b>al: adductor longus · Apex: where sartorius crosses adductor longus</td></tr>
      <tr><td><b>Contents (NAVEL)</b></td><td>Lateral to medial: femoral <b>N</b>erve, <b>A</b>rtery, <b>V</b>ein, <b>E</b>mpty space (femoral canal), <b>L</b>ymphatics</td></tr>
      <tr><td><b>Location</b></td><td>Anteromedial proximal thigh, just inferior to the inguinal ligament</td></tr>
      <tr><td><b>Clinical</b></td><td>Femoral pulse, nerve block, vascular access, femoral hernia (medial to the vein)</td></tr></tbody></table></div></div>
    <div className="panel"><h3>Hip range of motion</h3><div className="scroll" style={{marginTop: '8px'}}><table><thead><tr><th>Movement</th><th className="r">Typical range</th></tr></thead><tbody id="romBody"></tbody></table></div>
      <p className="sm mut">Rotations happen in the transverse plane around a longitudinal axis. Assess actively, compare sides; range varies between people.</p></div>
    <div className="panel"><h3>Shoulder: muscles by movement</h3><div className="scroll" style={{marginTop: '8px'}}><table><thead><tr><th>Movement</th><th>Muscles</th></tr></thead><tbody>
      <tr><td><b>Flexion</b></td><td>Anterior deltoid, pectoralis major (upper), biceps brachii, coracobrachialis</td></tr>
      <tr><td><b>Extension</b></td><td>Posterior deltoid, latissimus dorsi, teres major, infraspinatus, teres minor, pec major (lower), triceps long head</td></tr>
      <tr><td><b>Abduction</b></td><td>Deltoid (all fibres), supraspinatus (starts it)</td></tr>
      <tr><td><b>Adduction</b>*</td><td>Pectoralis major, latissimus dorsi, teres major</td></tr>
      <tr><td><b>Internal rotation</b></td><td>Subscapularis; also* pec major, latissimus dorsi, teres major, anterior deltoid</td></tr>
      <tr><td><b>External rotation</b></td><td>Infraspinatus, teres minor; also* posterior deltoid</td></tr>
      <tr><td><b>Horizontal adduction</b>*</td><td>Pectoralis major, anterior deltoid</td></tr>
      <tr><td><b>Horizontal abduction</b>*</td><td>Posterior deltoid, infraspinatus, teres minor</td></tr></tbody></table></div>
      <p className="sm mut">* The slides ask you to build this part of the table yourself; these rows are standard anatomy.</p></div>
    <div className="panel"><h3>Shoulder joints &amp; ligaments</h3><div className="scroll" style={{marginTop: '8px'}}><table><tbody>
      <tr><td><b>Glenohumeral</b></td><td>Multiaxial ball and socket; shallow glenoid deepened by the labrum. Built for motion, not stability.</td></tr>
      <tr><td><b>Acromioclavicular</b></td><td>Acromion + lateral clavicle; synovial plane</td></tr>
      <tr><td><b>Sternoclavicular</b></td><td>Sternal clavicle + manubrium + 1st costal cartilage; synovial plane</td></tr>
      <tr><td><b>Scapulothoracic</b></td><td>Not a true joint; scapula “floats in a sea of muscles”</td></tr>
      <tr><td><b>GH ligaments</b></td><td>Superior, middle, inferior: form the capsule, main static stability</td></tr>
      <tr><td><b>Coracoacromial</b></td><td>Coracoid to acromion; thickening can cause impingement</td></tr>
      <tr><td><b>Coracoclavicular</b></td><td>Trapezoid + conoid; keep the shoulder “square”</td></tr>
      <tr><td><b>Transverse humeral</b></td><td>Holds long head of biceps in the intertubercular sulcus</td></tr></tbody></table></div></div>
    <div className="panel" data-only="rsec01"><h3>Wrist: movements and muscles</h3><div className="scroll" style={{marginTop: '8px'}}><table><thead><tr><th>Movement</th><th>Muscles (year 1)</th><th className="r">Range</th></tr></thead><tbody>
      <tr><td><b>Flexion</b></td><td>FCR, palmaris longus, FCU (FDS, FDP)</td><td className="r num">80–90°</td></tr>
      <tr><td><b>Extension</b></td><td>ECRL, ECRB, ECU (extensor digitorum)</td><td className="r num">70–90°</td></tr>
      <tr><td><b>Radial deviation</b></td><td>FCR, ECRL, ECRB</td><td className="r num">15–20°</td></tr>
      <tr><td><b>Ulnar deviation</b></td><td>FCU, ECU</td><td className="r num">30–40°</td></tr></tbody></table></div></div>
    <div className="panel" data-only="rsec01"><h3>Wrist: key structures</h3><div className="scroll" style={{marginTop: '8px'}}><table><tbody>
      <tr><td><b>Carpals</b></td><td>Scaphoid, lunate, triquetrum, pisiform / trapezium, trapezoid, capitate, hamate (“Some Lovers Try Positions That They Can’t Handle”)</td></tr>
      <tr><td><b>Ligaments</b></td><td>Palmar and dorsal radiocarpal, palmar and dorsal radioulnar, ulnar and radial collateral</td></tr>
      <tr><td><b>TFCC</b></td><td>Ulnocarpal disc (“wrist meniscus”), ulnar collateral ligament, radioulnar ligaments</td></tr>
      <tr><td><b>Snuffbox</b></td><td>Floor: scaphoid; tenderness after a fall suggests scaphoid fracture</td></tr></tbody></table></div></div>
  </div>
</div></section>

    </>
  );
}
