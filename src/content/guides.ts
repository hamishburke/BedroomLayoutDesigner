import type { PageMeta } from './site';

/** Text in any block may contain [label](href) links. See RichText. */
export type Block =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered?: boolean; items: readonly string[] }
  | { type: 'table'; caption: string; head: readonly string[]; rows: readonly (readonly string[])[] };

export interface Guide extends PageMeta {
  heading: string;
  /** Answers the page's question in the first sentence or two. */
  intro: string;
  published: string;
  updated: string;
  blocks: readonly Block[];
}

const CM_PER_INCH = 2.54;
const WALKWAY_CM = 60;

const inches = (cm: number): string => String(Math.round(cm / CM_PER_INCH));
const metres = (cm: number): string => (cm / 100).toFixed(2);

type Size = readonly [name: string, widthCm: number, lengthCm: number];

/** Bed against one wall by its head, with a walkway on both sides and at the foot. */
const floorSpace = (widthCm: number, lengthCm: number): string =>
  `${metres(widthCm + WALKWAY_CM * 2)} x ${metres(lengthCm + WALKWAY_CM)} m`;

const SIZE_HEAD = ['Size', 'Mattress (cm)', 'Mattress (in)', 'Floor space with 60 cm walkways'];

const sizeRows = (sizes: readonly Size[]) =>
  sizes.map(([name, width, length]) => [
    name,
    `${width} x ${length}`,
    `${inches(width)} x ${inches(length)}`,
    floorSpace(width, length),
  ]);

const NZ_SIZES: readonly Size[] = [
  ['Single', 92, 188],
  ['Long single', 92, 203],
  ['King single', 107, 203],
  ['Double', 138, 188],
  ['Queen', 153, 203],
  ['King (New Zealand)', 167, 203],
  ['Super king (New Zealand), King (Australia)', 183, 203],
  ['California king (New Zealand)', 203, 203],
];

const UK_SIZES: readonly Size[] = [
  ['Small single', 75, 190],
  ['Single', 90, 190],
  ['Small double', 120, 190],
  ['Double', 135, 190],
  ['King', 150, 200],
  ['Super king', 180, 200],
];

const US_SIZES_IN: readonly Size[] = [
  ['Twin', 38, 75],
  ['Twin XL', 38, 80],
  ['Full', 54, 75],
  ['Queen', 60, 80],
  ['King', 76, 80],
  ['California king', 72, 84],
];

const usRows = US_SIZES_IN.map(([name, width, length]) => {
  const widthCm = width * CM_PER_INCH;
  const lengthCm = length * CM_PER_INCH;
  return [
    name,
    `${Math.round(widthCm)} x ${Math.round(lengthCm)}`,
    `${width} x ${length}`,
    floorSpace(widthCm, lengthCm),
  ];
});

export const GUIDES: readonly Guide[] = [
  {
    path: '/bed-sizes',
    title: 'Bed Sizes in cm and Inches: NZ, Australia, UK and US',
    description:
      'Mattress dimensions for New Zealand, Australia, the UK and the US in centimetres and inches, with the floor space each bed needs to walk around it.',
    heading: 'Bed sizes, and the room each one needs',
    intro:
      'A queen mattress is 153 x 203 cm in New Zealand and Australia, and 60 x 80 inches in the US. The UK has no queen; its king is 150 x 200 cm. With a 60 cm walkway on both sides and at the foot, a queen needs about 2.7 x 2.6 m of clear floor.',
    published: '2026-12-15',
    updated: '2026-12-15',
    blocks: [
      { type: 'heading', text: 'New Zealand and Australia' },
      {
        type: 'paragraph',
        text: 'The two countries share sizes up to queen. After that the names split: a New Zealand super king is the size Australia calls a king.',
      },
      { type: 'table', caption: 'Mattress sizes in New Zealand and Australia', head: SIZE_HEAD, rows: sizeRows(NZ_SIZES) },
      { type: 'heading', text: 'United Kingdom' },
      { type: 'table', caption: 'Mattress sizes in the United Kingdom', head: SIZE_HEAD, rows: sizeRows(UK_SIZES) },
      { type: 'heading', text: 'United States' },
      { type: 'table', caption: 'Mattress sizes in the United States', head: SIZE_HEAD, rows: usRows },
      { type: 'heading', text: 'Before you buy' },
      {
        type: 'list',
        items: [
          'These are mattress sizes. The frame and headboard add to them, so use the size of the whole bed when you plan the room.',
          'Brands differ by a centimetre or two. Check the listing for the one you want.',
          'The floor space column covers the bed and walkways only. Wardrobes, drawers and doors need [room of their own](/measure-a-bedroom).',
          'If the bed goes in a corner, take 60 cm off the width.',
        ],
      },
      {
        type: 'paragraph',
        text: 'To try a size in your own room, add a bed in the [planner](/app) and type in its exact width and length. The presets are approximate.',
      },
    ],
  },
  {
    path: '/measure-a-bedroom',
    title: 'How to Measure a Bedroom for Furniture',
    description:
      'What to measure in a bedroom before buying furniture, how much space to leave around beds, wardrobes and doors, and a worked example for a 3.0 x 3.2 m room.',
    heading: 'How to measure a bedroom for furniture',
    intro:
      'Measure each wall at floor level, then every door, window and anything that sticks out. Leave about 60 cm to walk past furniture and about 90 cm in front of wardrobes and drawers.',
    published: '2026-12-15',
    updated: '2026-12-15',
    blocks: [
      { type: 'heading', text: 'What to measure' },
      {
        type: 'list',
        ordered: true,
        items: [
          'The length of each wall at floor level, between the skirting boards. Opposite walls are often slightly different, so plan with the shorter one.',
          'Each door: its width, its distance from the nearest corner, which side the hinges are on, and whether it opens into the room.',
          'Each window: its width, its distance from the corner, and the height of the sill if furniture will go under it.',
          'Anything fixed, such as heaters, power points, built-in wardrobes and chimney breasts.',
          'The way in. Measure the narrowest doorway, hall and stair the furniture has to pass through.',
        ],
      },
      { type: 'heading', text: 'How much space to leave' },
      {
        type: 'table',
        caption: 'Common rules of thumb for bedroom clearances',
        head: ['Where', 'Space to leave', 'Why'],
        rows: [
          ['Beside and at the foot of the bed', '60 cm (2 ft)', 'Enough for one person to walk past and make the bed'],
          ['In front of a hinged wardrobe or drawers', '90 cm (3 ft)', 'Room to open them and stand in front'],
          ['In front of a sliding wardrobe', '60 cm (2 ft)', 'The doors take no floor space'],
          ['Inside the bedroom door', 'The width of the door', 'It has to swing without hitting anything'],
        ],
      },
      {
        type: 'paragraph',
        text: 'These are planning figures, not building rules. If someone uses a wheelchair or walker, they will need more.',
      },
      { type: 'heading', text: 'Example: a queen bed in a 3.0 x 3.2 m room' },
      {
        type: 'paragraph',
        text: 'A [queen mattress](/bed-sizes) in New Zealand or Australia is 153 x 203 cm. Centred with its head on the 3.0 m wall, it leaves 73 cm on each side and 117 cm at the foot, so the bed fits comfortably.',
      },
      {
        type: 'paragraph',
        text: 'Add a 60 cm deep wardrobe on the wall at the foot and the gap drops to 57 cm. That is tight to walk through and too small for hinged doors. Sliding doors would work, or push the bed into a corner, which leaves 147 cm down one side: enough for the wardrobe and 87 cm in front of it.',
      },
      {
        type: 'paragraph',
        text: 'You can draw the same room in the [planner](/app) and use the ruler to check each gap.',
      },
    ],
  },
  {
    path: '/feng-shui-bedroom-layout',
    title: 'Feng Shui Bedroom Layout: Where to Put the Bed',
    description:
      'Four feng shui guidelines for placing a bed, the distances Bedroom Layout Planner uses to check them, and what to do when a small room cannot meet them all.',
    heading: 'Feng shui bedroom layout: where to put the bed',
    intro:
      'Put the headboard against a solid wall, keep the foot of the bed from pointing at the door, avoid placing the bed under a window, and leave the space inside the door clear.',
    published: '2026-12-15',
    updated: '2026-12-15',
    blocks: [
      { type: 'heading', text: 'The four checks' },
      {
        type: 'paragraph',
        text: 'Bedroom Layout Planner checks these as you move furniture and shows a reminder in the toolbar when a layout misses one.',
      },
      {
        type: 'table',
        caption: 'Feng shui checks in Bedroom Layout Planner',
        head: ['Guideline', 'What the planner flags'],
        rows: [
          ['Headboard against a solid wall', 'The head of the bed is more than 28 cm from the nearest wall'],
          ['Foot of the bed not facing the door', 'The foot points to within 50 degrees of a door'],
          ['Bed not under a window', 'The bed is within 60 cm of a wall with a window and overlaps that window by 20 cm or more'],
          ['Clear space inside the door', 'Furniture is within 90 cm of the door, or up to 24 cm to either side of it'],
        ],
      },
      {
        type: 'paragraph',
        text: 'The distances are the planner’s own, chosen to turn each guideline into something it can measure. Feng shui traditions vary and do not set exact numbers.',
      },
      { type: 'heading', text: 'When the room will not allow all four' },
      {
        type: 'list',
        items: [
          'Keep the door clear first. It matters for getting in and out, whatever you think of feng shui.',
          'If the bed has to face the door, shift it sideways so the foot is not directly in line with the opening.',
          'If the only place is under a window, a solid headboard gives the bed the backing a wall would.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Check the bed fits with [space to walk around it](/bed-sizes) before you settle on a position, then try it in the [planner](/app).',
      },
    ],
  },
];
