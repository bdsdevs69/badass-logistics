module.exports = {
  slug: 'how-to-move-a-robotic-work-cell',
  cat: 'Machinery Moving',
  hero: 'loads/enclosed-trailer-machinery-loaded.jpg',
  date: '2026-09-24',
  updated: '2026-12-17',
  title: 'Robot Cell Relocation: How to Move a Robotic Work Cell',
  desc: 'Robot cell relocation step by step: controller backup, shipping posture, lifting points, anchoring, then re-mastering, frame touch-up and safety validation.',
  dek: 'The arm survives almost any move. The program that runs it does not know that. Here is what a robot cell relocation actually involves, and who does what.',
  tldr: 'Robot cell relocation is a rigging job followed by an integration job. Before power-down, back up the controller programs, I/O and mastering data. Riggers then put the arm in the robot builder\'s shipping posture, lift only at the designated points, and set and level the cell at the new site. Afterward the owner\'s integrator re-checks mastering and frames, validates safety and updates the risk assessment.',
  keywords: 'robot cell relocation, robotic cell relocation, moving an industrial robot, relocating a robotic welding cell, robotic work cell moving, robot mastering, robot cell rigging',
  body: `
<p>Robot cell relocation splits into two jobs with two owners. Riggers disconnect, lift, transport, set, level and anchor the cell. The owner's robot integrator (or the robot builder's service group) then re-checks mastering, touches up tool and frame data, validates the safety system and updates the risk assessment. We do the first job. We do not program robots or sign off safety validation.</p>

<p>The physical move is simple compared to a press or a mill. The hard part is that a robot's value is a set of taught positions and calibration data tied to a base that has to land in nearly the same relationship to its fixtures. Lose the mastering data, or set the base a few millimeters off, and the arm runs its program with full confidence into the wrong point in space.</p>

<h2>What should happen before the robot is powered down?</h2>
<p>Take a full backup of the controller to external media: programs, I/O configuration, system variables, and the mastering and calibration data, in whatever format the robot builder specifies. Record the mastering method for that model (pin or fixture mastering, or per-axis marks) and the current position of each axis. Some controllers keep position data alive with batteries, so check encoder battery status and age first. Per the robot manufacturer, a battery that dies while power is off can lose the position reference, so have aging batteries replaced before a long move, following the builder's own replacement procedure.</p>
<p>Photograph and number everything: fence panels in their original layout, safety wiring terminals, and cable ends. Survey the robot base position relative to each fixture, index table and conveyor before anything is unbolted.</p>

<h2>How is the arm put in shipping posture?</h2>
<p>Per the robot manufacturer's transport instructions, the arm goes to a specified transport pose, then gets its axes secured with the builder's shipping brackets or stops. If those brackets no longer exist, ask the builder for the drawing before improvising blocking. Never lift by the wrist, forearm, or cable conduit. Use only the lifting points the manufacturer designates for the arm and base, and treat a pedestal-mounted robot as top-heavy even when its published weight looks modest, because the mass sits high.</p>
<p>Controller cabinets ride upright, strapped against tipping, and protected from moisture and static. Cables are coiled, tagged at both ends and bagged with their connectors. Freight moves through our licensed broker and carrier partners on equipment matched to the cell's dimensions and fragility; sensitive optics and force sensors usually call for an enclosed, air-ride trailer.</p>

<h2>Is a cell on a common base different from a floor-anchored cell?</h2>
<p>Yes, and the cell builder's documentation decides which way it goes.</p>
<ul>
  <li><strong>Common-base or skid-mounted cells</strong> put the robot, positioner and fixtures on one fabricated base. Where the builder designed it to be lifted as one unit, the robot stays in its relationship to the fixtures, which protects the taught program. The unit still needs the builder's lifting points, the arm secured, and a check on overall height and weight for the route.</li>
  <li><strong>Floor-anchored cells</strong> have the robot pedestal, positioner and fixtures each anchored to the slab. They come apart, which means the base-to-fixture relationships have to be rebuilt from the survey you took before teardown.</li>
</ul>
<p>Either way, fence panels, light curtains and gates come off as a documented system, not panel by panel from memory. End-of-arm tooling comes off and travels in its own case: grippers, torches, spray guns, vacuum cups, tool changers and wrist-mounted sensors. Hose and cable bundles built to flex with the joints are unclipped, not left to carry a static load. Process hardware such as wire feeders, dispensing pumps and paint reservoirs is drained or purged per its own service requirements.</p>

<div class="keyfacts">
  <h3>What the site walk has to capture</h3>
  <ul>
    <li>Robot make, model, controller type, and whether a current backup exists</li>
    <li>The builder's transport and mastering procedure, and whether shipping brackets or mastering fixtures are on site</li>
    <li>Encoder battery status and age</li>
    <li>Base type: common base, bolted pedestal, or slab-anchored, plus the anchor pattern</li>
    <li>Every end effector, changer and sensor as its own line item</li>
    <li>Fence layout, light curtain model and mounting distances, with safety wiring documented</li>
    <li>Floor flatness and slab condition at the new location</li>
  </ul>
</div>

<h2>How is a robot cell re-anchored and leveled at the new site?</h2>
<p>The riggers set the base or pedestal on the new slab, shim and level it, and anchor it to the pattern in the robot or cell builder's documentation. A twisted or rocking pedestal puts back the very error that mastering is meant to remove, so flatness matters here. Fixtures, positioners and index tables are then set back to the surveyed relationship to the robot base. The same discipline applies as in <a href="machine-leveling-and-alignment.html">machine leveling and alignment</a>, and the <a href="../services/millwright-services.html">millwright</a> crew typically handles it. Fence panels go back to the photographed layout. This is where the rigging job ends.</p>

<h2>What does the integrator do after the cell is placed?</h2>
<p>Everything below belongs to the owner's integrator or the robot builder's service group, working from a cell that has been placed, leveled and anchored correctly.</p>
<ol>
  <li><strong>Re-mastering check.</strong> Per the robot manufacturer's procedure, confirm or redo mastering, then check repeatability at a few known points. Mastering restores the robot's knowledge of its own joints, not its relationship to the fixtures around it.</li>
  <li><strong>Tool and frame touch-up.</strong> Re-verify tool center point and user frames, then adjust offsets or re-teach points against the as-installed fixtures. If fixtures landed within their old relationship, this can be a few offsets. If they shifted, expect a real re-teach of the affected points.</li>
  <li><strong>Safety system validation.</strong> E-stops, interlocked gates and light curtains are tested under power. Light curtain distance depends on the robot's stopping performance, so a changed layout can mean repositioning, not just remounting.</li>
  <li><strong>Updated risk assessment.</strong> A relocated cell is a changed installation. The risk assessment is reviewed and the system validated under the applicable robot safety standard (ISO 10218-1 and -2, adopted in North America as ANSI/A3 R15.06) before production restarts. Your integrator or safety engineer decides what that requires.</li>
</ol>

<h2>What goes wrong most often?</h2>
<p>Skipping the controller backup and finding the position reference gone. Lifting from a link or wrist instead of the designated points. Rebuilding the fence from memory so a light curtain sits too close to the hazard. And mastering the robot, running a dry run, and calling it done without checking against the real fixtures, so the first production part lands off center. Each is a planning gap, not a rigging skill, so the riggers and the integrator need the same site walk and timeline.</p>

<div class="takeaways">
  <h3>Bottom line</h3>
  <ul>
    <li>Back up programs, I/O and mastering data to external media before power-down.</li>
    <li>Ship the arm in the builder's transport posture and lift only at designated points.</li>
    <li>Common-base cells can move as one unit if the builder designed them to; floor-anchored cells need a survey to rebuild.</li>
    <li>Riggers set, level and anchor. The integrator re-masters, touches up frames, validates safety and updates the risk assessment.</li>
  </ul>
</div>

<p>Moving a robotic cell, a robot-tended machine tool, or a whole automated line? That is <a href="../services/machinery-moving.html">machinery moving</a> and <a href="../services/millwright-services.html">millwright</a> work. Send the cell layout, the robot make and model, and the fixture list, and we will build the rigging plan. <a href="../contact.html">Start here</a>.</p>
`,
  faq: [
    { q: 'What is robot cell relocation?', a: 'It is moving an installed robotic cell to a new location and bringing it back to production. Riggers disconnect, lift, transport, set, level and anchor the cell. The owner\'s integrator then re-checks mastering, touches up tool and frame data, validates the safety system and updates the risk assessment.' },
    { q: 'Do you have to recalibrate a robot after moving it?', a: 'Plan on a mastering check at the new site, per the robot manufacturer\'s procedure. Position data can be lost if encoder backup power fails, and a shock to a joint can disturb it without visible damage. Tool and frame data are checked against the real fixtures afterward.' },
    { q: 'What is mastering on an industrial robot?', a: 'Mastering establishes each joint\'s zero reference relative to its encoder or resolver, so the controller knows the arm\'s true position. The method is specific to the robot builder: mastering pins or fixtures, marks, or per-axis procedures on the teach pendant.' },
    { q: 'Can the robot arm and controller ship together?', a: 'They can ride on the same load but are planned separately. The arm goes in the builder\'s transport posture and is lifted at designated points. The controller is backed up to external media before power is removed and travels upright and protected.' },
    { q: 'Who validates safety after a relocated robot cell is set?', a: 'The owner\'s integrator or safety engineer, not the riggers. E-stops, interlocks and light curtains are tested under power, and the risk assessment is updated under the applicable robot safety standard (ISO 10218, adopted as ANSI/A3 R15.06 in the US) before production restarts.' },
    { q: 'Does a cell on a common base move differently?', a: 'Often it can be lifted as one unit, which keeps the robot-to-fixture relationship, if the cell builder designed it for that. Use their lifting points and secure the arm. Floor-anchored cells come apart and need the pre-move survey to rebuild the layout.' },
  ],
  related: [
    { h: 'Machinery Moving & Installation', u: '../services/machinery-moving.html' },
    { h: 'Millwright Services', u: '../services/millwright-services.html' },
    { h: 'How to Move an Injection Molding Machine', u: 'how-to-move-an-injection-molding-machine.html' },
    { h: 'How to Move a Wire or Sinker EDM Machine', u: 'how-to-move-an-edm-machine.html' },
  ],
};
