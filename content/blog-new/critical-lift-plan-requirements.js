module.exports = {
  slug: 'critical-lift-plan-requirements',
  cat: 'Rigging',
  hero: 'rigging-crane.jpg',
  date: '2026-12-08',
  title: 'Critical Lift Plan Requirements: What the Written Plan Holds',
  desc: 'What a critical lift plan must contain: load weight and CG, rigging, crane capacity at radius, ground bearing, exclusion zone, site drawings and sign-off.',
  dek: 'The definition of a critical lift is the easy part. The plan is the document a crane operator, a safety manager and an engineer can each check against the same numbers.',
  tldr: 'A critical lift plan is a written document that fixes every variable before the hook moves: load weight and centre of gravity, rigging configuration, crane setup and chart capacity at each radius, ground bearing under the crane, the exclusion zone, and named sign-off. Lifts with tight clearances, multiple cranes, or unknown ground also need a scaled site drawing with measured distances.',
  keywords: 'critical lift plan requirements, what goes in a critical lift plan, lift plan checklist, types of critical lifting, site plan and measurements for crane lift, crane lift plan sign-off',
  body: `
<p>A lift plan is not a form to fill in so the file is complete. It is the place where every assumption about a pick gets written down as a number someone else can check. For what makes a lift critical in the first place, see <a href="what-is-a-critical-lift.html">what is a critical lift</a>. This article covers the document itself: what goes in it, what each entry has to be built from, and which lifts need drawings and field measurements on top.</p>

<h2>What are the requirements of a critical lift plan?</h2>
<p>A critical lift plan has to state, in writing and before rigging starts, the load weight and centre of gravity, the rigging configuration, the crane setup with rated capacity at every radius used, the ground bearing check, the exclusion zone, the weather limits, and who prepared, reviewed and approved it. No one standard prescribes a single form, so the owner's procedure, the contract and the rigging contractor's own system decide the exact layout. The content below is what a reviewer should expect to find regardless of layout.</p>
<div class="keyfacts">
  <h3>Lift plan checklist</h3>
  <ul>
    <li><strong>Load data:</strong> weight with its source, centre of gravity, pick points, dimensions, orientation</li>
    <li><strong>Rigging configuration:</strong> sling type and count, sling angle, hardware, spreader or lifting beam, with working load limits</li>
    <li><strong>Crane setup:</strong> model, boom length, counterweight, outrigger or track position, chart page used</li>
    <li><strong>Capacity at radius:</strong> radius at pick, along the swing and at set, with gross and net capacity at each</li>
    <li><strong>Ground bearing:</strong> support loads, mat size, allowable bearing, what sits under the surface</li>
    <li><strong>Exclusion zone:</strong> swing radius and drop zone barricaded, who may enter</li>
    <li><strong>Limits and hazards:</strong> wind, power lines, structures, other work in the area</li>
    <li><strong>Communication and stop-work:</strong> one signal person, radio channel, who can halt the lift</li>
    <li><strong>Sign-off:</strong> preparer, reviewer, approver, with date and revision</li>
  </ul>
</div>

<h2>How is load weight and centre of gravity established?</h2>
<p>The plan needs a weight the planner can trace to a source, not a figure remembered from a quote. Acceptable sources are the manufacturer's data plate or drawing, a certified scale ticket, or a calculation from drawings, and the plan should say which. A nameplate weight often excludes oil, coolant, shipping frames, or accessories that travel with the unit. If the weight is estimated, the plan should say so and carry a larger allowance.</p>
<p>The centre of gravity matters as much as the weight, because it decides how the load shares between lift points and whether it hangs level. Machines with a heavy motor on one end, a transformer with its core off-centre, or a vessel with internals do not balance at their geometric middle. The plan records where the CG is, whether it comes from the manufacturer or a calculation, and what happens if it is off: a load that hangs tilted puts more on one leg than the plan assumed.</p>
<p>Lastly, the plan carries the total hook load, not only the equipment weight. The hook block, slings, shackles and any spreader come off the chart capacity before the load gets a share, which is the deduction logic laid out in <a href="rigging-load-charts-explained.html">crane load charts explained</a>.</p>

<h2>What does the rigging section have to show?</h2>
<p>It has to show that every component below the hook is rated for the force it will see in this specific configuration. Sling tension rises as the angle from horizontal falls. A two-leg bridle at 60 degrees from horizontal carries each leg at a little over half the load, and at 30 degrees each leg carries a full load's worth. The plan gives the angle, the resulting leg tension, and the working load limit of the sling, shackle and attachment point at that angle. Sizing method is covered in <a href="how-to-calculate-rigging-capacity.html">how to calculate rigging capacity</a>, and the sling and hardware families in <a href="types-of-rigging.html">types of rigging</a>.</p>
<p>Items that belong in this section and often go missing: lifting-point capacity on the load itself (are the lugs or eyes rated for the angle used?), softeners where slings cross sharp edges, spreader or lifting beam capacity and its own weight, and the plan for taglines or other load control. If the load must be rotated or upended during the lift, the plan shows the load shifting through each stage, because the leg loads change as the load turns.</p>

<h2>How is crane capacity at radius shown in the plan?</h2>
<p>The plan names the crane, its exact configuration, and the chart page, then lists radius and rated capacity at each critical point: pick, the worst point of the swing, and set. Net capacity after deductions is compared to the actual hook load. Many owners then express this as a utilisation percentage, the hook load divided by chart capacity at that radius, and set an internal threshold above which the lift is treated as critical. That threshold is a company or site rule, not a federal figure, so the plan should cite whichever procedure applies.</p>
<p>Rules that bear on this section: OSHA's cranes and derricks rule for construction (29 CFR 1926 Subpart CC) requires that the equipment not be loaded beyond its rated capacity, that the operator be able to determine the load's weight, and that the manufacturer's capacity information be available in the cab. Subpart CC applies to construction work; crane work in an operating plant may fall under 29 CFR 1910.180 or the owner's own rules instead. Subpart CC does not require a written plan for every pick. It does require a planned operation for lifts with more than one crane or derrick sharing the load, prepared by a qualified person and reviewed with the people involved, and it sets specific rules for working near energised power lines and for hoisting personnel. A site's requirements for a written plan on other critical lifts come from the owner, the contract and company procedure, not from the rule itself.</p>

<h2>What does ground bearing mean in a lift plan?</h2>
<p>It means the plan shows that the soil or slab under the crane can carry the loads the crane puts into it. Crane outriggers or tracks deliver concentrated loads. Mats spread that force over a larger area, and the plan compares the resulting pressure against the allowable bearing of the ground. The crane manufacturer supplies outrigger or track loads for the configuration, and the mat size follows from dividing that force by the allowable pressure.</p>
<p>The weak point is usually not the soil at the surface but what is under or near it: backfilled trenches, basements, vaults, drains, buried utilities and fresh fill. Subpart CC puts the ground-condition duty on the controlling entity, which must ensure the ground is firm, drained and graded enough for the crane to be configured to the manufacturer's requirements, and the crane operator can stop work if it is not. Inside a building the question becomes slab capacity, covered separately in <a href="floor-loading-for-machinery.html">floor loading for machinery</a>. The plan should name who confirmed the ground and what they relied on: a geotechnical report, a structural engineer's letter, or a site investigation.</p>

<h2>What is the exclusion zone and how is it set?</h2>
<p>The exclusion zone is the area where no one stands while the load is suspended. The plan fixes its boundary at the crane's swing radius, the path of the load, and the drop zone beneath it, and states how it will be kept clear: barricades, signage, a watcher at each entry point. Subpart CC separately requires that employees be kept out of the area in the swing radius of the rotating superstructure where a person could be struck or crushed, and that the hazard be marked. For critical lifts, the plan usually goes further than the swing radius, because a load passing over an occupied area is the case the zone exists to prevent. Where the load must travel over a roadway, adjacent building or operating plant, the plan names whoever has to shut down or evacuate that space and when it is released.</p>

<h2>Which lifts need site plans and measurements?</h2>
<p>A lift needs a scaled site drawing and field measurements whenever the answer to "can the crane reach this, and what is it near?" cannot be settled from a chart alone. In practice, the triggers are:</p>
<ul>
  <li><strong>Tight clearance:</strong> the load passes within a few feet of a structure, rack, pipe bridge or roof edge</li>
  <li><strong>Radius that decides capacity:</strong> the set point is far enough out that chart capacity at that exact radius controls the lift</li>
  <li><strong>Overhead lines or buried services:</strong> distances to energised conductors, and locations of utilities under the mats</li>
  <li><strong>Tandem or multi-crane picks:</strong> the position of every crane, each load share, and the travel path</li>
  <li><strong>Blind or elevated setting:</strong> roof, mezzanine or pit placement where the operator cannot see the set point</li>
  <li><strong>Congested interiors:</strong> a plant or data hall where doors, ceiling height and floor loads limit the route</li>
</ul>
<p>The drawing shows the crane position, pick and set points, swing path, measured radii, obstructions with their dimensions and distances, mat layout, the exclusion boundary, and the location of the signal person. The measurements come from a site walk with a tape or laser, not from an architect's drawing alone, since as-built conditions differ from print. Dimensions on the drawing should match the radii on the capacity table. If they disagree, the plan is wrong somewhere.</p>

<h2>What are the types of critical lifts, and does each need a different plan?</h2>
<p>The types are the same triggers that classify a lift as critical, and each one adds specific content to the plan. A near-capacity lift adds a detailed capacity and deduction table. A tandem lift adds each crane's share, the sequence, and the method for keeping the load level. A personnel lift adds the platform, its anchorage and the specific rules for hoisting people. A lift over live equipment or occupied space adds the shutdown or evacuation arrangement. A lift near power lines adds measured clearance distances and a named spotter. A lift with an uncertain CG or unusual rigging adds an engineer's check of the lifting points. So the plan scales with the lift: the core checklist applies to all, and the type decides which extra pages are needed.</p>

<h2>Who signs a critical lift plan?</h2>
<p>Three roles, at minimum, and they should be different people: the preparer, who builds the plan, a reviewer who checks the numbers independently, and an approver with authority over the work area. On complex lifts, an engineer's review of the rigging points, the ground, or the load's structure is often added. Subpart CC calls for an appointed person to direct the lift in specific situations, and the plan should name the lift director and the signal person. Every person with a role on lift day should see the plan in the pre-lift meeting. Changes on the day, such as a different crane or a moved set point, mean a revised plan and a fresh sign-off, not a verbal adjustment.</p>

<div class="takeaways">
  <h3>Bottom line</h3>
  <ul>
    <li>The plan turns assumptions into numbers: weight and CG, rigging loads, capacity at radius, ground pressure, and a defined exclusion zone.</li>
    <li>Subpart CC requires planning for multi-crane lifts, but a written plan for other critical lifts comes from owner and contract rules.</li>
    <li>Site drawings and measurements are required when clearance, radius, or hidden conditions decide whether the lift works.</li>
    <li>Preparer, independent reviewer and approver should be separate people, and any change on the day means a revised plan.</li>
  </ul>
</div>

<p>If you have a pick that needs a plan before a quote, see our <a href="../services/rigging.html">rigging services</a> and <a href="../services/crane-services.html">crane services</a>.</p>
`,
  faq: [
    { q: 'What must a critical lift plan include?', a: 'Load weight and centre of gravity, rigging configuration with working load limits, crane setup and chart capacity at each radius, ground bearing, the exclusion zone, weather and hazard limits, communication and stop-work authority, and named preparer, reviewer and approver. Site drawings are added when clearance or radius is tight.' },
    { q: 'Does OSHA require a written lift plan for every critical lift?', a: 'Not as a general rule. OSHA 1926 Subpart CC requires a planned operation, prepared by a qualified person and reviewed with those involved, for lifts where more than one crane or derrick supports the load. Other written plan requirements usually come from the owner, the contract or company procedure.' },
    { q: 'What kind of lift requires site plans and measurements?', a: 'Lifts where clearance, radius or hidden conditions decide feasibility: tight clearances, long set radius, overhead lines or buried utilities, multi-crane picks, blind or rooftop setting, and congested interiors. The drawing shows measured radii, obstructions, mats and the exclusion boundary.' },
    { q: 'Who should sign a critical lift plan?', a: 'A preparer, an independent reviewer and an approver with authority over the work area, with an engineer added on complex lifts. The lift director and signal person are named in the plan, and any change on the day requires a revised plan and new sign-off.' },
    { q: 'How is ground bearing checked in a lift plan?', a: 'The crane manufacturer gives outrigger or track loads for the configuration. The planner divides that force by mat area to get pressure and compares it with the allowable bearing of the ground, then confirms nothing weak sits underneath, such as fill, trenches, vaults or utilities.' },
  ],
  related: [
    { h: 'What Is a Critical Lift?', u: 'what-is-a-critical-lift.html' },
    { h: 'Crane Load Charts Explained', u: 'rigging-load-charts-explained.html' },
    { h: 'How to Calculate Rigging Capacity', u: 'how-to-calculate-rigging-capacity.html' },
    { h: 'Get a Quote', u: '../contact.html' },
  ],
};
