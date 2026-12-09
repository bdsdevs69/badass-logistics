module.exports = {
  slug: 'vibration-isolators-vs-grouted-anchors',
  cat: 'Machinery Moving',
  hero: 'loads/load-machine-loadout.jpg',
  date: '2026-12-08',
  title: 'Vibration Isolators vs Grouted Anchors for Machines',
  desc: 'Vibration isolators or grouted anchor bolts under a machine: what each does to leveling, vibration and future moves, and which one the builder spec calls for.',
  dek: 'Once the machine is on its pad, two answers compete for the base. One lets it float on mounts. The other locks it to the floor. The wrong one is hard to undo.',
  tldr: 'Use leveling mounts or vibration isolators when the machine is light, balanced, or sensitive to floor vibration, and when it may move again. Use anchor bolts and epoxy grout when the builder spec calls for a rigid base, or when cutting forces or cyclic loads would walk a free-standing machine. The builder drawing decides it, not preference.',
  keywords: 'vibration isolator vs grout anchor, machine leveling mounts vs anchor bolts, when to grout a machine base, anti-vibration pads vs anchoring, machine isolation mounts, anchoring a machine to the floor',
  body: `
<p>A machine has been rigged onto its pad and sits on cribbing or jack screws. The next decision is how it meets the floor for the rest of its life. One option is to set it on leveling mounts or vibration isolators and leave it free-standing. The other is to bolt it down through the base and fill the gap beneath with grout. Both are legitimate, both appear in builder installation manuals, and picking the wrong one produces problems that look like something else: chatter that gets blamed on tooling, a level that will not stay level, a neighbouring instrument that suddenly reads noise.</p>

<p>This piece covers that install-side choice. How foundations are poured, how the anchor types differ, and how epoxy and cementitious grout compare are covered in <a href="machine-foundations-and-grouting.html">machine foundations and grouting</a>, so none of that is repeated here.</p>

<h2>What is the actual difference between an isolator and a grouted anchor?</h2>
<p>An isolator puts a compliant element between the machine and the floor so the two move somewhat independently. A grouted anchor does the reverse: it ties the machine base into the foundation through bolts and a solid grout bed, so the machine and the slab act as one stiff body.</p>
<p>That difference runs in two directions. An isolator keeps machine-generated vibration out of the building, and it keeps floor-borne vibration out of the machine. A rigid grouted base transmits both. In exchange, the rigid base gives the machine a stable, stiff footing, which is what holds geometry under cutting force. Isolation is a trade of stiffness for decoupling. Anchoring is the opposite trade. Neither one is better in general, and each is wrong for some machines.</p>

<h2>When are leveling mounts or vibration isolators the right choice?</h2>
<p>When the builder specifies them, and generally for machines that are light for their footprint, well balanced, free of large reciprocating forces, or sensitive to vibration arriving through the floor. Many lathes, grinders, inspection machines, and smaller machining centres are designed to sit on leveling feet or isolator pads and nothing else. Their castings are stiff enough that the base itself holds geometry, and the manual says so.</p>
<p>Isolation is also the right answer where the floor is the problem. A machine on an upper-level slab, a mezzanine, or a floor shared with presses and forklift traffic can pick up motion that shows up as surface finish error or unstable readings. Mounts tuned to the machine's weight and the disturbance frequencies reduce that. Tuning matters. An isolator sized for the wrong load range can amplify vibration instead of damping it, because a poorly matched mount can put the system's natural frequency near the one it was meant to avoid. That is why the supplier's load rating and the machine's weight distribution have to be matched, and why a mount cannot be chosen by looks.</p>
<p>The third case is mobility. A machine on leveling mounts can be released, jacked, and moved without chipping out grout or pulling anchors. For a shop that reconfigures cells, leases space, or expects to relocate within a few years, that is a real advantage, and it shows up directly in how long the next move takes.</p>

<div class="keyfacts">
  <h3>Which way the spec usually points</h3>
  <ul>
    <li>Light, balanced, stiff-cast machine on a sound slab: leveling feet or isolator pads, per the manual</li>
    <li>Precision or metrology equipment near vibration sources: isolation, sometimes on its own isolated pad</li>
    <li>Press, large compressor, or anything with cyclic or impact force: per the builder's drawing or an engineer — anchored, or a foundation engineered for it</li>
    <li>Heavy cutting loads that push a free machine: anchored and grouted for stiffness</li>
    <li>Layout expected to change soon: mounts, if the builder allows them</li>
  </ul>
</div>

<h2>When does the builder spec demand anchor bolts and grout?</h2>
<p>When the machine either generates forces a free-standing base cannot hold against, or relies on the foundation to supply stiffness the casting does not have on its own. Heavy boring mills, large machining centres cutting hard material, and machines with long overhangs or moving masses commonly fall in this group. The installation drawing shows bolt locations, grout thickness, and often the grout type, and that drawing overrides any habit of the installer.</p>
<p>Grouting does one more job beyond locking the machine in place. Leveling shims, wedges, and jack screws carry the machine on a handful of small contact points. Grout fills the whole space under the base, so the load spreads across the full footprint rather than concentrating on those points. That distribution is what prevents slow settling and base distortion, and it is a reason some builders call for grout even when anchoring forces are modest.</p>
<p>Anchoring also protects against movement the machine causes itself. A machine with a traversing mass, such as a gantry or a long moving table, shifts its own centre of gravity as it works. A free-standing base on mounts can respond to that shift with a slight tilt. For a machine whose accuracy depends on staying plane through the stroke, that tilt is exactly the error the grouted base is there to prevent.</p>

<h2>Can you anchor a machine that sits on vibration isolators?</h2>
<p>Not in the usual sense, and attempting it defeats the isolation. Bolting through the base to the slab creates a rigid path around the isolator, a bridge, so the compliant element stops doing its job. Where a machine on isolators needs restraint against sliding or tipping, the builder supplies restraints designed to hold the machine without short-circuiting the mounts: limit stops with clearance, or restraining bolts that pass through oversize holes with compliant sleeves. Those restraints stay slack in normal operation and engage only if the machine is pushed past its travel.</p>
<p>The reverse mistake is more common on relocations. A machine that was grouted and anchored at the old site gets set on leveling pads at the new one because it is faster, and it starts walking, rocking, or chattering. Or a machine designed for isolation is bolted down because the new crew assumed all machines get bolted down. Either error is cheap to make and expensive to diagnose, because the symptoms point at tooling, spindle condition or programme long before they point at the base.</p>

<h2>How does each option affect leveling?</h2>
<p>Both options level the machine the same way, with a precision level against the machine's reference surfaces. They differ in whether that level stays put.</p>
<p>On leveling mounts, the machine can drift as the mounts settle, as the floor creeps, or as temperature moves the slab. Mounts need a recheck after the first few weeks of service and periodically after that. That is normal for the method and the maintenance schedule should say so. A machine on mounts also needs the floor under it to be flat enough that no mount runs out of adjustment travel. Floor condition is covered in <a href="floor-loading-for-machinery.html">floor loading for machinery</a>.</p>
<p>On a grouted base, the level is set before grout goes in, then fixed in place when the grout cures. If the foundation settles, the grouted machine moves with it, and correcting it means releasing anchors and working the base back up. That is slow, but it happens rarely on a sound foundation. The sequence of rough level, grout, cure, torque, then final level is what makes the result hold. The geometry checks that follow, including squareness and test cuts, are described in <a href="machine-leveling-and-alignment.html">machine leveling and alignment</a>.</p>

<h2>What does each choice do to the next move?</h2>
<p>A machine on mounts comes out quickly. The mounts are unloaded, the machine is jacked and skated, and the pad is left clean. A grouted, anchored machine takes longer: bolts are cut or backed out, the grout bond is broken from around the base, and the underside is cleaned before rigging can start. Epoxy grout that has fully cured does not release easily, and chipping it out risks damaging the base casting if done carelessly. A machine moved on a short horizon is a reason to ask the builder whether mounts are acceptable.</p>
<p>The prior install also leaves evidence at the pad. Cut anchor stubs, grout residue, and old bolt patterns affect where the next machine can sit. A survey before the move, along the lines of <a href="what-is-a-machinery-move-survey.html">a machinery move survey</a>, should record how the machine was fixed down so the removal plan accounts for it.</p>

<h2>How do you decide when the manual is silent or the machine is second-hand?</h2>
<p>Ask the builder first. Most builders keep installation drawings for machines decades old and will supply them or state the intended mounting. If that fails, look at the machine itself. Base castings with anchor lugs, bolt pockets, or provision for a grout bed suggest an anchored design. Machines with threaded leveling feet and no holes in the base were built to float. Look at the pad as well: remnant anchor bolts, grout lines, or sleeve pockets show how the previous owner fixed it.</p>
<p>If the evidence still does not settle it, the question belongs to a foundation or vibration engineer, particularly for presses, compressors, or anything near sensitive instruments. A guess made on move day is the one that gets repeated across the next five installs. Millwrights who set machines for a living make this call from the drawing, the floor, and the machine's duty, and put the answer in writing before concrete or grout is touched.</p>

<div class="takeaways">
  <h3>Bottom line</h3>
  <ul>
    <li>Isolators decouple the machine from the floor in both directions; grouted anchors lock the two together. Each is wrong for some machines.</li>
    <li>Light, balanced, stiff-cast machines and vibration-sensitive equipment usually sit on mounts. Machines with heavy cutting loads or cyclic force usually need anchors and grout.</li>
    <li>Do not bolt through a machine that was designed to be isolated. It bypasses the mounts.</li>
    <li>Mounts need periodic level rechecks; a grouted base holds level but takes longer to release.</li>
    <li>The builder drawing decides. If it is missing, read the machine and the pad, and escalate to an engineer for presses and compressors.</li>
  </ul>
</div>

<p>The mounting choice gets made on the pad, with the machine already landed. <a href="../services/machinery-moving.html">Machinery moving</a> sets the machine on its marks, and <a href="../services/millwright-services.html">millwright services</a> handles the leveling, anchoring, grouting or isolator setup that follows. If you have the builder's installation drawing, send it with the enquiry. If you do not, tell us what the pad looks like and <a href="../contact.html">start here</a>.</p>
`,
  faq: [
    { q: 'Should a machine be anchored to the floor or set on vibration isolators?', a: 'It depends on the builder specification. Light, balanced machines with stiff castings and machines sensitive to floor vibration are usually designed for leveling mounts or isolators. Machines with heavy cutting forces, cyclic loads, or moving masses usually call for anchor bolts and grout. The installation drawing settles it.' },
    { q: 'Can you use anti-vibration pads and anchor bolts together?', a: 'Not by bolting rigidly through the base, because that creates a path around the isolator and defeats it. Where restraint is needed, builders specify restraints with clearance or compliant sleeves that only engage if the machine moves past its normal travel.' },
    { q: 'When should a machine base be grouted?', a: 'When the builder spec calls for it, typically for machines that rely on the foundation for stiffness or generate forces a free-standing base cannot hold. Grout also spreads load across the full base footprint instead of a few shim or jack-screw contact points, which prevents slow settling and base distortion.' },
    { q: 'Do machines on leveling mounts need to be re-leveled?', a: 'Yes. Mounts can settle and floors can creep or move with temperature, so the level should be rechecked after the first few weeks of service and periodically afterward. A grouted base holds its level better on a sound foundation, but is harder to correct if the foundation does move.' },
    { q: 'Which is easier to relocate later, a grouted machine or one on mounts?', a: 'A machine on mounts. It can be unloaded, jacked, and skated with no anchor cutting or grout removal. A grouted and anchored machine needs bolts released and the grout bond broken first, which adds time and risk to the base casting if done carelessly.' },
    { q: 'What if there is no installation drawing for a second-hand machine?', a: 'Ask the builder for it first. If that fails, read the machine and the pad: anchor lugs and grout provisions suggest an anchored design, while threaded leveling feet with no base holes suggest it was built to float. For presses, compressors, or machines near sensitive instruments, have an engineer decide.' },
  ],
  related: [
    { h: 'Machine Foundations and Grouting', u: 'machine-foundations-and-grouting.html' },
    { h: 'Machine Leveling and Alignment', u: 'machine-leveling-and-alignment.html' },
    { h: 'Floor Loading for Machinery', u: 'floor-loading-for-machinery.html' },
    { h: 'Millwright Services', u: '../services/millwright-services.html' },
    { h: 'Machinery Moving & Installation', u: '../services/machinery-moving.html' },
  ],
};
