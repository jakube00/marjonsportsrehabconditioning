/* #cards view. */
export default function CardsView() {
  return (
    <>
<section className="view band" id="v-cards"><div className="wrap">
  <div className="row" style={{justifyContent: 'space-between', marginBottom: '14px'}}>
    <h2>Flashcards</h2>
    <span className="num mut" id="fcount"></span>
  </div>
  <div id="deckChips" style={{marginBottom: '16px'}}></div>
  <div className="flash" id="flash" tabIndex="0" role="button" aria-label="Flip card"></div>
  <div className="row" style={{marginTop: '14px', justifyContent: 'center'}}>
    <button type="button" id="fLearn">Still learning</button>
    <button type="button" className="pri" id="fGot">Got it</button>
    <button type="button" id="fShuf">Shuffle deck</button>
  </div>
  <p className="mut kbd" style={{textAlign: 'center'}}>Space flips the card. “Still learning” brings it back a few cards later.</p>
</div></section>

    </>
  );
}
