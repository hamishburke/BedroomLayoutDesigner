export const SITE = {
  origin: 'https://bedroomlayout.app',
  name: 'Bedroom Layout Planner',
  alternateName: 'Bedroom Layout Designer',
  summary:
    'Bedroom Layout Planner is a free, open-source tool for drawing a bedroom to scale in your browser. Enter the room’s dimensions, add furniture, doors and windows at their real sizes, and export the plan as a PDF.',
  repository: 'https://github.com/hamishburke/BedroomLayoutDesigner',
  creator: { name: 'Hamish Burke', url: 'https://hamishburke.com/' },
  image: '/og.png',
  imageAlt: 'A floor plan drawn to scale in Bedroom Layout Planner: a 360 x 320 cm room with a bed, desk, door and window.',
} as const;

export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

export const HOME_META: PageMeta = {
  path: '/',
  title: 'Bedroom Layout Planner: Free, To Scale, No Sign-Up',
  description:
    'Draw your bedroom to scale and see what fits. Enter exact dimensions in metric or feet and inches, place furniture, doors and windows, and export a PDF. Free, no account.',
};

export const PLANNER_META: PageMeta = {
  path: '/app',
  title: 'Open the Planner | Bedroom Layout Planner',
  description:
    'Set your room’s width and length, add a bed, wardrobe, desk, doors and windows at their real sizes, and export the floor plan as a PDF. Saves in your browser.',
};

export const absoluteUrl = (path: string): string => new URL(path, SITE.origin).toString();
