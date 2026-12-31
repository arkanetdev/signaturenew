import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Proportions measured against the house's 1200 × 1600 gemstone front photographs.
const finishes: Record<string, [number, number]> = {
  jade: [0x515652, 0xe9b84b],
  diamond: [0xb9bdb2, 0xecc474],
  ambre: [0x6a021a, 0xf1ad39],
  opal: [0xa88772, 0xe3cf4b],
  sapphire: [0x003d86, 0xedd49d],
  onyx: [0x010609, 0xe2a40c],
};
export async function flacon(canvas: HTMLCanvasElement, slug: string, film = false) {
  const picture = await new T.TextureLoader().loadAsync(
    '/images/products/' + slug + '-duo-transparent.webp',
  );
  const [velvet, liquid] = finishes[slug];
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: film,
  });
  renderer.setSize(canvas.width, canvas.height, false);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(27, canvas.width / canvas.height, 0.1, 100);
  const group = new T.Group();
  scene.add(group);
  // Studio strip lights for environment reflections.
  const panel = document.createElement('canvas');
  panel.width = 1024;
  panel.height = 512;
  const ctx = panel.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  ['#ffeccd', '#1e1916', '#080708', '#a28869', '#fff8ef'].forEach((v, i) =>
    grad.addColorStop(i * 0.25, v),
  );
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);
  for (const [x, w] of [
    [54, 68],
    [196, 12],
    [260, 80],
    [402, 23],
    [504, 8],
    [592, 117],
    [794, 32],
    [940, 18],
  ]) {
    ctx.fillStyle = '#fffaf0';
    ctx.fillRect(x, 100, w, 254);
  }
  const room = new T.CanvasTexture(panel);
  room.mapping = T.EquirectangularReflectionMapping;
  room.colorSpace = T.SRGBColorSpace;
  scene.environment = room;
  scene.environmentIntensity = 1.45;
  const key = new T.DirectionalLight(0xfff6e4, 2.2);
  key.position.set(4, 5, 2);
  scene.add(key, new T.HemisphereLight(0xfff8eb, 0xffeee2, 1.2));
  function mesh(geometry: T.BufferGeometry, material: T.Material, y: number, z = 0) {
    const obj = new T.Mesh(geometry, material);
    obj.position.set(0, y, z);
    group.add(obj);
    return obj;
  }
  const glass = new T.MeshPhysicalMaterial({
    color: 0xf3ebe2,
    transparent: true,
    opacity: 0.27,
    metalness: 0.3,
    roughness: 0.09,
    side: T.DoubleSide,
    depthWrite: false,
  });
  mesh(new RoundedBoxGeometry(1.46, 3, 1.28, 5, 0.09), glass, -0.5);
  mesh(
    new RoundedBoxGeometry(1.24, 2.36, 1.05, 5, 0.17),
    new T.MeshPhysicalMaterial({ color: liquid, roughness: 0.23, metalness: 0.28, clearcoat: 0.85 }),
    -0.49,
  );
  mesh(new RoundedBoxGeometry(1.39, 0.13, 1.22, 3, 0.045), glass, -1.924);
  // Front photographic texture preserves the real lettering at all angles.
  picture.colorSpace = T.SRGBColorSpace;
  picture.offset.set(0.272, 0.052);
  picture.repeat.set(0.456, 0.653);
  mesh(
    new T.PlaneGeometry(1.33, 2.61),
    new T.MeshBasicMaterial({ map: picture, transparent: true }),
    -0.48,
    0.636,
  );
  const brass = new T.MeshStandardMaterial({ color: 0xffdb91, metalness: 1, roughness: 0.135 });
  const assembly: { part: T.Mesh; home: number; lift: number }[] = [];
  for (const [r, h, y, lift] of [
    [0.51, 0.14, 1.03, 0.2],
    [0.615, 0.8, 1.49, 0.95],
    [0.53, 0.118, 1.939, 1.92],
    [0.62, 0.025, 1.112, 0.5],
    [0.62, 0.025, 1.874, 1.44],
  ]) {
    assembly.push({ part: mesh(new T.CylinderGeometry(r, r, h, 96), brass, y), home: y, lift });
  }
  const band = mesh(
    new T.CylinderGeometry(0.63, 0.63, 0.31, 96),
    new T.MeshPhysicalMaterial({ color: velvet, roughness: 0.97, sheen: 1, sheenColor: 0x847c6c }),
    1.46,
  );
  assembly.push({ part: band, home: 1.46, lift: 0.95 });
  function draw(angle: number, distance = 10.35, focus = 0, elevation = 0.56, spread = 0) {
    for (const { part, home, lift } of assembly) part.position.y = home + spread * lift;
    group.rotation.y = angle;
    camera.position.set(0, focus + elevation, distance);
    camera.lookAt(0, focus, 0);
    renderer.render(scene, camera);
  }
  return {
    draw,
    dispose() {
      group.children.forEach((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      room.dispose();
      picture.dispose();
      renderer.dispose();
    },
  };
}
