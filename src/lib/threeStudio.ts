import * as THREE from "three";

/**
 * Shared procedural Three.js utilities for GVS Consulting's monochrome
 * architectural 3D instruments (MengTo/Skills: 3d-metal-material, 3d-retina-resolution).
 */

export function canUseWebGL(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  if (typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent)) {
    return false;
  }
  try {
    const probe = document.createElement("canvas");
    return Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Builds a dark studio room populated with bright un-tonemapped window-pane
 * softboxes and prefilters it with PMREMGenerator so conductor steel and honed
 * obsidian catch sharp architectural window reflections instead of flat grey.
 */
export function createArchitecturalStudioEnvironment(
  renderer: THREE.WebGLRenderer
): THREE.WebGLRenderTarget {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b0c0e);

  const disposableGeos: THREE.BufferGeometry[] = [];
  const disposableMats: THREE.Material[] = [];

  const addCard = (
    width: number,
    height: number,
    pos: [number, number, number],
    lookAt: [number, number, number],
    r: number,
    g: number,
    b: number
  ) => {
    const geo = new THREE.PlaneGeometry(width, height);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(r, g, b, THREE.LinearSRGBColorSpace),
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    envScene.add(mesh);
    disposableGeos.push(geo);
    disposableMats.push(mat);
  };

  // Primary 3x2 architectural studio window grid (upper front-left)
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const x = -5.6 + col * 1.48;
      const y = 3.2 + row * 1.52;
      addCard(1.12, 1.18, [x, y, 4.8], [0, 0, 0], 3.35, 3.3, 3.1);
    }
  }

  // Cool architectural side fill card
  addCard(3.2, 5.2, [5.8, 1.8, 2.2], [0, 0, 0], 0.56, 0.65, 0.82);

  // Warm rim back card for sharp chamfer separation
  addCard(2.4, 4.8, [2.2, 2.4, -5.2], [0, 0, 0], 1.38, 1.26, 1.08);

  // Overhead gallery softbox
  addCard(7.4, 2.4, [0, 5.8, 0.2], [0, 0, 0], 0.68, 0.7, 0.74);

  // Subtle stone floor bounce
  addCard(9, 9, [0, -4.2, 0], [0, 0, 0], 0.16, 0.15, 0.14);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTarget = pmrem.fromScene(envScene, 0.008);
  pmrem.dispose();

  disposableGeos.forEach((g) => g.dispose());
  disposableMats.forEach((m) => m.dispose());

  return envTarget;
}

/**
 * Creates a centered, precision-chamfered architectural block so arrises catch
 * continuous specular highlights under directional and PMREM studio lighting.
 */
export function createChamferedBlock(
  width: number,
  height: number,
  depth: number,
  bevel = 0.032
): THREE.ExtrudeGeometry {
  const safeBevel = Math.min(bevel, width * 0.14, height * 0.14, depth * 0.14);
  const w = Math.max(0.01, width - safeBevel * 2);
  const h = Math.max(0.01, height - safeBevel * 2);
  const d = Math.max(0.01, depth - safeBevel * 2);

  const shape = new THREE.Shape();
  const hw = w * 0.5;
  const hh = h * 0.5;
  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, hh);
  shape.lineTo(-hw, hh);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: d,
    bevelEnabled: true,
    bevelThickness: safeBevel,
    bevelSize: safeBevel,
    bevelOffset: 0,
    bevelSegments: 3,
    curveSegments: 2,
  });
  geo.center();
  return geo;
}
