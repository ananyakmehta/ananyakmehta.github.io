---
title: "Motor Imagery Controlled All-Terrain Mobility Platform"
slug: "mobility-platform"
affiliation: "Independent"
priority: 5
dateStart: "2023-09"
dateEnd: "2024-05"
typeTags: ["independent"]
topicTags: ["biomechanics", "neuroscience", "robotics", "mechanical-design", "ml"]
cardSummary: "A scaled walking platform for uneven terrain, steered by classifying imagined left and right hand movement from EEG data."
banner:
  - src: "../../assets/blocks/mobility-platform/one-side.jpg"
    alt: "One side of the platform on its stand, showing three strider legs and the motor"
  - src: "../../assets/blocks/mobility-platform/gearbox-assembly.jpg"
    alt: "Planetary gearbox stages beside an assembled motor and gearbox"
  - src: "../../assets/blocks/mobility-platform/smaller-design-cad.png"
    alt: "CAD model of the smaller leg assembly"
  - src: "../../assets/blocks/mobility-platform/version1-walker.jpg"
    alt: "The first version of the walking platform"
  - src: "../../assets/blocks/mobility-platform/front-full-assembly.jpg"
    alt: "Front view of the fully assembled platform"
  - src: "../../assets/blocks/mobility-platform/top-full-assembly.jpg"
    alt: "The assembled platform seen from above while turned over, showing all of the legs and the center gears"
gallery:
  - src: "../../assets/blocks/mobility-platform/front-full-assembly.jpg"
    alt: "Front view of the fully assembled platform"
  - src: "../../assets/blocks/mobility-platform/one-side.jpg"
    alt: "One side of the platform on its stand, showing three strider legs and the motor"
  - src: "../../assets/blocks/mobility-platform/top-full-assembly.jpg"
    alt: "The assembled platform seen from above while turned over, showing all of the legs and the center gears"
headerLinks:
  - label: "The full engineering notebook can be found here"
    url: "https://docs.google.com/document/d/1Y1MLrlRt2QYCGaMsplSgN8uySM3B4NgMJTjhIoaWR4U/edit?usp=sharing"
primaryDescription: |
  This project examines whether a mobility platform for uneven terrain can be steered using motor imagery, the imagined movement of the left or right hand, recorded through electroencephalography (EEG). The work combines a scaled six-legged prototype based on the strider linkage with a machine learning pipeline that classifies pre-recorded EEG signals into left and right commands. The design was tested against four criteria: classification time, classification accuracy, turning speed, and obstacle clearance.

  Completely paralyzed or locked-in patients have no way to independently control a mobility device such as a wheelchair, and many areas with uneven terrain are not wheelchair accessible. A platform that walks on legs and responds to imagined movement could address both problems, and could also reduce the fatigue associated with manual controls.
sections:
  - heading: "First Strider Leg Mechanism Prototype"
    body: |
      A wheel has difficulty with obstacles and rough ground, so the platform walks on legs. This design uses the strider linkage, in which a single rotating crank moves a set of connected links so that the foot follows a walking path. The strider keeps its foot in contact with the ground for a long portion of each cycle, which improves stability.

      The animation to the right shows one three-legged group: three legs offset by 120 degrees on a shared crankshaft, driven by a single motor. This group makes up one side of the platform, and the full mechanism has two sides, for six legs in total. With both sides assembled, at least two feet are in contact with the ground at all times. To turn, the two sides are driven in opposite directions, producing a spin turn that rotates the platform in place with the smallest footprint.
    nerdNumbers: |
      These details mainly describe the first working prototype. It was modeled in Fusion 360 using published strider linkage proportions and 3D printed in PLA, with triangular trusses to reinforce each link without adding much weight. Skateboard bearings reduced friction at the joints, with nine joints per leg, or 54 across six legs.

      A length factor of 10 mm caused links to intersect, and 13.5 mm resolved this. Links were 13 mm thick with 2 mm spacing, and the joints of each leg were arranged in four planes to avoid collisions.

      Because the weight of this design placed a heavy load on the motors, it was later changed to a shorter leg length and square trusses.
    image:
      src: "../../assets/blocks/mobility-platform/three-leg-loop.mp4"
      alt: "Looping Fusion 360 animation of three strider legs offset on one crankshaft"
  - heading: "Prototype Iterations"
    body: |
      The first three-leg assembly walked, but it was unsteady and jerky, with little traction. Hexagonal shaft connections allowed the cranks to shift, and some joints inverted when the legs climbed over an obstacle. I ended up replacing hexagonal connections with grub screws, and designed some custom mechanical stops to prevent joints from inverting. The traction issue was resolved by adding Dycem gripper padding to the bottom of the feet.

      The stops showed that the motor did not have enough torque for the size of the design. A smaller version with a lighter printed frame and a stronger motor walked much more smoothly. The assembled platform initially needed about 5 seconds to turn 45 degrees, above the 4-second target, so the gearbox was redesigned to trade some torque for speed.
    nerdNumbers: |
      The original single-stage helical planetary gearbox had a 40:1 reduction and lost a large amount of energy to friction. It was replaced with a stacked spur planetary gearbox at 25:1. Before this change, adjusting the code improved speed by only about 10%, and the motor current was already above the recommended level.

      For testing, the platform was also controlled over Bluetooth from a phone app built with MIT App Inventor, using an HC-06 module. Sudden changes of direction broke the end pieces, so the Arduino code was changed to decelerate in five steps before switching direction and then accelerate again.
    image:
      src: "../../assets/blocks/mobility-platform/version1-walker.jpg"
      alt: "The first version of the walking platform, with a plywood body, drive gears, and 3D printed strider legs"
    nerdImages:
      - src: "../../assets/blocks/mobility-platform/smaller-design-cad.png"
        alt: "CAD model of the smaller leg assembly with its motor, gears, and wider feet"
      - src: "../../assets/blocks/mobility-platform/gearbox-assembly.jpg"
        alt: "Two 3D printed planetary gearbox stages beside an assembled motor and gearbox"
  - heading: "Motor Imagery Classification"
    body: |
      Imagining a hand movement changes the electrical activity over the part of the brain that controls that hand. This pipeline detects that change to decide whether a person imagined moving their left or right hand. Because EEG headsets suitable for this purpose were too expensive, it uses a published dataset instead of live recordings.

      A Raspberry Pi processes and classifies each 4-second event, then sends the result to an Arduino Uno, which controls the motors. The model is trained separately for each person.
    nerdNumbers: |
      The data come from the PhysioNet EEG Motor Movement/Imagery Dataset, which contains 64-channel recordings from 109 healthy subjects. Processing used MNE: the signals were filtered to remove frequencies above 50 Hz, divided into left and right epochs using the event annotations, and checked through power spectral density for event-related desynchronization, a drop in 8–12 Hz activity over the sensorimotor cortex.

      Common Spatial Pattern (CSP) filtering combined the 64 channels to maximize the difference between the two classes, and Linear Discriminant Analysis (LDA) classified the result, with an 80/20 split between training and testing data. The Raspberry Pi 3B sent a 2 for left or a 3 for right to the Arduino over USB.
    image:
      src: "../../assets/blocks/mobility-platform/hardware-connections.png"
      alt: "Hardware connections from the battery and BCI headset through the Raspberry Pi, Arduino, and motor driver to both motors and gearboxes"
    nerdImages:
      - src: "../../assets/blocks/mobility-platform/classification-flowchart.png"
        alt: "Flowchart of the Raspberry Pi pipeline from loading EEG data to sending the classification to the Arduino"
  - heading: "Testing + Results"
    body: |
      Each criterion had a target success rate of 80%. Classification took 2.55 milliseconds on average, far less than the 4 seconds available. After the gearbox redesign, the platform turned 45 degrees in an average of 3.79 seconds and met the 4-second limit in all 20 trials. It also cleared a 2 cm obstacle in all 20 trials.

      Classification accuracy varied widely between people. Across all subjects with results, the average was 58.7%, compared with 50% for random guessing, while 24 subjects reached at least 80%. This suggests that the pipeline can work well for some users but not yet reliably for most. Testing with a live EEG headset, improving accuracy across users, adding more commands, and building a full-size platform would be possible next steps.
    nerdNumbers: |
      Classification time was measured on five events from each of 10 subjects, and all 50 were between 2 and 3 milliseconds. This covers classification by an already trained model on pre-recorded data. Turning took 4.8 to 5.6 seconds in the first five trials and 3.6 to 3.9 seconds after the redesign.

      Accuracy results are available for 106 of the 109 subjects, with a median of 60%. A group of 25 subjects, consisting of all 24 who reached at least 80% and one at 70%, averaged 84.8%. Because this group was largely made up of the highest scorers, its average does not represent performance on a typical user.
    image:
      src: "../../assets/blocks/mobility-platform/walking-loop.mp4"
      alt: "The finished platform walking across a wooden floor"
    nerdImages:
      - src: "../../assets/blocks/mobility-platform/iso-full-assembly.jpg"
        alt: "Angled view of the fully assembled platform"
heroImage:
  src: "../../assets/blocks/mobility-platform/front-full-assembly.jpg"
  alt: "Front view of the fully assembled platform"
tools: ["Fusion 360", "Python", "MNE", "Raspberry Pi", "Arduino"]
isOther: false
---
Body is intentionally unused — see src/content.config.ts for why primaryDescription
lives in frontmatter instead of here.
