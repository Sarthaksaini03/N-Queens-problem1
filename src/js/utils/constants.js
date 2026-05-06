// Known solution counts for N = 1..9
export const QUEEN_COUNTS = {
  1: 1, 2: 0, 3: 0, 4: 2,
  5: 10, 6: 4, 7: 40, 8: 92, 9: 352
};

export const SPEED_MAP = {
  slow: 500,
  normal: 150,
  fast: 30
};

export const DEFAULT_N = 4;

export const STEP_TYPES = {
  PLACE: 'place',
  REMOVE: 'remove',
  CONFLICT: 'conflict',
  SOLUTION: 'solution',
  DONE: 'done'
};
