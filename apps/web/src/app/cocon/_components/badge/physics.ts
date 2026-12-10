/**
 * A badge on a strap, simulated with position-based (Verlet) dynamics.
 *
 * The strap is a chain of points joined by rope constraints (they stop it
 * stretching but let it go slack). Its first point is pinned; its last point
 * is the clip, held at a fixed distance from the card's centre, which is one
 * more, heavier point. The card's up axis runs from its centre to the clip,
 * so it swings and leans like a rigid body hung from the clip. Its turn about
 * that axis is a separate angle, pulled back by the strap's torsion (an
 * angular spring) and damped. Everything advances in fixed substeps.
 *
 * Framework-free and allocation-free per step, so it can run in a render loop
 * and in tests alike.
 */

export type Vec3 = [number, number, number];

export interface BadgeOptions {
  /** Where the strap is pinned, above the visible area. */
  anchor: Vec3;
  segments: number;
  segmentLength: number;
  /** From the clip to the card's centre. */
  hang: number;
  /** Downward acceleration, in world units per second squared. */
  gravity: number;
  /** Where the card's centre starts; it falls from there. */
  start: Vec3;
}

export interface CardBasis {
  x: Vec3;
  y: Vec3;
  z: Vec3;
}

/** Substep length: 120 Hz keeps the chain stiff with few iterations. */
export const STEP = 1 / 120;
/** Constraint passes per substep. */
const ITERATIONS = 12;
/** Fraction of velocity lost per second, to air and to the strap's friction. */
const LINEAR_DRAG = 1.1;
/** Inverse masses. The clip carries part of the card, so it is heavier than the strap. */
const STRAP_INV_MASS = 1;
const CLIP_INV_MASS = 0.5;
const CARD_INV_MASS = 0.2;
/** The strap's torsion, as angular acceleration per radian of twist. */
const TWIST_STIFFNESS = 6;
/** Damping of the twist, per second. */
const TWIST_DAMPING = 0.9;
/** Twist speed (rad/s) a held card picks up per unit/s of sideways motion. */
const SPIN_PER_SPEED = 4;
/** How fast a held card's twist speed follows its sideways motion, per second. */
const SPIN_RESPONSE = 10;
/** Share of a gust's push the strap takes; the card, with more area, takes it all. */
const STRAP_WIND = 0.4;
/** Twist speed a gust adds per unit of its sideways push, per second. */
const TWIST_FROM_WIND = 0.35;
/** Fastest throw, in world units per second. */
const MAX_THROW = 18;
/** Below this energy for SLEEP_AFTER seconds the badge counts as settled. */
const SLEEP_ENERGY = 2e-3;
const SLEEP_AFTER = 0.5;
/** Longest frame time simulated; longer gaps (a background tab) are dropped. */
const MAX_FRAME = 1 / 20;

export class Badge {
  /** The strap's points, from the pinned anchor down to the clip. */
  readonly strap: Vec3[];
  /** The strap's pinned first point; move it to re-hang the badge. */
  readonly anchor: Vec3;
  /** The strap's last point, where the card hangs. */
  readonly clip: Vec3;
  readonly card: Vec3;
  /** The card's turn about its up axis, in radians; 0 faces the viewer. */
  twist = 0;
  twistVelocity = 0;
  asleep = false;

  /** The strap's free points, each with its position one substep ago. */
  private readonly moving: { p: Vec3; previous: Vec3 }[] = [];
  private readonly links: {
    a: Vec3;
    b: Vec3;
    invA: number;
    invB: number;
  }[] = [];
  private readonly cardPrevious: Vec3;
  private readonly options: BadgeOptions;
  private held: { offset: Vec3; target: Vec3; lastX: number } | null = null;
  private pending = 0;
  private readonly gustForce: Vec3 = [0, 0, 0];
  private gustLength = 0;
  private gustTime = 0;
  private quiet = 0;
  private readonly basisScratch: CardBasis = {
    x: [1, 0, 0],
    y: [0, 1, 0],
    z: [0, 0, 1],
  };

  constructor(options: BadgeOptions) {
    this.options = options;
    const { anchor, segments, start, hang } = options;
    const end: Vec3 = [start[0], start[1] + hang, start[2]];
    this.strap = [];
    let above: Vec3 | null = null;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const p: Vec3 = [
        anchor[0] + (end[0] - anchor[0]) * t,
        anchor[1] + (end[1] - anchor[1]) * t,
        anchor[2] + (end[2] - anchor[2]) * t,
      ];
      this.strap.push(p);
      if (above) {
        this.moving.push({ p, previous: [p[0], p[1], p[2]] });
        this.links.push({
          a: above,
          b: p,
          invA: i === 1 ? 0 : STRAP_INV_MASS,
          invB: i === segments ? CLIP_INV_MASS : STRAP_INV_MASS,
        });
      }
      above = p;
    }
    this.anchor = this.strap[0] ?? end;
    this.clip = above ?? end;
    this.card = [start[0], start[1], start[2]];
    this.cardPrevious = [start[0], start[1], start[2]];
  }

  get dragging() {
    return this.held !== null;
  }

  /**
   * The card's axes in world space: y from its centre to the clip, z out of
   * its front. The returned object is reused between calls.
   */
  basis(): CardBasis {
    const { x, y, z } = this.basisScratch;
    const clip = this.clip;
    set(
      y,
      clip[0] - this.card[0],
      clip[1] - this.card[1],
      clip[2] - this.card[2],
    );
    normalize(y, [0, 1, 0]);
    // The untwisted card keeps its x axis as level as its tilt allows.
    const d = y[0];
    set(x, 1 - d * y[0], -d * y[1], -d * y[2]);
    normalize(x, [0, 0, 1]);
    cross(z, x, y);
    const c = Math.cos(this.twist);
    const s = Math.sin(this.twist);
    const [x0, x1, x2] = x;
    const [z0, z1, z2] = z;
    set(x, x0 * c - z0 * s, x1 * c - z1 * s, x2 * c - z2 * s);
    set(z, x0 * s + z0 * c, x1 * s + z1 * c, x2 * s + z2 * c);
    return this.basisScratch;
  }

  /** Holds the card at `point`, a world position on it, which then follows `drag`. */
  grab(point: Vec3) {
    const { x, y, z } = this.basis();
    const rel: Vec3 = [
      point[0] - this.card[0],
      point[1] - this.card[1],
      point[2] - this.card[2],
    ];
    this.held = {
      offset: [dot(rel, x), dot(rel, y), dot(rel, z)],
      target: [point[0], point[1], point[2]],
      lastX: point[0],
    };
    this.wake();
  }

  /** Moves the held point towards `target`. */
  drag(target: Vec3) {
    if (!this.held) return;
    set(this.held.target, target[0], target[1], target[2]);
    this.wake();
  }

  /** Lets go, throwing the card at `velocity` (world units per second). */
  release(velocity: Vec3) {
    if (!this.held) return;
    this.held = null;
    const speed = Math.hypot(velocity[0], velocity[1], velocity[2]);
    const scale = speed > MAX_THROW ? MAX_THROW / speed : 1;
    copy(this.cardPrevious, this.card);
    addScaled(this.cardPrevious, velocity, -scale * STEP);
    this.wake();
  }

  /**
   * Blows on the badge for `seconds`: `force` is the peak acceleration, eased
   * in and out so the gust starts and ends softly.
   */
  gust(force: Vec3, seconds: number) {
    set(this.gustForce, force[0], force[1], force[2]);
    this.gustLength = seconds;
    this.gustTime = 0;
    this.wake();
  }

  get gusting() {
    return this.gustLength > 0;
  }

  wake() {
    this.asleep = false;
    this.quiet = 0;
  }

  /** Advances by a frame's elapsed time, in fixed substeps. */
  advance(elapsed: number) {
    if (this.asleep) return;
    this.pending += Math.min(elapsed, MAX_FRAME);
    while (this.pending >= STEP) {
      this.step();
      this.pending -= STEP;
    }
  }

  /** Kinetic energy plus the energy stored in the twist, per unit mass. */
  energy() {
    let sum = 0;
    for (const { p, previous } of this.moving) {
      sum += distanceSquared(p, previous);
    }
    sum += distanceSquared(this.card, this.cardPrevious);
    return (
      sum / (STEP * STEP) +
      this.twistVelocity ** 2 +
      TWIST_STIFFNESS * this.twist ** 2
    );
  }

  /** Pushes the strap by this substep's share of the gust; returns the card's scale. */
  private blow(h: number) {
    if (this.gustLength <= 0) return 0;
    const envelope = Math.sin((Math.PI * this.gustTime) / this.gustLength) ** 2;
    this.gustTime += h;
    if (this.gustTime >= this.gustLength) this.gustLength = 0;
    const scale = envelope * h * h;
    for (const { p } of this.moving) {
      addScaled(p, this.gustForce, scale * STRAP_WIND);
    }
    this.twistVelocity += this.gustForce[0] * envelope * TWIST_FROM_WIND * h;
    return scale;
  }

  private step() {
    const { gravity, segmentLength, hang } = this.options;
    const h = STEP;
    const keep = 1 - LINEAR_DRAG * h;
    const fall = gravity * h * h;

    for (const { p, previous } of this.moving) {
      integrate(p, previous, keep, fall);
    }
    const wind = this.blow(h);

    const held = this.held;
    if (held) {
      const { x, y, z } = this.basis();
      const [ox, oy, oz] = held.offset;
      copy(this.cardPrevious, this.card);
      copy(this.card, held.target);
      addScaled(this.card, x, -ox);
      addScaled(this.card, y, -oy);
      addScaled(this.card, z, -oz);
      const drive = ((held.target[0] - held.lastX) / h) * SPIN_PER_SPEED;
      this.twistVelocity += (drive - this.twistVelocity) * SPIN_RESPONSE * h;
      held.lastX = held.target[0];
    } else {
      integrate(this.card, this.cardPrevious, keep, fall);
      addScaled(this.card, this.gustForce, wind);
    }

    const cardInv = held ? 0 : CARD_INV_MASS;
    for (let k = 0; k < ITERATIONS; k++) {
      for (const { a, b, invA, invB } of this.links) {
        solve(a, b, invA, invB, segmentLength, true);
      }
      solve(this.clip, this.card, CLIP_INV_MASS, cardInv, hang, false);
    }

    const accel =
      -TWIST_STIFFNESS * this.twist - TWIST_DAMPING * this.twistVelocity;
    this.twistVelocity += accel * h;
    this.twist += this.twistVelocity * h;

    if (!held && !this.gusting && this.energy() < SLEEP_ENERGY) {
      this.quiet += h;
      if (this.quiet >= SLEEP_AFTER) {
        this.asleep = true;
        this.pending = 0;
      }
    } else {
      this.quiet = 0;
    }
  }
}

function integrate(p: Vec3, prev: Vec3, keep: number, fall: number) {
  const vx = (p[0] - prev[0]) * keep;
  const vy = (p[1] - prev[1]) * keep;
  const vz = (p[2] - prev[2]) * keep;
  set(prev, p[0], p[1], p[2]);
  p[0] += vx;
  p[1] += vy - fall;
  p[2] += vz;
}

/** Moves `a` and `b` towards `length` apart; a rope only pulls, never pushes. */
function solve(
  a: Vec3,
  b: Vec3,
  invA: number,
  invB: number,
  length: number,
  rope: boolean,
) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dz = b[2] - a[2];
  const dist = Math.hypot(dx, dy, dz);
  const total = invA + invB;
  if (dist < 1e-9 || total === 0 || (rope && dist <= length)) return;
  const k = (dist - length) / (dist * total);
  a[0] += dx * k * invA;
  a[1] += dy * k * invA;
  a[2] += dz * k * invA;
  b[0] -= dx * k * invB;
  b[1] -= dy * k * invB;
  b[2] -= dz * k * invB;
}

function copy(out: Vec3, v: Vec3) {
  set(out, v[0], v[1], v[2]);
}

function addScaled(out: Vec3, v: Vec3, scale: number) {
  set(out, out[0] + v[0] * scale, out[1] + v[1] * scale, out[2] + v[2] * scale);
}

function set(v: Vec3, x: number, y: number, z: number) {
  v[0] = x;
  v[1] = y;
  v[2] = z;
}

function normalize(v: Vec3, fallback: Vec3) {
  const len = Math.hypot(v[0], v[1], v[2]);
  if (len < 1e-6) set(v, fallback[0], fallback[1], fallback[2]);
  else set(v, v[0] / len, v[1] / len, v[2] / len);
}

function cross(out: Vec3, a: Vec3, b: Vec3) {
  set(
    out,
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  );
}

function dot(a: Vec3, b: Vec3) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function distanceSquared(a: Vec3, b: Vec3) {
  return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
}
