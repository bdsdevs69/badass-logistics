module.exports = {
  slug: 'spreader-bar-vs-lifting-beam',
  cat: 'Rigging',
  hero: 'rigging-crane2.jpg',
  date: '2026-12-09',
  title: 'Spreader Bar vs Lifting Beam: Compression vs Bending',
  desc: 'A spreader bar works in compression and a lifting beam in bending. Here is how they differ in headroom, sling angles, markings and when each one gets used.',
  dek: 'Both hang under the hook and both keep slings off the load. They are not interchangeable, because one is loaded end to end and the other is loaded across its length.',
  tldr: 'A spreader bar is loaded in compression: slings run from the hook down to each end, and the bar resists the inward pull. A lifting beam is loaded in bending: the hook picks at its center and the load hangs from points along it on vertical lines. Spreader bars need more headroom; lifting beams need less but are heavier and stiffer. Both must carry a rated-load marking.',
  keywords: 'spreader bar vs lifting beam, spreader beam, lifting beam, below the hook lifting device, ASME B30.20, spreader bar compression, lifting beam bending, rigging headroom',
  body: `
<p>Riggers and engineers use the words "spreader bar," "spreader beam" and "lifting beam" loosely, and the loose use causes real mistakes. The two devices behave differently under load, they put different demands on the crane and the slings above them, and they fail differently. Knowing which one is on the hook tells you where to look for trouble.</p>

<h2>What is the difference between a spreader bar and a lifting beam?</h2>
<p>A spreader bar is loaded in compression, and a lifting beam is loaded in bending. On a spreader bar, upper slings run from the hook block out to each end of the bar. Those slings pull inward on the bar ends, and the bar pushes back along its own length. The lower slings or chains drop straight down from the ends to the load. On a lifting beam, the hook or a single lifting eye engages the beam at or near its center, and the load hangs from pick points along the underside. The beam spans between the center pick and the load points like a loaded girder, so the stress is bending.</p>
<p>That one difference sets everything else. Compression members fail by buckling, which is sudden and depends heavily on length and straightness. Beams in bending fail by yielding or by local damage at the lugs and welds. The inspection, the markings and the way each device is misused all follow from it.</p>

<h2>Why does a spreader bar need more headroom?</h2>
<p>Because the upper slings must sit at an angle, and that angle needs vertical space between the hook and the bar. The bar's whole purpose is to hold the lower slings vertical, so the angle moves to the top. The flatter the upper slings, the less headroom the setup uses and the more compressive force the bar carries. Keep the slings long relative to the width of the bar and you gain a steep angle and low compression, but you need a tall lift. A wider bar with the same slings flattens the angle.</p>
<p>The geometry is plain trigonometry. For a load of weight W hanging from a bar with two upper legs at angle θ above horizontal:</p>
<ul>
  <li>Each upper sling carries W divided by twice the sine of θ.</li>
  <li>The bar carries a compressive force of W divided by twice the tangent of θ.</li>
  <li>As θ falls toward flat, both numbers climb quickly. At a steep angle the compression is a modest fraction of the load. At a shallow angle it can exceed the load itself.</li>
</ul>
<p>This is the trap on a low-headroom lift. A rigger shortens the upper slings to fit under a ceiling or a crane limit, the angle flattens, and the bar ends up carrying far more than its tag assumes. The device was rated for a stated upper-leg geometry, and a spreader that is rated for the load can still be overloaded by the way it is rigged. The slings above it feel the same change; our guide to <a href="how-to-calculate-rigging-capacity.html">calculating rigging capacity</a> covers how angle changes the force in every leg.</p>

<h2>When is a lifting beam the better choice?</h2>
<p>A lifting beam is the better choice when headroom is short, when the pick points need to stay vertical over a long load, or when the load needs a stiff, fixed spread that will not flex or swing. Because the beam hangs from a single point, it needs only the height of the beam plus a short connection to the hook. The slings below it are vertical by design. That is why beams show up inside buildings, under mezzanines and cranes with limited hook height, and on repeated production lifts where the same device picks the same part every time.</p>
<p>The price of that compactness is weight and cost. A beam carries its load in bending, so it needs real section depth, and the deductions from crane capacity are larger than for a comparable spreader. Weight matters more on a mobile crane near the edge of its chart; our explainer on <a href="rigging-load-charts-explained.html">reading a crane load chart</a> shows why every pound under the hook comes out of what the load may weigh.</p>

<h2>When is a spreader bar the better choice?</h2>
<p>A spreader bar is the better choice when the load is long, fragile or has no strong point at its center, and the lift has the headroom to use it. Tanks, vessels, long crates, steel members, and equipment with lifting lugs at both ends are typical. A spreader keeps the slings from squeezing the load inward. Without one, slings gathered at a single hook would crush a thin shell, bend a pipe, or pull against delicate end fittings. The bar takes that inward force itself, so the load sees only vertical pull at its lugs.</p>
<p>Spreaders are also light and easy to move for their capacity, and many are adjustable, with pin or bolt positions that change the spread to suit the load. Adjustable spreaders carry a rated load for each setting, and using a setting the tag does not cover is a common error. Our piece on <a href="how-to-transport-a-storage-tank.html">moving a storage tank</a> shows a typical case where the spread protects the shell.</p>

<div class="keyfacts">
  <h3>Side by side</h3>
  <ul>
    <li><strong>Loading:</strong> spreader bar in compression, lifting beam in bending</li>
    <li><strong>Hook connection:</strong> spreader hangs from upper slings, beam from a center eye or shackle</li>
    <li><strong>Lower legs:</strong> vertical on both, which is the reason to use either</li>
    <li><strong>Headroom:</strong> spreader needs more, beam needs less</li>
    <li><strong>Weight under the hook:</strong> spreader is generally lighter, beam heavier</li>
    <li><strong>Typical failure:</strong> spreader by buckling or a bent member, beam by cracks at lugs, welds or the center eye</li>
    <li><strong>Common misuse:</strong> flattening the upper slings on a spreader, or off-center load on a beam</li>
  </ul>
</div>

<h2>What does ASME B30.20 say about these devices?</h2>
<p>ASME B30.20 is the standard for below-the-hook lifting devices, which are the devices that attach the load to the hook, including spreader and lifting beams. Stated generally, it covers marking, construction, installation, inspection, testing, maintenance and operation of these devices, and it works alongside ASME BTH-1, which covers their design. It does not give you a capacity figure for a particular device. That comes from the manufacturer or the engineer who designed it.</p>
<p>Two practical points follow from the standard in general terms. First, a device is expected to carry identifying markings, including the manufacturer's name and address, a serial number, the rated load and, for heavier devices (over 100 lb), the device weight. Second, the standard expects periodic inspection by a qualified person and records for devices in regular service. Read the current edition and the owner's own program for the exact requirements; they differ by device type and by service.</p>

<h2>What should be marked on the device, and what does it tell you?</h2>
<p>The marking should give you the rated load and the weight of the device, along with something that ties the device to its paperwork. Each item answers a question you need before the lift:</p>
<ol>
  <li><strong>Rated load.</strong> The most the device may carry, under the conditions it was designed for. On adjustable units it may be given for each spread or pin position. If it is not legible, the device should not be used until it is established again.</li>
  <li><strong>Device weight.</strong> A below-the-hook device's own weight is deducted from crane capacity with the hook block and slings. If it is not marked, weigh the device. Do not estimate it.</li>
  <li><strong>Identifier.</strong> A serial number or unique mark lets the inspection record, the design documents and any repair history be matched to the device.</li>
  <li><strong>Design conditions.</strong> Many are built to a design category and service class under BTH-1. Those describe how heavily and how often the device is intended to work. A beam designed for occasional lifts is the wrong device for a daily production line.</li>
</ol>
<p>If a shop-built or older bar has no tag, no records and no engineer behind it, treat it as unrated. Rating it takes an engineer, not a calculation on the floor. Our post on <a href="what-is-a-critical-lift.html">what makes a lift critical</a> explains why untagged gear on a close-to-capacity pick is the kind of thing a lift plan is meant to stop.</p>

<h2>How do you check a spreader or lifting beam before it goes on the hook?</h2>
<p>Look at the parts that carry load and the places those parts join. Inspection is the work of a qualified person, and the checks below are the ones that tend to turn up problems:</p>
<ul>
  <li><strong>Straightness.</strong> A spreader member that is bowed or kinked has lost its compression capacity. Do not straighten it and reuse it.</li>
  <li><strong>Welds and lug areas.</strong> Look for cracks, especially at the lifting lugs, the center eye, and where plates join the main member.</li>
  <li><strong>Pins, shackles and hardware.</strong> Pins should be the right size and secured. Wear, elongated holes and substituted hardware are all findings.</li>
  <li><strong>Markings and tag.</strong> Legible, matching the device, and showing the rated load.</li>
  <li><strong>Unauthorized changes.</strong> Added holes, cut sections, field welds and repainted-over repairs are signs the rating no longer applies.</li>
</ul>
<p>Alongside the device, check the slings and shackles that connect to it. Off-axis pulls reduce the rating of hardware, and a spreader's upper slings are by design off-vertical.</p>

<h2>Where does this show up on real equipment moves?</h2>
<p>It shows up whenever a load cannot take a plain two-leg sling from a single hook. Long machine frames, transformers with lugs set wide, vessels and tanks, and large crated equipment commonly go on spreaders. Lifting beams appear where the building gives little height, where an installation is repeated, or where a piece must hang level on set pick points. Which one goes on the hook is decided in the lift plan, with the weight, the lug locations, the headroom actually measured, and the crane's chart all on the same page. If you are weighing options for a particular move, our <a href="../services/rigging.html">rigging</a> and <a href="../services/heavy-lift-rigging.html">heavy lift rigging</a> pages describe how these lifts are planned, and <a href="../services/crane-services.html">crane services</a> covers how the crane side is arranged.</p>

<div class="takeaways">
  <h3>Bottom line</h3>
  <ul>
    <li>Spreader bars are loaded in compression and need headroom for the upper slings. Lifting beams are loaded in bending and fit tighter spaces.</li>
    <li>Flattening the upper slings on a spreader sharply raises the compression in the bar. Check the angle, not just the weight.</li>
    <li>Use only devices with a legible rated load and weight marking, and a record that ties them to an inspection.</li>
    <li>Both devices add weight under the hook, so deduct them from crane capacity.</li>
  </ul>
</div>
`,
  faq: [
    { q: 'Is a spreader bar the same as a lifting beam?', a: 'No. A spreader bar is loaded in compression, with slings running from the hook to each end. A lifting beam is loaded in bending, with a center pick and the load hanging on vertical lines below it. The terms are often mixed up in the field, but the loading, headroom and failure modes differ.' },
    { q: 'Why do spreader bars need more headroom than lifting beams?', a: 'The upper slings must run at an angle from the hook to the bar ends, so the setup needs vertical space above the bar. A lifting beam hangs from one point, so it needs only the beam height and a short connection.' },
    { q: 'What happens if the upper slings on a spreader bar are too flat?', a: 'The compressive force in the bar and the tension in the slings both rise sharply as the angle flattens. A bar that is fine at a steep angle can be overloaded at a shallow one, even when the load weight is within the tag.' },
    { q: 'What does ASME B30.20 cover?', a: 'In general terms, ASME B30.20 covers below-the-hook lifting devices, including spreader and lifting beams: their marking, construction, inspection, testing, maintenance and use. Design is covered by the companion standard ASME BTH-1. Check the current editions for exact requirements.' },
    { q: 'What markings should a spreader bar or lifting beam have?', a: 'At minimum, the rated load, the weight of the device, and an identifier that ties it to its records. Adjustable units should show rated loads for each setting. If a device has no legible rating, do not use it until an engineer has established one.' },
  ],
  related: [
    { h: 'How to Calculate Rigging Capacity', u: 'how-to-calculate-rigging-capacity.html' },
    { h: 'Crane Load Charts Explained', u: 'rigging-load-charts-explained.html' },
    { h: 'What Is a Critical Lift?', u: 'what-is-a-critical-lift.html' },
    { h: 'Rigging Services', u: '../services/rigging.html' },
  ],
};
