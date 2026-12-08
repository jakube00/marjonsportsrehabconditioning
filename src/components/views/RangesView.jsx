/* #ranges view. */
export default function RangesView() {
  return (
    <>
<section className="view band" id="v-ranges"><div className="wrap">
  <h2>Values &amp; calculators</h2>
  <p className="mut">Reference bands commonly used in UK practice. Check them against your lecture slides.</p>
  <div className="grid2" style={{marginTop: '18px'}}>
    <div className="panel calc">
      <h3>BMI</h3>
      <div className="grid2" style={{gap: '10px', marginTop: '10px'}}><div><label htmlFor="cH">Height (cm)</label><input id="cH" type="number" inputMode="decimal" defaultValue="178" /></div><div><label htmlFor="cM">Body mass (kg)</label><input id="cM" type="number" inputMode="decimal" defaultValue="82.4" /></div></div>
      <div style={{marginTop: '12px'}}><span className="big num" id="oBmi"></span> <span id="oBmiC"></span><div className="sm mut" id="oBmiW"></div></div>
    </div>
    <div className="panel calc">
      <h3>Waist-to-hip ratio</h3>
      <div className="grid3" style={{gap: '10px', marginTop: '10px'}}><div><label htmlFor="cW">Waist (cm)</label><input id="cW" type="number" inputMode="decimal" defaultValue="86" /></div><div><label htmlFor="cHp">Hip (cm)</label><input id="cHp" type="number" inputMode="decimal" defaultValue="101" /></div><div><label htmlFor="cS">Sex</label><select id="cS" style={{width: '100%'}}><option value="m">Male</option><option value="f">Female</option></select></div></div>
      <div style={{marginTop: '12px'}}><span className="big num" id="oWhr"></span> <span id="oWhrC"></span><div className="sm mut" id="oWhrW"></div></div>
    </div>
    <div className="panel calc">
      <h3>Peak flow, % of predicted</h3>
      <div className="grid2" style={{gap: '10px', marginTop: '10px'}}><div><label htmlFor="cP">Best of 3 (L/min)</label><input id="cP" type="number" inputMode="decimal" defaultValue="480" /></div><div><label htmlFor="cPp">Predicted (L/min)</label><input id="cPp" type="number" inputMode="decimal" defaultValue="560" /></div></div>
      <div style={{marginTop: '12px'}}><span className="big num" id="oPef"></span> <span id="oPefC"></span></div>
    </div>
    <div className="panel calc">
      <h3>Spirometry ratio</h3>
      <div className="grid3" style={{gap: '10px', marginTop: '10px'}}><div><label htmlFor="cF1">FEV₁ (L)</label><input id="cF1" type="number" inputMode="decimal" defaultValue="3.1" /></div><div><label htmlFor="cFv">FVC (L)</label><input id="cFv" type="number" inputMode="decimal" defaultValue="4.6" /></div><div><label htmlFor="cFp">FVC % pred.</label><input id="cFp" type="number" inputMode="decimal" defaultValue="94" /></div></div>
      <div style={{marginTop: '12px'}}><span className="big num" id="oSp"></span> <span id="oSpC"></span></div>
    </div>
  </div>
  <div id="refTables" style={{marginTop: '26px'}}></div>
</div></section>
    </>
  );
}
