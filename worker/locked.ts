import type { ResourceSection } from '../src/data/resources.ts';

// Sent only to people who have opened an unlock link. Never import this file from src/.
export const locked: Record<string, ResourceSection[]> = {
  'call-sheet': [
    { heading: 'The day', items: ['Production title, shoot date and day number', 'General call time and estimated wrap', 'Weather, sunrise and sunset', 'Location address with a map link'] },
    { heading: 'People', items: ['Producer and first AD, with phone numbers', 'Crew list: name, role and call time', 'Cast list: arrival, make-up and on-set times', 'Client or agency contacts attending'] },
    { heading: 'Plan', items: ['Scene or shot order with timings', 'Meal breaks and dietary needs', 'Kit, props and wardrobe to arrive, and who brings them', 'Travel, parking and unit moves'] },
    { heading: 'Safety', items: ['Nearest A&E with address and phone number', 'First aider on set', 'Main risks for the day and how they are managed', 'Who to call if you are late or unwell'] },
  ],
  'shot-list': [
    { heading: 'For each shot', items: ['Shot number and scene', 'What we see, in one sentence', 'Size: wide, medium, close or detail', 'Angle and camera movement', 'Lens or focal length', 'Sound: sync, wild track or mute'] },
    { heading: 'For the schedule', items: ['Who and what must be on set', 'Set-up time and shooting time', 'Light needed: daylight, practical or rigged', 'Priority: must have, should have or nice to have'] },
    { heading: 'Before you lock it', items: ['Group shots by set-up, not story order', 'Mark the first three shots you would drop'] },
  ],
  'talent-brief': [
    { heading: 'The job', items: ['Brand or production, and what is being made', 'Shoot dates, fittings and rehearsal days', 'Location and expected hours', 'Who is booking and who signs it off'] },
    { heading: 'The person', items: ['Role and what they will do on the day', 'Skills that are essential, and those that help', 'Playing age range, where it matters to the role', 'Anything sensitive: stunts, intimacy, animals or smoke', 'Access needs you can support'] },
    { heading: 'The deal', items: ['Day rate or budget range', 'Usage: where, how long and in which countries', 'Exclusivity, if any', 'Travel, accommodation and meals', 'Date you need an answer by'] },
  ],
};
