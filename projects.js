
const SHOW_STUDIES = true;

const PROFILE = {
  fit: [
    ['Robotics and automation', 'Thesis robot design and assembly, vision-guided sorting, line automation proposals at Dyson. Arduino, Raspberry Pi, Python, Node-RED, MATLAB.'],
    ['CAD and mechanical design', 'Robot mechanisms, machining fixture, chess arm, conveyor and ductwork studies. AutoCAD, Fusion, SolidWorks, Inventor, Onshape, CATIA V5, Ansys.'],
    ['Manufacturing', 'Line setup and equipment buyoffs at Dyson. Haas mill and lathe certification, 3D printing, laser cutting.'],
    ['Industrial engineering', 'Lean principles, SPC, RCA, 5Ws and 1H, 8D, PFMEA, MTM time studies and yield tracking at Dyson. Simulation in FlexSim and DELMIA. SQL, Excel.']
  ],
  experience: [
    ['May to July 2026', '<strong>Manufacturing Engineering Intern, Dyson Philippines</strong> (Global Supply Chain). Prepared production lines and completed buyoffs for SMT lines and equipment transfers at contract manufacturers. Wrote automation proposals for functional and leak testing stations, ran MTM time studies, tracked yield across Tier 1 suppliers, and investigated defects with 8D and PFMEA. Developed skills in lean principles, root cause analysis (RCA), 5Ws and 1H, and statistical process control (SPC).'],
    ['January to April 2026', '<strong>System Integrator Intern, Gokongwei College of Engineering, DLSU</strong>. Built digital twins of manufacturing systems in DELMIA to show equipment efficiency and maintenance needs.']
  ],
  background: [
    ['Education', '<strong>De La Salle University</strong>, BS Manufacturing Engineering and Management, specialising in Mechatronics and Robotics Engineering. September 2022 to February 2027. CGPA 3.4.'],
    ['Leadership', '<strong>Vice President for Social Affairs, Society of Manufacturing Engineers (DLSU)</strong>, September 2024 to December 2025. Led a team of more than 20 student officers, and the logistics and technical coordination of a national robotics competition.'],
    ['Certifications', 'Haas certification for mill and lathe. MathWorks MATLAB certification.'],
    ['Earlier', 'Las Piñas City National Science High School, STEM strand, graduated with high honors in 2022. Participant in international mathematics and science olympiads, 2020 and 2021.']
  ]
};

// The design studies, grouped by type of work, in the order shown.
const STUDY_GROUPS = [
  ['HVAC and sheet metal', ['ductlayout', 'ahu', 'hood', 'condo', 'transition']],
  ['Conveyors and material handling', ['configurator', 'conveyor', 'diverter', 'screw']],
  ['Robotics and mechanisms', ['scara', 'palletizer', 'drive', 'lift', 'helical', 'reducer']]
];

const PROJECTS = [
  {
    id: 'amr', group: 'featured',
    title: 'Autonomous storage and retrieval robot for narrow warehouse aisles',
    kind: 'Undergraduate thesis, team of five, 2026',
    summary: 'A mobile robot that drives to a shelf, pulls out a bin and carries it home, in an aisle too narrow for it to turn around.',
    facts: [
      ['30 of 30', 'navigation runs reached the goal in a 0.95 m aisle, one after a manual controller reset'],
      ['15 of 15', 'bins retrieved at 0, 0.5 and 1 kg, each placed within 20 mm'],
      ['10 of 10', 'full shelf-to-home cycles placed the bin correctly, three with an operator retry'],
      ['0', 'contacts in 20 obstacle runs']
    ],
    role: 'I was a mechanical designer and led assembly, mainly of the mobile base. I also assembled the picker and turret, and was responsible for the wiring guides.',
    sections: [
      ['Problem', 'The robot occupies about 0.75 × 0.70 m and works in a 0.95 m aisle, so it cannot rotate to face a shelf.'],
      ['Design', 'The base only drives along the aisle. A turret on the lift carriage does the turning, and a two-stage telescopic arm slides bins between the shelf and three storage bays on the robot. Two chain drives raise the carriage, and spring-applied brakes hold it when power is removed.'],
      ['Controls', 'ROS 2 on an onboard computer handles mapping, localisation and navigation from a 2D lidar. An Arduino Mega runs the lift, turret, arm, brakes and grabber. ArUco markers guide docking and bin alignment.'],
      ['Testing', 'Mean deviation from the aisle centre line was 40 mm. A retrieval took 63.5 s on average, and a full cycle took 233 s. Finite element analysis of the custom parts gave a lowest static safety factor of 1.84.'],
      ['Limits', 'The aisle leaves no room to steer around an obstacle, so the robot stops, waits, and either resumes or aborts. Tests were run in a mock-up aisle at the university, not in a working warehouse.']
    ],
    images: [
      ['amr-robot.jpg', 'The robot beside the test shelf during a full retrieval cycle'],
      ['amr-cycle.jpg', 'Three stages of a full retrieval cycle'],
      ['amr-cad.jpg', 'CAD of the robot: isometric, front, side and top views'],
      ['amr-carriage.jpg', 'CAD of the lift carriage, turret deck and telescopic arm'],
      ['amr-controls.jpg', 'Control architecture, from the sensors to the motor drivers']
    ],
    software: 'Fusion, Ansys, ROS 2',
    tools: ['Arduino Mega', 'Stepper and BLDC drives', '3D printing']
  },
  {
    id: 'fixture', group: 'project',
    title: 'Granular jamming fixture for thin-walled parts',
    kind: 'Research project, team of five',
    summary: 'A vise jaw that moulds itself around a delicate part, then stiffens under vacuum to hold it for machining.',
    sections: [
      ['Problem', 'Thin-walled parts bend or chatter when a rigid fixture clamps them at a few points.'],
      ['Design', 'Each jaw carries an Ecoflex 00-30 membrane filled with sand. It conforms to the part while loose, and vacuum locks the grains together to spread the clamping force.'],
      ['Analysis', 'A static Ansys model of one jaw under a 200 N load gave a peak stress of 2.13 MPa at the screws and a largest deformation of 0.46 mm, in the elastomer skin.'],
      ['Next step', 'The analysis is static. Machining trials and vibration testing were left as future work.']
    ],
    images: [['fixture.jpg', 'Prototype jaws in front of a machine vise'], ['fixture-cad.jpg', 'CAD of the stationary and sliding jaws around a thin-walled part']],
    software: 'Fusion, Ansys',
    tools: ['Static structural analysis', 'Fixture design', '3D printing']
  },
  {
    id: 'sorting', group: 'project',
    title: 'Vision-guided sorting with a robot arm',
    kind: 'Course project, team of four, 2025',
    summary: 'A camera identifies a shape, and a Dobot Magician picks it up and places it in the matching zone.',
    sections: [
      ['Design', 'A webcam feeds a trained YOLO model on a laptop. The result is sent over MQTT to a Raspberry Pi, which moves the arm to one of three preset sorting zones.'],
      ['What we found', 'Detection worked at the pickup station, but the angle of a part could change its classification. The camera could also see parts already sorted into one of the zones.'],
      ['Next step', 'We recommended a better-defined pickup area and moving the bins out of the camera view.']
    ],
    images: [['sorting.jpg', 'The Dobot Magician picking a shape with its suction cup'], ['sorting-detect.jpg', 'The YOLO model detecting shapes from the webcam']],
    software: 'Python, YOLO, MQTT',
    tools: ['Raspberry Pi', 'Dobot Magician']
  },
  {
    id: 'warehouse', group: 'project',
    title: 'Warehouse simulation in FlexSim',
    kind: 'Simulation project, completed',
    summary: 'A digital twin of a warehouse, used to test what mobile robots would change before buying any.',
    sections: [
      ['Scope', 'The model covers the building, racking, inbound goods and the travel paths between them.'],
      ['Method', 'Process flows create and label stock, assign it to racks, and dispatch the resources that load, travel and unload. Mobile robot workflows were then simulated to estimate the productivity gain and return on investment.']
    ],
    images: [['warehouse.jpg', 'Racking and a travel path inside the FlexSim model'], ['warehouse-site.jpg', 'The warehouse building and loading area in FlexSim']],
    software: 'FlexSim',
    tools: ['Process flow modelling', 'Layout planning']
  },
  {
    id: 'arm', group: 'project',
    title: 'Chess-playing robot arm',
    kind: 'Personal project, built',
    summary: 'A desktop arm and gripper, designed and built to pick up and move chess pieces.',
    sections: [
      ['Scope', 'The arm and gripper were modelled in CAD, then built.']
    ],
    images: [['arm.jpg', 'CAD of the chess arm and gripper']],
    software: 'Fusion',
    tools: ['Kinematics', 'Gripper design']
  },
  {
    id: 'scara', group: 'study',
    title: 'SCARA robot arm for pick and place',
    kind: 'Design study',
    summary: 'An arm that moves parts of up to 2.5 kg from a conveyor into trays, 40 a minute, within a 500 mm reach.',
    sections: [
      ['Key decision', 'The first target was a 1.0 s cycle. A search of 159,744 drive combinations found none that reached it, so the target moved to 1.3 s. The chosen drives take a calculated 1.294 s.'],
      ['Accuracy', 'Calculated repeatability is ±0.028 mm against a ±0.03 mm target. Most of it comes from the joint reducers, whose figure still has to be confirmed with the maker.'],
      ['3D model', 'An early layout model exposed eight clashes, such as a motor inside the arm housing. The corrected layout is clear in 90 poses across the joint ranges, and the 41-part SolidWorks assembly shows no interference.'],
      ['Limits', 'Commercial arms of this size are faster, at about 0.4 to 0.5 s a cycle. Manufacturing drawings are still to be made.']
    ],
    images: [['scara.jpg', 'SolidWorks model of the arm on its column'], ['scara-section.jpg', 'Section through the column, both joints and the quill']],
    software: 'SolidWorks',
    tools: ['Kinematics and dynamics', 'Drive selection', 'Error budget', 'Interference check']
  },
  {
    id: 'lift', group: 'study',
    title: 'Lift module for a 300 kg warehouse robot',
    kind: 'Design study',
    summary: 'A platform that rises under a parked shelf cart, lifts it off its feet, and is designed to hold it if the power fails.',
    sections: [
      ['Key decision', 'Ball screws would use 298 J a cycle instead of 753 J, but a broken belt would let the cart fall unless every screw had its own brake. Four lead screws were chosen: the motor brake holds them, and thread friction is the backup.'],
      ['Check', 'The first SolidWorks model passed its clash check, but a review found fence clips 18 mm from the edge of the robot, where the requirement was 40 mm. The second issue has a new fence, 43 mm from the edge.'],
      ['3D model', 'The 70-component assembly shows no interference, lowered or raised. Driving it past its stop on purpose did produce clashes, which showed that the check was working.'],
      ['Limits', 'Thread friction holds with a calculated margin of only 1.12, and depends on the grease. Supplier ratings are still to be confirmed, and drawings are still to be made.']
    ],
    images: [['lift.jpg', 'SolidWorks model with the lift top removed: four screw units, two guides and the drive. The belt is not shown'], ['lift-raised.jpg', 'The module raised to 430 mm above the floor']],
    software: 'SolidWorks',
    tools: ['Lead screw sizing', 'Belt drive', 'Tolerance stacks', 'Sheet metal']
  },
  {
    id: 'palletizer', group: 'study',
    title: 'Robot palletising cell for 30 kg totes',
    kind: 'Design study',
    summary: 'A fenced cell where a robot stacks 600 totes an hour onto pallets, without stopping when a pallet is changed.',
    sections: [
      ['Key decision', 'With pallets changed by hand, someone would enter each pallet station about 15 times an hour. Two pallet conveyors keep the forklift outside the fence, but add about 2 m of width.'],
      ['Speed', 'The slowest of the 40 stacking positions takes a calculated 3.32 s, against 5.1 s allowed.'],
      ['Safety', 'The fence stands 516 mm beyond the furthest reach of the robot and gripper, where 500 mm is required. The light curtains stand 1,485 mm out, against 1,462 mm.'],
      ['3D model', 'An early model measured the fence at only 466 mm, because the calculation had ignored the feet of the posts. The walls moved out 50 mm. The 152-component Inventor assembly shows no clash between robot and cell.'],
      ['Limits', 'The robot\'s stopping time sets the light curtain distance and is still an assumption. Part drawings are still to be made.']
    ],
    images: [['palletizer.jpg', 'Inventor model of the cell, with the fence panels shown as clear'], ['palletizer-robot.jpg', 'The robot on its pedestal between the two pallet stations, with the fence hidden']],
    software: 'Inventor',
    tools: ['Robot reach and cycle time', 'ISO 13849-1', 'ISO 13855', 'Anchor design']
  },
  {
    id: 'drive', group: 'study',
    title: 'Sprung drive wheel for a 300 kg warehouse robot',
    kind: 'Design study',
    summary: 'How hard should a drive wheel press on the floor? Enough to stop a loaded robot, but not so much that an empty one lifts off its castors.',
    sections: [
      ['Key decision', 'Traction and castor load leave a window of 425 to 538 N per wheel. The design sets 458 N, near the low edge, so the bearings and arm see the least load.'],
      ['Check', 'The 3D model exposed 12 clashes that the calculations had missed. Each was fixed, and the assembly is clear through ±10 mm of travel.']
    ],
    images: [['drive.jpg', 'Drive module with its spring, arm and gearmotor'], ['drive-section.jpg', 'Section through the wheel hub and bearings']],
    software: 'AutoCAD',
    tools: ['Suspension sizing', 'Bearing selection', 'Tolerance stacks', 'GD&T']
  },
  {
    id: 'configurator', group: 'study',
    title: 'Belt conveyor configurator',
    kind: 'Design study',
    summary: 'Enter the length, width, height, slope and drive side, and rules inside the CAD model size the motor, shafts, frame and fasteners.',
    sections: [
      ['Key decision', 'The belt slides on a steel bed instead of rollers, for cost, noise and stiffness. Friction is about ten times higher, so the load is capped at 60 kg per metre.'],
      ['Check', 'Three conveyors test the rules: 2 m flat, 10 m flat and 6 m at 12°. Each passes all 27 design checks, and the rules in Inventor match a separate calculation.'],
      ['Motor choice', 'The sloped conveyor needs 0.779 kW with its 15% reserve, so the rules pass over a 0.75 kW motor and pick 1.1 kW.'],
      ['3D model', 'The first layout had six clashes between the belt-tensioning nuts and the side frame. The Inventor assemblies show none, apart from modelled screw threads.'],
      ['Limits', 'A new belt width or number of sections still means regenerating the model outside the rules.']
    ],
    images: [['configurator.jpg', 'Inventor models of the three test conveyors: 6 m at 12°, 10 m flat and 2 m flat'], ['configurator-incline.jpg', 'The 6 m conveyor at 12°, with its drive at the top end']],
    software: 'Inventor',
    tools: ['Rule-based design', 'Belt and drive sizing', 'Shaft and bearing sizing', 'Interference check']
  },
  {
    id: 'conveyor', group: 'study',
    title: 'Inclined belt conveyor and transfer chute, 100 t/h',
    kind: 'Design study',
    summary: 'Crushed stone lifted 5 m over a 20 m run, then dropped through a lined chute into a bin.',
    sections: [
      ['Key decision', 'A 500 mm belt at 1.25 m/s uses 654 kWh a year less than the same belt at 1.6 m/s. It also needs 184 kg less steel than a 650 mm belt.'],
      ['Structure', 'A check to NSCP 2015 changed the first layout: deeper stringers for stiffness, and plan bracing for typhoon wind.'],
      ['3D model', 'The model exposed clashes that the drawings had hidden, such as the return belt running through its own bracing. The third issue clears them all.'],
      ['Fabrication', 'The chute is seven flat panels and two liner plates, nested on one 1500 × 6000 mm plate.']
    ],
    images: [['conveyor-3d.jpg', '3D model of the conveyor, head tower and trestles'], ['chute-3d.jpg', '3D model of the transfer chute, from the inspection door side'], ['chute.jpg', 'Transfer chute with the calculated material path']],
    software: 'AutoCAD',
    tools: ['ISO 5048', 'NSCP 2015', '3D clash check', 'Plate nesting']
  },
  {
    id: 'diverter', group: 'study',
    title: 'Pneumatic pusher for sorting 30 kg totes',
    kind: 'Design study',
    summary: 'A station that stops a tote on a roller conveyor and pushes it sideways onto a packing lane, on a line carrying 1,000 totes an hour.',
    sections: [
      ['Key decision', 'Stopping each tote before pushing it is slower, but it is the only option that sends the tote off square. By calculation, the paddle is home 0.22 s before the next tote arrives.'],
      ['Safety', 'The cylinder can run on for up to 0.63 s, so a light curtain would have to stand 1,108 mm from the paddle. A lid that stays locked until 2 s after the air is released was chosen instead.'],
      ['3D model', 'The makers\' own cylinder, guide and absorber models replaced the first stand-ins. They showed a guide housing 15 mm longer than expected, and five parts were revised. The 61-component assembly has no clashes at four stroke positions, apart from the modelled screw threads.'],
      ['Limits', 'Friction and stopping tests are still needed before the margins can be called measured. Only the general arrangement drawing has been made.']
    ],
    images: [['diverter.jpg', 'SolidWorks model with the guards hidden and a tote pushed onto the lane'], ['diverter-guarded.jpg', 'The same station with its guards and locked lid']],
    software: 'SolidWorks',
    tools: ['Pneumatic sizing', 'ISO 13849-1', 'ISO 13855', 'Weldment and sheet metal']
  },
  {
    id: 'screw', group: 'study',
    title: 'Cement dosing screw conveyor',
    kind: 'Design study',
    summary: 'Cement metered and lifted from a silo to a mixer, in a closed tube that keeps it dry.',
    sections: [
      ['Key decision', 'A 245 mm screw at 40° costs the least over ten years: ₱22,506 less than a 290 mm screw at 45°, with 114 kg less steel.'],
      ['Check', 'The first answer was the 290 mm screw. Drawing it showed the tube cutting through the silo outlet flange, so the levels were reworked and the answer changed.'],
      ['3D model', 'The model exposed clashes at both supports and at the drive. The second issue moved them clear.'],
      ['Limits', 'The discharge end still has to be agreed with the mixer supplier, because it enters the space allowed for the mixer.']
    ],
    images: [['screw-3d.jpg', '3D model of the screw conveyor on its two supports'], ['screw-head.jpg', 'Section through the drive end']],
    software: 'AutoCAD',
    tools: ['CEMA 350', '3D clash check', 'Flight development']
  },
  {
    id: 'ductlayout', group: 'study',
    title: 'Office ductwork and plant room, 150 m²',
    kind: 'Design study',
    summary: 'Supply, return and exhaust air for a Manila office floor, fitted into a 400 mm ceiling void, with the plant room that feeds it.',
    sections: [
      ['Key decision', 'The main ducts are 225 mm deep, or 275 mm with insulation, so that their hangers clear the ceiling grid.'],
      ['Check', 'The longest air path needs a calculated 93.3 Pa, within the 100 Pa specified for the air handler.'],
      ['3D model', 'The model exposed two clashes at the plant room wall, and diffuser boxes that sat too low for their ducts. The third issue has none.'],
      ['Plant room', 'The first units chosen broke two clearance rules. The selected ones leave the coil withdrawal space clear and keep the condenser 3.14 m from the fresh-air intake, against 3 m required.']
    ],
    images: [['duct-3d.jpg', '3D model of the ductwork above the ceiling grid, with the roof hidden'], ['duct-layout.jpg', 'Ceiling void plan with 13 supply diffusers in five zones'], ['plant-3d.jpg', '3D model of the plant room, with the roof and two walls hidden']],
    software: 'AutoCAD MEP',
    tools: ['Equal-friction duct sizing', 'DW/144', '3D clash check', 'Schedules']
  },
  {
    id: 'ahu', group: 'study',
    title: 'Insulated casing for an air handling unit',
    kind: 'Design study',
    summary: 'A 2.1 m long sheet-metal casing for the air handler in the office plant room, designed to stay dry on the outside in a humid room.',
    sections: [
      ['Key decision', 'The first panels let too much heat through. A 2D heat model traced most of it to the folded edges of the inner steel trays. Shorter folds and foam-filled frames cut it from 1.39 to 0.88 W/m²K.'],
      ['Check', 'The coldest outer surface is a calculated 22.7 °C, 6 °C above the dew point in the room. The worst panel bends 0.77 mm per metre, against a limit of 4 mm.'],
      ['3D model', 'Inventor found 24 clashes that a simpler model had missed, because real folds have a radius. The corrected 158-component assembly shows none.'],
      ['Limits', 'Air leakage can only be proven by a factory test, and panel drawings are still to be made.']
    ],
    images: [['ahu.jpg', 'Inventor model with the front panels removed: filters in green, cooling coil in orange, fan in blue'], ['ahu-closed.jpg', 'The closed casing on its base frame']],
    software: 'Inventor',
    tools: ['EN 1886', '2D heat transfer model', 'Sheet-metal flat patterns', 'Interference check']
  },
  {
    id: 'condo', group: 'study',
    title: 'Concealed air-conditioning for a two-bedroom condo',
    kind: 'Design study',
    summary: 'One hidden indoor unit serving three rooms of a 50 m² corner unit in Metro Manila.',
    sections: [
      ['Key decision', 'The living room peaks at 4.1 kW, and 2.4 kW of that comes through one west-facing glass door. The study recommends film or a blind there before buying a larger unit.'],
      ['Noise', 'Acoustic ducts and lined boxes bring the bedrooms to a calculated 25 dB(A) or less at night, against a 30 dB(A) target.'],
      ['3D model', 'The first model exposed 17 clashes in a ceiling space under 300 mm deep, and a condensate drain with no room to fall. The second issue clears them all.'],
      ['Limits', 'The room sizes are representative, not measured from a real unit.']
    ],
    images: [['condo-3d.jpg', '3D model of the unit, ducts and pipework, with the slab hidden'], ['condo-void.jpg', 'The ceiling space seen from below']],
    software: 'AutoCAD',
    tools: ['Cooling load calculation', 'Noise calculation', '3D clash check']
  },
  {
    id: 'hood', group: 'study',
    title: 'Stainless kitchen exhaust hood',
    kind: 'Design study',
    summary: 'A welded hood for an office kitchenette, designed from the hob up to the rooftop fan.',
    sections: [
      ['Key decision', 'The hood removes 280 L/s. Running it only while the hob is on saves a calculated 8,036 kWh a year, compared with leaving it on through the office day.'],
      ['3D model', 'The model showed hanger rods piercing the hood top, and panels overlapping where they lap. The second issue corrects both.'],
      ['Fabrication', 'Every flat pattern allows 2.3 mm for each 90° fold. The hood and its duct nest on two 2438 × 1219 mm sheets.']
    ],
    images: [['hood-3d.jpg', '3D model of the hood above the hob'], ['hood-section.jpg', 'Section through the filter, gutter and grease cup']],
    software: 'AutoCAD',
    tools: ['NFPA 96', 'Sheet-metal flat patterns', '3D clash check']
  },
  {
    id: 'transition', group: 'study',
    title: 'Sheet-metal duct transitions',
    kind: 'Design study',
    summary: 'Flat patterns for three rectangular-to-round duct fittings, ready to mark out, cut and fold.',
    sections: [
      ['Key decision', 'One-piece patterns were chosen over two halves. They use slightly less sheet and avoid three extra seams.'],
      ['Check', 'The round edge closes to within 0.56 mm of its true length. All parts nest on one 1219 × 2438 mm sheet.'],
      ['3D model', 'The model showed two rivets on each fitting blocking the joint to the round duct. A folded seam replaced them.']
    ],
    images: [['transition-3d.jpg', '3D model of the three fittings with their connecting ducts'], ['transition.jpg', 'Flat pattern with fold lines'], ['transition-round.jpg', 'The round end, with its flange rivets']],
    software: 'AutoCAD',
    tools: ['Triangulation', 'Flat patterns', 'Sheet nesting']
  },
  {
    id: 'helical', group: 'study',
    title: 'Two-stage helical gearbox, 1.5 kW',
    kind: 'Design study',
    summary: 'A gearbox that slows a motor from 1450 to 121 r/min to drive a belt conveyor.',
    sections: [
      ['Key decision', 'Through-hardened gears would have needed shaft spacings about twice what the bearings need. Case-hardened, ground gears work at 71 and 80 mm, which keeps the housing to about half the size.'],
      ['Check', 'Gear contact safety is at least 1.49 against a required 1.2. The tightest margin is fatigue at the output shaft keyway, 2.06 against 2.0.'],
      ['3D model', 'The first SolidWorks assembly had 22 interferences between the gears. The left-hand gears had been twisted the wrong way, although every part had the right volume. The corrected 108-component assembly shows none.'],
      ['Limits', 'The motor\'s peak torque still has to be confirmed from its data sheet, and drawings are still to be made.']
    ],
    images: [['helical.jpg', 'SolidWorks model with the upper housing removed'], ['helical-closed.jpg', 'The closed housing, split on the shaft plane']],
    software: 'SolidWorks',
    tools: ['ISO 6336', 'ISO 281', 'Shaft fatigue', 'Fits and tolerances']
  },
  {
    id: 'reducer', group: 'study',
    title: '10:1 cycloidal gear reducer',
    kind: 'Design study',
    summary: 'A compact 3D-printable reducer for a NEMA 17 motor, using standard dowel pins and bearings.',
    sections: [
      ['Key decision', 'Pins grew from 4 to 5 mm and discs from 6 to 8 mm. That cut the calculated contact stress at motor stall from 72 to 56 MPa, below the estimated 65 MPa yield onset of the plastic.'],
      ['Check', 'The printed parts and hardware show no clashes in Fusion, and the discs stay clear of the pins through a full input turn.']
    ],
    images: [['reducer.jpg', 'Exploded view in assembly order'], ['reducer-mesh.jpg', 'Disc position at four input angles']],
    software: 'Fusion',
    tools: ['Contact stress', 'Design for assembly', 'Fastener BOM']
  }
];
if (typeof module !== 'undefined') module.exports = { PROFILE, PROJECTS, STUDY_GROUPS, SHOW_STUDIES };
