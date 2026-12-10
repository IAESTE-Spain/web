/**
 * The badge's meshes: a plastic card with a punched slot, the metal ring and
 * crimp that hang it from the strap, and the strap itself as a ribbon of
 * quads rebuilt in place along a curve through the simulated points.
 */
import type { Material, Texture } from "three";
import {
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  DoubleSide,
  DynamicDrawUsage,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Path,
  Shape,
  TorusGeometry,
  Vector3,
} from "three";

import type { CardBasis, Vec3 } from "./physics";

/** The card, in world units: 5.4 × 8.6 cm scaled to 0.9 wide. */
export const CARD = { width: 0.9, height: 1.433, depth: 0.014, radius: 0.07 };
const SLOT = { width: 0.2, height: 0.05, y: CARD.height / 2 - 0.085 };
const RING = { radius: 0.055, tube: 0.009 };
/** The ring rests on the slot's upper edge, so the card hangs from it. */
const RING_Y = SLOT.y + SLOT.height / 2 + RING.radius - RING.tube;
const CRIMP = { width: 0.27, height: 0.07, depth: 0.03 };
const CRIMP_Y = RING_Y + RING.radius + CRIMP.height / 2 - 0.01;
/** From the card's centre to where the strap enters the crimp. */
export const HANG = CRIMP_Y + CRIMP.height * 0.3;
export const STRAP_WIDTH = 0.24;
/** One repeat of the strap's artwork along its length (its tile is 1:5). */
const STRAP_TILE = STRAP_WIDTH * 5;
const STRAP_SAMPLES = 48;

function roundedRect(
  path: Path,
  width: number,
  height: number,
  radius: number,
  cx = 0,
  cy = 0,
) {
  const x = cx - width / 2;
  const y = cy - height / 2;
  path.moveTo(x + radius, y);
  path.lineTo(x + width - radius, y);
  path.quadraticCurveTo(x + width, y, x + width, y + radius);
  path.lineTo(x + width, y + height - radius);
  path.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  path.lineTo(x + radius, y + height);
  path.quadraticCurveTo(x, y + height, x, y + height - radius);
  path.lineTo(x, y + radius);
  path.quadraticCurveTo(x, y, x + radius, y);
  return path;
}

/**
 * The card's body with its slot cut through. Its faces are split into three
 * material groups, back, front and edge, and each face's UVs span the card,
 * mirrored on the back so its artwork reads the right way round.
 */
function cardGeometry() {
  const { width, height, depth, radius } = CARD;
  const shape = roundedRect(new Shape(), width, height, radius) as Shape;
  shape.holes.push(
    roundedRect(
      new Path(),
      SLOT.width,
      SLOT.height,
      SLOT.height / 2,
      0,
      SLOT.y,
    ),
  );
  const geometry = new ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 3,
    curveSegments: 10,
  });
  geometry.translate(0, 0, -depth / 2);

  const position = geometry.getAttribute("position");
  const normal = geometry.getAttribute("normal");
  const uv = geometry.getAttribute("uv");
  const [lids, edge] = geometry.groups;
  if (!lids || !edge)
    throw new Error("ExtrudeGeometry has no lid and side groups");
  for (let i = lids.start; i < lids.start + lids.count; i++) {
    const u = (position.getX(i) + width / 2) / width;
    const v = (position.getY(i) + height / 2) / height;
    uv.setXY(i, normal.getZ(i) < 0 ? 1 - u : u, v);
  }
  // The lid group holds the back face's triangles, then the front's.
  const half = lids.count / 2;
  geometry.clearGroups();
  geometry.addGroup(lids.start, half, 0);
  geometry.addGroup(lids.start + half, half, 1);
  geometry.addGroup(edge.start, edge.count, 2);
  return geometry;
}

export interface BadgeTextures {
  front: Texture;
  back: Texture;
  strap: Texture;
}

/** The card, its ring and crimp, in the card's own frame (centre at origin). */
export function createCard(textures: BadgeTextures) {
  // A satin laminate: a soft sheen without a mirror-like glare over the print.
  const plastic = {
    roughness: 0.55,
    specularIntensity: 0.35,
    clearcoat: 0.35,
    clearcoatRoughness: 0.4,
  };
  const card = new Mesh(cardGeometry(), [
    new MeshPhysicalMaterial({ ...plastic, map: textures.back }),
    new MeshPhysicalMaterial({ ...plastic, map: textures.front }),
    new MeshPhysicalMaterial({ ...plastic, color: 0xf2f2ef }),
  ]);

  const metal = new MeshStandardMaterial({
    color: 0xd5d8dd,
    metalness: 1,
    roughness: 0.32,
  });
  const ring = new Mesh(
    new TorusGeometry(RING.radius, RING.tube, 10, 32),
    metal,
  );
  ring.position.y = RING_Y;
  // Turned partly towards the viewer, so it reads as a ring through the slot.
  ring.rotation.y = Math.PI / 2.6;

  const crimpShape = roundedRect(
    new Shape(),
    CRIMP.width,
    CRIMP.height,
    0.02,
  ) as Shape;
  const crimpGeometry = new ExtrudeGeometry(crimpShape, {
    depth: CRIMP.depth - 0.012,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 2,
    curveSegments: 6,
  });
  crimpGeometry.translate(0, 0, -(CRIMP.depth - 0.012) / 2);
  const crimp = new Mesh(crimpGeometry, metal);
  crimp.position.y = CRIMP_Y;

  const group = new Group();
  group.add(card, ring, crimp);
  const dispose = () => {
    for (const mesh of [card, ring, crimp]) mesh.geometry.dispose();
    for (const material of [...card.material, metal]) material.dispose();
  };
  return { group, card, dispose };
}

/** The strap: a flat ribbon through the strap's points, twisting with the card. */
export class Ribbon {
  readonly mesh: Mesh<BufferGeometry, Material>;
  private readonly curve: CatmullRomCurve3;
  private readonly position: BufferAttribute;
  private readonly normal: BufferAttribute;
  private readonly uv: BufferAttribute;
  private readonly point = new Vector3();
  private readonly tangent = new Vector3();
  private readonly side = new Vector3();
  private readonly turned = new Vector3();
  private readonly face = new Vector3();
  private readonly previous = new Vector3();

  constructor(points: number, texture: Texture) {
    this.curve = new CatmullRomCurve3(
      Array.from({ length: points }, () => new Vector3()),
      false,
      "centripetal",
    );
    const count = (STRAP_SAMPLES + 1) * 2;
    const geometry = new BufferGeometry();
    this.position = new BufferAttribute(new Float32Array(count * 3), 3);
    this.normal = new BufferAttribute(new Float32Array(count * 3), 3);
    this.uv = new BufferAttribute(new Float32Array(count * 2), 2);
    for (const attribute of [this.position, this.normal, this.uv]) {
      attribute.setUsage(DynamicDrawUsage);
    }
    geometry.setAttribute("position", this.position);
    geometry.setAttribute("normal", this.normal);
    geometry.setAttribute("uv", this.uv);
    const index: number[] = [];
    for (let i = 0; i < STRAP_SAMPLES; i++) {
      const a = i * 2;
      index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    geometry.setIndex(index);
    this.mesh = new Mesh(
      geometry,
      new MeshStandardMaterial({
        map: texture,
        roughness: 0.92,
        side: DoubleSide,
      }),
    );
    // Rebuilt every frame, so a bounding volume would always be stale.
    this.mesh.frustumCulled = false;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }

  /** Rebuilds the ribbon through `points`, turned by `twist` at its lower end. */
  update(points: readonly Vec3[], twist: number, card: CardBasis) {
    points.forEach((p, i) => this.curve.points[i]?.fromArray(p));
    const half = STRAP_WIDTH / 2;
    let length = 0;
    for (let i = 0; i <= STRAP_SAMPLES; i++) {
      const t = i / STRAP_SAMPLES;
      const { point, tangent, side, turned, face } = this;
      this.curve.getPoint(t, point);
      this.curve.getTangent(t, tangent);
      if (i > 0) length += point.distanceTo(this.previous);
      this.previous.copy(point);

      // Level across the strap, then turned about it as far as the card is.
      side.set(
        1 - tangent.x * tangent.x,
        -tangent.x * tangent.y,
        -tangent.x * tangent.z,
      );
      if (side.lengthSq() < 1e-8) side.fromArray(card.x);
      side.normalize();
      const angle = twist * t;
      turned.crossVectors(tangent, side);
      side
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(turned, -Math.sin(angle));
      face.crossVectors(tangent, side).normalize();

      const a = i * 2;
      this.position.setXYZ(
        a,
        point.x - side.x * half,
        point.y - side.y * half,
        point.z - side.z * half,
      );
      this.position.setXYZ(
        a + 1,
        point.x + side.x * half,
        point.y + side.y * half,
        point.z + side.z * half,
      );
      this.normal.setXYZ(a, face.x, face.y, face.z);
      this.normal.setXYZ(a + 1, face.x, face.y, face.z);
      const v = -length / STRAP_TILE;
      this.uv.setXY(a, 0, v);
      this.uv.setXY(a + 1, 1, v);
    }
    this.position.needsUpdate = true;
    this.normal.needsUpdate = true;
    this.uv.needsUpdate = true;
  }
}
