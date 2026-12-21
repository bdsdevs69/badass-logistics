module.exports = {
  slug: 'how-to-calculate-rigging-capacity',
  cat: 'Rigging',
  hero: 'rigging-hero.jpg',
  date: '2026-09-27',
  updated: '2026-12-21',
  title: 'How to Calculate Rigging Capacity: Angle Factors, D/d, Hitches',
  desc: 'How to calculate rigging capacity: sling angle factor table, D/d ratio, choker and basket hitch reductions, and a worked example.',
  dek: 'The crane is rarely the weak link. Here is how sling angle, bend ratio, and hardware ratings actually set what a rig can lift.',
  tldr: 'To calculate rigging capacity, divide the load by the number of legs, multiply by the sling angle factor (1.00 at 90 degrees, 1.15 at 60, 1.41 at 45, 2.00 at 30, from horizontal), then check that tension against each sling, hitch, and shackle as actually used. Chokers rate below vertical, tight D/d ratios cut wire rope strength, and the lowest rated part sets the rig\'s capacity.',
  keywords: 'how to calculate rigging capacity, rigging capacity, rigging angle factors, d/d ratio formula, rigging chart for slings, sling capacity by hitch type, choker hitch capacity, basket hitch capacity, sling angle factor, rigging capacity calculation, wire rope sling capacity, D/d ratio, sling tension multiplier',
  body: `
<p><strong>Short answer:</strong> divide the load by the number of legs, multiply by the angle factor for how far each leg sits above horizontal, then compare that tension to the rated capacity of the sling (at its hitch type and D/d ratio) and every shackle, hook, and link above and below it. The lowest rated figure wins. Always use the rating from the tag and the manufacturer's chart for your specific sling; the figures here are the commonly published ones, for understanding the method, not a substitute for the tag. On a rigid load rigged with three or four legs, assume two legs may carry the whole load unless the rig is equalized, and size to that.</p>
<p>Ask what a rig can lift and most people quote the crane's chart or the sling's flat rating stamped on the tag. Neither number is the answer by itself. A rig is a chain of parts — sling, shackle, hook, and the geometry connecting them to the load — and the capacity of that chain is whatever its weakest link allows at the angle it's actually working, not what any single component reads when new and pulled straight.</p>

<h2>How do you calculate rigging capacity for a lift?</h2>
<p>You calculate the tension each leg of rigging actually carries, apply the derating for how it's bent or angled, and compare that against the rated capacity of every component in the load path — sling, shackle, hook, master link. The lowest surviving number after derating is the rig's real capacity, regardless of what any one piece is stamped for. Skip a step and the rig can look fine on paper while one component is already working past its limit.</p>
<p>The inputs that matter are the load's actual weight and center of gravity, the number of legs and the angle each one makes with the horizontal, the diameter of whatever each sling bends around, and the rated capacity of every piece of hardware in the path. Get any one of those wrong and the arithmetic downstream is wrong with it.</p>

<h2>How does sling angle change the load on each leg?</h2>
<p>Sling angle multiplies the tension in each leg above its simple share of the load, and the multiplier gets steep fast as the angle drops from vertical. A perfectly vertical sling carries exactly its share of the load. Tilt that same sling to an angle from the horizontal and the leg now carries the load's share <em>plus</em> a component of tension needed to pull the load sideways toward center — tension that does no useful lifting but still has to run through the sling and every fitting below it.</p>
<h3>Sling angle factors (angle measured from horizontal)</h3>
<table class="compare">
  <thead><tr><th>Sling angle</th><th>Tension factor</th><th>Leg tension on a 10,000-lb load, two legs (5,000-lb share each)</th></tr></thead>
  <tbody>
    <tr><td>90° (vertical)</td><td>1.00</td><td>5,000 lb</td></tr>
    <tr><td>75°</td><td>1.04</td><td>about 5,180 lb</td></tr>
    <tr><td>60°</td><td>1.15</td><td>about 5,770 lb</td></tr>
    <tr><td>45°</td><td>1.41</td><td>about 7,070 lb</td></tr>
    <tr><td>30°</td><td>2.00</td><td>10,000 lb</td></tr>
  </tbody>
</table>
<p>The factor is 1 divided by the sine of the angle from horizontal, so you can work any angle yourself: leg tension = (load ÷ number of legs) × (1 ÷ sin angle). At 30° each of two legs carries the entire load's weight, even though the load is split between them. Many sling makers and rigging programs set a minimum angle (45° is a common working target) and warn against going below 30°, because the factor climbs quickly as the legs flatten. Check the limit in your sling manufacturer's literature.</p>
<p>That's why 30° from horizontal is widely treated as a lower limit and 45° or better as the practical working range. Below 30°, the factor keeps climbing as the angle flattens further — a sling nearly laid over flat is trying to carry tension that has nowhere reasonable to go, and it's usually the hardware, not the wire rope, that gives first.</p>

<h2>What is D/d ratio, and why does it cut sling capacity?</h2>
<p>D/d ratio compares the diameter of whatever a sling bends around — a shackle bow, a lifting lug, the load's own edge — to the diameter of the sling itself, and a tight ratio quietly derates the sling below its tag rating before the load ever comes into it. The ratio is simply D ÷ d: a 1-inch rope bent around a 5-inch pin is 5:1. Published wire rope sling rating tables (see ASME B30.9 and OSHA 1910.184) are built around a generous bend, and basket-hitch ratings are tabulated at specific D/d ratios, with 25:1 commonly the reference point for full efficiency. Wrap that same rope around a pin or lug only a few times its diameter and the tight bend adds bending stress and wire-to-wire pressure that reduce the rope's efficiency.</p>
<p>The practical effect: a sling choked or basketed around something skinny — a small-diameter shackle pin, a sharp lifting eye, a corner instead of a lug — can lose a meaningful fraction of its rated strength (published efficiency tables show the loss growing steadily as the ratio tightens, and the exact values vary by rope construction and manufacturer) with the tag number unchanged, because the tag assumes the generous bend the sling was tested with. This is the reason lift plans specify shackle size relative to sling diameter, and why a rigger sizes the pin the sling rides on rather than just matching the shackle's WLL to the load.</p>

<h2>How does hitch type change a sling's capacity?</h2>
<p>A sling's tag rating is given per hitch type, and the hitch changes what it can safely carry. The relationships below are the commonly published ones; the tag and the manufacturer's chart for your sling are what govern.</p>
<table class="compare">
  <thead><tr><th>Hitch</th><th>Capacity relative to vertical</th><th>Why</th></tr></thead>
  <tbody>
    <tr><td>Vertical</td><td>Baseline (the vertical rating)</td><td>One leg, straight pull, no bend beyond the eye or hardware</td></tr>
    <tr><td>Choker</td><td>Reduced. Commonly about 80% of vertical or less, and lower again as the choke angle tightens</td><td>The sling is pinched and bent on itself at the choke, so the rating is cut for the damage and uneven loading there. Wire rope, web, and chain tables differ, so use the tag</td></tr>
    <tr><td>Basket</td><td>Up to about twice vertical with both legs vertical and a large enough D/d ratio. Falls as the legs lean out and as D/d tightens</td><td>Two legs carry the load, but both the leg angle factor and the bend around the load reduce what you actually get</td></tr>
  </tbody>
</table>
<p>The common mistake is reading the basket multiple of two off the chart and ignoring that it assumes vertical legs. Put the legs at 45° and the angle factor claws back much of that gain. A choker is the opposite trap: the tag is lower than vertical on purpose, so a sling that looks oversized in a vertical hitch can be marginal choked.</p>
<h2>How are shackles and hooks rated for a lift?</h2>
<p>Shackles and hooks carry a stamped working load limit that assumes the load pulls straight through the bow, in line with the pin — and that rating drops fast the moment the pull comes in at an angle instead. A shackle loaded in line, through the centerline of the bow, carries its full rated capacity. Load it at 45° off that line and the rated capacity is commonly derated to roughly 70%; at 90° — a full side load, pulling across the bow instead of through it — that can fall to around half the stamped rating. Those percentages are typical of screw-pin and bolt-type shackles; some types are not rated for side loading at all, so follow the manufacturer's guidance for the exact shackle in use. The shackle hasn't gotten weaker; the bow is simply no longer the shape the rating was tested for, and the pin sees bending loads it wasn't sized to carry.</p>
<p>Hooks fail the same way for a different reason: a hook's rated capacity assumes the load hangs at the throat, in the hook's own plane. A sling that walks out toward the point, or a multi-leg pick that pulls the hook sideways, opens the throat under leverage the rating never accounted for. Both problems are geometry problems, not strength problems, and both are avoidable by keeping every piece of hardware loaded the way its rating assumes — straight through the bow, centered in the throat.</p>

<h2>Why does center of gravity change which numbers matter?</h2>
<p>Center of gravity decides how much of the total load each leg actually has to carry before the angle factor even gets applied, and an off-center load can put most of the weight on one leg while the others carry almost nothing. The simple "load ÷ number of legs" math above only holds when the load is symmetric and rigged from points equidistant from the center of gravity. Move the CG off-center — a gearbox on one end of a frame, a motor mounted high on one side — and the leg nearest the heavy end can end up carrying well over its "equal share," even before sling angle multiplies it further.</p>
<p>This is also why pre-lift weight and CG work matters more than the angle math itself: an angle calculation run against the wrong per-leg share is precise and wrong at the same time. A trial lift a few inches off the deck, watching which leg goes taut first and whether the load hangs level, is the field check that catches a bad CG assumption before the load is in the air.</p>

<h2>Why does the weakest component set the whole rig's capacity?</h2>
<p>A rig is only as strong as its weakest link because every part carries the same tension in series — the load doesn't know or care which component is undersized, it just finds whichever one gives first. A crane rated well past the load, wire rope slings rated comfortably above the leg tension, and a single undersized shackle at the bottom of the pick still fails at the shackle. Oversizing everything except one component buys nothing; the rig's real capacity is the lowest rated number left standing after every derating has been applied to every part.</p>
<p>In practice that means working the calculation backward from the load to the hook, checking each component in turn — sling rated capacity at the working angle, shackle rated capacity at the actual pull angle, D/d ratio at every bend, hook rating against how the load actually hangs in it — and flagging whichever one comes out lowest. That component is what actually limits the pick. The crane's own capacity is a separate question, covered in <a href="rigging-load-charts-explained.html">crane load charts explained</a>.</p>

<h2>What does a full rigging capacity calculation look like in practice?</h2>
<p><strong>Illustrative weights:</strong> A 9,000-lb machine hangs from a two-leg bridle, each leg at 60° from horizontal. Each leg's plain share is 4,500 lb. Multiply by 1.15 and each leg carries about 5,200 lb. Now check the sling. Suppose the tag shows a 6,000-lb vertical rating and the legs are choked to the load. At a choker reduction of about 80% that sling is good for about 4,800 lb, which is below the 5,200-lb leg tension, so it fails the check even though 6,000 is comfortably above 4,500. Rig the same pick with the legs shackled to lifting lugs instead of choked, and the full 6,000-lb vertical rating applies, which clears 5,200 lb. Then the shackles get checked at the same tension, in line, and the lowest figure sets the pick.</p>
<p>Then check the shackles connecting each sling to the lug. If they're pulling in line, their full stamped rating applies against that same 5,200 lb. If the rigging geometry pulls them off-axis — a common result of an asymmetric lug or a spreader that isn't quite centered — their effective rating drops to roughly 70% or 50% of the tag number depending on how far off-line the pull runs, and now the shackle, not the sling, may be the component setting the ceiling. The finished calculation isn't one number pulled off one tag; it's four or five numbers, each derated for how that specific piece is actually loaded on this specific pick, with the lowest one winning.</p>

<div class="takeaways">
  <h3>Bottom line</h3>
  <ul>
    <li>Rigging capacity is the lowest surviving rated number after derating every component for how it's actually loaded — not the flat tag rating on any one piece.</li>
    <li>Sling angle multiplies leg tension above the load's plain share as the angle drops from vertical: roughly 1.15× at 60°, 1.41× at 45°, 2.0× at 30°.</li>
    <li>Hitch type matters: choker hitches rate below vertical, and basket hitches only approach double vertical with vertical legs and a generous D/d ratio.</li>
    <li>D/d ratio derates a sling when it bends around something smaller than the generous radius its rating was tested with — sizing the pin or lug matters as much as sizing the sling.</li>
    <li>Shackles and hooks are rated for in-line pulls; side-loading a shackle can cut its capacity by roughly 30-50%, and pulling a hook off-plane opens the throat.</li>
    <li>Center of gravity decides each leg's actual share before angle factors even apply — get the CG wrong and the rest of the math is precise and wrong together.</li>
  </ul>
</div>

<p>Running this calculation on a machine with an uncertain weight or center of gravity is where a <a href="what-is-a-critical-lift.html">critical lift</a> plan earns its keep — the numbers get worked out and checked before the load leaves the ground, not adjusted on the fly once a leg comes up short. See our <a href="../services/rigging.html">rigging services</a> for engineered picks and machine setting, Call (307) 284-1332 to talk through a pick, or see <a href="../services/heavy-lift-rigging.html">jacking, skidding, and gantry rigging</a> when the geometry rules out a crane pick entirely. For the broader landscape of what rigging covers, see <a href="types-of-rigging.html">types of rigging</a>.</p>
`,
  faq: [
    { q: 'How do you calculate sling tension at an angle?', a: 'Divide the total load by the number of sling legs to get each leg\'s plain share, then multiply by the angle factor for the angle measured from horizontal (1 divided by the sine of the angle): 1.00 at 90° (vertical), 1.15 at 60°, 1.41 at 45°, and 2.00 at 30°. The result is the actual tension that leg carries, which is higher than its plain share at any angle below vertical.' },
    { q: 'What is a safe sling angle for rigging?', a: 'Many sling manufacturers and rigging programs treat 30° from horizontal as a lower limit and 45° or higher as the practical working range; check the sling maker\'s guidance. Below 30°, the tension multiplier keeps rising sharply as the angle flattens, and the hardware at the bottom of the sling is usually what gives first, not the wire rope itself.' },
    { q: 'What is D/d ratio in rigging?', a: 'D/d ratio compares the diameter of whatever a sling bends around — a shackle pin, a lifting lug, an edge — to the diameter of the sling. Wire rope sling ratings assume a generous bend, with 25:1 commonly the reference ratio for full efficiency. Bending the sling around something much smaller reduces its effective strength below the number on the tag.' },
    { q: 'Does side-loading a shackle reduce its capacity?', a: 'Yes. A shackle\'s stamped working load limit assumes the pull runs in line through the bow. Loaded at roughly 45° off that line, capacity commonly drops to around 70% of rated; at a full 90° side load, it can fall to around half. The shackle isn\'t weaker — the bow and pin are no longer loaded the way the rating assumes.' },
    { q: 'How much does a choker hitch reduce sling capacity?', a: 'A choker hitch is rated below the same sling in a vertical hitch. A commonly published figure is about 80% of vertical, dropping further as the angle of the choke gets tighter, but wire rope, web, and chain slings are tabulated differently. Read the choker rating on the sling tag or the manufacturer chart rather than assuming a percentage.' },
    { q: 'What is the D/d ratio formula?', a: 'D/d is the diameter of the curve the sling bends around (D) divided by the diameter of the sling body (d). A 1-inch wire rope around a 5-inch pin is 5:1. Wire rope sling efficiency falls as that ratio shrinks, and published tables (ASME B30.9, OSHA 1910.184, and manufacturer charts) give the values for each rope type.' },
  ],
  related: [
    { h: 'Rigging Services', u: '../services/rigging.html' },
    { h: 'Jacking, Skidding & Gantry Rigging', u: '../services/heavy-lift-rigging.html' },
    { h: 'Types of Rigging', u: 'types-of-rigging.html' },
    { h: 'Crane Load Charts Explained', u: 'rigging-load-charts-explained.html' },
    { h: 'What Is a Critical Lift?', u: 'what-is-a-critical-lift.html' },
  ],
};
