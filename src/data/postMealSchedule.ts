import type { StepDef } from '../lib/types'

/**
 * Post-Meal mode — a short movement block done after eating. A 30-minute
 * walk followed by four 1-minute bodyweight holds/strength moves (Wall Sit and
 * Toe Rise are 2/1 minutes respectively). Total duration: 2100s (35 minutes).
 */
export const POST_MEAL_STEPS: StepDef[] = [
  {
    id: 'postmeal-walking',
    category: 'warmUp',
    name: 'Walking',
    sets: 1,
    reps: 30,
    durationSec: 1800,
    cue: 'Brisk walk outdoors or on the spot; keep a relaxed steady pace and breathe naturally.',
  },
  {
    id: 'postmeal-wall-sit',
    category: 'core',
    name: 'Wall Sit',
    sets: 1,
    reps: 60,
    durationSec: 120,
    cue: 'Slide your back down a wall until thighs are parallel to the floor; hold the pose and breathe.',
  },
  {
    id: 'postmeal-toe-rise',
    category: 'core',
    name: 'Toe Rise',
    sets: 1,
    reps: 60,
    durationSec: 60,
    cue: 'Stand tall, rise up onto the balls of your feet, lower with control; repeat steadily.',
  },
  {
    id: 'postmeal-push-ups',
    category: 'core',
    name: 'Push Ups',
    sets: 1,
    reps: 60,
    durationSec: 60,
    cue: 'Plank to floor push-ups (knees allowed); lower chest and press back up with control.',
  },
  {
    id: 'postmeal-hammer-curls',
    category: 'core',
    name: 'Hammer Curls',
    sets: 1,
    reps: 60,
    durationSec: 60,
    cue: 'With palms facing each other, curl both arms up and lower slowly; control the descent.',
  },
]