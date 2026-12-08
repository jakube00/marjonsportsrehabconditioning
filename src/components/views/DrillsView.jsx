/* #drills view. */
export default function DrillsView() {
  return (
    <>
<section className="view band" id="v-drills"><div className="wrap">
  <div className="row" style={{justifyContent: 'space-between', marginBottom: '6px'}}>
    <h2>Planes &amp; axes drill</h2>
    <span className="num mut" id="dscore"></span>
  </div>
  <p className="mut">Each movement happens in a plane and turns about the axis at right angles to it. Pick both, then check.</p>
  <div className="card" id="dcard" style={{marginTop: '14px'}}></div>
  <div className="panel" style={{marginTop: '20px'}}>
    <h3>The pairs to remember</h3>
    <div className="scroll" style={{marginTop: '8px'}}><table>
      <thead><tr><th>Plane</th><th>Divides body into</th><th>Axis</th><th>Typical movements</th></tr></thead>
      <tbody>
        <tr><td><b>Sagittal</b></td><td>Left and right</td><td>Frontal (mediolateral, transverse)</td><td>Flexion, extension, dorsiflexion, plantarflexion</td></tr>
        <tr><td><b>Frontal (coronal)</b></td><td>Front and back</td><td>Sagittal (anteroposterior)</td><td>Abduction, adduction, lateral flexion, inversion, eversion</td></tr>
        <tr><td><b>Transverse (horizontal)</b></td><td>Top and bottom</td><td>Longitudinal (vertical)</td><td>Rotation, pronation, supination, horizontal ab/adduction</td></tr>
      </tbody></table></div>
    <p className="sm mut">Axis names vary between textbooks, so learn both names in each row.</p>
  </div>
</div></section>

    </>
  );
}
