// Shared facts for the home page, timeline and experience page. Project dates come from
// the content collection (src/content/blocks), so they are only written once.

export type Field = 'teams' | 'neuro' | 'bio' | 'aero';

// In the order the timeline stacks them.
export const FIELDS: Record<Field, string> = {
  teams: 'Teams & other',
  neuro: 'Neuroscience',
  bio: 'Biomechanics',
  aero: 'Aerodynamics',
};

// What is being worked on now, shown wherever a current project appears. `updated` is the
// day the line was last changed; the page shows how long ago that was.
export const NOW = {
  aello: { text: 'wind tunnel validation', updated: '2026-12-28' },
  car: { text: 'a rough first model of the whole car', updated: '2026-12-28' },
};

// The status list on each current card, shown in this order: in progress, then next, then
// finished work with the newest first.
export type State = 'now' | 'next' | 'done';
export const STATUS: Record<'aello' | 'car', [State, string][]> = {
  aello: [
    ['now', 'Validation against wind tunnel data'],
    ['next', 'Trust levels on every result'],
    ['done', 'Boundary-layer method for transition, separation and profile drag'],
    ['done', 'Sweeps, comparisons, figures and result files'],
    ['done', 'Panel method for one or several elements, in free air or over a moving ground'],
  ],
  car: [
    ['now', 'Sidepods, engine cover and tail of the rough model'],
    ['next', 'Design passes!'],
    ['done', 'Nose, chassis and cockpit'],
    ['done', 'Rear wing'],
    ['done', 'Floor, diffuser and floor edge parts'],
    ['done', 'Front wing reworked to fit its legal volume'],
    ['done', 'Wheels and tires'],
    ['done', 'Floorboard modeled with a table of design variables'],
  ],
};

// Public copies of the design logs (Google Docs). Paste each link when it is shared; the
// button says "coming soon" until then.
export const DESIGN_LOGS = {
  aello: 'https://docs.google.com/document/d/1pobPfvCIDDkkBOueUMX-TjnCrtzzxfepfIZ6ptRbNzw/edit?tab=t.7o05l7dxy9xg',
  car: 'https://docs.google.com/document/d/1pobPfvCIDDkkBOueUMX-TjnCrtzzxfepfIZ6ptRbNzw/edit?tab=t.59739unrmi5g',
};

export const LAB_URL = 'https://labs.neuroscience.mssm.edu/project/schiller-lab/';

export const PAPER_URL =
  'https://nhsjs.com/2026/analyzing-acoustic-features-for-speech-emotion-classification-a-comparative-study-on-the-ravdess-male-corpus/';

export const RESUME_URL =
  'https://docs.google.com/document/d/19upJpJhQSY3goX60qEdy8oxhs4lB4--yy4DfnA0hTuY/export?format=pdf';

export const EMAIL = 'ananya.k.mehta@gmail.com';

// Words that appear both on a card and elsewhere, written once.
export const AELLO_SHORT =
  'aello is a local, Python based aerodynamic simulator, soon to be open-source. It is mostly 2D, able to process slices of geometry and return forces, pressures, flow fields, and comparisons.';

export const TA_TEXT =
  'I am a teaching assistant for multivariable calculus, precalculus, Algebra II and geometry, and for AP Physics C: Mechanics. Across six math sections I write answer keys, grade daily homework and weekly tests for about 120 students. For physics I mainly write answer keys and design labs, including materials, procedures, and derivations.';

export const NCAN_TEXT =
  'Research and data engineering at the National Center for Adaptive Neurotechnologies. More than 350 brain–computer interface research abstracts were classified into multi-level technical categories for a large NCAN research database. I also designed and built an internal LLM-based system that automates abstract classification, assignment and database management.';

export const LAI_NOTE =
  'wondering why it’s LAI instead of LIA? because it’s cryptic… (i made a typo and forgot until the whole thing was built)';

export interface Entry {
  id: string;
  field: Field;
  /** A moment, such as a publication, rather than a span of time. */
  point?: boolean;
  /** For a moment: the entry whose row it is drawn on, as a star. */
  on?: string;
  name: string;
  /** Slug of the content entry that supplies the dates and picture. */
  block?: string;
  start?: string; // YYYY-MM
  end?: string; // YYYY-MM; left out while ongoing
  dates?: string; // replaces the formatted range
  href?: string;
  /** Paragraphs are split by a blank line. Left out, the content entry's card text is used. */
  summary?: string;
  /** A line in very small type under the summary. */
  note?: string;
}

// In the order the timeline draws them: by field, then by start.
export const ENTRIES: Entry[] = [
  {
    id: 'taekwondo',
    field: 'teams',
    name: 'Taekwondo team',
    start: '2019-01',
    dates: '2019 – Present',
    href: '/taekwondo/',
    summary: 
      'I’ve done taekwondo for 8 years, out of which I’ve competed for 5, winning awards at the regional, state, and national level. I assist the youngest class at our studio (3-6 yo), and occasionally coach at local tournaments. Portfolio coming soon! :)',
  },
  {
    id: 'frc',
    field: 'teams',
    name: 'Mechanical design @ FRC Team 2135, Presentation High School',
    start: '2023-08',
    summary: 
      'Mechanical design on FRC Team 2135 - I have worked on CAD & mechanism designs for 4 competition robots, including manipulators, intakes, and launchers.',
  },
  {
    id: 'ta',
    field: 'teams',
    name: 'Math and physics TA @ Presentation High School',
    start: '2025-08',
    href: '/experience/#ta',
    summary: TA_TEXT,
  },
  {
    id: 'sat',
    field: 'teams',
    name: 'SAT math bootcamp tutor @ Schoolhouse.world',
    start: '2026-02',
    end: '2026-03',
    href: '/experience/#sat',
    summary:
      'Schoolhouse.world is a nonprofit that offers free peer tutoring, including four-week SAT bootcamps. I taught an eight-session math bootcamp for students scoring 600–690, ahead of the March 2026 SAT. The sessions were planned around students’ diagnostics and covered every SAT math domain. On diagnostics, students gained about 80 points on average.',
  },
  {
    id: 'lai',
    field: 'teams',
    name: 'LAI signup system @ Presentation High School',
    block: 'lai',
    note: LAI_NOTE,
  },
  {
    id: 'ncan',
    field: 'neuro',
    name: 'BCI research @ NCAN',
    start: '2023-06',
    end: '2023-08',
    href: '/experience/#ncan',
    summary: NCAN_TEXT,
  },
  {
    id: 'sinai',
    field: 'neuro',
    name: 'Speech emotion research @ Schiller Lab, Mount Sinai',
    block: 'mount-sinai',
    href: '/projects/mount-sinai/',
    summary: 
      'I worked with the Schiller Lab from May 2024 to February 2026, under the guidance of Dr. Ella Podvalny. My starting research there concerned finding relationships between the language of two speakers in conversation (a direction with little existing research). I then branched off into audio sentiment analysis, examining how parameters such as temporal segmentation length, acoustic feature sets, and model complexity would affect speech emotion recognition accuracy. The audio sentiment portion of this research was independently authored and published in NHSJS - click “see more” to see all of my work at the Schiller Lab.',
  },
  {
    id: 'paper',
    field: 'neuro',
    point: true,
    on: 'sinai',
    name: 'Publication @ NHSJS',
    start: '2026-05',
    dates: 'May 2026',
    href: '/publications/',
    summary: 
      'This research examines how three parameters affect speech emotion recognition accuracy: temporal segmentation length (full sentences, 2-second windows, and 1-second windows), acoustic feature set (41 features spanning prosody, MFCCs, and voice quality), and model complexity (four classical machine learning models and four neural networks).\n\nThe aim is to determine how each of these choices affects classification of speech from unseen speakers, and why. The same sentence can convey entirely different meanings depending on the emotion behind it, yet there is limited consensus on which acoustic features reliably correspond to specific emotions.\n\nAlthough I independently authored this work, I am very grateful to Mount Sinai and the Schiller Lab for their support and guidance, especially Professor Daniela Schiller and Dr. Ella Podvalny.',
  },
  {
    id: 'mobility',
    field: 'bio',
    name: 'Mobility platform',
    block: 'mobility-platform',
    href: '/projects/mobility-platform/',
    summary: 
      'This project examines whether a mobility platform for uneven terrain can be steered using motor imagery, the imagined movement of the left or right hand, recorded through electroencephalography (EEG). The work combines a scaled six-legged prototype based on the strider linkage with a machine learning pipeline that classifies pre-recorded EEG signals into left and right commands. The design was tested against four criteria: classification time, classification accuracy, turning speed, and obstacle clearance.\n\nCompletely paralyzed or locked-in patients have no way to independently control a mobility device such as a wheelchair, and many areas with uneven terrain are not wheelchair accessible. A platform that walks on legs and responds to imagined movement could address both problems, and could also reduce the fatigue associated with manual controls.',
  },
  {
    id: 'gait',
    field: 'bio',
    name: 'Gait ML',
    block: 'torque-ml',
    href: '/projects/torque-ml/',
    summary:
      'This project tests whether joint motion alone can indicate gait injury risk without force plate data. A baseline running trial was perturbed in OpenSim into 800 trials across four severity levels. A 1D CNN classified severity from kinematics plus ground reaction forces, and from kinematics alone. Mean held-out accuracy over 50 runs was 97.05% with forces and 96.6% without. This suggests that kinematics contains most of the same information, within the limits of data simulated from one trial.',
  },
  {
    id: 'car',
    field: 'aero',
    name: 'Single seater',
    block: 'cad-car',
    href: '/experience/#car',
    summary:
      'A long-term, self-directed project to design parts of an F1-style single seater, focusing on aerodynamic performance. I am building a parametric CAD environment to study vehicle layout, aerodynamics, interfaces and performance tradeoffs. Current work includes chassis-to-aero mounting concepts that account for load paths and subsystem interfaces. CFD and simplified physics models, including aello, are used to study aerodynamic sensitivity and guide early design decisions.',
  },
  {
    id: 'jain',
    field: 'aero',
    name: 'Two-phase flow research @ Jain Lab, Georgia Tech',
    block: 'gt-research',
    href: '/projects/gt-research/',
    summary:
      'This research explores whether a neural network can learn the transport of the interface between two fluids, a step that a physics solver normally computes numerically. The test case is a droplet in a vortical flow that deforms into a thin spiral and breaks into small droplets. Of four architectures compared, the two with skip connections reproduced the droplets, including small fragments. The best model type was then coupled into a C++ two-phase flow solver to evaluate stability over repeated steps.',
  },
  {
    id: 'aello',
    field: 'aero',
    name: 'aello',
    start: '2026-12',
    href: DESIGN_LOGS.aello,
    summary: 
      'aello is a local, Python based aerodynamic simulator I am creating, soon to be open-source. It is mostly 2D, able to process slices of geometry and return forces, pressures, flow fields, and comparisons. It solves potential flow with a panel method, for one or several elements, in free air or over moving ground. A boundary-layer method now predicts transition, separation and profile drag. Lift still comes from the inviscid solution. Click “See more” to check out the running build blog!',
  },
];
