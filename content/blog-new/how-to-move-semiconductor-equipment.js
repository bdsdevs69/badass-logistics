module.exports = {
  slug: 'how-to-move-semiconductor-equipment',
  cat: 'Rigging',
  hero: 'loads/white-glove-crated-equipment-delivery.jpg',
  date: '2026-12-09',
  title: 'How to Move Semiconductor Equipment: Fab Tool Relocation',
  desc: 'How a fab tool move runs: tool vendor sequencing, decontamination, cleanroom entry rules, raised floor loading, shock and tilt monitoring, and crating.',
  dek: 'A fab tool is moved by the people who understand its insides, rigged by the people who understand its weight, and cleared by the people who own the cleanroom. The job is getting all three on one sequence.',
  tldr: 'Moving semiconductor equipment is a three-party job: the tool vendor decides how the tool is prepared, decontaminated, disconnected and requalified; the facility handles utility hookup and cleanroom rules; the rigger handles weight, path and handling. Raised floor loading, shock and tilt indicators, and clean crating are checked before the tool leaves its bay, and the OEM sets every limit.',
  keywords: 'semiconductor equipment moving, fab tool relocation, cleanroom equipment rigging, wafer fab tool move, semiconductor tool crating, raised floor tool loading, tool decontamination before move',
  body: `
<p>Most machinery moves have one boss: the plant engineer who owns the machine and the schedule. A fab tool move has at least three, and they do not report to each other. The tool vendor owns the tool's condition and its warranty. The facility owns the cleanroom, the subfab and every utility that feeds the bay. The rigging crew owns weight, path and handling. When those three agree on one written sequence, the move is routine. When they find out about each other's requirements on move day, the tool sits on a dock while somebody argues about a gowning rule.</p>

<p>This article covers the rigging and sequencing side. It does not replace the tool manufacturer's relocation procedure. Anything below that touches a limit, a torque, a purge, a tilt angle or a weight is a question for the OEM, and the OEM's number wins every time.</p>

<h2>Who actually runs a semiconductor tool relocation?</h2>
<p>The tool vendor runs the tool-side steps, the facility runs the room and utilities, and the rigging contractor runs the physical move between them. Splitting the roles that way is not a courtesy, it is how the liability and the warranty are usually structured. The vendor's field service team typically prepares the tool for shipment: taking it down safely, draining or purging what needs draining or purging, securing internal moving parts with the transit hardware the design calls for, and later bringing it back up and requalifying it. The rigger does not open the tool, and should not be asked to.</p>
<p>The facility side is the part that gets underestimated. Somebody has to disconnect and cap process utilities at the source, which in a fab means the facility's own technicians or a specialist they authorize, not the movers. The same people reconnect and verify at the destination. Facility rules also decide what can enter the cleanroom at all: what a crew wears, what goes through an airlock or a material pass-through, what gets wiped down first, and which doors and elevators are cleared for what size of load.</p>
<p>The rigger's job is to take the vendor's handling instructions and the facility's entry rules and turn them into a lift and path plan that satisfies both. A <a href="what-is-a-machinery-move-survey.html">move survey</a> done with all three parties walking the route is where that plan stops being theoretical.</p>

<h2>What happens to the tool before it is rigged?</h2>
<p>It gets decontaminated, de-energized, disconnected and secured, in that order, by the vendor and the facility, and only then does the rigging crew touch it. Tools that have run process chemistry or hazardous byproducts can carry residues on internal surfaces and in lines. Whether and how a given tool is cleaned, purged and certified safe to handle is a determination for the vendor and the owner's environmental and safety staff, working from the tool's own documentation and the facility's procedures. A rigging crew should receive that clearance in writing before a strap goes on, not a verbal "it's fine."</p>
<p>The same sequence matters for moving parts. Stages, robots, load-lock mechanisms and anything on a precision motion axis usually need to be locked down with vendor-specified transit hardware before the tool moves an inch. If that hardware was lost at install, finding it, or getting replacements from the OEM, becomes a long-lead item that belongs on the schedule weeks ahead. A tool that is rigged without its transit locks is a tool the vendor may decline to requalify.</p>

<h2>How are cleanroom entry rules handled during the move?</h2>
<p>By treating the cleanroom as a controlled space with its own access procedure, planned in advance with the facility, and by keeping the tool's path through it as short and as clean as possible. The facility defines the procedure: crew gowning requirements, which tools and equipment may be brought in, cleaning of anything that crosses the boundary, and whether the tool leaves through a dedicated material path or the same one personnel use. The rigging crew follows it as written, including the tedious parts.</p>
<p>That has equipment consequences. Rigging gear that goes into the cleanroom is usually chosen for the environment: skates, jacks and lifting devices that can be cleaned and that will not shed material or leak fluid, and softer, cleaner slings and covers rather than whatever is on the truck. Fork trucks and pallet jacks that run outdoors do not roll into the bay without the facility's say-so. Some facilities want equipment staged and cleaned in an anteroom; others specify their own transport. Ask, and get the answer in the move plan.</p>
<p>The tool itself is typically wrapped and sealed by the vendor or per the vendor's instructions, so that its internal surfaces are protected for the trip, and that wrap is not removed until the tool is back inside a controlled space at the destination.</p>

<h2>Can a raised floor take a fab tool?</h2>
<p>Only if someone has checked it, and the check is against the floor system's rated loads, not against a guess. Many cleanroom and subfab arrangements use a raised or perforated floor over a plenum or a subfab level, and a tool that sits happily at rest can still exceed what the floor is rated for when it is moving on skates or casters, because rolling concentrates weight into small contact patches. Rated static load, rated concentrated load and rated rolling load are different values on the floor manufacturer's data, and the facility's engineers know which values apply to their floor.</p>
<p>Practically, the route is walked and every panel along it is identified: any with cutouts, any perforated for airflow, any that has been repaired or swapped. Load spreading, in the form of plating or a protective path laid over the panels, is specified by the facility's structural engineer when the rated values are close to the tool's weight. The same logic applies to slab-on-grade bays, elevators and dock plates, where the question is rated capacity versus the real loaded weight, including skates and rigging. The principles are the same ones covered in <a href="floor-loading-for-machinery.html">floor loading for machinery</a>, with a lower tolerance for improvisation. The <a href="how-to-move-a-data-center.html">data center move</a> deals with the same raised-floor mechanics for rolling racks; a fab tool is often far less forgiving of a mistake.</p>

<h2>How do you protect a vibration-sensitive tool in transit?</h2>
<p>With handling that avoids shocks, crating built to the OEM's transit specification, and indicators that record whether it worked. Lithography, metrology and inspection tools in particular depend on precision optics, stages and alignments that were set at the factory or at install. Whether a given tool tolerates being moved on a standard truck, needs air-ride equipment, or has to be partially disassembled is the manufacturer's decision, found in its relocation or shipping documentation.</p>
<p>Shock and tilt indicators are the standard way to turn "we were careful" into evidence. They go on the tool or crate before it leaves its position, they are checked and photographed at every handoff, and they travel with the paperwork. A tripped indicator is not automatically a damaged tool, but it is a documented event, and the vendor decides what inspection follows. Without the indicator, a hard hit on a dock plate is an argument. With it, it is a record. A related set of concerns for an even more sensitive instrument is laid out in <a href="how-to-move-a-cmm.html">how to move a CMM</a>.</p>
<p>The same thinking applies at the destination. A tool that arrives undamaged but is set on a floor that transmits vibration can still fail its requalification, which is why the destination's isolation, whether pads, an isolated pedestal or a dedicated pad in the slab, is verified before the tool is set. The tradeoffs between those approaches are discussed in <a href="vibration-isolators-vs-grouted-anchors.html">vibration isolators vs grouted anchors</a>.</p>

<h2>How should a fab tool be crated?</h2>
<p>To the vendor's specification where one exists, and otherwise to a design that supports the tool at its rated lift points, isolates it from shock, and keeps the interior clean. A crate for this kind of equipment is not a pallet and a wrap. Typical elements are a rigid base with defined fork or lifting provisions, internal bracing that holds the tool without loading delicate surfaces, shock-absorbing mounts where the OEM calls for them, and a sealed barrier layer so the tool stays clean through the trip. Desiccant, humidity indicators and similar protection are used where moisture matters, in line with what the OEM requests.</p>
<p>The crate also has to work for the people handling it. Marked lift points, a stated center of gravity, orientation markings and indicator windows that can be read without opening anything all save time on the dock. Where the tool crosses a border, the crating also has to satisfy the destination's rules on wood packaging; see <a href="export-crating-requirements.html">export crating requirements</a>. Crating work and clean packing are handled through <a href="../services/crating-packing.html">crating and packing</a>, and the move of delicate instruments generally falls under <a href="../services/lab-equipment-movers.html">lab and precision equipment moving</a>.</p>

<h2>How does the move sequence against the tool vendor?</h2>
<p>Backward from the vendor's requalification slot, with the vendor's field team booked on both ends. Tool vendors schedule their engineers weeks out and often coordinate several customers, so the physical move does not get to pick its own date. The usual order is: vendor and facility approve the plan, the tool is taken down and decontaminated, utilities are disconnected and capped, the tool is secured and wrapped, rigged out and shipped, received into a prepared bay, set and leveled, utilities reconnected by the facility, and the vendor brings it up and requalifies it. Each handoff is a signature, not an assumption.</p>
<p>Two things routinely slip. The first is a destination that is not ready: the bay is not clean, utilities are not live, or the floor is not verified. The second is a handoff gap, where nobody was assigned to unwrap the tool, check the indicators and sign for it. Both are fixed on paper well before move day. Where a fab move is one piece of a larger relocation, such as an entire line or a bay, the sequencing sits inside a <a href="../services/plant-relocation.html">plant relocation</a> schedule, and the setting, leveling and anchoring at the destination often involve <a href="../services/millwright-services.html">millwright services</a> working to the vendor's installation instructions.</p>
<p>Freight between sites moves through our licensed broker and carrier partners, on equipment the tool vendor's transit requirements call for.</p>

<div class="keyfacts">
  <h3>Fab tool move checklist</h3>
  <ul>
    <li>OEM relocation procedure in hand, and all limits taken from it, not from the crew</li>
    <li>Written roles: vendor, facility, rigger, with a named contact for each</li>
    <li>Written decontamination and safe-to-handle clearance before rigging starts</li>
    <li>Transit locks and hardware confirmed on hand, or ordered from the OEM</li>
    <li>Cleanroom entry, gowning and equipment rules agreed with the facility</li>
    <li>Raised floor, elevator and dock rated values checked against the real loaded weight</li>
    <li>Shock and tilt indicators fitted, photographed, and logged at each handoff</li>
    <li>Crate built to the OEM specification with marked lift points</li>
    <li>Destination bay, utilities and isolation verified before delivery</li>
    <li>Vendor engineers booked for both takedown and requalification</li>
  </ul>
</div>

<div class="takeaways">
  <h3>Bottom line</h3>
  <ul>
    <li>Three parties own a fab tool move, and the plan fails where their requirements are not reconciled in writing.</li>
    <li>Decontamination and takedown come before rigging, and the clearance should be on paper.</li>
    <li>Check the floor against rolling and concentrated load ratings, with the facility's engineers.</li>
    <li>Indicators turn careful handling into a record the vendor can act on.</li>
    <li>Sequence backward from the vendor's requalification slot, not from the truck.</li>
  </ul>
</div>

<p>Planning a tool, a bay or a line move and need the rigging side sequenced against your vendor and facility teams? Send the OEM's relocation documentation, the route drawings and your target window and we will build the handling plan. <a href="../contact.html">Start here</a>.</p>
`,
  faq: [
    { q: 'Who is responsible for decontaminating a semiconductor tool before a move?', a: 'The tool vendor and the owner\'s environmental and safety staff, working from the tool\'s documentation and the facility\'s procedures. The rigging crew should receive written clearance that the tool is safe to handle before any lifting begins.' },
    { q: 'Does the rigging company disconnect and reconnect the tool\'s utilities?', a: 'Normally no. Process and facility utilities are disconnected, capped and later reconnected by the facility\'s technicians or specialists they authorize, and the vendor verifies the tool afterward. The rigger handles weight, path and handling.' },
    { q: 'How do you check whether a raised floor can carry a fab tool?', a: 'Compare the tool\'s real loaded weight, including skates and rigging, against the floor manufacturer\'s rated concentrated and rolling loads, with the facility\'s engineers. Panels with cutouts or perforations are identified, and load spreading is specified where ratings are close.' },
    { q: 'What are shock and tilt indicators used for?', a: 'They record whether a tool or crate exceeded an impact or tilt threshold in transit. They are fitted before the tool leaves its position and checked and photographed at each handoff. The vendor decides what inspection follows if one trips.' },
    { q: 'Does a semiconductor tool need air-ride transport?', a: 'That is the manufacturer\'s call. The OEM\'s shipping or relocation documentation states what transport, crating and disassembly the tool requires, and the move plan follows it.' },
    { q: 'What usually delays a fab tool relocation?', a: 'A destination bay that is not ready, vendor engineers who were not booked early enough, and missing transit hardware. All three are schedule items that should be resolved well before move day.' },
  ],
  related: [
    { h: 'How to Move a Data Center', u: 'how-to-move-a-data-center.html' },
    { h: 'How to Move a CMM', u: 'how-to-move-a-cmm.html' },
    { h: 'Floor Loading for Machinery', u: 'floor-loading-for-machinery.html' },
    { h: 'Lab & Precision Equipment Movers', u: '../services/lab-equipment-movers.html' },
  ],
};
