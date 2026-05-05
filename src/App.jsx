import { useState, useEffect, useRef } from "react";

// ─── COURSE DATA ─────────────────────────────────────────────────────────────
const VIDEOS = {
  realistic:  "YabMHZ_DiDA",
  microscope: "tAtATqwI5A4",
  tools7:     "kOohA9Gp6jw",
  tools9:     "ioszReAsd8Y",
  buy:        "h7lVBWKBYlk",
  keyless:    "at09lNAeUkk",
  motion:     "t7ADRwRm1dE",
  balance:    "WzY5qouyV5E",
  endshake:   "eQ8a5u0xtUU",
  cleaning:   "1O4HOJ39Trw",
  lubebalance:"ydSoQlXr_gU",
  beaterror:  "DyDAYRHTiTc",
};

const COURSE = {
  title: "Professional Watchmaking & Repair",
  subtitle: "Watchmaking Mastery — A Curriculum by Alex Hamilton",
  modules: [
    {
      id:"m1", title:"Foundations & The Watchmaker's Bench", tag:"Module 01",
      lessons:[
        { id:"l1_1", title:"Setting Realistic Expectations", videoId:VIDEOS.realistic,
          objective:"Understand the governing principles of professional horology before touching any movement.",
          content:`The governing principle of professional horology is that "everything matters." Before you attempt to repair a broken movement, you must first develop "the eye" to recognize a movement functioning correctly — you have to know what is right before you can fix what is wrong.\n\nThis craft demands a teachable attitude and a refusal to take shortcuts. Using improper materials (like sewing machine oil) yields fundamentally inferior work.\n\nStart with a new ST36 (ETA 6497 clone) — a robust manual-wind movement that provides a controlled environment to prove factory-level performance before tackling vintage unknowns.`,
          mastery:"Have you internalized why \"everything matters\" before picking up a screwdriver?",
          quiz:{ question:"Why does Alex recommend starting with a new ST36 instead of a vintage movement?",
            options:["Vintage movements are illegal to repair","The ST36 is cheaper to buy","It provides a controlled environment to prove factory-level performance before tackling vintage unknowns","Vintage movements have no jewels"],
            answer:2, explanation:"The ST36 / ETA 6497 clone is the movement used in watchmaking schools for new students precisely because it is documented, robust, and predictable. Vintage movements introduce too many unknowns that will break a beginner's spirit before they develop fundamentals." } },
        { id:"l1_2", title:"Optical Enhancement & Workspace", videoId:VIDEOS.microscope,
          objective:"Set up a triocular microscope with the 0.5x Barlow lens for 8 inches of working distance.",
          content:`Modern watchmaking requires magnification far beyond a standard loupe for extended technical work. The industry standard is the SM-3T Triocular microscope.\n\nThe problem: high magnification creates insufficient clearance for tool manipulation. The solution is a 0.5x Barlow lens, which cuts magnification to a usable range while doubling the working distance to approximately 8 inches — giving you room to work.\n\nWithout the Barlow, you'll constantly be bumping tools into the objective lens.`,
          mastery:"Is the 0.5x Barlow lens installed? Can you manipulate tweezers comfortably at the working distance?",
          quiz:{ question:"What two things does the 0.5x Barlow lens accomplish on the triocular microscope?",
            options:["Adds color correction and increases contrast","Cuts magnification AND doubles working distance to ~8 inches","Increases magnification and adds UV capability","Reduces working distance for finer detail"],
            answer:1, explanation:"The Barlow simultaneously reduces magnification to a practical level and doubles the working distance — giving you the physical space to manipulate tools without hitting the objective." } },
        { id:"l1_3", title:"The Essential Toolset — First 7", videoId:VIDEOS.tools7,
          objective:"Identify and acquire the seven primary tools needed to begin watch repair.",
          content:`The first 7 tools: (1) Anti-magnetic tweezers No. 3 style, (2) Professional screwdrivers with ball-bearing caps, (3) 4-inch focal distance loupe, (4) Adjustable movement holder, (5) Sharpening stone, (6) Screwdriver sharpening jig, (7) Parts container.\n\nKey insight: a 20-dollar set of screwdrivers with perfectly sharpened tips will outperform a 200-dollar set with damaged tips. The sharpening jig is not optional.\n\nScrewdriver blades must be sharpened to a symmetrical wedge where the sides engage the slot walls, but the tip stays just off the slot bottom — ensuring full torque transfer without cam-out.`,
          mastery:"Can you sharpen a screwdriver blade to a symmetrical wedge that fits snug in a slot while staying just off the bottom?",
          quiz:{ question:"What is the critical geometry of a properly sharpened screwdriver blade?",
            options:["As thin as possible for small screws","Sides touch the slot edges; tip stays just off the slot bottom — full torque, no slipping","Polished to a mirror finish","Exactly 1mm wide"],
            answer:1, explanation:"The symmetrical wedge engages the slot walls for torque transfer without bottoming out. Bottoming out cams the blade upward (\"cam-out\"), strips the slot, and damages both the screw and the blade." } },
        { id:"l1_4", title:"The Essential Toolset — First 9", videoId:VIDEOS.tools9,
          objective:"Add the cannon pinion remover and rubber bulb blower to complete the foundational toolkit.",
          content:`The 1st Nine Tools adds two critical items:\n\n8. Presto-style cannon pinion remover — removes cannon pinions without damaging center arbors\n9. Rubber bulb blower — non-contact balance oscillation testing. Never use breath (moisture) or fingers (oils).\n\nTriangle Test: Determine your dominant eye before setting up optics — this affects how you position your loupe and microscope for comfortable extended work sessions.\n\nScrewdriver quality check: the cap must rotate freely on ball bearings while you hold the barrel stationary. Cheap caps drag, reducing tactile feedback and causing over-torquing.`,
          mastery:"Have you performed the Triangle Test to establish eye dominance? Does your bulb blower produce a clean, oil-free puff?",
          quiz:{ question:"Why should you never use breath or a finger to test balance oscillation?",
            options:["It is not strong enough to move the balance","Breath introduces moisture; fingers introduce skin oils — both contaminate the movement","It creates too much oscillation and bends the hairspring","It is disrespectful to the craft"],
            answer:1, explanation:"A single breath deposits moisture on the hairspring and jewels. Finger contact deposits skin oils. Both are invisible and both ruin the cleaning work you just completed. Use a rubber bulb blower only." } },
        { id:"l1_5", title:"Sourcing Practice Movements", videoId:VIDEOS.buy,
          objective:"Evaluate repair viability before purchasing a movement for practice.",
          content:`Where and what to buy matters enormously.\n\nAVOID: 200-year-old fusee movements (no documented parts), movement-only vintage listings, non-runner listings (sourcing a replacement balance/hairspring is a major hurdle).\n\nSTART WITH: A new ST36 (ETA 6497 clone). For vintage buying, the single most important check is that the balance wheel oscillates before you commit. This confirms the hardest-to-source assembly — balance + hairspring — is intact and working.\n\nA movement where the balance doesn't tick is not a project for a beginner.`,
          mastery:"Does the balance wheel oscillate on the movement you're considering? Can you identify its caliber using Ranfft or the Pocket Watch Database?",
          quiz:{ question:"What is the single most important thing to verify before buying a vintage movement for practice?",
            options:["The caseback is original","The dial is uncracked","The balance wheel oscillates — confirming the hardest assembly to source is intact","The crown is present"],
            answer:2, explanation:"The balance + hairspring is the most complex and hardest part to source. A movement where the balance oscillates has proven its most critical system works. Everything else is comparatively easy to fix or find." } },
      ]
    },
    {
      id:"m2", title:"Mechanical Systems & Assembly Logic", tag:"Module 02",
      lessons:[
        { id:"l2_1", title:"The Keyless Works", videoId:VIDEOS.keyless,
          objective:"Disassemble and reassemble the keyless works, managing orientation and reverse-threaded components.",
          content:`The keyless works controls winding and time-setting. Key components: stem, winding pinion, sliding pinion, yoke, setting lever.\n\nCRITICAL: Release the setting lever screw in quarter-turn increments while pulling the stem — fully unscrewing it causes the screw to exit the lever, requiring complete disassembly to recover.\n\nWinding pinion orientation: the side with ratchet teeth MUST face INTO the movement to engage the sliding pinion. The smooth side faces out. Getting this backward means no winding.\n\nASSEMBLY CHECK: After reassembly, the click must produce a firm, aggressive snap. A soft click means power is not fully reaching the pallet fork.`,
          mastery:"Does the click produce a firm snap after reassembly? Is the winding pinion oriented correctly (ratchet teeth facing in)?",
          quiz:{ question:"When removing the setting lever screw to release the stem, what technique prevents the screw from falling out?",
            options:["Remove it completely in one turn","Use a magnetized screwdriver","Release in quarter-turn increments while simultaneously pulling the stem","Press the crown inward while turning"],
            answer:2, explanation:"Quarter-turn increments with simultaneous stem pulling releases the stem at the exact moment the screw clears the lever detent. Unscrewing fully first causes the screw to exit the lever, forcing full keyless disassembly." } },
        { id:"l2_2", title:"The Motion Works & Hand Installation", videoId:VIDEOS.motion,
          objective:"Install the motion works and hands in the correct sequence with proper clearances.",
          content:`The motion works provides a 12:1 reduction ratio via the minute and hour wheels.\n\nCANNON PINION: Friction-fits onto the extended center arbor via a snap groove. Must be tight enough to carry the hands during running, loose enough to slip during time-setting.\n\nHAND INSTALLATION SEQUENCE:\n1. Sub-second hand first — verify it seats properly on its pivot\n2. Hour hand — sweep it 360° to confirm clearance over the sub-dial\n3. Minute hand last\n\nReversing this sequence risks the hour hand snagging after the movement is cased — impossible to inspect without reopening.`,
          mastery:"Does the hour hand clear the sub-dial when swept 360°? Does the cannon pinion click into the snap groove?",
          quiz:{ question:"Why is the sub-second hand installed first?",
            options:["It is the most fragile hand","Installing it first lets you verify clearance when the hour hand sweeps 360°","It drives the motion works","It requires the most torque to seat"],
            answer:1, explanation:"By seating the sub-second hand first, sweeping the hour hand around its full track immediately reveals any clearance issues — before the movement is cased, where inspection becomes impossible." } },
        { id:"l2_3", title:"The Powertrain & Bridge Installation", videoId:VIDEOS.endshake,
          objective:"Seat all train wheels and secure the bridge using the Golden Rule — never force.",
          content:`The powertrain step-up ratio: Mainspring Barrel (1 rev/8 hrs) → Center → 3rd → 4th → Escape Wheel (1 rev/6 sec at 18,000 bph).\n\nTHE GOLDEN RULE: Never force a bridge. Pivots are tiny and bend easily. If wheels don't spin freely under light finger pressure, the pivots are misaligned.\n\nINSTALLATION: Gently move each wheel side-to-side until the pivot drops into its jewel. Lower the bridge without pressing — if it won't seat, a pivot is not home. Tighten screws until resistance, then add the width of the screw slot.\n\nMAINSPRING BARREL: Verify the arbor holes are not egg-shaped from wear — oval holes cause the barrel to drag on the plate, killing amplitude.`,
          mastery:"Do all wheels show backlash (slight reverse on release)? Does the barrel spin freely with no drag?",
          quiz:{ question:"What does backlash in the gear train confirm?",
            options:["The mainspring is overwound","Pivots are clean and in their jewels — the train is correctly assembled","The escapement is disengaged","The cannon pinion is too loose"],
            answer:1, explanation:"Backlash — the slight reverse rotation upon release — confirms all pivots are correctly seated in their jewels and the train can transmit power cleanly without binding anywhere in the stack." } },
        { id:"l2_4", title:"The Escapement & Balance", videoId:VIDEOS.balance,
          objective:"Install the balance wheel safely and verify correct escapement engagement.",
          content:`The balance and pallet fork are the most fragile components. Remove them FIRST during disassembly, install them LAST during reassembly.\n\nSAFETY DART CHECK: Before installing the balance, inspect the safety dart on the pallet fork and the gap in the roller table. This prevents the fork from moving unless the impulse jewel is in the slot.\n\nINSTALLATION: Move the pallet fork to the TOP position before dropping the balance. If the balance spins briefly and stops abruptly — the impulse jewel is outside the fork horns. Remove and try again.\n\n180° VISUAL CHECK: Oscillate with a puffer. The balance should run flat — no ridges or humps, no vertical oscillation.`,
          mastery:"Does the balance oscillate freely for 25–30 seconds with no power? Clean 180° visual check?",
          quiz:{ question:"If the balance spins briefly then stops abruptly after installation, what is the most likely cause?",
            options:["The mainspring is not wound","The balance cock screw is too tight","The impulse jewel is outside the fork horns — not engaging the pallet slot","The cannon pinion is dragging"],
            answer:2, explanation:"An abrupt stop (not a gradual wind-down) means the impulse jewel crashed into the outside of the fork horn instead of entering the slot. The fork must be repositioned to 'top' before the balance is dropped in." } },
      ]
    },
    {
      id:"m3", title:"Cleaning & Lubrication Protocols", tag:"Module 03",
      lessons:[
        { id:"l3_1", title:"Solvents, Cleaning & Pegging", videoId:VIDEOS.cleaning,
          objective:"Execute a professional pre-clean, peg all jewels, and verify chemical cleanliness.",
          content:`SOLVENTS BY PURPOSE:\n• Bulk parts: Professional waterless solutions (L&R) or Naptha\n• Hairsprings: Hexane or One Dip — gentler, won't damage temper\n• Parts with shellac: Denatured alcohol — hotter than IPA, dissolves residue more effectively\n\nPEGGING JEWELS: Chemical cleaning cannot remove dried lubricant baked into jewel holes. Sharpen 2mm pegwood with a scalpel to a sharp-edged tip (not a pencil sharpener — rounded profile is useless). Insert from the oil sink side, rotate until the tip comes out clean.\n\nNAPTHA PURITY TEST: Drop a small amount on glass — it must evaporate with zero visible residue.`,
          mastery:"Is the pegwood tip coming out clean after each jewel? Did the Naptha evaporate clean on glass?",
          quiz:{ question:"Why is a pencil sharpener inadequate for preparing pegwood?",
            options:["It makes the wood too short","The rounded profile cannot burnish jewel hole walls — only a scalpel-cut sharp edge works","It introduces graphite contamination","Only suitable for pocket watch movements"],
            answer:1, explanation:"Jewel holes are cylindrical. A rounded conical tip only contacts the jewel edge. A sharp flat-edged scalpel cut makes full wall contact, effectively burnishing away dried lubricant baked into the bore." } },
        { id:"l3_2", title:"Lubrication Theory & Precision", videoId:VIDEOS.lubebalance,
          objective:"Apply the correct lubricant to each component using surface tension principles.",
          content:`Lubrication works by SURFACE TENSION. Residue on parts disrupts the oil's meniscus and causes it to creep away from the pivot — leaving it dry while gumming the wheels.\n\nTHE FRICTION RULE: Larger wheels have more arbor surface area = more friction = need more lubricant. Escape wheels need the least.\n\nLUBRICANT SELECTION:\n• HP 1300: Center wheel, 3rd wheel, mainspring barrel\n• Moebius 9010: 4th wheel, escape wheel, balance jewels\n• 9504: Keyless works\n\nRING OF OIL: After applying 9010, lift the wheel and verify a visible ring of oil forms around the arbor. The final spot must be slightly smaller than the arbor diameter — never larger.`,
          mastery:"Oil ring visible around each arbor? Every spot smaller than its arbor diameter? 9010 on balance pivots, HP 1300 on center wheel?",
          quiz:{ question:"What does oil 'creeping' away from a pivot indicate?",
            options:["Correct amount applied — oil self-distributes","Chemical residue disrupted the meniscus, causing capillary action to pull oil away","Movement running too fast — centrifugal force moved the oil","Jewel hole is too large"],
            answer:1, explanation:"Oil creep is caused by surface contamination. Residual cleaner, fingerprints, or skin oil breaks the lubricant's surface tension, which then migrates away from the pivot via capillary action — starving it of lubrication." } },
        { id:"l3_3", title:"Jewel Inspection — The Flashlight Test", videoId:VIDEOS.endshake,
          objective:"Inspect all jewels for cracks and chips using backlit illumination.",
          content:`THE FLASHLIGHT TEST:\n1. Lay the bridge on pegwood, elevated off the bench\n2. Shine a focused light from UNDERNEATH\n3. Cracks or chips illuminate immediately as bright fracture lines\n\nThis cannot be done while the bridge is installed — it must be performed during disassembly.\n\nEND SHAKE CHECK: All wheels should have similar, minute vertical play. Use an old oiler tip to gently lift each wheel and compare. Significantly more play than its neighbors indicates a worn or incorrect jewel.\n\nBALANCE PIVOT CHECK: The pivot tip should not be mushroomed — it should have a gently rounded tip. The impulse jewel must be perpendicular to the roller table with clean, crisp edges.`,
          mastery:"Did the flashlight test reveal any light diffraction? Do all train wheels have consistent end shake?",
          quiz:{ question:"What physical defect does the flashlight test reveal through light diffraction?",
            options:["A jewel too small for the pivot","Cracks or chips — which scatter and diffract backlit light","Excessive oil in the hole","A jewel that has been over-polished"],
            answer:1, explanation:"A perfect ruby jewel transmits light cleanly. Any crack or chip creates a refraction boundary that scatters light visibly when backlit — making even hairline cracks immediately obvious. This is the fastest jewel inspection method available." } },
      ]
    },
    {
      id:"m4", title:"Complications & Specialized Systems", tag:"Module 04",
      lessons:[
        { id:"l4_1", title:"Calendar Works", videoId:VIDEOS.motion,
          objective:"Assemble a calendar train with correct material-specific lubrication.",
          content:`The intermediate date wheel reduces the hour wheel's 12-hour rotation to a 24-hour cycle, which trips the date disk jump.\n\nMATERIAL DIFFERENCES:\n• Seiko 7s26: Plastic parts — NO lubrication (grease degrades plastic)\n• ETA 2783 brass systems: HP 1300 grease on indicator teeth\n\nSAFETY FINGER: Modern driving wheels have a spring-loaded finger preventing gear damage if the quick-set is engaged during the Danger Zone (9 PM to 3 AM) while the finger is engaged with date disk teeth.\n\nALIGNMENT TROUBLESHOOTING: Check dial feet (bent?), jumper spring (weak or misaligned?), and maintaining plate screws (loose?).`,
          mastery:"Does the date flip exactly when the 24-hour driving wheel completes its rotation? Does the safety finger retract correctly?",
          quiz:{ question:"Why must you never lubricate the date mechanism on a Seiko 7s26?",
            options:["Seiko uses a sealed system","The 7s26 has no date mechanism","Parts are plastic — grease degrades and swells plastic over time, causing seizure","Grease changes the click weight of the date jump"],
            answer:2, explanation:"Seiko 7s26 calendar components are plastic. Petroleum-based greases like HP 1300 swell and degrade plastic over time, eventually seizing the mechanism. Plastic date parts require zero lubrication." } },
        { id:"l4_2", title:"Impulse Jewel Management", videoId:VIDEOS.beaterror,
          objective:"Re-secure a loose impulse jewel using shellac and a spirit lamp.",
          content:`A loose impulse jewel causes erratic timekeeping or a non-runner. Re-securing uses shellac.\n\nPROCEDURE:\n1. REMOVAL: Use a staking set with a Cross Hole Punch to drive the balance staff out of the double roller\n2. CLEANING: Dissolve old shellac in denatured alcohol (not IPA — not strong enough)\n3. POSITIONING: Use a spit-tip needle to pick up the crescent-shaped jewel and place it in the roller table hole. Flat side of crescent faces outward.\n4. HEATING: Apply liquid shellac, heat on a brass plate over spirit lamp until shellac flows. The jewel must be perfectly perpendicular when shellac sets.\n\nAny tilt in the jewel changes impulse geometry and creates beat error that cannot be regulated away.`,
          mastery:"Is the impulse jewel perfectly perpendicular to the roller table? Zero lateral play when tested?",
          quiz:{ question:"Why is denatured alcohol used to clean old shellac rather than IPA?",
            options:["IPA is flammable near a spirit lamp","Denatured alcohol is hotter — dissolves shellac residue more effectively than IPA","IPA leaves a residue that prevents new shellac bonding","Denatured alcohol is cheaper"],
            answer:1, explanation:"Denatured alcohol has higher solvency for shellac than IPA. Old baked-on shellac that IPA won't touch will dissolve cleanly in denatured alcohol, ensuring a contamination-free bonding surface for the new shellac." } },
      ]
    },
    {
      id:"m5", title:"Diagnostics, Troubleshooting & Regulation", tag:"Module 05",
      lessons:[
        { id:"l5_1", title:"Advanced Visual Diagnostics", videoId:VIDEOS.realistic,
          objective:"Apply the 4-Step diagnostic system: Condition, Cause, Correction, Confirm.",
          content:`THE 4-STEP SYSTEM:\n1. CONDITION — What exactly is wrong? (Stops after 30 sec? Low amplitude? Won't wind?)\n2. CAUSE — What mechanism produces this condition?\n3. CORRECTION — Apply the fix\n4. CONFIRM — Verify on the timegrapher that it's resolved\n\nBALANCE POISING: Like tire balancing. Equal weight distribution around the rim ensures consistent rate in all positions. Correct by removing material from the heavy sector.\n\nREGULATOR PINS: Must be parallel, vertical, and spaced to not squeeze the hairspring — yet close enough to effectively shorten/lengthen it. Pins that squeeze the hairspring create intermittent timing that cannot be regulated.`,
          mastery:"Can you apply the 4-Step System to a movement that stops after 30 seconds? Are the regulator pins parallel and vertical?",
          quiz:{ question:"In the 4-Step diagnostic system, what is the purpose of the Confirm step?",
            options:["To document the repair for billing","To verify on the timegrapher that the correction actually resolved the condition","To confirm customer satisfaction","To confirm parts availability"],
            answer:1, explanation:"Confirm closes the diagnostic loop objectively. Without timegrapher verification, you are guessing. The instrument gives data — if amplitude is back to spec and positional variation is within tolerance, the correction worked." } },
        { id:"l5_2", title:"Timegrapher Interpretation", videoId:VIDEOS.lubebalance,
          objective:"Read and interpret a timegrapher across all six positions, prioritizing the 8-o'clock vertical.",
          content:`KEY READINGS:\n\nAMPLITUDE — Minimum at 24 hours post-service:\n• Manual wind: 210° minimum\n• Automatic: 190° minimum\nBelow these figures means something is wrong.\n\nDELTA — Spread between highest and lowest rates across 6 positions:\n• Under 10 sec/day: Good\n• Under 5 sec/day: Excellent\n\nBEAT ERROR — Time difference between clockwise and counter-clockwise swings. Under 1.0ms acceptable. Does NOT affect overall rate, only swing symmetry.\n\nTHE 8 O'CLOCK RULE: Swiss studies show a person's arm spends most time at ~30° hang. The 8 o'clock up position replicates this. Optimize this position for final regulation.`,
          mastery:"Amplitude above 210° (manual) after 24 hours? Beat error under 1.0ms? 8 o'clock rate optimized?",
          quiz:{ question:"Why is the 8 o'clock up position the priority for final rate regulation?",
            options:["Easiest position to hold the movement","Swiss studies show arms spend most time at ~30° hang — 8 o'clock up replicates this real-world position","The timegrapher is most accurate in this position","It shows beat error most clearly"],
            answer:1, explanation:"Real-world accuracy is dominated by the position the watch spends most time in. Swiss studies confirmed this is approximately a 30° hang. 8 o'clock up replicates this, so optimizing it gives the best real-world daily rate." } },
        { id:"l5_3", title:"Correcting Beat Error", videoId:VIDEOS.beaterror,
          objective:"Reduce beat error from 1.5ms to under 0.5ms by adjusting the hairspring collet.",
          content:`WHAT IS BEAT ERROR?\nThe time difference between the balance's clockwise and counter-clockwise swings. Occurs when the impulse jewel is NOT on the Line of Center (the straight line through both the balance and pallet pivots) when the balance is at rest.\n\nWHY IT MATTERS: A movement in poor beat will tick-tock unevenly — running out of energy sooner in some positions, creating position-dependent timing inconsistency.\n\nHOW TO CORRECT:\nMove the hairspring collet TOWARD the side of the error. Example: if the longer swing is clockwise, move the collet clockwise. Make small adjustments — the collet is stiff. Recheck the timegrapher after each adjustment.`,
          mastery:"Can you reduce a 1.5ms beat error to under 0.5ms? Is the collet adjustment moving in the correct direction?",
          quiz:{ question:"In which direction do you move the hairspring collet to correct beat error?",
            options:["Opposite to the side of the error","Toward the side of the error — toward the longer swing direction","Always clockwise regardless of error direction","The collet is never moved — use the regulator"],
            answer:1, explanation:"Moving the collet toward the side of the error repositions the hairspring's attachment point, which moves the impulse jewel closer to the Line of Center at rest — reducing timing asymmetry between the two swings." } },
        { id:"l5_4", title:"Case Study — Massive Rate Loss", videoId:VIDEOS.realistic,
          objective:"Diagnose a 1200+ sec/day loss using the Hellwig Chart hairspring ratio.",
          content:`A loss of 1200+ seconds per day indicates a hairspring/balance mismatch — not a lubrication or regulation issue.\n\nTHE HELLWIG CHART METHOD:\nRatio = (Radius of Regulator Pins ÷ Radius of Hairspring) × 100\n\nExample: Measured ratio 85, but balance cock requires 72.5 → the hairspring is too long for this balance cock and must be replaced.\n\nThis situation arises most often in vintage movements previously serviced with incorrect replacement parts.\n\nKEY LESSON: When a rate is off by hundreds of seconds and regulation has no meaningful effect, suspect a parts mismatch before spending time on adjustments.`,
          mastery:"Can you calculate the Hellwig ratio for an unknown movement? Does the ratio match the balance cock specification?",
          quiz:{ question:"A 1200+ sec/day rate loss that regulation cannot correct most likely indicates what?",
            options:["The mainspring is overwound","The movement needs a full service","A hairspring/balance mismatch — the hairspring is the wrong size for that balance cock","Beat error is too high"],
            answer:2, explanation:"Normal regulation corrects tens of seconds per day. Hundreds or thousands of seconds means the fundamental oscillator is wrong — typically the hairspring is the incorrect length for the balance cock, often from a previous incorrect repair." } },
      ]
    },
  ]
};

// ─── STORAGE ──────────────────────────────────────────────────────────────────
const KEY = "wm-v3";
function loadP() { try { return JSON.parse(localStorage.getItem(KEY))||{}; } catch { return {}; } }
function saveP(m) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch {} }
function allLessons(c) { return c.modules.flatMap(m=>m.lessons); }
function buildCourse(saved) {
  return { ...COURSE, modules: COURSE.modules.map(m=>({...m, lessons:m.lessons.map(l=>({...l, completed:saved[l.id]??false}))})) };
}

// ─── CSS-IN-JS GLOBAL STYLES ──────────────────────────────────────────────────
const G = {
  cream: "#F5F0E8",
  creamDark: "#EDE8DE",
  black: "#0A0A0A",
  blackSoft: "#1A1A1A",
  gray: "#8A8580",
  grayLight: "#C8C3BB",
  accent: "#C8410A",    // burnt orange — like fontshare's accent
  accentAlt: "#1A3A2A", // deep green
  white: "#FEFCF8",
};

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────
function ProgressBar({ pct, accent=false }) {
  return (
    <div style={{ height:2, background: G.grayLight, borderRadius:0, overflow:"hidden" }}>
      <div style={{ height:"100%", width:`${pct}%`, background: pct===100 ? G.accentAlt : G.black, transition:"width 0.6s ease" }}/>
    </div>
  );
}

function VideoEmbed({ videoId }) {
  const url = `https://www.youtube.com/watch?v=${videoId}`;
  const thumb = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer"
      style={{ display:"block", position:"relative", width:"100%", paddingBottom:"56.25%",
        background:G.black, marginBottom:40, cursor:"pointer", textDecoration:"none", overflow:"hidden" }}>
      {/* Thumbnail */}
      <img src={thumb} alt="Video thumbnail"
        style={{ position:"absolute", top:0, left:0, width:"100%", height:"100%",
          objectFit:"cover", opacity:0.7 }}/>
      {/* Play button overlay */}
      <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center", gap:16 }}>
        <div style={{ width:72, height:72, background:G.accent, borderRadius:1,
          display:"flex", alignItems:"center", justifyContent:"center" }}>
          <span style={{ fontSize:28, color:G.white, marginLeft:4 }}>▶</span>
        </div>
        <span style={{ fontFamily:"'DM Mono',monospace", fontSize:12, color:G.white,
          letterSpacing:2, textTransform:"uppercase", background:"rgba(0,0,0,0.6)",
          padding:"6px 14px" }}>
          Watch on YouTube ↗
        </span>
      </div>
    </a>
  );
}

function Tag({ children, variant="default" }) {
  const styles = {
    default: { background:G.black, color:G.cream },
    outline: { background:"transparent", color:G.black, border:`1px solid ${G.black}` },
    green: { background:G.accentAlt, color:G.cream },
    orange: { background:G.accent, color:G.white },
  };
  return (
    <span style={{ display:"inline-block", padding:"3px 10px", fontSize:11, fontWeight:700,
      letterSpacing:1.5, textTransform:"uppercase", fontFamily:"'DM Mono', monospace",
      borderRadius:2, ...styles[variant] }}>
      {children}
    </span>
  );
}

function Quiz({ quiz, onPass }) {
  const [chosen, setChosen] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const passed = revealed && chosen === quiz.answer;
  return (
    <div style={{ borderTop:`2px solid ${G.black}`, paddingTop:32, marginTop:40 }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
        <Tag>Knowledge check</Tag>
      </div>
      <p style={{ fontSize:18, fontFamily:"'Sentient', Georgia, serif", color:G.black,
        lineHeight:1.6, marginBottom:24, fontWeight:500 }}>{quiz.question}</p>
      <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
        {quiz.options.map((opt,i) => {
          const isCh = chosen===i, isC = i===quiz.answer;
          let bg = G.white, border = G.grayLight, color = G.blackSoft, fw = 400;
          if (revealed) {
            if (isC) { bg="#E8F5ED"; border=G.accentAlt; color=G.accentAlt; fw=600; }
            else if (isCh) { bg="#FBE8E3"; border=G.accent; color=G.accent; }
          } else if (isCh) { bg=G.black; border=G.black; color=G.cream; fw=600; }
          return (
            <button key={i} disabled={revealed} onClick={()=>setChosen(i)}
              style={{ background:bg, border:`1.5px solid ${border}`, padding:"14px 18px",
                color, fontSize:15, textAlign:"left", cursor:revealed?"default":"pointer",
                fontFamily:"'Satoshi', 'DM Sans', sans-serif", fontWeight:fw,
                transition:"all 0.15s", display:"flex", alignItems:"center", gap:14, borderRadius:2 }}>
              <span style={{ width:26, height:26, borderRadius:1, border:`1.5px solid ${border}`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:11, flexShrink:0, fontWeight:700, fontFamily:"'DM Mono',monospace",
                background: revealed&&isC ? G.accentAlt : revealed&&isCh ? G.accent : "transparent",
                color: (revealed&&(isC||isCh)) ? G.white : color }}>
                {revealed&&isC?"✓":revealed&&isCh?"✗":String.fromCharCode(65+i)}
              </span>
              {opt}
            </button>
          );
        })}
      </div>
      {!revealed && (
        <button disabled={chosen===null} onClick={()=>{ if(chosen!==null) setRevealed(true); }}
          style={{ marginTop:16, background:chosen===null?G.grayLight:G.black, color:chosen===null?G.gray:G.cream,
            border:"none", padding:"12px 28px", fontSize:14, fontWeight:700, letterSpacing:0.5,
            cursor:chosen===null?"not-allowed":"pointer", fontFamily:"'Satoshi','DM Sans',sans-serif",
            textTransform:"uppercase", borderRadius:2 }}>
          Check Answer
        </button>
      )}
      {revealed && (
        <div style={{ marginTop:16, padding:"16px 20px", background:G.creamDark, borderLeft:`3px solid ${G.black}` }}>
          <p style={{ fontSize:14, color:G.blackSoft, lineHeight:1.65, margin:0 }}>{quiz.explanation}</p>
        </div>
      )}
      {passed && (
        <button onClick={onPass}
          style={{ marginTop:12, background:G.accentAlt, color:G.cream, border:"none",
            padding:"12px 24px", fontSize:14, fontWeight:700, cursor:"pointer",
            fontFamily:"'Satoshi','DM Sans',sans-serif", textTransform:"uppercase",
            letterSpacing:0.5, borderRadius:2, display:"flex", alignItems:"center", gap:8 }}>
          ✓ Mark lesson complete
        </button>
      )}
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [saved, setSaved] = useState(loadP);
  const [view, setView] = useState("overview");
  const [activeModId, setActiveModId] = useState(null);
  const [activeLesId, setActiveLesId] = useState(null);
  const [expandedMods, setExpandedMods] = useState({ m1:true });
  const topRef = useRef(null);

  const course = buildCourse(saved);
  useEffect(()=>saveP(saved),[saved]);

  const lessons = allLessons(course);
  const total = lessons.length, done = lessons.filter(l=>l.completed).length;
  const pct = Math.round(done/total*100);

  const activeMod = course.modules.find(m=>m.id===activeModId);
  const activeLesson = activeMod?.lessons.find(l=>l.id===activeLesId);

  function openLesson(modId, lesId) {
    setActiveModId(modId); setActiveLesId(lesId); setView("lesson");
    setTimeout(()=>topRef.current?.scrollIntoView({behavior:"smooth"}), 50);
  }
  function toggle(lesId, val) { setSaved(s=>({...s,[lesId]:val??!s[lesId]})); }
  function modPct(mod) { return mod.lessons.length ? Math.round(mod.lessons.filter(l=>l.completed).length/mod.lessons.length*100) : 0; }
  function nextLesson() {
    const mi=course.modules.findIndex(m=>m.id===activeModId);
    const les=course.modules[mi].lessons, li=les.findIndex(l=>l.id===activeLesId);
    if(li<les.length-1) openLesson(activeModId, les[li+1].id);
    else if(mi<course.modules.length-1){ const nm=course.modules[mi+1]; if(nm.lessons.length) openLesson(nm.id,nm.lessons[0].id); }
    else setView("overview");
  }
  function prevLesson() {
    const mi=course.modules.findIndex(m=>m.id===activeModId);
    const les=course.modules[mi].lessons, li=les.findIndex(l=>l.id===activeLesId);
    if(li>0) openLesson(activeModId,les[li-1].id);
    else if(mi>0){ const pm=course.modules[mi-1]; if(pm.lessons.length) openLesson(pm.id,pm.lessons[pm.lessons.length-1].id); }
  }

  const fonts = (
    <>
      <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap" rel="stylesheet"/>
      <link href="https://api.fontshare.com/v2/css?f[]=sentient@400,500,700&f[]=satoshi@400,500,600,700&display=swap" rel="stylesheet"/>
    </>
  );

  // ── LESSON VIEW ─────────────────────────────────────────────────────────────
  if (view==="lesson" && activeLesson) {
    const mi=course.modules.findIndex(m=>m.id===activeModId);
    const les=course.modules[mi].lessons, li=les.findIndex(l=>l.id===activeLesId);
    const hasPrev=li>0||mi>0, hasNext=li<les.length-1||mi<course.modules.length-1;
    const lesNum=`${mi+1}.${(li+1).toString().padStart(2,"0")}`;

    return (
      <div ref={topRef} style={{ minHeight:"100vh", background:G.cream, fontFamily:"'Satoshi','DM Sans',sans-serif", color:G.black }}>
        {fonts}
        {/* Top bar */}
        <div style={{ background:G.black, color:G.cream, padding:"0 0", position:"sticky", top:0, zIndex:100 }}>
          <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 40px", display:"flex", alignItems:"stretch", height:56 }}>
            <button onClick={()=>setView("overview")}
              style={{ background:"none", border:"none", color:G.cream, cursor:"pointer",
                fontSize:13, fontWeight:600, letterSpacing:1, textTransform:"uppercase",
                fontFamily:"'Satoshi','DM Sans',sans-serif", padding:"0 20px 0 0",
                borderRight:`1px solid #333`, display:"flex", alignItems:"center", gap:8 }}>
              ← Course
            </button>
            <div style={{ flex:1, display:"flex", alignItems:"center", padding:"0 20px", gap:16, overflow:"hidden" }}>
              <span style={{ fontSize:11, fontFamily:"'DM Mono',monospace", color:"#666", flexShrink:0 }}>
                {lesNum}
              </span>
              <span style={{ fontSize:14, fontWeight:600, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
                {activeLesson.title}
              </span>
            </div>
            <button onClick={()=>toggle(activeLesId)}
              style={{ background:activeLesson.completed?G.accentAlt:"transparent",
                color:activeLesson.completed?G.cream:G.cream, border:"none",
                padding:"0 24px", fontSize:13, fontWeight:700, letterSpacing:1,
                textTransform:"uppercase", cursor:"pointer", fontFamily:"'Satoshi','DM Sans',sans-serif",
                borderLeft:"1px solid #333", transition:"background 0.2s", flexShrink:0 }}>
              {activeLesson.completed ? "✓ Done" : "Mark done"}
            </button>
          </div>
          <ProgressBar pct={pct}/>
        </div>

        {/* Layout */}
        <div style={{ display:"grid", gridTemplateColumns:"260px 1fr", minHeight:"calc(100vh - 57px)" }}>
          {/* Sidebar */}
          <div style={{ background:G.creamDark, borderRight:`1px solid ${G.grayLight}`, overflowY:"auto",
            position:"sticky", top:57, height:"calc(100vh - 57px)" }}>
            {course.modules.map((mod,mIdx)=>(
              <div key={mod.id} style={{ borderBottom:`1px solid ${G.grayLight}` }}>
                <div style={{ padding:"12px 20px", display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ fontFamily:"'DM Mono',monospace", fontSize:10, color:G.gray, letterSpacing:1 }}>
                    {mod.tag}
                  </span>
                  <div style={{ flex:1, height:1, background:G.grayLight }}/>
                  <span style={{ fontSize:11, fontFamily:"'DM Mono',monospace", color:G.gray }}>
                    {modPct(mod)}%
                  </span>
                </div>
                {mod.lessons.map(les=>{
                  const isA=les.id===activeLesId;
                  return (
                    <div key={les.id} onClick={()=>openLesson(mod.id,les.id)}
                      style={{ display:"flex", alignItems:"flex-start", gap:12, padding:"10px 20px",
                        cursor:"pointer", background:isA?G.black:les.completed?G.cream:"transparent",
                        borderLeft:`3px solid ${isA?G.accent:les.completed?G.accentAlt:"transparent"}`,
                        transition:"all 0.12s" }}>
                      <span style={{ fontSize:11, flexShrink:0, marginTop:2,
                        color:isA?G.cream:les.completed?G.accentAlt:G.gray }}>
                        {les.completed?"✓":"○"}
                      </span>
                      <span style={{ fontSize:13, color:isA?G.cream:les.completed?G.blackSoft:G.blackSoft,
                        lineHeight:1.4, fontWeight:isA?600:400 }}>
                        {les.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Main content */}
          <div style={{ overflowY:"auto", background:G.cream }}>
            <div style={{ maxWidth:760, margin:"0 auto", padding:"56px 48px 100px" }}>
              {/* Header */}
              <div style={{ marginBottom:32 }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
                  <Tag variant="outline">{activeMod.tag}</Tag>
                  <span style={{ fontFamily:"'DM Mono',monospace", fontSize:11, color:G.gray }}>
                    Lesson {lesNum}
                  </span>
                </div>
                <h1 style={{ fontFamily:"'Sentient',Georgia,serif", fontSize:42, fontWeight:700,
                  color:G.black, margin:"0 0 16px", lineHeight:1.1, letterSpacing:-0.5 }}>
                  {activeLesson.title}
                </h1>
                <p style={{ fontSize:15, color:G.gray, lineHeight:1.65, margin:0, fontStyle:"italic" }}>
                  {activeLesson.objective}
                </p>
              </div>

              {/* Video */}
              <VideoEmbed videoId={activeLesson.videoId}/>

              {/* Content */}
              <div style={{ borderTop:`1px solid ${G.grayLight}`, paddingTop:32, marginBottom:32 }}>
                {activeLesson.content.split("\n").map((line,i)=>{
                  if (!line.trim()) return <div key={i} style={{height:12}}/>;
                  const isBullet = line.startsWith("•");
                  const isHeader = line.match(/^[A-Z ]+:/);
                  return (
                    <p key={i} style={{
                      margin:"0 0 10px",
                      fontSize: isHeader ? 12 : 16,
                      fontWeight: isHeader ? 700 : 400,
                      fontFamily: isHeader ? "'DM Mono',monospace" : "'Satoshi','DM Sans',sans-serif",
                      letterSpacing: isHeader ? 1.5 : 0,
                      textTransform: isHeader ? "uppercase" : "none",
                      color: isHeader ? G.gray : G.blackSoft,
                      lineHeight: 1.75,
                      paddingLeft: isBullet ? 16 : 0,
                    }}>{line}</p>
                  );
                })}
              </div>

              {/* Mastery check */}
              <div style={{ background:G.black, padding:"20px 24px", marginBottom:8,
                display:"flex", gap:16, alignItems:"flex-start" }}>
                <span style={{ fontFamily:"'DM Mono',monospace", fontSize:10, color:G.gray,
                  textTransform:"uppercase", letterSpacing:1.5, flexShrink:0, paddingTop:2 }}>
                  Mastery
                </span>
                <p style={{ fontSize:15, color:G.cream, lineHeight:1.65, margin:0 }}>
                  {activeLesson.mastery}
                </p>
              </div>

              {/* Quiz */}
              <Quiz quiz={activeLesson.quiz} onPass={()=>toggle(activeLesId,true)}/>

              {/* Navigation */}
              <div style={{ display:"flex", justifyContent:"space-between", marginTop:48,
                paddingTop:24, borderTop:`1px solid ${G.grayLight}` }}>
                <button disabled={!hasPrev} onClick={prevLesson}
                  style={{ background:"transparent", border:`1.5px solid ${hasPrev?G.black:G.grayLight}`,
                    padding:"12px 24px", fontSize:13, fontWeight:700, letterSpacing:1,
                    textTransform:"uppercase", color:hasPrev?G.black:G.grayLight,
                    cursor:hasPrev?"pointer":"default", fontFamily:"'Satoshi','DM Sans',sans-serif",
                    borderRadius:2, transition:"all 0.15s" }}>
                  ← Previous
                </button>
                {hasNext ? (
                  <button onClick={nextLesson}
                    style={{ background:G.black, border:"none", padding:"12px 28px",
                      fontSize:13, fontWeight:700, letterSpacing:1, textTransform:"uppercase",
                      color:G.cream, cursor:"pointer", fontFamily:"'Satoshi','DM Sans',sans-serif",
                      borderRadius:2, transition:"opacity 0.15s" }}>
                    Next lesson →
                  </button>
                ) : (
                  <button onClick={()=>setView("overview")}
                    style={{ background:G.accentAlt, border:"none", padding:"12px 28px",
                      fontSize:13, fontWeight:700, letterSpacing:1, textTransform:"uppercase",
                      color:G.cream, cursor:"pointer", fontFamily:"'Satoshi','DM Sans',sans-serif", borderRadius:2 }}>
                    Back to course ↩
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── OVERVIEW ────────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight:"100vh", background:G.cream, fontFamily:"'Satoshi','DM Sans',sans-serif", color:G.black }}>
      {fonts}

      {/* Masthead */}
      <div style={{ background:G.black, color:G.cream, padding:"0 40px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          {/* Top nav strip */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
            padding:"16px 0", borderBottom:"1px solid #222" }}>
            <span style={{ fontFamily:"'DM Mono',monospace", fontSize:11, color:"#666", letterSpacing:2, textTransform:"uppercase" }}>
              Watch Repair Tutorials
            </span>
            <div style={{ display:"flex", alignItems:"center", gap:24 }}>
              <span style={{ fontFamily:"'DM Mono',monospace", fontSize:11, color:"#666" }}>
                {done}/{total} lessons
              </span>
              <a href="https://www.youtube.com/playlist?list=PLvMdYdz6a-tFD_GIFjiV4zj48nSfFOOky"
                target="_blank" rel="noopener noreferrer"
                style={{ fontFamily:"'DM Mono',monospace", fontSize:11, color:"#888",
                  textDecoration:"none", letterSpacing:1, textTransform:"uppercase" }}>
                ↗ Playlist
              </a>
            </div>
          </div>

          {/* Hero */}
          <div style={{ padding:"64px 0 0", display:"grid", gridTemplateColumns:"1fr auto", gap:40, alignItems:"flex-end" }}>
            <div>
              <div style={{ marginBottom:20 }}>
                <Tag variant="orange">Free Course</Tag>
              </div>
              <h1 style={{ fontFamily:"'Sentient',Georgia,serif", fontSize:"clamp(48px,6vw,88px)",
                fontWeight:700, margin:"0 0 20px", lineHeight:0.95, letterSpacing:-2, color:G.cream }}>
                Professional<br/>Watchmaking<br/>&amp; Repair
              </h1>
              <p style={{ fontSize:17, color:"#888", lineHeight:1.65, margin:"0 0 0", maxWidth:480 }}>
                A comprehensive bench curriculum — from first tools to advanced diagnostics. 5 modules, {total} lessons.
              </p>
            </div>
            {/* Big progress circle */}
            <div style={{ textAlign:"center", paddingBottom:8 }}>
              <div style={{ position:"relative", width:120, height:120 }}>
                <svg viewBox="0 0 120 120" style={{ transform:"rotate(-90deg)", width:120, height:120 }}>
                  <circle cx="60" cy="60" r="52" fill="none" stroke="#222" strokeWidth="6"/>
                  <circle cx="60" cy="60" r="52" fill="none"
                    stroke={pct===100?"#4ade80":"#F5F0E8"} strokeWidth="6"
                    strokeDasharray={`${2*Math.PI*52}`}
                    strokeDashoffset={`${2*Math.PI*52*(1-pct/100)}`}
                    strokeLinecap="round" style={{transition:"stroke-dashoffset 0.6s ease"}}/>
                </svg>
                <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column",
                  alignItems:"center", justifyContent:"center" }}>
                  <span style={{ fontSize:28, fontWeight:700, fontFamily:"'Sentient',Georgia,serif", color:G.cream, lineHeight:1 }}>
                    {pct}<span style={{fontSize:14}}>%</span>
                  </span>
                  <span style={{ fontSize:10, color:"#666", fontFamily:"'DM Mono',monospace",
                    letterSpacing:1, textTransform:"uppercase", marginTop:2 }}>complete</span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ height:3, background:"#222", margin:"32px 0 0" }}>
            <div style={{ height:"100%", width:`${pct}%`, background:pct===100?"#4ade80":G.cream, transition:"width 0.6s ease" }}/>
          </div>
        </div>
      </div>

      {/* Module grid */}
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 40px 80px" }}>
        {course.modules.map((mod, mIdx)=>{
          const mp = modPct(mod);
          const isExp = expandedMods[mod.id];
          return (
            <div key={mod.id} style={{ borderBottom:`1px solid ${G.grayLight}` }}>
              {/* Module header row */}
              <div onClick={()=>setExpandedMods(e=>({...e,[mod.id]:!e[mod.id]}))}
                style={{ display:"grid", gridTemplateColumns:"80px 1fr auto auto",
                  alignItems:"center", gap:24, padding:"28px 0", cursor:"pointer" }}>
                {/* Number */}
                <span style={{ fontFamily:"'Sentient',Georgia,serif", fontSize:56, fontWeight:700,
                  color:G.grayLight, lineHeight:1, letterSpacing:-2 }}>
                  {String(mIdx+1).padStart(2,"0")}
                </span>
                {/* Title */}
                <div>
                  <div style={{ fontFamily:"'DM Mono',monospace", fontSize:10, color:G.gray,
                    letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>{mod.tag}</div>
                  <h2 style={{ fontFamily:"'Sentient',Georgia,serif", fontSize:26, fontWeight:700,
                    margin:0, letterSpacing:-0.3, lineHeight:1.15 }}>{mod.title}</h2>
                </div>
                {/* Progress */}
                <div style={{ textAlign:"right", minWidth:80 }}>
                  <div style={{ fontFamily:"'DM Mono',monospace", fontSize:14, fontWeight:700,
                    color:mp===100?G.accentAlt:G.black }}>{mp}%</div>
                  <div style={{ fontFamily:"'DM Mono',monospace", fontSize:10, color:G.gray, marginTop:2 }}>
                    {mod.lessons.filter(l=>l.completed).length}/{mod.lessons.length} lessons
                  </div>
                </div>
                {/* Chevron */}
                <span style={{ fontSize:20, color:G.gray, transform:isExp?"rotate(180deg)":"none",
                  transition:"transform 0.2s", display:"block", width:24, textAlign:"center" }}>⌄</span>
              </div>

              {/* Lesson cards */}
              {isExp && (
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",
                  gap:1, marginBottom:28, background:G.grayLight }}>
                  {mod.lessons.map((les, lIdx) => {
                    const lesNum = `${mIdx+1}.${String(lIdx+1).padStart(2,"0")}`;
                    return (
                      <div key={les.id}
                        onClick={()=>openLesson(mod.id,les.id)}
                        style={{ background:les.completed?G.creamDark:G.cream, padding:"24px",
                          cursor:"pointer", transition:"background 0.12s", position:"relative",
                          borderLeft:les.completed?`3px solid ${G.accentAlt}`:`3px solid transparent` }}
                        onMouseEnter={e=>e.currentTarget.style.background=G.creamDark}
                        onMouseLeave={e=>e.currentTarget.style.background=les.completed?G.creamDark:G.cream}>

                        {/* Top row */}
                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
                          <span style={{ fontFamily:"'DM Mono',monospace", fontSize:11, color:G.gray, letterSpacing:1 }}>
                            {lesNum}
                          </span>
                          <div style={{ display:"flex", gap:6 }}>
                            {/* Complete toggle */}
                            <button onClick={e=>{e.stopPropagation();toggle(les.id);}}
                              style={{ width:24, height:24, borderRadius:1,
                                border:`1.5px solid ${les.completed?G.accentAlt:G.grayLight}`,
                                background:les.completed?G.accentAlt:"transparent",
                                cursor:"pointer", display:"flex", alignItems:"center",
                                justifyContent:"center", fontSize:11, color:les.completed?G.white:G.grayLight,
                                fontWeight:700, transition:"all 0.15s", padding:0 }}>
                              {les.completed?"✓":""}
                            </button>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 style={{ fontFamily:"'Sentient',Georgia,serif", fontSize:18, fontWeight:700,
                          margin:"0 0 10px", lineHeight:1.25, letterSpacing:-0.2,
                          color:les.completed?G.gray:G.black }}>
                          {les.title}
                        </h3>

                        {/* Objective snippet */}
                        <p style={{ fontSize:12, color:G.gray, lineHeight:1.55, margin:"0 0 20px" }}>
                          {les.objective}
                        </p>

                        {/* Bottom badges */}
                        <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                          <span style={{ fontFamily:"'DM Mono',monospace", fontSize:10,
                            color:"#C8410A", letterSpacing:1, textTransform:"uppercase",
                            display:"flex", alignItems:"center", gap:4 }}>
                            ▶ Video
                          </span>
                          <span style={{ color:G.grayLight }}>·</span>
                          <span style={{ fontFamily:"'DM Mono',monospace", fontSize:10,
                            color:G.gray, letterSpacing:1, textTransform:"uppercase" }}>
                            Quiz
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{ background:G.black, color:"#666", padding:"24px 40px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex",
          justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
          <span style={{ fontFamily:"'DM Mono',monospace", fontSize:11, letterSpacing:1 }}>
            Based on the Watch Repair Tutorials playlist by Alex Hamilton
          </span>
          <a href="https://www.youtube.com/playlist?list=PLvMdYdz6a-tFD_GIFjiV4zj48nSfFOOky"
            target="_blank" rel="noopener noreferrer"
            style={{ fontFamily:"'DM Mono',monospace", fontSize:11, color:"#888",
              textDecoration:"none", letterSpacing:1, textTransform:"uppercase" }}>
            Open playlist ↗
          </a>
        </div>
      </div>
    </div>
  );
}