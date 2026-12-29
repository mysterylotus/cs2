// The sums behind the meditation tools, kept apart from the page so they can be tested.

export const BREATH = [
  { label: 'Breathe in', seconds: 4 },
  { label: 'Hold', seconds: 2 },
  { label: 'Breathe out', seconds: 6 },
] as const;

const CYCLE_MS = BREATH.reduce((sum, phase) => sum + phase.seconds, 0) * 1000;

export function breathAt(elapsedMs: number) {
  let left = Math.max(0, elapsedMs) % CYCLE_MS;
  for (const phase of BREATH) {
    const length = phase.seconds * 1000;
    if (left < length) return { ...phase, count: Math.ceil((length - left) / 1000) };
    left -= length;
  }
  return { ...BREATH[0], count: BREATH[0].seconds };
}

// Counting down to a fixed end time keeps the timer right when a phone slows a background tab.
export const secondsLeft = (endsAt: number, now: number) => Math.max(0, Math.ceil((endsAt - now) / 1000));

export const formatClock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
