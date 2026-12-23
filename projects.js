
const SHOW_STUDIES = true;

const PROFILE = {
  fit: [
    ['Robotics and automation', 'Thesis robot design and assembly, vision-guided sorting, line automation proposals at Dyson. Arduino, Raspberry Pi, Python, Node-RED, MATLAB.'],
    ['CAD and mechanical design', 'Robot mechanisms, machining fixture, chess arm. Fusion, SolidWorks, Onshape, CATIA V5, Ansys.'],
    ['Manufacturing', 'Line setup and equipment buyoffs at Dyson. Haas mill and lathe certification, 3D printing, laser cutting.'],
    ['Industrial engineering', 'MTM time studies, yield tracking, 8D and PFMEA at Dyson. Simulation in FlexSim and DELMIA. SQL, Excel.']
  ],
  experience: [
    ['May to July 2026', '<strong>Manufacturing Engineering Intern, Dyson Philippines</strong> (Global Supply Chain). Prepared production lines and completed buyoffs for SMT lines and equipment transfers at contract manufacturers. Wrote automation proposals for functional and leak testing stations, ran MTM time studies, tracked yield across Tier 1 suppliers, and investigated defects with 8D and PFMEA.'],
    ['January to April 2026', '<strong>System Integrator Intern, Gokongwei College of Engineering, DLSU</strong>. Built digital twins of manufacturing systems in DELMIA to show equipment efficiency and maintenance needs.']
  ],
  background: [
    ['Education', '<strong>De La Salle University</strong>, BS Manufacturing Engineering and Management, specialising in Mechatronics and Robotics Engineering. September 2022 to January 2027. CGPA 3.4.'],
    ['Leadership', '<strong>Vice President for Social Affairs, Society of Manufacturing Engineers (DLSU)</strong>, September 2024 to December 2025. Led a team of more than 20 student officers, and the logistics and technical coordination of a national robotics competition.'],
    ['Certifications', 'Haas certification for mill and lathe. MathWorks MATLAB certification.'],
    ['Earlier', 'Las Piñas City National Science High School, STEM strand, graduated with high honors in 2022. Participant in international mathematics and science olympiads, 2020 and 2021.']
  ]
};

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
    tools: ['CAD', 'Ansys', 'ROS 2', 'Arduino Mega', 'Stepper and BLDC drives', '3D printing']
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
    tools: ['CAD', 'Ansys static structural', 'Fixture design', '3D printing']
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
    tools: ['Python', 'YOLO', 'MQTT', 'Raspberry Pi', 'Dobot Magician']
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
    tools: ['FlexSim', 'Process flow modelling', 'Layout planning']
  },
  {
    id: 'dobot', group: 'project',
    title: 'Robot arm to mobile robot transfer',
    kind: 'Course project, 2025',
    summary: 'A Dobot arm loads a cup onto a small mobile robot, which carries it to the next point.',
    sections: [
      ['Design', 'The arm runs a taught pick-and-place sequence. An Arduino-driven vehicle waits for the arm to finish, then drives a preset path.'],
      ['Result', 'The pick, placement and transfer ran in sequence. The two machines were coordinated by timing, so a sensor or signal between them would be the next improvement.']
    ],
    images: [['dobot.jpg', 'The Dobot cell with the cup and the mobile robot'], ['dobot-cell.jpg', 'Two Dobot arms set up for the transfer']],
    tools: ['Dobot Magician', 'Arduino', 'C++', 'Motor control']
  },
  {
    id: 'cea', group: 'project',
    title: 'Controlled growing chamber for coffee plants',
    kind: 'Course project, team of five, 2025',
    summary: 'A prototype chamber that reads humidity, temperature and light, then adjusts itself.',
    sections: [
      ['Design', 'An Arduino reads a DHT11 sensor and a photoresistor. It switches a fan, heater and sprayer, and opens or closes mechanical shutters.'],
      ['Limits', 'The prototype uses low-cost sensors in place of greenhouse-grade instruments. It demonstrates the control logic, not a crop trial.']
    ],
    images: [['cea.jpg', 'The chamber prototype with its sensors and actuators labelled'], ['cea-logic.jpg', 'Control logic flowchart']],
    tools: ['Arduino', 'Sensors and actuators', 'Control logic']
  },
  {
    id: 'filament', group: 'project',
    title: 'Biochar-filled PLA filament',
    kind: 'Materials project',
    summary: 'PLA filament made with husk biochar, then test-printed against a plain control.',
    sections: [
      ['Method', 'Filament batches used biochar prepared at 500° and 600°, at 1% and 2% content. They were printed as Benchy test models on cool or textured build plates, beside an unfilled control.'],
      ['Purpose', 'To see whether a farm by-product could replace part of the polymer and still print cleanly.']
    ],
    images: [['filament.jpg', 'Spools of the biochar filament beside plain PLA'], ['filament-tests.jpg', 'Benchy test prints labelled by batch, with the control at right']],
    tools: ['Filament making', '3D printing', 'Test planning']
  },
  {
    id: 'ct', group: 'project',
    title: 'CT scan classifier',
    kind: 'Machine learning project',
    summary: 'A ResNet50 model that sorts chest CT images into three cancer types and normal.',
    sections: [
      ['Result', 'The model classified 275 of 315 test images correctly, or 87.3%.'],
      ['Method', 'Transfer learning with image augmentation and L2 regularisation to limit overfitting.'],
      ['Limits', 'Training accuracy stayed well above validation accuracy, so some overfitting remained. This is a student exercise, not a diagnostic tool.']
    ],
    images: [['ct-matrix.jpg', 'Confusion matrix on the 315 test images'], ['ct-training.jpg', 'Training and validation curves']],
    tools: ['Python', 'TensorFlow / Keras', 'ResNet50']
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
    tools: ['CAD', 'Kinematics', 'Gripper design']
  },
  {
    id: 'drive', group: 'study',
    title: 'Sprung drive wheel for a 300 kg warehouse robot',
    kind: 'Design study, not built',
    summary: 'How hard should a drive wheel press on the floor? Enough to stop a loaded robot, but not so much that an empty one lifts off its castors.',
    sections: [
      ['Key decision', 'Traction and castor load leave a window of 425 to 538 N per wheel. The design sets 458 N, near the low edge, so the bearings and arm see the least load.'],
      ['Check', 'The 3D model exposed 12 clashes that the calculations had missed. Each was fixed, and the assembly is clear through ±10 mm of travel.']
    ],
    images: [['drive.jpg', 'Drive module with its spring, arm and gearmotor'], ['drive-section.jpg', 'Section through the wheel hub and bearings']],
    tools: ['Suspension sizing', 'Bearing selection', 'Tolerance stacks', 'GD&T']
  },
  {
    id: 'conveyor', group: 'study',
    title: 'Inclined belt conveyor and transfer chute, 100 t/h',
    kind: 'Design study, not built',
    summary: 'Crushed stone lifted 5 m over a 20 m run, then dropped through a lined chute into a bin.',
    sections: [
      ['Key decision', 'A 500 mm belt at 1.25 m/s uses 654 kWh a year less than the same belt at 1.6 m/s. It also needs 184 kg less steel than a 650 mm belt.'],
      ['Check', 'A structural check to NSCP 2015 changed the first layout: deeper stringers for stiffness, and plan bracing for typhoon wind.'],
      ['Fabrication', 'The chute is seven flat panels and two liner plates, nested on one 1500 × 6000 mm plate.']
    ],
    images: [['conveyor.jpg', 'Conveyor elevation'], ['chute.jpg', 'Transfer chute with the calculated material path']],
    tools: ['ISO 5048', 'NSCP 2015', 'AutoCAD', 'Plate nesting']
  },
  {
    id: 'ductlayout', group: 'study',
    title: 'Air-conditioning ductwork for a 150 m² office',
    kind: 'Design study, not built',
    summary: 'Supply, return and exhaust air for a Manila office floor, fitted into a 400 mm ceiling void.',
    sections: [
      ['Key decision', 'The main duct is 250 mm deep, or 300 mm with insulation. That leaves 50 mm above it for hangers and 50 mm below it for the ceiling grid.'],
      ['Check', 'The longest air path needs a calculated 91.6 Pa, within the 100 Pa specified for the air handler.'],
      ['Revision', 'A top-entry diffuser box needs 225 mm, but only 150 mm is left under a duct. The second issue moved the runs so that no diffuser sits under a passing duct.']
    ],
    images: [['duct-layout.jpg', 'Ceiling void plan with 13 supply diffusers in five zones'], ['duct-layout-section.jpg', 'Section through the ceiling void']],
    tools: ['AutoCAD MEP', 'Equal-friction duct sizing', 'DW/144', 'Schedules']
  },
  {
    id: 'transition', group: 'study',
    title: 'Sheet-metal duct transitions',
    kind: 'Design study, not built',
    summary: 'Flat patterns for three rectangular-to-round duct fittings, ready to mark out, cut and fold.',
    sections: [
      ['Key decision', 'One-piece patterns were chosen over two halves. Two halves would save only 6 mm of sheet length and add three seams.'],
      ['Check', 'The round edge closes to within 0.56 mm of its true length. All parts nest on one 1219 × 2438 mm sheet.']
    ],
    images: [['transition.jpg', 'Flat pattern with fold lines'], ['transition-nest.jpg', 'One-piece patterns nested on a single sheet']],
    tools: ['Triangulation', 'Flat patterns', 'Sheet nesting', 'AutoCAD']
  },
  {
    id: 'reducer', group: 'study',
    title: '10:1 cycloidal gear reducer',
    kind: 'Design study, not built',
    summary: 'A compact 3D-printable reducer for a NEMA 17 motor, using standard dowel pins and bearings.',
    sections: [
      ['Key decision', 'Pins grew from 4 to 5 mm and discs from 6 to 8 mm. That cut the calculated contact stress at motor stall from 72 to 56 MPa, below the estimated 65 MPa yield onset of the plastic.'],
      ['Check', 'The printed parts and hardware show no clashes in Fusion, and the discs stay clear of the pins through a full input turn.']
    ],
    images: [['reducer.jpg', 'Exploded view in assembly order'], ['reducer-mesh.jpg', 'Disc position at four input angles']],
    tools: ['Fusion', 'Contact stress', 'Design for assembly', 'Fastener BOM']
  }
];
if (typeof module !== 'undefined') module.exports = { PROFILE, PROJECTS, SHOW_STUDIES };
