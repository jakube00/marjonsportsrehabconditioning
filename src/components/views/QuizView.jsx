/* #quiz view. */
export default function QuizView() {
  return (
    <>
<section className="view band" id="v-quiz"><div className="wrap">
  <div className="row" style={{justifyContent: 'space-between', marginBottom: '14px'}}>
    <h2>Practice questions</h2>
    <span className="num mut" id="qscore">This session: 0 / 0</span>
  </div>
  <div className="row" style={{marginBottom: '16px'}}>
    <div className="chips" id="areaChips"></div>
    <select id="topicSel" aria-label="Topic"></select>
    <select id="modeSel" aria-label="Mode"><option value="mixed">Mixed</option><option value="weak">Weak spots first</option><option value="new">Unseen first</option></select>
  </div>
  <div className="card" id="qcard"></div>
  <p className="mut kbd" style={{marginTop: '10px'}}>Keys: 1–4 to answer, Enter for the next question.</p>
</div></section>

    </>
  );
}
