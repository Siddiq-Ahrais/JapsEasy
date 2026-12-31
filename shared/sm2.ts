export interface Sm2State {
  interval_d: number;
  ease: number;
  reps: number;
  lapses: number;
}

export interface Sm2Next extends Sm2State {
  due_at: number;
}

const DAY_MS = 86_400_000;
const TEN_MIN_MS = 600_000;

export function computeSm2(current: Sm2State, rating: 1 | 2 | 3 | 4, nowMs: number): Sm2Next {
  let { interval_d, ease, reps, lapses } = current;

  if (rating === 1) {
    // Again: reset streak, record lapse, re-show in 10 minutes
    reps = 0;
    lapses += 1;
    interval_d = 0;
    ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
    return { interval_d, ease, reps, lapses, due_at: nowMs + TEN_MIN_MS };
  }

  if (rating === 2) {
    // Hard: gentle step forward, slight ease penalty
    reps = Math.max(1, reps);
    interval_d = interval_d <= 1 ? 1 : Math.max(2, Math.round(interval_d * 1.2));
    ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
  } else if (rating === 3) {
    // Good: standard SM-2 progression (1d -> 6d -> interval * ease)
    reps += 1;
    if (reps === 1) interval_d = 1;
    else if (reps === 2) interval_d = 6;
    else interval_d = Math.min(180, Math.max(1, Math.round(interval_d * ease)));
  } else {
    // Easy (rating === 4): accelerated interval + ease bonus
    reps += 1;
    if (reps === 1) interval_d = 4;
    else if (reps === 2) interval_d = 10;
    else interval_d = Math.min(365, Math.max(2, Math.round(interval_d * ease * 1.3)));
    ease = Math.min(3.5, Number((ease + 0.15).toFixed(2)));
  }

  return { interval_d, ease, reps, lapses, due_at: nowMs + interval_d * DAY_MS };
}
