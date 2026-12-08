/* #viva view. */
export default function VivaView() {
  return (
    <>
<section className="view band" id="v-viva"><div className="wrap">
  <h2>Professional conversation</h2>
  <p className="mut">10 minutes, during or after your practical. Worth 35% with the reasoning criterion: explain and justify decisions, link techniques to anatomy and physiology, discuss contraindications and scope, answer questions and reflect.</p>
  <div className="panel" style={{marginTop: '18px'}}>
    <div className="row" style={{justifyContent: 'space-between'}}><h3>Random question</h3><span className="num sm mut" id="vivaN"></span></div>
    <p id="vivaQ" style={{marginTop: '10px', fontSize: '20px', fontWeight: '600'}}></p>
    <p className="sm mut">Answer out loud first, ideally to someone else. Then reveal the key points.</p>
    <div className="row" style={{marginTop: '10px'}}><button type="button" className="pri" id="vivaNext">New question</button><button type="button" id="vivaShow">Reveal key points</button></div>
    <div id="vivaA" className="say sm" style={{marginTop: '12px', display: 'none'}}></div>
  </div>
  <div className="chips" id="vivaChips" style={{margin: '22px 0 4px'}}></div>
  <div id="vivaList"></div>
</div></section>

    </>
  );
}
