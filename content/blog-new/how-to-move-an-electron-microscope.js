module.exports = {
  slug: 'how-to-move-an-electron-microscope',
  cat: 'Lab Equipment',
  hero: 'loads/load-crated-equipment.jpg',
  date: '2026-12-09',
  title: 'How to Move an Electron Microscope (SEM and TEM)',
  desc: 'Moving an SEM or TEM is run by the OEM engineer and the new room, not the truck. Site survey, column and vacuum handling, air-ride transport, and recommissioning.',
  dek: 'The instrument is only as good as the room it lands in. The move is planned backward from the new room, and the rigging crew works inside limits the manufacturer sets.',
  tldr: 'An electron microscope move is led by the manufacturer\'s service engineer, with rigging and transport working inside the OEM\'s limits. Survey the new room for vibration, stray magnetic fields, temperature, and access before anything is unplugged. The OEM decommissions the column, vacuum, and cooling systems, the unit travels crated on air-ride with a shock logger, and the OEM recommissions and re-aligns it.',
  keywords: 'how to move an electron microscope, SEM relocation, TEM relocation, scanning electron microscope moving, transmission electron microscope move, electron microscope site survey, lab equipment movers',
  body: `
<p>An electron microscope is a stack of subsystems that all have to survive the trip and then work together again: an electron column, a vacuum system, power supplies, cooling, and a console. A transmission microscope (TEM) usually sits in its own purpose-built room. A scanning microscope (SEM) is often smaller but just as particular about where it sits. In both cases the rigging is the smaller half of the project. The larger half is deciding whether the new room can host the instrument at all, and getting the manufacturer's engineer involved early.</p>

<figure>
  <img class="post-img" src="../assets/img/loads/load-crated-equipment.jpg" alt="Crated precision equipment staged for air-ride transport" loading="lazy" width="1050" height="700">
  <figcaption class="hand" style="font-size:16px;opacity:.8;">Precision instruments travel crated, blocked and on air-ride. The engineer's checklist decides what goes in the crate.</figcaption>
</figure>

<h2>Who actually moves an electron microscope?</h2>
<p>The manufacturer's service organization (or an OEM-approved third party) handles the instrument-side work, and a rigging company handles everything physical around it. The OEM engineer shuts the system down in the prescribed order, vents and isolates the column, secures or removes sensitive components, and later reinstalls, pumps down, and aligns. Rigging then moves the crated or secured instrument through the building, onto the truck, and into the new room. Our role sits in that second lane. We rig and place the system within the vendor's shock and tilt limits, and between sites it moves through our licensed broker and carrier partners. This is the same split described on the <a href="../services/lab-equipment-movers.html">lab equipment movers</a> page, and it is why a rigger who offers to "just handle the whole thing" without the OEM involved should worry you. Warranty, service contracts, and the instrument's performance all depend on the manufacturer's procedure being followed.</p>

<h2>What should you survey in the new room before the move?</h2>
<p>Four things: vibration, stray magnetic fields, temperature and humidity stability, and physical access. These are the reasons most electron microscopes underperform after a move, and none of them can be fixed by better rigging. High-resolution imaging is sensitive to floor vibration, acoustic noise, and alternating magnetic fields from nearby electrical gear, and manufacturers publish site requirements for each model. The usual practice is to have the OEM or a site-survey specialist measure the actual room against those requirements before committing to it. Checking the room after the instrument arrives turns a bad answer into a second move.</p>
<ul>
  <li><strong>Floor vibration.</strong> A slab-on-grade ground-floor room is a different proposition from an upper floor over a mechanical room. Foot traffic, elevators, air handlers, and a loading dock on the other side of the wall all show up in the measurement. The OEM's survey tells you whether the floor passes as-is or needs an isolation platform.</li>
  <li><strong>Magnetic and electrical interference.</strong> Transformers, large motors, switchgear, MRI magnets, and heavy electrical conduit near the room can all cause field interference. The survey is how that gets found.</li>
  <li><strong>Temperature, humidity, and airflow.</strong> The room has to hold steady conditions, and supply air should not blow directly across the column. Ask the OEM for its tolerances rather than relying on general lab guidance.</li>
  <li><strong>Utilities.</strong> Power quality, grounding, compressed gas or nitrogen supply, chilled water for cooling, and exhaust all have to be present and within the manufacturer's specification before arrival.</li>
  <li><strong>Access.</strong> Door widths, corridor turns, elevator interior and rated capacity, floor loading along the path, and the final set point all get walked and measured. A column that is tall once assembled may need a ceiling-height check, and some rooms need a wall opening or a crane lift.</li>
</ul>
<p>Vibration control deserves its own planning, and the tradeoffs between isolation pads, platforms, and anchoring are covered in <a href="vibration-isolators-vs-grouted-anchors.html">vibration isolators vs. grouted anchors</a>. For a microscope the choice belongs to the OEM's site requirements, not to a rigging preference.</p>

<h2>What happens to the column, gun, and vacuum system?</h2>
<p>The OEM decides, model by model. Those are the subsystems where an improvised step does the most damage, so the rigging side takes direction and does not guess. In general terms, the electron source is delicate and the column is a precisely aligned assembly, so the engineer will follow a documented shutdown, secure moving parts, and either leave the column as an integral unit under the manufacturer's transport procedure or separate it into sections. The vacuum system is brought up to atmosphere in a controlled way, pumps are drained, isolated, or removed as specified, and any ion pump or turbomolecular pump is handled according to its own manual. Most pumps and sensitive modules ship in their own protective packaging.</p>
<p>The practical rule for everyone else on the job: never lift, tilt, or pry on the column, the stage, a pump, or a detector unless the OEM engineer has said where and how. Lift points, forklift pockets, and tie-down locations come from the manufacturer's documentation. Anything the crew would normally use to grab a machine, such as a handrail, a cover, or a console frame, is probably not a structural point on this type of equipment.</p>

<h2>What about cryo systems, cooling, and liquid nitrogen?</h2>
<p>They are part of the shutdown and restart plan, and the OEM or the lab's own safety staff manages them. Many instruments use liquid nitrogen for detectors or anti-contamination, and some TEMs and cryo-EM systems rely on cryogenic stages, specimen holders, and dewars. Those have to be warmed, emptied, and vented under the manufacturer's procedure before transport, and refilled and cooled again at the destination. Chillers and recirculating water systems are drained or secured per the manual, because water left in lines is a freeze, leak, and corrosion problem in a truck. Precious specimens, grids, and holders move separately under the lab's own handling rules, not inside the instrument crate. If cold storage for samples is part of the same relocation, see <a href="how-to-move-a-lab-freezer.html">how to move a lab freezer</a> for the cold-chain side, and for another sensitive magnet-based instrument that follows a similar OEM-led pattern, see <a href="how-to-move-an-nmr-spectrometer.html">how to move an NMR spectrometer</a>.</p>

<div class="keyfacts">
  <h3>What to settle before anything is shut down</h3>
  <ul>
    <li>The OEM service engineer is booked, has the model and serial number, and has written the decommissioning and recommissioning scope.</li>
    <li>The new room has passed the OEM's site survey for vibration, magnetic field, temperature, and utilities.</li>
    <li>Lift points, crating method, and transport limits are in writing from the manufacturer.</li>
    <li>The route has been walked and measured end to end, including elevators, thresholds, and the final placement.</li>
    <li>Cryogens, cooling water, and specimens have a separate plan and an owner.</li>
    <li>A shock and tilt recorder travels with the crate, and its limits come from the OEM.</li>
    <li>Recommissioning time is on the schedule, and nobody has promised imaging on arrival day.</li>
  </ul>
</div>

<h2>How is an electron microscope transported?</h2>
<p>Crated or secured per the manufacturer's procedure, loaded on an air-ride vehicle, blocked and braced so nothing can shift, and monitored with a shock and tilt recorder for the full trip. Air-ride suspension cuts the road shock that a standard spring-suspension truck passes straight into the freight, which matters for any aligned optical or electron-optical assembly. A recorder in the crate gives you a record of what the instrument experienced and tells the OEM engineer whether inspection is needed before power-up. Enclosed transport protects against weather and dust, and the dock-to-dock handoffs at each end are the points where most handling mistakes happen, so they get planned as carefully as the highway leg. Crate design and internal bracing are their own discipline, covered under <a href="../services/crating-packing.html">crating and packing</a>.</p>

<h2>How does the rigging work inside the building?</h2>
<p>Slowly and on a measured path. Systems are moved on machinery skates, low-profile dollies, or a pallet jack under the crate, with a rigger controlling each step. Where a corridor, stair, or door will not take the load, the answer might be a crane lift through a window or roof opening, which is the kind of work covered under <a href="../services/rigging.html">rigging</a>. Floors along the path are checked for load, because an instrument and its crate on a small footprint concentrate weight in a way the floor plan does not show. Set-down onto an isolation platform or pad is done to the OEM's drawings, with leveling and anchoring left to that spec. The same walk-the-route discipline is described in <a href="what-is-a-machinery-move-survey.html">what a machinery move survey covers</a>.</p>

<h2>What happens after the instrument arrives?</h2>
<p>The OEM engineer reinstalls the subsystems, restores utilities, pumps the system down, and recommissions it, and the lab verifies performance before the instrument goes back into service. Expect the process to take real time. Vacuum has to reach its working level, the source has to be brought up and conditioned, and the column has to be aligned and checked against the manufacturer's acceptance tests. Whatever resolution and stability checks the OEM specifies are the pass criteria, not a casual look at a test image. A comparable pattern, where the move is only finished when the OEM or a calibration lab signs off, applies to <a href="how-to-move-a-cmm.html">moving a CMM</a>.</p>
<p>Planning a microscope relocation? Send the model, the old and new room details, and the OEM contact, and we will build the rigging and transport plan around their procedure. Start with our <a href="../services/lab-equipment-movers.html">lab equipment movers</a> page or go straight to <a href="../contact.html">the contact form</a>.</p>
`,
  faq: [
    { q: 'Can a rigging company move an electron microscope without the manufacturer?', a: 'It should not. Shutdown, venting, securing the column and pumps, and later pump-down and alignment are the OEM engineer\'s work, and doing them outside the manufacturer\'s procedure can affect the service contract and the instrument\'s performance. The rigging company moves the secured instrument within the OEM\'s lift, shock, and tilt limits.' },
    { q: 'How do you know if a room is suitable for an SEM or TEM?', a: 'The manufacturer publishes site requirements for each model covering vibration, stray magnetic and electrical fields, temperature and humidity stability, and utilities. The standard practice is to have the OEM or a site-survey specialist measure the actual room against those requirements before the move is committed, not after the instrument arrives.' },
    { q: 'Does the vacuum system have to be shut down for the move?', a: 'Yes. The system is brought to atmosphere in a controlled way and pumps and gauges are isolated, drained, or removed according to the manufacturer\'s procedure. It is pumped down again and brought to working vacuum after reinstallation as part of recommissioning.' },
    { q: 'How is an electron microscope transported between buildings or cities?', a: 'Crated or secured per the OEM\'s method, on an air-ride vehicle, blocked and braced, with a shock and tilt recorder in the crate. Freight between sites moves through our licensed broker and carrier partners, and the recorder\'s limits come from the manufacturer.' },
    { q: 'What happens to liquid nitrogen and cryo components?', a: 'They are part of the OEM and lab-safety shutdown plan. Dewars, cryo stages, and holders are warmed, emptied, and vented per the manufacturer\'s procedure, then refilled and cooled at the destination. Specimens and grids move separately under the lab\'s own handling rules.' },
    { q: 'Can the microscope be used right after it is delivered?', a: 'No. Reinstallation, pump-down, source conditioning, alignment, and acceptance testing come first, and the time that takes depends on the model and the OEM\'s procedure. Schedule recommissioning as its own phase with the OEM engineer.' },
  ],
  related: [
    { h: 'Lab Equipment Movers', u: '../services/lab-equipment-movers.html' },
    { h: 'How to Move a Lab Freezer', u: 'how-to-move-a-lab-freezer.html' },
    { h: 'How to Move an NMR Spectrometer', u: 'how-to-move-an-nmr-spectrometer.html' },
    { h: 'Vibration Isolators vs. Grouted Anchors', u: 'vibration-isolators-vs-grouted-anchors.html' },
  ],
};
