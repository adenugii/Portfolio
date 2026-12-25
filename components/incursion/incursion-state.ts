export interface IncursionLiveState {
  /** 0 -> 1 progress through the Hero Incursion sequence */
  incursion: number;
  /** 0 = White world (black ink/smoke/stars), 1 = Black world (white smoke/stars) */
  invert: number;
  /** 0 -> 1 expanding shockwave ring right after impact */
  shockwave: number;
  /** Current scroll velocity for galaxy star warp */
  velocity: number;
  /** 0 -> 1 visibility of the two colliding 3D monochrome planets */
  planetsStrength: number;
  /** 0 -> 1 visibility of the fused cursor-reactive Monochrome Orb */
  orbStrength: number;
  /** Counter incremented to trigger a center fluid explosion burst + orb echo */
  burstNonce: number;
}

export function createInitialIncursionState(): IncursionLiveState {
  return {
    incursion: 0,
    invert: 0,
    shockwave: 0,
    velocity: 0,
    planetsStrength: 1,
    orbStrength: 0,
    burstNonce: 0,
  };
}
