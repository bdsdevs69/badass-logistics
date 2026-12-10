module.exports = {
  slug: 'how-to-move-a-lab-freezer',
  cat: 'Medical Rigging',
  hero: 'loads/white-glove-crated-equipment-delivery.jpg',
  date: '2026-09-27',
  updated: '2026-12-10',
  title: 'Lab Freezer Relocation: Moving ULT and Cryogenic Freezers Safely',
  desc: 'Lab freezer relocation for -80 ULT and LN2 cryogenic freezers: sample custody, dry ice and dry shipper backup, sequencing a frozen lab move, recommissioning.',
  dek: 'The compressor and the doorway are the easy part. The clock starts the moment the freezer loses power, and everything else in the plan exists to beat it.',
  tldr: 'Lab freezer relocation moves the samples and the cabinet as two jobs. A -80 C ULT freezer moves upright and empty after its contents go to backup cold storage. A cryogenic LN2 freezer is different: samples go out under custody, the dewar is emptied, vented and purged, then refilled at the new site. Log temperature throughout and requalify before samples return.',
  keywords: 'lab freezer relocation, cryogenic freezer relocation, frozen lab moving, lab freezer transport, liquid nitrogen freezer move, dewar relocation, ultra low temperature freezer moving, -80 freezer relocation, laboratory freezer move, ULT freezer relocation, biobank freezer move, cold chain relocation',
  body: `
<p>A lab freezer move gets planned like an appliance delivery and runs like a chain-of-custody event. The cabinet itself is not hard to rig — most upright ultra-low units are a four-hundred to nine-hundred pound box on wheels or a pallet base, and getting one through a doorway is ordinary work. What makes these moves go wrong is that everybody plans the rigging and nobody plans the clock. From the moment a -80°C freezer loses power, its contents are warming, and the entire job exists to manage that fact.</p>

<figure>
  <img class="post-img" src="../assets/img/loads/white-glove-crated-equipment-delivery.jpg" alt="Crated laboratory equipment staged for enclosed, climate-controlled transport" loading="lazy" width="1050" height="700">
  <figcaption class="hand" style="font-size:16px;opacity:.8;">A lab freezer travels crated and upright; what happened to the samples before it left the building is the part that matters.</figcaption>
</figure>

<h2>What's the hardest part of moving a lab freezer?</h2>
<p>Keeping the contents inside the survivable temperature window while the cabinet itself is offline, in transit, and settling back in at the new site. A -80°C ultra-low freezer (ULT) is not a household appliance running a single compressor — most use a cascade refrigeration system, two independent circuits staged in series to reach that temperature, and that system cannot be treated casually in transport or on restart. But the refrigeration hardware survives a move that's planned around it. Cell lines, tissue banks, plasma, and reagent libraries do not survive a plan that treats the freezer like a shipping crate. The rigging crew's job is to get the box from point A to point B without tipping it, shocking it, or leaving it off power longer than the plan allows. The lab's job is to decide, in advance, what happens to what's inside while that's happening.</p>

<h2>How long can a -80 freezer stay off before samples are at risk?</h2>
<p>Less time than most people assume, and it depends entirely on how full the freezer is. A fully loaded ULT freezer has enormous thermal mass — the boxes, racks, and frozen contents hold cold the way a full chest freezer holds cold far longer than an empty one. Manufacturers generally rate a full, undisturbed unit at somewhere in the range of four to twenty-four hours before the core temperature climbs out of a safe band, door closed the entire time. A half-empty unit, or one where the door gets opened repeatedly during packing, loses that buffer fast. There is no single number that applies to every model and every load — the manufacturer's own hold-time data for that specific freezer, at that specific fill level, is the number to plan against, not a rule of thumb from a different lab.</p>
<p>That buffer is also a one-time asset. It gets spent the moment the freezer is unplugged, and it does not reset. If the door was opened at any point to check on the load, or the unit sat in a warm loading dock or a truck without climate control, the real remaining time is shorter than the spec sheet says. Plan the move to consume less than the buffer, not right up against it.</p>

<h2>Should you defrost the freezer or move it cold?</h2>
<p>Almost always, move it cold — but only after the samples themselves have been dealt with separately. "Cold move" doesn't mean the freezer stays running during transport; it means the cabinet is powered down for the shortest possible window and reaches the new site before its internal thermal mass has had time to climb, so restart is fast and uneventful. A full defrost — letting the unit come completely up to ambient before the move — is sometimes the right call, but only when the freezer is being decommissioned, replaced, or is confirmed fully empty. Defrosting a loaded freezer is not a relocation method; it's how a biobank gets destroyed.</p>
<p>The decision that actually matters happens before either of those: what happens to the samples. Three options, roughly in order of how much they cost and how much risk they remove:</p>
<ul>
  <li><strong>Transfer to a second freezer at the destination first, then move the empty cabinet.</strong> The cleanest option when a receiving unit is already in place and qualified. No cold-chain window to manage at all for the inventory — only for the empty box.</li>
  <li><strong>Pack into dry ice or a portable backup unit for the duration of transport.</strong> The standard approach when there's no second freezer waiting. Dry ice holds roughly -78°C and, packed correctly with the freezer's own racks and boxes for insulation, can cover several hours to a day depending on density and ambient temperature.</li>
  <li><strong>Move the loaded freezer cold, unpowered, banking on its own thermal mass.</strong> The riskiest of the three and only defensible when the trip is short, the load is dense, and the freezer's specific hold-time data supports it with margin. This is not the default plan — it's the fallback when the other two aren't available.</li>
</ul>
<p>Irreplaceable or research-critical samples — patient specimens, unique cell lines, anything without a source to re-order from — should never ride on the "it'll probably hold" math. They travel separately, in a qualified backup, on a documented schedule, before the empty freezer gets touched by anyone with a hand truck.</p>

<h2>What's the backup plan if something goes wrong mid-move?</h2>
<p>A named backup freezer, a temperature logger running continuously, and a person who owns the decision to abort. Every lab freezer relocation needs a fallback that doesn't depend on the move going exactly as scheduled — a second ULT unit at the origin or destination with open capacity, a liquid nitrogen dry shipper for the highest-priority samples, or at minimum a portable backup unit with independent power on-site for the transfer window. Continuous temperature logging — a data logger placed with the samples, not just relying on the freezer's own display — is what turns "we think it stayed cold" into a documented fact if a funder, an IRB, or a lab director asks later. And someone needs the authority to stop the move and re-route samples to the backup if the schedule slips, before the theoretical hold-time gets tested for real.</p>

<h2>Why does the compressor care how the freezer is handled in transit?</h2>
<p>Because a cascade refrigeration system runs on a fixed oil charge that circulates with the refrigerant, and tipping or jarring the unit can send that oil somewhere it doesn't belong. Compressor lubricating oil migrates through the refrigerant lines during normal operation and returns to the compressor sump when the unit is upright and running. Lay the cabinet on its side, tip it past the angle in the manufacturer's manual — commonly no more than 45 degrees from vertical, though the exact figure varies by model — or subject it to hard shock, and oil can pool in the coils or the low-stage circuit instead of the compressor. Power it up in that state and the compressor can run dry or slug on liquid refrigerant, either of which damages it, sometimes permanently, on the very first startup after the move.</p>
<p>The fix is procedural: keep the freezer upright through the entire move, transport it on air-ride to cut vibration and shock, and if it was tipped or jostled beyond tolerance, let it stand and settle — typically several hours to a full day, per the manufacturer's guidance — before restarting. Powering up immediately after rough transport is the single most common cause of a freezer arriving intact and failing its compressor in the first week.</p>

<h2>How does the rigging itself actually work?</h2>
<p>Low and slow, upright, on a machinery dolly or pallet jack rather than a standard appliance hand truck for anything in the heavier upright class. The path out of the building gets walked before the day of the move, the same as any lab equipment move: door widths and thresholds, corridor turns, elevator interior dimensions and rated capacity, and floor loading anywhere the path leaves a slab built for the equipment room. A loaded ULT freezer is heavy enough, and awkward enough in its footprint, that a corner miscalculated on paper becomes a wall gouge or a tipped unit in person. Once it's on the truck, it rides enclosed and air-ride, blocked and braced so it cannot shift or tip in transit — the same shipping standard used for imaging systems and other alignment-sensitive lab and hospital equipment. Transport between sites moves through our licensed broker and carrier partners.</p>


<h2>How do you move a frozen lab with many freezers?</h2>
<p>Move it in waves, not all at once, and never take more freezers off power than the backup capacity can hold at one time. A frozen lab, meaning a room or suite of ULT freezers, cryogenic storage and cold rooms, is moved as a sequence in which each freezer is a small project of its own, and the sequence is built around backup space.</p>
<ol>
  <li><strong>Inventory and rank.</strong> List every unit, its fill level, its contents and its rated hold time. Rank contents by how replaceable they are; irreplaceable material moves first and under the tightest custody.</li>
  <li><strong>Commission the destination first.</strong> Receiving freezers are installed, powered, at set point and logging before any sample leaves the old room. Where the new space has fewer units than the old one, that gap is solved before move day, not during it.</li>
  <li><strong>Transfer samples in batches.</strong> Racks and boxes go from an origin freezer into a pre-chilled destination freezer, or into dry ice or dry shippers for the transit window. Doors stay open only as long as the transfer needs, because every open-door minute is spent from the hold time of the units that stay behind.</li>
  <li><strong>Move the empty cabinets.</strong> Once a freezer is empty, it is a rigging job: upright, braced, along a route walked in advance. Freight between sites moves through our licensed broker and carrier partners.</li>
  <li><strong>Close each wave before the next.</strong> A freezer is not done until the destination unit has held set point with the new contents and the log is reviewed. Only then does the next wave start.</li>
</ol>
<p>Temperature logging runs the whole way through: an independent logger inside the destination freezer, one with the transit packout, and a record of the origin freezer's display before it is emptied. Gaps in the log, not warm days, are what usually cause an argument with a quality group afterward. See how this is scoped on the <a href="../services/lab-equipment-movers/boston-ma.html">Boston</a>, <a href="../services/lab-equipment-movers/san-diego-ca.html">San Diego</a>, <a href="../services/lab-equipment-movers/philadelphia-pa.html">Philadelphia</a>, <a href="../services/lab-equipment-movers/chicago-il.html">Chicago</a>, <a href="../services/lab-equipment-movers/houston-tx.html">Houston</a> and <a href="../services/lab-equipment-movers/baltimore-md.html">Baltimore</a> lab equipment pages.</p>

<h2>How is a cryogenic (LN2) freezer relocation different from a -80 freezer?</h2>
<p>A cryogenic freezer stores samples in liquid nitrogen or its vapor, typically at around -150 C to -196 C, and has no compressor to protect. The risks are different: a large store of cryogen, a vacuum-insulated vessel that must stay upright, and samples that warm quickly once the nitrogen is gone. A ULT unit is an electrical and refrigeration-oil problem; a cryogenic dewar is a cryogen-handling, vessel-integrity and sample-custody problem. Do not plan one as if it were the other.</p>
<ul>
  <li><strong>Vapor-phase vs. liquid-phase.</strong> Vapor-phase units hold samples above the liquid in the cold vapor, which is why they run slightly warmer than liquid-phase storage. Liquid-phase storage puts samples in or very near the liquid. Which one you have determines how samples are accessed and how fast they warm during transfer.</li>
  <li><strong>Hold time is the nitrogen, not the power.</strong> Many cryogenic freezers keep their temperature as long as the vessel holds nitrogen and stays upright. Ask the manufacturer for the static hold time of that exact model and loading, and remember it only applies to an undisturbed vessel.</li>
  <li><strong>Large dewars are rarely moved full.</strong> Moving a large storage vessel with its full inventory and liquid is generally avoided. The usual route is to transfer samples out under custody, empty and vent the vessel, and move it dry.</li>
</ul>

<h3>Sample custody and backup for a cryogenic move</h3>
<p>Samples leave the dewar into a qualified backup before anything else happens: LN2 dry shippers (vapor-phase shippers charged ahead of time and sized to the load and the trip), a second charged storage vessel at the destination, or, only for material whose protocol allows it, dry ice, which sits at about -78 C and is far warmer than LN2 storage. Do not substitute dry ice for LN2 storage unless the lab's own protocol and quality group sign off. Every rack, canister and box is scanned out and scanned in, the transfer is timed, and samples are handled with the lab's own staff doing the retrieval; rigging crews move the vessels, not the biology.</p>

<h3>Warm-up, venting and purge</h3>
<p>An emptied cryogenic vessel still holds cold gas and residual liquid, and nitrogen boiling off in a closed space displaces oxygen. Work on these vessels takes place with adequate ventilation, and rooms that store LN2 usually carry an oxygen monitor; confirm it is working before and during the work. Liquid is decanted or allowed to evaporate following the manufacturer's procedure and the facility's safety group, the vessel is allowed to come up to ambient with its vent path open, and nothing is ever sealed shut while it warms, since a closed vessel building pressure is a hazard. Staff handling cryogen wear the face, hand and body protection the facility's safety rules call for. Follow the manufacturer's manual and your environmental health and safety office for the details; they know the specific vessel, and we do not substitute for them.</p>

<h3>Moving, refill and recommissioning</h3>
<p>The dry, empty vessel moves upright and braced, because vacuum-insulated vessels and their necks are not built to be laid down or knocked, and the route is checked for door widths, thresholds, elevator capacity and floor loading just as for any lab equipment move. At the destination, the vessel is positioned, any controller, fill valve, level sensor and alarm hardware are reconnected and tested, and the unit is filled and allowed to stabilize per the manufacturer before samples go back in. Level and temperature alarms are tested, the autofill supply (bulk tank or portable dewar) is connected and checked, and a logged stable run is reviewed before the first rack is loaded. A large dewar needs a floor that can carry the filled weight and a room with ventilation, which is worth confirming at the new site before the move is scheduled. Regulated labs fold this into their documented requalification.</p>

<div class="keyfacts">
  <h3>What to lock down before the freezer is unplugged</h3>
  <ul>
    <li>That model's manufacturer-rated hold time at its actual fill level — not a generic estimate</li>
    <li>A destination or backup freezer confirmed empty, powered, and at temperature before transfer starts</li>
    <li>Dry ice, LN2 dry shipper, or portable backup unit staged and ready if no second freezer is available</li>
    <li>A continuous data logger placed with the samples, independent of the freezer's own display</li>
    <li>Door widths, corridor turns, elevator capacity and floor loading walked on the actual route</li>
    <li>The manufacturer's maximum tilt angle and required upright settling time before restart</li>
    <li>A named person with authority to abort or re-route samples if the schedule slips</li>
  </ul>
</div>

<h2>How do you maintain chain of custody during the move?</h2>
<p>The same discipline a biobank or pathology lab already applies to sample handling, extended to cover the relocation itself. Every box and rack gets inventoried and scanned against the lab's asset or sample list before it leaves the old freezer, not after it arrives at the new one — a discrepancy discovered in transit is a much smaller problem than one discovered a week later. Temperature logs from the move travel with the documentation, not just in a drawer, because a regulated lab's quality system will ask for them. And whoever physically has custody of the samples at each handoff — lab staff, rigging crew, courier — is recorded, the same way any other regulated cold-chain shipment tracks custody. None of that is rigging work. It's the paperwork that makes the rigging work defensible afterward.</p>

<h2>How long after the move before the freezer is back in service?</h2>
<p>Plan for the pull-down time to reach set point, then a stabilization period before anything critical goes back in — figures that come from the manufacturer's own documentation for that model, not a guess. A -80°C cascade system pulling down from ambient after transport and settling time takes measurably longer than one that was simply unplugged and replugged in place, because the compressor oil has to fully redistribute and the cabinet has to work through its full temperature range rather than a small excursion. Most labs treat this as a mini-requalification: verify the display against an independent calibrated probe, confirm the alarm system trips correctly at the door open and high-temperature thresholds, and log a stable run at set point before loading the first sample back in. Regulated labs — GLP, GMP, CAP-accredited — typically fold this into a documented requalification, sometimes a light version of the original installation and operational qualification the unit went through when it was first commissioned. Skipping that step to get the freezer back in service faster is how a freezer that looks fine on the display ends up with an undetected temperature excursion nobody logged.</p>

<div class="takeaways">
  <h3>Bottom line</h3>
  <ul>
    <li>The constraint is time off power, not weight — plan against that model's actual rated hold time at its real fill level.</li>
    <li>Move the samples separately whenever possible: to a backup freezer, dry ice, or an LN2 dry shipper, before the empty cabinet moves.</li>
    <li>Keep the unit upright through the whole move and let it settle before restart — a cascade compressor can fail on the first startup after rough handling.</li>
    <li>A continuous data logger with the samples, not just the freezer's own display, is what proves the cold chain held.</li>
    <li>Validate temperature recovery and alarm function before the first sample goes back in — don't skip the requalification to save a day.</li>
  </ul>
</div>

<p>Relocating a ULT freezer, a biobank, or a pathology lab as part of a larger move? This is <a href="../services/lab-equipment-movers.html">lab equipment moving</a> work, and where the freezer sits alongside imaging or diagnostic systems it overlaps with <a href="../services/mri-medical-equipment-rigging.html">medical equipment rigging</a>. Send the model, the fill level, and the route out of the building and we'll build the sequence around the samples — <a href="../contact.html">start here</a>. For the department-level picture, see the <a href="hospital-equipment-relocation-guide.html">hospital equipment relocation guide</a> and what it costs to <a href="how-much-does-it-cost-to-move-medical-equipment.html">move medical equipment</a> generally.</p>
`,
  faq: [
    { q: 'How long can a -80 freezer be unplugged before samples are damaged?', a: 'It depends on how full the freezer is and there is no universal number — a fully loaded unit holds temperature for hours to as much as a day thanks to its own thermal mass, while a half-empty one loses that buffer fast. Use the manufacturer\'s rated hold time for that specific model at its actual fill level, and treat door openings during packing as time already spent against that buffer.' },
    { q: 'Can moving a freezer damage the compressor?', a: 'Yes, if it is tipped past the manufacturer\'s tolerance — commonly around 45 degrees from vertical — or subjected to hard shock in transit. Ultra-low freezers run a cascade refrigeration system with an oil charge that can migrate into the coils if the unit is laid down or jarred. Powering it up before letting it stand upright and settle for the manufacturer-specified period can run the compressor dry or slug it with liquid refrigerant on the first startup.' },
    { q: 'How do you relocate a cryogenic freezer?', a: 'Samples are transferred under custody into a qualified backup such as charged LN2 dry shippers or a second charged vessel, the liquid is removed and the vessel is vented and warmed with its vent path open, then the dry vessel moves upright and braced. At the destination it is refilled, alarms and level controls are tested, and a logged stable run is reviewed before samples return. Follow the manufacturer manual and your safety office for the cryogen steps.' },
    { q: 'What is the difference between moving a ULT freezer and a cryogenic freezer?', a: 'A -80 C ULT unit is a compressor-driven cabinet, so the concerns are time off power, keeping it upright and settling the compressor oil before restart. A cryogenic LN2 or vapor-phase freezer holds samples with liquid nitrogen at far lower temperatures and has no compressor, so the concerns are cryogen handling, ventilation, vessel integrity and refilling at the new site.' },
    { q: 'How do you move a lab with many freezers?', a: 'In waves. Commission the destination freezers first, transfer samples in batches to backup storage, move the emptied cabinets, and close each wave with a reviewed temperature log before starting the next. Never take more units off power than the backup capacity can hold.' },
    { q: 'Can dry ice replace liquid nitrogen for cryogenic samples?', a: 'Generally not. Dry ice is about -78 C, far warmer than LN2 storage, so it suits material that tolerates -80 C. Samples stored in liquid nitrogen normally travel in charged LN2 dry shippers unless the lab protocol explicitly allows otherwise.' },
  ],
  related: [
    { h: 'Lab Equipment Moving', u: '../services/lab-equipment-movers.html' },
    { h: 'Medical & Imaging Equipment Rigging', u: '../services/mri-medical-equipment-rigging.html' },
    { h: 'Hospital Equipment Relocation: How a Department Move Runs', u: 'hospital-equipment-relocation-guide.html' },
    { h: 'How Much Does It Cost to Move Medical Equipment?', u: 'how-much-does-it-cost-to-move-medical-equipment.html' },
  ],
};
