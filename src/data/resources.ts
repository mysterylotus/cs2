// Public details only: this file ships to every visitor's browser.
// The text of locked resources lives in worker/locked.ts, which never leaves the server.
export type ResourceSection = { heading: string; items: string[] };
export type Resource = { slug: string; title: string; promise: string; count: string; locked: boolean; sections?: ResourceSection[] };

// Add the full profile addresses to show the optional follow buttons.
export const follow: { linkedin?: string; x?: string } = {};

export const resources: Resource[] = [
  {
    slug: 'location-checklist', title: 'Location scout checklist', promise: 'What to check before you say yes to a location.', count: '12 checks', locked: false,
    sections: [
      { heading: 'Access', items: ['Parking and unloading space for crew and kit', 'Step-free route, lift size and door widths', 'Opening hours, key holder and out-of-hours contact', 'Nearest toilets, green room and changing space'] },
      { heading: 'Picture and sound', items: ['Direction of daylight at the planned shooting time', 'Traffic, flight paths, building work and plant noise', 'Ceiling height and room to move the camera back', 'Logos, artwork or screens that need covering or clearing'] },
      { heading: 'Permission and safety', items: ['Written permission from the owner, with dates and fee', 'Insurance cover the location asks to see', 'Power supply: sockets, load limit and who can reset it', 'Fire exits, first aid point and nearest A&E'] },
    ],
  },
  { slug: 'call-sheet', title: 'Call sheet template', promise: 'Everything the crew needs to know the night before.', count: '16 fields', locked: true },
  { slug: 'shot-list', title: 'Shot list template', promise: 'Plan the day shot by shot, and know what to drop.', count: '12 prompts', locked: true },
  { slug: 'talent-brief', title: 'Talent booking brief', promise: 'Send one clear message and get a faster answer.', count: '14 questions', locked: true },
];
