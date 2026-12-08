/* Top band: module switcher, title and exam countdowns. */
export default function Header() {
  return (
    <>
<header className="top band">
  <div className="wrap">
    <div>
      <div className="mods" id="mods">
        <button className="mod" type="button" data-mod="rsec01">RSEC01 Anatomy &amp; Physiology</button>
        <button className="mod" type="button" data-mod="rsec02">RSEC02 Injury &amp; treatment</button>
        <button className="mod" type="button" data-mod="rsec03">RSEC03 Soft tissue</button>
      </div>
      <h1 data-only="rsec01">RSEC01 revision</h1>
      <p className="sub" data-only="rsec01">Foundations of Human Anatomy and Physiology. Two assessments, 50% each.</p>
      <h1 data-only="rsec02">RSEC02 revision</h1>
      <p className="sub" data-only="rsec02">Injury Pathology and Treatment Fundamentals. Group presentation 40%, therapeutic skills practical 60%.</p>
      <h1 data-only="rsec03">RSEC03 revision</h1>
      <p className="sub" data-only="rsec03">Soft Tissue Interventions. One practical clinical assessment with a professional conversation (100%), plus compulsory Pass/Fail SOAP notes.</p>
      <h1 data-only="sthc02">STHC02 revision</h1>
      <p className="sub" data-only="sthc02">Pelvis, hip and shoulder: bony points, joints, muscles and palpation. No assessment brief added yet.</p>
    </div>
    <div className="tix" data-only="rsec01">
      <div className="tik a"><span className="k">MCQ exam in</span><b id="cdA">–</b><div className="d">Tue 12 Jan, 13:00 · HWH IT Suite · 90 min</div></div>
      <div className="tik b"><span className="k">Practical in</span><b id="cdB">–</b><div className="d">Tue 19 Jan, from 10:00 · Physiology Lab</div></div>
    </div>
    <div className="tix" data-only="rsec02">
      <div className="tik a"><span className="k">Presentation in</span><b id="cdC">–</b><div className="d">Thu 7 Jan, 12:00–14:00 · W225 · Turnitin by 12:00 Wed 6 Jan</div></div>
      <div className="tik b"><span className="k">Practical in</span><b id="cdD">–</b><div className="d">Thu 14 Jan, from 09:00 · W233 · 3 × 10 min stations</div></div>
    </div>
    <div className="tix" data-only="rsec03">
      <div className="tik a"><span className="k">Your practical in</span><b id="cdE">–</b><div className="d">Thu 21 Jan · your own 30-min slot (time TBC) · W232/W233 · includes the 10-min conversation</div></div>
      <div className="tik b" id="soapCard"></div>
    </div>
    <div className="tix" data-only="sthc02">
      <div className="tik a"><span className="k">Bony points found</span><b id="ptsN">0/17</b><div className="d">From the “Find on the skeleton” list</div></div>
      <div className="tik b"><span className="k">Palpation guides</span><b id="lmN">16</b><div className="d">Landmarks, muscles and the femoral pulse</div></div>
    </div>
  </div>
</header>
    </>
  );
}
