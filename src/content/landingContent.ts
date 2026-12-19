export interface Fact {
  term: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Text may contain [label](href) links. See RichText. */
export const LANDING_INTRO_BULLETS: readonly string[] = [
  'Enter exact room dimensions in metric or imperial units.',
  'Drag furniture, doors, and windows to test practical fit.',
  'Export printable PDFs to share layout decisions.',
];

export const LANDING_STEPS: readonly string[] = [
  'Measure the room and enter its width and length.',
  'Add the doors and windows where they sit on each wall.',
  'Add the bed and other furniture, then type in each piece’s real width and length.',
  'Drag and rotate pieces, and measure the gaps between them.',
  'Export the plan as a PDF, or copy a link to send it to someone.',
];

export const LANDING_FACTS: readonly Fact[] = [
  { term: 'Price', detail: 'Free, with no account.' },
  { term: 'Runs on', detail: 'Any modern desktop or mobile browser. It also works offline once the browser has saved a copy, usually by the second visit.' },
  { term: 'Units', detail: 'mm, cm, m, inches and feet.' },
  { term: 'Room size', detail: 'Rectangular rooms from 1.8 m to 50 m a side, and several rooms in one plan.' },
  {
    term: 'Furniture',
    detail: 'Six bed sizes, wardrobe, desk, couch and bedside table, plus custom rectangles at any size you type.',
  },
  { term: 'Doors and windows', detail: 'Snap to the walls. Doors have a hinge side and a swing direction.' },
  { term: 'Export', detail: 'PDF for one room or all of them, or a JSON file you can load again later.' },
  { term: 'Storage', detail: 'Plans are saved in your own browser. A share link carries the plan inside the link itself.' },
  { term: 'Source code', detail: 'MIT licensed, on [GitHub](https://github.com/hamishburke/BedroomLayoutDesigner).' },
];

export const LANDING_FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'Is Bedroom Layout Planner free?',
    answer: 'Yes. Every feature is free, including PDF export, and there is no account to create.',
  },
  {
    question: 'How do I check if a bed will fit in my room?',
    answer:
      'Enter the room’s width and length, add a bed, and type in its exact size. Then measure the gap on each side: about 60 cm (2 ft) is enough to walk past. The [bed size tables](/bed-sizes) list the floor space each size needs.',
  },
  {
    question: 'Can it draw L-shaped rooms or 3D views?',
    answer:
      'No. Rooms are rectangles and the plan is a flat view from above. For an alcove or a chimney breast, draw the full rectangle and add a custom object where the wall sticks out.',
  },
  {
    question: 'Where are my plans stored?',
    answer:
      'In your browser, on the device you used. Clearing your browser data deletes them, so export a JSON file if you want a backup or need to move a plan to another device.',
  },
  {
    question: 'Can I share a plan with someone?',
    answer:
      'Yes. Copy a share link and they can open the plan without an account, or send them the PDF. Very large plans can be too big for a link, so use the JSON file for those.',
  },
  {
    question: 'Does it work for rooms other than bedrooms?',
    answer: 'Yes, for any rectangular room. The furniture presets are for bedrooms, so add other pieces as custom objects.',
  },
  {
    question: 'How do I report a bug or ask for a feature?',
    answer: 'Open an issue on [GitHub](https://github.com/hamishburke/BedroomLayoutDesigner/issues).',
  },
];
