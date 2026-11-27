/** The accents the site offers, in picker order; the first is the default. */
export const ACCENTS = ['violet', 'blue', 'rose', 'green'] as const;
export type Accent = (typeof ACCENTS)[number];
