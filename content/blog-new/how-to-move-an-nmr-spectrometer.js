module.exports = {
  slug: 'how-to-move-an-nmr-spectrometer',
  cat: 'Lab Equipment',
  hero: 'loads/white-glove-crated-equipment-delivery.jpg',
  date: '2026-12-09',
  title: 'How to Move an NMR Spectrometer: Magnet, Cryogens, Reinstall',
  desc: 'How an NMR spectrometer move runs: OEM ramp-down and cryogen handling, fringe field and rigging tools, magnet vs console, and the re-energize and shim.',
  dek: 'The magnet is not rigged until the vendor says it is safe to rig. Everything in this job is ordered around that one sentence.',
  tldr: 'Moving an NMR spectrometer is run by the manufacturer for everything that touches the magnet: cryogen removal, field ramp-down, the shipping state, and the later re-energize and shim. Riggers handle the cryostat only after the OEM releases it, using non-ferromagnetic planning around the fringe field, then move the console and probes separately. Plan around the vendor schedule, not the crew.',
  keywords: 'how to move an nmr spectrometer, nmr magnet relocation, nmr rigging, superconducting magnet moving, nmr ramp down, nmr shimming after move, lab magnet relocation',
  body: `
<p>An NMR spectrometer is two very different machines sold as one. The console is racks of electronics that move like any other sensitive lab equipment. The magnet is a superconducting cryostat holding a field that does not switch off when you pull a plug, cooled by liquid helium inside a liquid nitrogen jacket on many older designs. The rigging on this job is the shortest part of it. The longest part is the manufacturer's sequence on either side of the truck, and a plant engineer or facilities manager who plans the move around the rigger's calendar instead of the vendor's will lose weeks.</p>

<figure>
  <img class="post-img" src="../assets/img/loads/white-glove-crated-equipment-delivery.jpg" alt="Crated laboratory instrument staged for enclosed transport" loading="lazy" width="1050" height="700">
  <figcaption class="hand" style="font-size:16px;opacity:.8;">The magnet ships in the state the manufacturer specifies, crated and upright. That state is decided before a rigger touches it.</figcaption>
</figure>

<h2>Who actually moves an NMR magnet?</h2>
<p>The manufacturer or its authorized service organization handles the magnet itself, and the rigging crew works to their written instructions. That split is not a formality. Taking a magnet out of service means managing stored energy and cryogens, and the procedure, the shipping condition and the restart are specific to the model and the vintage. A rigging company that offers to just handle the whole thing is describing a job it cannot safely or sensibly do alone.</p>
<p>In practice there are three parties. The OEM or service organization owns the cryogen work, the field ramp-down, the dewar and probe removal, and later the energize and shim. The lab's facilities and safety staff own the room, the gas and power services, and the venting path. The rigging crew owns the cryostat and the console from the moment each is released until it is set at the new location. Write that division into the scope early, because the common failure is two parties each assuming the third has the cryogen supplier booked.</p>

<h2>What happens to the magnet before it can be rigged?</h2>
<p>It is brought out of its operating state under the OEM's procedure, and the rigging does not begin until the OEM says the magnet is in its shipping condition. The usual elements are removing the probe and the sample hardware, transferring or venting the cryogens, and ramping the field down in a controlled way so the superconducting current is discharged deliberately rather than lost in an uncontrolled quench. What the shipping condition is, whether the cryostat travels warm and empty or in some other state, and how long each stage takes are the manufacturer's call for that magnet. Do not assume your instrument matches a description from a different model or a different era.</p>
<p>Two points matter for planning. First, the ramp-down and the cryogen work are scheduled events with their own lead times and their own supplier, so they set the critical path. Second, the room has to be ready for the cryogens: displaced oxygen is a real hazard in a closed space when helium or nitrogen boils off, so the lab's safety group and the vendor settle ventilation, oxygen monitoring and the venting route before anyone starts. Those requirements come from the manufacturer's site documents and the lab's own safety program, not from the rigging scope.</p>

<h2>How does the fringe field change the rigging plan?</h2>
<p>It changes what tools and equipment are allowed near the magnet while it is energized, and it changes where people with implants can stand. A superconducting magnet has a stray field extending beyond the cryostat, and ferromagnetic objects such as steel tools, gas cylinders, hand trucks and some jacks can be pulled toward it with real force. Some magnets are actively shielded and have a tighter stray field than unshielded ones, and the manufacturer's site planning guide gives the field contour for the specific model.</p>
<p>The practical consequences for the move are these:</p>
<ul>
  <li>Any rigging that happens while the magnet is still energized, which is rare and only on the OEM's say-so, uses non-ferromagnetic or cleared equipment and a marked exclusion zone.</li>
  <li>Once the magnet is ramped down and released, the field concern is resolved for the rigging itself, but confirm that release in writing and do not take a verbal assurance on the floor.</li>
  <li>At the destination the stray field contour from the site planning guide drives where the magnet can sit relative to walls, adjacent labs, corridors and other instruments, because the field also disturbs neighboring equipment that is sensitive to it.</li>
  <li>The same stray field is why the destination layout is checked before the move, not after the magnet is in the room.</li>
</ul>
<p>The same logic applies on a larger scale to <a href="how-to-move-an-mri-machine.html">an MRI scanner</a>, where the magnet is also treated as the controlling constraint. The lab-scale differences are the smaller cryostat, the absence of a patient area, the tighter rooms and the heavier reliance on a single university or research group's own safety program rather than a hospital's.</p>

<h2>How is the cryostat rigged once it is released?</h2>
<p>Upright, low and slow, on machinery skates or a gantry, with the manufacturer's lifting points and orientation limits treated as hard rules. A cryostat is a tall narrow vessel with a high center of gravity, and the instructions for how it may be tilted, lifted or lashed come from the OEM, including whether it ships on its own base or in a purpose-built crate. Shock and vibration limits for the magnet are set by the manufacturer too, and shock indicators on the crate are a sensible way to make rough handling visible on arrival.</p>
<p>The route is the usual lab-move problem sharpened by height. Walk it with a tape: door widths and heights, corridor turns, elevator interior and rated capacity, thresholds, and the floor loading anywhere the path leaves the spectrometer room. Many NMR rooms are in basements or on isolated slabs, and the vessel plus its crate may not fit an elevator, which pushes the job to a <a href="../services/crane-services.html">crane pick</a> through a window or roof opening, or to removing a wall panel. That is where a <a href="what-is-a-machinery-move-survey.html">move survey</a> earns its place. For the in-room handling, see <a href="jacking-and-skidding-explained.html">jacking and skidding</a>, and for the lift side, <a href="what-is-a-critical-lift.html">what makes a lift critical</a>.</p>
<p>The destination floor matters. Many installations sit on vibration isolation or a quiet slab, and the OEM specifies the floor requirements and the isolation legs. Checking those against the new room, along with the <a href="floor-loading-for-machinery.html">floor loading</a> under the footprint, is a pre-move task.</p>

<div class="keyfacts">
  <h3>What to settle before the move date</h3>
  <ul>
    <li>The OEM's written shipping condition for that exact magnet, and who performs each step</li>
    <li>Cryogen supplier booked for the ramp-down and again for the restart</li>
    <li>Ventilation, oxygen monitoring and the venting path at the old room and the new one</li>
    <li>The manufacturer's site planning guide for the destination, including the stray field contour</li>
    <li>Orientation, tilt, lifting-point and shock limits for the cryostat and its crate</li>
    <li>A measured route out and in, including elevator limits and floor loading</li>
    <li>Services at the destination: power, cooling, compressed gas, network, and the isolation base</li>
  </ul>
</div>

<h2>How are the console and probes moved?</h2>
<p>Separately from the magnet, and with more care per pound than the cryostat gets. The console racks, the amplifiers and the computer are ordinary precision electronics: crated or wrapped, air-ride, blocked against movement, and kept dry and out of temperature extremes. Probes are the fragile and expensive items, and their handling and packing come from the manufacturer, who commonly removes and packs them under its own control. Sample changers and cryoprobe support equipment follow the same rule. The practical advice is to photograph and label every cable and connection before disassembly so the reinstall does not depend on anyone's memory.</p>
<p>Where the lab move includes freezers, microscopes and other instruments, the overall plan resembles other <a href="../services/lab-equipment-movers.html">lab equipment moving</a>, with the NMR as the item that sets the sequence. Cold storage has its own clock, covered in <a href="how-to-move-a-lab-freezer.html">moving a lab freezer</a>. Transport between sites moves through our licensed broker and carrier partners.</p>

<h2>What happens after the magnet arrives?</h2>
<p>The OEM re-establishes the cryogenic system, brings the magnet back to field and shims it, and the lab then verifies performance before real samples go in. Each of those stages has a duration set by the manufacturer for that model, and none of them can be rushed by the crew. Shimming after a move is not optional housekeeping: the field homogeneity depends on the magnet and also on its surroundings, so a new room with different nearby steel, a different floor and different neighbors can change the result, and the OEM shims in place.</p>
<p>Plan on the instrument being out of service for the whole sequence, and schedule dependent experiments and funding deadlines accordingly. The lab's own acceptance criteria, whether sensitivity and lineshape checks on a standard sample or a formal requalification in a regulated lab, belong in the plan with the OEM, so that the sign-off is agreed before the truck leaves, not argued after it arrives.</p>

<div class="takeaways">
  <h3>Bottom line</h3>
  <ul>
    <li>The OEM owns the magnet: ramp-down, cryogens, shipping condition, energize and shim. Riggers work from their release.</li>
    <li>The vendor and cryogen calendar is the critical path, not the rigging day.</li>
    <li>Confirm the field is down and released in writing before any steel goes near the cryostat.</li>
    <li>Check the destination against the stray field contour and floor requirements before the move.</li>
    <li>Route, elevator and height limits decide whether the cryostat walks, rolls or flies in.</li>
    <li>Expect an out-of-service period through restart, shim and acceptance, and plan the research around it.</li>
  </ul>
</div>

<p>If you are planning a magnet or a whole lab relocation, the rigging side is covered by our <a href="../services/mri-medical-equipment-rigging.html">medical and imaging equipment rigging</a> and <a href="../services/lab-equipment-movers.html">lab equipment moving</a>. Send the model, the room, and the route, and we will fit the rigging around the manufacturer's sequence. <a href="../contact.html">Start here</a>.</p>
`,
  faq: [
    { q: 'Can a rigging company move an NMR magnet by itself?', a: 'No. The manufacturer or its authorized service organization handles cryogen removal, field ramp-down and the shipping condition, and later the energize and shim. The rigging crew handles the cryostat only after the OEM releases it, working to the manufacturer\'s lifting, orientation and shock instructions.' },
    { q: 'Does an NMR magnet have to be ramped down to move it?', a: 'Moves are planned around the manufacturer\'s procedure for that specific magnet, and the usual approach is a controlled ramp-down with the cryogens handled by the OEM before rigging. The exact shipping state depends on the model, so the manufacturer\'s written instructions decide, not a general rule.' },
    { q: 'How does the fringe field affect moving an NMR spectrometer?', a: 'While the magnet is energized, steel tools, cylinders and hand trucks can be pulled toward it and people with implants need to stay clear. After the OEM ramps it down and releases it in writing, the field is no longer a rigging hazard. At the new site the stray field contour from the site planning guide determines where the magnet can sit relative to walls and nearby instruments.' },
    { q: 'Why does an NMR need shimming after a move?', a: 'Field homogeneity depends on the magnet and also on its surroundings, including nearby steel and the floor. A new room changes those conditions, so the OEM shims the magnet in place after it is back at field, and the lab verifies performance before running real samples.' },
    { q: 'How is moving an NMR different from moving an MRI?', a: 'Both are controlled by a superconducting magnet, but an NMR is a smaller cryostat in a tighter research room, usually run under a university or lab safety program rather than a hospital department. The MRI guide covers the larger imaging-system case, and the manufacturer\'s procedures govern both.' },
  ],
  related: [
    { h: 'How to Move an MRI Machine', u: 'how-to-move-an-mri-machine.html' },
    { h: 'How to Move a Lab Freezer Without Losing the Samples', u: 'how-to-move-a-lab-freezer.html' },
    { h: 'What Is a Machinery Move Survey?', u: 'what-is-a-machinery-move-survey.html' },
    { h: 'Lab Equipment Moving', u: '../services/lab-equipment-movers.html' },
  ],
};
