/**
 * Mounts the badge into a container: renderer, lighting, meshes, pointer
 * handling and a render loop that only runs while something moves. The
 * canvas fills the container and ignores the pointer, so a swinging card is
 * never cut off; only `hitArea` takes pointer events, and the strap hangs
 * inside it. Returns a function that stops everything and frees the GPU
 * resources.
 */
import type { Texture } from "three";
import {
  DirectionalLight,
  Matrix4,
  NeutralToneMapping,
  PerspectiveCamera,
  Plane,
  PMREMGenerator,
  Raycaster,
  RepeatWrapping,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import type { Vec3 } from "./physics";
import { CARD, createCard, HANG, Ribbon } from "./meshes";
import { Badge } from "./physics";

const ART = "/images/cocon-badge";
/** Height of the visible frame at the card's depth, in world units. */
const FRAME_HEIGHT = 3;
const FOV = 20;
const CAMERA_Z = FRAME_HEIGHT / 2 / Math.tan(((FOV / 2) * Math.PI) / 180);
/** The strap is pinned this far above the top edge, out of sight. */
const ANCHOR_ABOVE = 0.5;
/** Where the card's centre comes to rest, from the frame's middle. */
const REST_Y = -0.1;
const SEGMENTS = 4;
const GRAVITY = 42;
/** A settled badge stays still for this long, in ms, before the next gust. */
const CALM = [1500, 4500] as const;
/** A gust's peak push sideways, in world units per second squared, and its length in seconds. */
const GUST_FORCE = [2.5, 6] as const;
const GUST_LENGTH = [1.4, 2.8] as const;
/** Pointer samples older than this don't count towards a throw's speed. */
const THROW_WINDOW = 100;

/**
 * The strap's x, in CSS pixels from the grab area's left edge: near that
 * edge, so at the top it passes between the site header's middle link and
 * its language switcher.
 */
function anchorPixels(width: number) {
  return Math.min(Math.max(width * 0.24, 140), 170);
}

function between([low, high]: readonly [number, number]) {
  return low + Math.random() * (high - low);
}

export function mountBadge(
  container: HTMLElement,
  hitArea: HTMLElement,
): () => void {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch {
    return () => undefined;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  const canvas = renderer.domElement;
  Object.assign(canvas.style, {
    display: "block",
    position: "absolute",
    inset: "0",
    pointerEvents: "none",
    width: "100%",
    height: "100%",
    opacity: "0",
    transition: "opacity 700ms ease",
  });
  container.append(canvas);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  room.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.45;
  const key = new DirectionalLight(0xffffff, 1.3);
  key.position.set(-2, 3, 4);
  scene.add(key);

  const camera = new PerspectiveCamera(FOV, 1, 0.1, 50);
  camera.position.z = CAMERA_Z;

  const ropeLength = FRAME_HEIGHT / 2 + ANCHOR_ABOVE - REST_Y - HANG;
  const anchor: Vec3 = [0, FRAME_HEIGHT / 2 + ANCHOR_ABOVE, 0];
  let badge: Badge | null = null;
  let ribbon: Ribbon | null = null;
  let cardMesh: ReturnType<typeof createCard> | null = null;
  const textures: Texture[] = [];
  const matrix = new Matrix4();

  let width = 0;
  let height = 0;
  let raf = 0;
  let last = 0;
  let onScreen = true;
  let shown = false;
  let disposed = false;
  let calm = 0;

  function canRun() {
    return (
      badge !== null && onScreen && !document.hidden && width > 0 && height > 0
    );
  }

  function draw() {
    if (!badge || !ribbon || !cardMesh) return;
    const basis = badge.basis();
    const { x, y, z } = basis;
    matrix.set(
      x[0],
      y[0],
      z[0],
      badge.card[0],
      x[1],
      y[1],
      z[1],
      badge.card[1],
      x[2],
      y[2],
      z[2],
      badge.card[2],
      0,
      0,
      0,
      1,
    );
    cardMesh.group.matrix.copy(matrix);
    ribbon.update(badge.strap, badge.twist, basis);
    renderer.render(scene, camera);
    if (!shown) {
      shown = true;
      canvas.style.opacity = "1";
    }
  }

  function frame(now: number) {
    raf = 0;
    if (!badge || !canRun()) return;
    badge.advance((now - last) / 1000);
    last = now;
    draw();
    if (!badge.asleep) raf = requestAnimationFrame(frame);
    else scheduleGust();
  }

  /** Once settled, a breeze picks it up again after a calm spell. */
  function scheduleGust() {
    if (calm || disposed) return;
    calm = window.setTimeout(() => {
      calm = 0;
      if (!badge || !canRun() || badge.dragging) return;
      const side = Math.random() < 0.5 ? -1 : 1;
      badge.gust(
        [side * between(GUST_FORCE), 0, between([-1, 1])],
        between(GUST_LENGTH),
      );
      kick();
    }, between(CALM));
  }

  /** Starts the loop if it isn't running; it stops itself once settled. */
  function kick() {
    if (raf || !canRun()) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    clearTimeout(calm);
    calm = 0;
  }

  function resize() {
    width = container.clientWidth;
    height = container.clientHeight;
    if (width === 0 || height === 0) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const perPixel = FRAME_HEIGHT / height;
    const strapX = hitArea.offsetLeft + anchorPixels(hitArea.clientWidth);
    anchor[0] = (strapX - width / 2) * perPixel;
    if (badge) {
      badge.anchor[0] = anchor[0];
      badge.wake();
    }
    kick();
  }

  // Pointer handling: grab the card where it is hit, drag it on a plane facing
  // the camera, and throw it with the pointer's recent velocity.
  const raycaster = new Raycaster();
  const ndc = new Vector2();
  const dragPlane = new Plane(new Vector3(0, 0, 1), 0);
  const hit = new Vector3();
  const samples: { t: number; x: number; y: number }[] = [];
  let pointerId: number | null = null;

  function pointAt(event: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    ndc.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    );
    raycaster.setFromCamera(ndc, camera);
  }

  function cardHit(event: PointerEvent) {
    if (!cardMesh) return null;
    pointAt(event);
    cardMesh.group.updateMatrixWorld();
    return raycaster.intersectObject(cardMesh.card, false)[0] ?? null;
  }

  function planePoint(event: PointerEvent): Vec3 | null {
    pointAt(event);
    if (!raycaster.ray.intersectPlane(dragPlane, hit)) return null;
    const halfW = (FRAME_HEIGHT / 2) * camera.aspect;
    const halfH = FRAME_HEIGHT / 2;
    return [
      Math.min(Math.max(hit.x, -halfW + 0.1), halfW - 0.1),
      // Low enough to pull the card down, not to drag it out of the hero.
      Math.min(Math.max(hit.y, -halfH + CARD.height * 0.6), halfH),
      hit.z,
    ];
  }

  function onPointerDown(event: PointerEvent) {
    if (!badge || event.button !== 0) return;
    const found = cardHit(event);
    if (!found) return;
    event.preventDefault();
    pointerId = event.pointerId;
    hitArea.setPointerCapture(pointerId);
    dragPlane.constant = -found.point.z;
    badge.grab([found.point.x, found.point.y, found.point.z]);
    samples.length = 0;
    samples.push({ t: event.timeStamp, x: found.point.x, y: found.point.y });
    hitArea.style.cursor = "grabbing";
    kick();
  }

  function onPointerMove(event: PointerEvent) {
    if (!badge) return;
    if (pointerId === null) {
      if (event.pointerType === "mouse") {
        hitArea.style.cursor = cardHit(event) ? "grab" : "";
      }
      return;
    }
    if (event.pointerId !== pointerId) return;
    const target = planePoint(event);
    if (!target) return;
    badge.drag(target);
    samples.push({ t: event.timeStamp, x: target[0], y: target[1] });
    while (
      samples.length > 2 &&
      event.timeStamp - (samples[0]?.t ?? event.timeStamp) > THROW_WINDOW
    ) {
      samples.shift();
    }
    kick();
  }

  function onPointerUp(event: PointerEvent) {
    if (!badge || event.pointerId !== pointerId) return;
    pointerId = null;
    if (hitArea.hasPointerCapture(event.pointerId)) {
      hitArea.releasePointerCapture(event.pointerId);
    }
    const first = samples[0];
    const latest = samples[samples.length - 1];
    const span = first && latest ? (latest.t - first.t) / 1000 : 0;
    const recent = latest ? event.timeStamp - latest.t < THROW_WINDOW : false;
    badge.release(
      first && latest && span > 0 && recent
        ? [(latest.x - first.x) / span, (latest.y - first.y) / span, 0]
        : [0, 0, 0],
    );
    hitArea.style.cursor = cardHit(event) ? "grab" : "";
    kick();
  }

  function onVisibility() {
    if (document.hidden) stop();
    else kick();
  }

  function onContextLost() {
    stop();
    badge = null;
    canvas.style.opacity = "0";
  }

  hitArea.addEventListener("pointerdown", onPointerDown);
  hitArea.addEventListener("pointermove", onPointerMove);
  hitArea.addEventListener("pointerup", onPointerUp);
  hitArea.addEventListener("pointercancel", onPointerUp);
  canvas.addEventListener("webglcontextlost", onContextLost);
  document.addEventListener("visibilitychange", onVisibility);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  const viewObserver = new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? true;
    if (onScreen) kick();
    else stop();
  });
  viewObserver.observe(container);
  resize();

  const loader = new TextureLoader();
  const load = async (name: string) => {
    const texture = await loader.loadAsync(`${ART}/${name}.webp`);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    textures.push(texture);
    return texture;
  };
  Promise.all([load("front"), load("back"), load("strap")])
    .then(([front, back, strap]) => {
      if (disposed) return;
      strap.wrapT = RepeatWrapping;
      cardMesh = createCard({ front, back, strap });
      cardMesh.group.matrixAutoUpdate = false;
      ribbon = new Ribbon(SEGMENTS + 1, strap);
      scene.add(cardMesh.group, ribbon.mesh);
      badge = new Badge({
        anchor: [anchor[0], anchor[1], anchor[2]],
        segments: SEGMENTS,
        segmentLength: ropeLength / SEGMENTS,
        hang: HANG,
        gravity: GRAVITY,
        // Starts above the frame and off to one side, so it drops in and swings.
        start: [
          anchor[0] + CARD.width,
          FRAME_HEIGHT / 2 + CARD.height * 0.6,
          0,
        ],
      });
      kick();
    })
    .catch(() => {
      // Artwork that fails to load leaves the canvas empty and invisible.
    });

  return () => {
    disposed = true;
    stop();
    resizeObserver.disconnect();
    viewObserver.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    hitArea.removeEventListener("pointerdown", onPointerDown);
    hitArea.removeEventListener("pointermove", onPointerMove);
    hitArea.removeEventListener("pointerup", onPointerUp);
    hitArea.removeEventListener("pointercancel", onPointerUp);
    hitArea.style.cursor = "";
    canvas.removeEventListener("webglcontextlost", onContextLost);
    cardMesh?.dispose();
    ribbon?.dispose();
    for (const texture of textures) texture.dispose();
    environment.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
