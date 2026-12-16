import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { INK, inkOutline } from "../../kit/ink";
import { mountLight, palette } from "../../kit/light";

// Seeded pseudo-random for deterministic frames
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeToonGradient(steps: number[]) {
  const data = new Uint8Array(steps.length * 4);
  for (let i = 0; i < steps.length; i++) {
    data[i * 4] = steps[i];
    data[i * 4 + 1] = steps[i];
    data[i * 4 + 2] = steps[i];
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, steps.length, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

function buildSkyDome() {
  const geo = new THREE.SphereGeometry(260, 32, 24);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: new THREE.Color("#7f93ad") },
      uMid: { value: new THREE.Color("#d8c8b0") },
      uBot: { value: new THREE.Color("#f3e2be") },
    },
    vertexShader: `
      varying vec3 vPos;
      void main() {
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uTop, uMid, uBot;
      varying vec3 vPos;
      void main() {
        float h = clamp(normalize(vPos).y, 0.0, 1.0);
        vec3 col = mix(uBot, uMid, smoothstep(0.0, 0.28, h));
        col = mix(col, uTop, smoothstep(0.22, 0.85, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const m = new THREE.Mesh(geo, mat);
  m.userData.noInk = true;
  return m;
}

function buildVillage(toonGrad: THREE.DataTexture) {
  const group = new THREE.Group();
  const wallMat = new THREE.MeshToonMaterial({ color: "#d6c5a3", gradientMap: toonGrad });
  const roofMat = new THREE.MeshToonMaterial({ color: "#8c7456", gradientMap: toonGrad });
  const darkWood = new THREE.MeshToonMaterial({ color: "#5e4b38", gradientMap: toonGrad });

  const houseConfigs = [
    { x: -16.5, z: -6.5, s: 1.05, rot: 0.12 },
    { x: -12.0, z: -6.0, s: 1.15, rot: 0.04 },
    { x: -7.8, z: -5.8, s: 1.0, rot: -0.05 },
    { x: -21.5, z: -7.5, s: 0.95, rot: 0.18 },
  ];

  for (const cfg of houseConfigs) {
    const h = new THREE.Group();
    h.position.set(cfg.x, 0, cfg.z);
    h.rotation.y = cfg.rot;
    h.scale.setScalar(cfg.s);

    const wall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 3.6), wallMat);
    wall.position.y = 1.1;
    wall.castShadow = true;
    wall.receiveShadow = true;
    h.add(wall);

    // Pitched triangular roof
    const roofGeo = new THREE.CylinderGeometry(0, 2.55, 2.1, 4, 1);
    roofGeo.rotateY(Math.PI / 4);
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.scale.set(1.05, 1, 1.15);
    roof.position.y = 3.2;
    roof.castShadow = true;
    h.add(roof);

    // Chimney
    const chim = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.2, 0.55), wallMat);
    chim.position.set(0.85, 3.6, -0.4);
    h.add(chim);

    // Timber beams on front
    const beamH = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.16, 0.12), darkWood);
    beamH.position.set(0, 2.1, 1.8);
    h.add(beamH);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.35, 0.12), darkWood);
    door.position.set(0, 0.68, 1.8);
    h.add(door);

    group.add(h);
  }

  // Wooden fence in front of houses
  for (let i = 0; i < 8; i++) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.9, 0.14), darkWood);
    post.position.set(-14.5 + i * 0.75, 0.45, -3.7);
    group.add(post);
  }
  const rail = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.12, 0.1), darkWood);
  rail.position.set(-11.8, 0.65, -3.7);
  group.add(rail);

  // Distant rocky cliffs behind village (faded into fog)
  const cliffMat = new THREE.MeshToonMaterial({ color: "#d9ccb4", gradientMap: toonGrad });
  for (let i = 0; i < 6; i++) {
    const c = new THREE.Mesh(new THREE.DodecahedronGeometry(4.5 + (i % 3) * 1.6, 1), cliffMat);
    c.position.set(-34 + i * 3.8, 2.8 + (i % 2) * 1.4, -36 - i * 2.5);
    c.scale.set(1.4, 0.9, 0.8);
    c.userData.noInk = true;
    group.add(c);
  }

  inkOutline(group, { width: 0.04, min: 1.0, max: 2.6 });
  return group;
}

function buildGolem(toonGrad: THREE.DataTexture) {
  const root = new THREE.Group();
  const stoneMain = new THREE.MeshToonMaterial({ color: "#a8987e", gradientMap: toonGrad });
  const stoneLight = new THREE.MeshToonMaterial({ color: "#bfb096", gradientMap: toonGrad });
  const stoneDark = new THREE.MeshToonMaterial({ color: "#6e5c4c", gradientMap: toonGrad });
  const mossGreen = new THREE.MeshToonMaterial({ color: "#5e7a3a", gradientMap: toonGrad });

  const body = new THREE.Group();
  body.position.y = 4.6;
  root.add(body);

  // Massive hunched torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.8, 2.5), stoneMain);
  torso.rotation.z = 0.12;
  torso.castShadow = true;
  body.add(torso);

  // Waist joint
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.25, 1.1, 8), stoneDark);
  waist.position.set(0.15, -2.1, 0);
  body.add(waist);

  // Small stone head nestled between shoulders
  const head = new THREE.Group();
  head.position.set(-1.35, 1.95, 0.25);
  const headMesh = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.25, 1.3), stoneLight);
  headMesh.castShadow = true;
  head.add(headMesh);
  const brow = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.28, 1.36), stoneDark);
  brow.position.set(-0.05, 0.32, 0);
  head.add(brow);
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.85), stoneDark);
  mouth.position.set(-0.68, -0.25, 0);
  head.add(mouth);
  // Grass tuft on head
  const headGrass = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.65, 5), mossGreen);
  headGrass.position.set(0.1, 0.82, 0);
  head.add(headGrass);
  body.add(head);

  // Helper to build massive articulated arm
  const makeArm = (zSign: number) => {
    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.set(0.1, 1.5, zSign * 2.05);

    // Giant boulder shoulder pauldron
    const pauldron = new THREE.Mesh(new THREE.DodecahedronGeometry(1.55, 0), stoneLight);
    pauldron.scale.set(1.1, 1.15, 0.95);
    pauldron.castShadow = true;
    shoulderPivot.add(pauldron);

    // Moss + grass spikes on shoulder
    const mossCap = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.35, 1.2), mossGreen);
    mossCap.position.set(0, 1.38, 0);
    shoulderPivot.add(mossCap);
    for (let k = -1; k <= 1; k++) {
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.65, 4), mossGreen);
      tuft.position.set(k * 0.38, 1.78, 0.1 * k);
      tuft.rotation.z = k * -0.25;
      shoulderPivot.add(tuft);
    }

    // Upper arm
    const upper = new THREE.Mesh(new THREE.BoxGeometry(1.25, 2.3, 1.25), stoneMain);
    upper.position.set(0, -1.75, 0);
    upper.castShadow = true;
    shoulderPivot.add(upper);

    // Elbow joint
    const elbow = new THREE.Group();
    elbow.position.set(0, -2.9, 0);
    const elbowBall = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.1, 8), stoneDark);
    elbowBall.rotation.x = Math.PI / 2;
    elbow.add(elbowBall);

    // Giant forearm + fist
    const forearm = new THREE.Mesh(new THREE.BoxGeometry(1.45, 2.1, 1.45), stoneLight);
    forearm.position.set(-0.2, -1.25, 0);
    forearm.rotation.z = -0.18;
    forearm.castShadow = true;
    elbow.add(forearm);

    const fist = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.35, 1.6), stoneMain);
    fist.position.set(-0.45, -2.55, 0);
    fist.castShadow = true;
    elbow.add(fist);

    shoulderPivot.add(elbow);
    return { shoulderPivot, elbow };
  };

  const leftArm = makeArm(1);
  const rightArm = makeArm(-1);
  body.add(leftArm.shoulderPivot, rightArm.shoulderPivot);

  // Massive legs
  const makeLeg = (zSign: number) => {
    const hip = new THREE.Group();
    hip.position.set(0.15, 2.6, zSign * 1.15);

    const thigh = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.2, 1.45), stoneMain);
    thigh.position.set(0, -1.1, 0);
    thigh.castShadow = true;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.set(0, -2.2, 0);
    const shin = new THREE.Mesh(new THREE.BoxGeometry(1.35, 2.0, 1.35), stoneDark);
    shin.position.set(0.1, -1.0, 0);
    shin.castShadow = true;
    knee.add(shin);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.75, 1.6), stoneLight);
    foot.position.set(-0.25, -2.15, 0);
    foot.castShadow = true;
    knee.add(foot);

    hip.add(knee);
    return { hip, knee };
  };

  const leftLeg = makeLeg(1);
  const rightLeg = makeLeg(-1);
  root.add(leftLeg.hip, rightLeg.hip);

  inkOutline(root, { width: 0.065, min: 2.0, max: 5.0 });
  return { root, body, head, leftArm, rightArm, leftLeg, rightLeg };
}

function buildTinyHero(toonGrad: THREE.DataTexture) {
  const g = new THREE.Group();
  const whiteMat = new THREE.MeshToonMaterial({ color: "#f1f5f9", gradientMap: toonGrad });
  const clothMat = new THREE.MeshToonMaterial({ color: "#3b4c63", gradientMap: toonGrad });

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), whiteMat);
  head.position.y = 1.42;
  g.add(head);

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.65, 10), clothMat);
  body.position.y = 0.88;
  g.add(body);

  const legL = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.45, 6, 6), clothMat);
  legL.position.set(0, 0.32, 0.08);
  const legR = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.45, 6, 6), clothMat);
  legR.position.set(0, 0.32, -0.08);
  g.add(legL, legR);

  inkOutline(g, { width: 0.025, min: 1.8, max: 4.0 });
  return g;
}

function buildGrassField() {
  const count = 11000;
  const bladeGeo = new THREE.ConeGeometry(0.032, 0.95, 3);
  bladeGeo.translate(0, 0.47, 0);
  const mat = new THREE.MeshLambertMaterial({ color: "#ffffff" });
  const mesh = new THREE.InstancedMesh(bladeGeo, mat, count);
  mesh.receiveShadow = true;
  mesh.userData.noInk = true;

  const rng = mulberry32(42);
  const baseData: { x: number; z: number; h: number; rx: number; rz: number; phase: number }[] = [];
  const col = new THREE.Color();
  const paletteCols = ["#dec06d", "#cfb05a", "#ebd489", "#c29f48", "#f2df9b"];

  for (let i = 0; i < count; i++) {
    // Concentrate grass in foreground & midground around camera view
    const x = (rng() - 0.5) * 68;
    const z = -12 + rng() * 32;
    const h = 0.55 + rng() * 0.85;
    const rx = (rng() - 0.5) * 0.35;
    const rz = (rng() - 0.5) * 0.35;
    const phase = rng() * Math.PI * 2;
    baseData.push({ x, z, h, rx, rz, phase });
    col.set(paletteCols[Math.floor(rng() * paletteCols.length)]);
    mesh.setColorAt(i, col);
  }
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

  const dummy = new THREE.Object3D();
  const updateWind = (frame: number) => {
    const t = frame * 0.06;
    for (let i = 0; i < count; i++) {
      const b = baseData[i];
      const sway = Math.sin(t + b.phase + b.x * 0.18) * 0.16;
      dummy.position.set(b.x, 0, b.z);
      dummy.rotation.set(b.rx + sway * 0.4, b.phase, b.rz + sway);
      dummy.scale.set(1, b.h, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };

  return { mesh, updateWind };
}

function buildDustPool(toonGrad: THREE.DataTexture) {
  const g = new THREE.Group();
  const mat = new THREE.MeshToonMaterial({ color: "#dfd1b4", gradientMap: toonGrad, transparent: true, opacity: 0.85 });
  const puffs: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65 + (i % 3) * 0.25, 1), mat);
    m.userData.noInk = true;
    g.add(m);
    puffs.push(m);
  }
  return { group: g, puffs, mat };
}

const Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const { camera, scene, gl, invalidate } = useThree();
  const cam = camera as THREE.PerspectiveCamera;

  const world = useMemo(() => {
    INK.color.set("#2b1e16");
    scene.fog = new THREE.FogExp2("#e4d5b7", 0.017);

    const PAL = palette("#f5ebd6", "#6b5d4e", "#c98b3e");
    const light = mountLight(scene, gl, PAL, {
      sun: [0.72, 0.36, 0.55],
      warm: "#ffe0ad",
      skyCol: "#9db0c7",
      groundCol: "#c9a66b",
      strength: 2.5,
      fill: 0.65,
      map: 2048,
    });

    const toonGrad = makeToonGradient([95, 175, 255]);

    const sky = buildSkyDome();
    scene.add(sky);

    // Golden field ground plane
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 240),
      new THREE.MeshLambertMaterial({ color: "#c29e4c" })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    ground.userData.noInk = true;
    scene.add(ground);

    const grass = buildGrassField();
    scene.add(grass.mesh);

    const village = buildVillage(toonGrad);
    scene.add(village);

    const golem = buildGolem(toonGrad);
    scene.add(golem.root);

    const hero = buildTinyHero(toonGrad);
    hero.position.set(-4.2, 0, -1.5);
    scene.add(hero);

    const dust = buildDustPool(toonGrad);
    scene.add(dust.group);

    return { light, grass, golem, hero, dust };
  }, [scene, gl]);

  useLayoutEffect(() => {
    const t = frame / 30; // seconds (0 -> 6s)

    // Golem marches left toward the houses (from x=9.5 -> x=2.2)
    // Heavy 1.5s step cycle (4 heavy stomps in 6s)
    const stepPhase = t * (Math.PI / 1.5); // pi per step
    const walkCycle = Math.sin(stepPhase);
    const stepImpact = Math.abs(Math.cos(stepPhase)); // 1 at foot plant

    const golemX = interpolate(frame, [0, 180], [9.5, 2.2], { extrapolateRight: "clamp" });
    const bobY = Math.abs(walkCycle) * 0.42;

    world.golem.root.position.set(golemX, 0, -2.2);
    world.golem.body.position.y = 4.6 + bobY;
    world.golem.body.rotation.z = 0.08 + walkCycle * 0.05;
    world.golem.body.rotation.y = walkCycle * 0.08;

    // Legs swinging heavily
    world.golem.leftLeg.hip.rotation.z = walkCycle * 0.38;
    world.golem.leftLeg.knee.rotation.z = Math.max(0, -walkCycle * 0.45);
    world.golem.rightLeg.hip.rotation.z = -walkCycle * 0.38;
    world.golem.rightLeg.knee.rotation.z = Math.max(0, walkCycle * 0.45);

    // Arms swinging counter to legs
    world.golem.leftArm.shoulderPivot.rotation.z = -walkCycle * 0.32;
    world.golem.leftArm.elbow.rotation.z = -0.25 - Math.abs(walkCycle) * 0.12;
    world.golem.rightArm.shoulderPivot.rotation.z = walkCycle * 0.32;
    world.golem.rightArm.elbow.rotation.z = -0.25 - Math.abs(walkCycle) * 0.12;

    // Dust bursts on each stomp
    const stompFrac = (frame % 45) / 45;
    world.dust.group.position.set(golemX - 0.5, 0.35, -1.8);
    world.dust.mat.opacity = interpolate(stompFrac, [0, 0.15, 0.85, 1], [0.9, 0.75, 0.1, 0]);
    world.dust.puffs.forEach((p, idx) => {
      const ang = (idx / 8) * Math.PI * 2;
      const dist = 0.8 + stompFrac * 3.2;
      p.position.set(Math.cos(ang) * dist, stompFrac * 1.1, Math.sin(ang) * dist * 0.6);
      p.scale.setScalar(0.6 + stompFrac * 1.3);
    });

    // Tiny hero alive breathing & slight step back
    world.hero.position.x = -4.2 - interpolate(frame, [60, 180], [0, 0.8], { extrapolateLeft: "clamp" });
    world.hero.position.y = Math.sin(frame * 0.16) * 0.03;

    // Wind blowing through golden grass
    world.grass.updateWind(frame);

    // Camera low in the golden grass, wide cinematic framing matching reference
    const tremor = stompFrac < 0.18 ? Math.sin(frame * 3.2) * 0.14 * (1 - stompFrac / 0.18) : 0;
    const camX = interpolate(frame, [0, 180], [-3.2, -1.8]);
    const camZ = interpolate(frame, [0, 180], [18.5, 15.8]);
    cam.position.set(camX + tremor, 1.45 + tremor * 0.7, camZ);
    cam.lookAt(interpolate(frame, [0, 180], [-1.0, -2.5]), 4.0, -3.5);
    cam.fov = 40;
    cam.near = 0.1;
    cam.far = 400;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();

    world.light.fit(cam, 55, 18);
    invalidate();
  }, [frame, cam, world, invalidate]);

  return null;
};

export const GolemField: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#d8c8b0" }}>
    <ThreeCanvas
      width={1920}
      height={1080}
      shadows
      gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }}
      camera={{ fov: 38, near: 0.1, far: 400 }}
    >
      <Inner />
    </ThreeCanvas>
    {/* Warm cinematic vignette */}
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse 85% 75% at 50% 48%, rgba(0,0,0,0) 60%, rgba(45,30,15,0.28) 100%)",
        pointerEvents: "none",
      }}
    />
  </AbsoluteFill>
);
