/* Section navigation (hash routes). */
export default function Tabs() {
  return (
    <>
<nav className="tabs"><div className="wrap" id="tabs">
  <a href="#home">Overview</a><a href="#quiz">Practice questions</a><a href="#cards">Flashcards</a><a href="#palpation" data-only="rsec01">Practical anatomy</a><a href="#practical" data-only="rsec02">Treatment stations</a><a href="#practical" data-only="rsec03">Practical skills</a><a href="#viva" data-only="rsec03">Professional conversation</a><a href="#soap" data-only="rsec03">SOAP notes</a><a href="#drills" data-only="rsec01">Planes &amp; axes</a><a href="#mock" data-only="rsec01">Mock exam</a><a href="#practical" data-only="rsec01">Health screening</a><a href="#ranges" data-only="rsec01">Values &amp; calculators</a>
</div></nav>

    </>
  );
}
