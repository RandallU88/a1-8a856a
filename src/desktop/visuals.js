import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { SCENE } from '../scene_data.js';
import { CX, CZ, HOUSES, TREE_COLLIDERS, PROP_COLLIDERS, BOUND_R, groundY, snowY, roadX, distToRoads, rng } from '../environment.js';

export function glowTex(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, inner); gr.addColorStop(1, outer); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function isFree(x, z, r = 0.6) {
  if (Math.hypot(x, z) > BOUND_R - 2) return false;
  for (const b of HOUSES) if (x > b.minX - r && x < b.maxX + r && z > b.minZ - r && z < b.maxZ + r) return false;
  for (const b of PROP_COLLIDERS) if (x > b.minX - r && x < b.maxX + r && z > b.minZ - r && z < b.maxZ + r) return false;
  for (const t of TREE_COLLIDERS) if (Math.hypot(x - t.x, z - t.z) < t.r + r) return false;
  return true;
}

export function freeNear(x, z, r = 0.6) {
  if (isFree(x, z, r)) return new THREE.Vector3(x, snowY(x, z), z);
  for (let d = 1; d < 30; d++) for (let k = 0; k < 16; k++) {
    const a = k / 16 * Math.PI * 2, X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d;
    if (isFree(X, Z, r)) return new THREE.Vector3(X, snowY(X, Z), Z);
  }
  return new THREE.Vector3(x, snowY(x, z), z);
}

const noiseGLSL = `
varying vec3 vA1World;
float a1Hash(vec3 p) { p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float a1Noise(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(a1Hash(i), a1Hash(i + vec3(1,0,0)), f.x), mix(a1Hash(i + vec3(0,1,0)), a1Hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(a1Hash(i + vec3(0,0,1)), a1Hash(i + vec3(1,0,1)), f.x), mix(a1Hash(i + vec3(0,1,1)), a1Hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
`;

function addDetail(mat, kind) {
  const snowy = ['terrain', 'banks', 'snow', 'roof', 'walks'].includes(kind);
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = 'varying vec3 vA1World;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvA1World = (modelMatrix * vec4(position, 1.0)).xyz;');
    shader.fragmentShader = noiseGLSL + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      float a1Dist = length(cameraPosition - vA1World);
      float a1Fade = 1.0 - smoothstep(18.0, 65.0, a1Dist);
      float a1Broad = a1Noise(vA1World * 0.32);
      float a1Mid = a1Noise(vA1World * 2.3);
      float a1Fine = a1Noise(vA1World * 15.0);
      float a1Luma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
      ${snowy ? `
      float a1Snow = smoothstep(0.30, 0.62, a1Luma);
      diffuseColor.rgb *= 0.88 + 0.16 * a1Broad + 0.10 * a1Mid;
      diffuseColor.rgb *= 1.0 - (1.0 - a1Fine) * 0.10 * a1Fade;
      float a1Spark = step(0.965, a1Hash(floor(vA1World * 38.0))) * a1Snow * a1Fade;
      diffuseColor.rgb += vec3(a1Spark * 0.22);
      ` : `
      diffuseColor.rgb *= 0.76 + 0.25 * a1Broad + 0.16 * a1Mid + (a1Fine - 0.5) * 0.22 * a1Fade;
      `}
    `);
    shader.fragmentShader = shader.fragmentShader.replace('#include <roughnessmap_fragment>', `
      #include <roughnessmap_fragment>
      ${kind === 'terrain' ? 'roughnessFactor = mix(0.38 + 0.3 * a1Mid, 0.82, a1Snow);' : 'roughnessFactor = clamp(roughnessFactor + (a1Mid - 0.5) * 0.18, 0.15, 1.0);'}
    `);
    shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>', `
      #include <normal_fragment_maps>
      {
        float h = (${snowy ? 'a1Mid * 0.035 + a1Broad * 0.09' : 'a1Mid * 0.025'} + a1Fine * 0.012) * a1Fade;
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
        vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
        float det = dot(sx, r1);
        vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
        normal = normalize(abs(det) * normal - grad);
      }
    `);
  };
  mat.customProgramCacheKey = () => 'a1-detail-' + (snowy ? 'snow-' : 'solid-') + (kind === 'terrain' ? 'terrain' : '');
}

export function createVisuals({ renderer, scene, camera, sun, hemi, player }) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const R = rng(91);
  const time = { value: 0 };

  // Procedural winter sky with layered clouds.
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { time, sunDir: { value: new THREE.Vector3(-0.55, 0.16, -0.82).normalize() } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float time; uniform vec3 sunDir; varying vec3 vDir;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(7.1,3.4);a*=0.5;} return s; }
      void main(){
        vec3 d=normalize(vDir); float y=max(d.y,0.0);
        vec3 horizon=vec3(0.38,0.45,0.53), zenith=vec3(0.08,0.16,0.29);
        vec3 col=mix(horizon,zenith,pow(y,0.45));
        float sd=max(dot(d,sunDir),0.0);
        col += vec3(0.95,0.57,0.30)*(pow(sd,5.0)*0.32 + pow(sd,60.0)*0.65) * (1.0-y*0.45);
        vec2 uv=d.xz/(d.y+0.12);
        float c=fbm(uv*1.25+vec2(time*0.006,time*0.002));
        float c2=fbm(uv*3.1-vec2(time*0.009,0.0));
        float cloud=smoothstep(0.32,0.78,c*0.78+c2*0.22);
        vec3 cloudCol=mix(vec3(0.16,0.21,0.29),vec3(0.55,0.57,0.60),smoothstep(0.3,0.8,c2));
        cloudCol += vec3(0.65,0.38,0.20)*pow(sd,4.0);
        col=mix(col,cloudCol,cloud*smoothstep(0.0,0.16,d.y)*0.88);
        col=mix(horizon,col,smoothstep(-0.02,0.12,d.y));
        gl_FragColor=vec4(col,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(520, 48, 24), skyMat);
  sky.frustumCulled = false; sky.renderOrder = -10; sky.name = 'desktopSky';
  if (scene.userData.oldSky) scene.remove(scene.userData.oldSky);
  scene.add(sky);

  // Environment reflections from a small generated winter scene.
  const envScene = new THREE.Scene();
  const envSky = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 p; void main(){p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'varying vec3 p; void main(){vec3 d=normalize(p); vec3 c=mix(vec3(0.16,0.18,0.20),vec3(0.65,0.76,0.90),smoothstep(-0.2,0.3,d.y)); c+=vec3(2.5,1.8,1.1)*pow(max(dot(d,normalize(vec3(-0.5,0.3,-0.8))),0.0),12.0); gl_FragColor=vec4(c,1.0);}',
  }));
  envScene.add(envSky);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(envScene, 0.03).texture;
  scene.environmentIntensity = 0.55;
  pmrem.dispose();

  const fog = new THREE.Color().setRGB(0.38, 0.45, 0.53);
  scene.fog = new THREE.FogExp2(fog, 0.0085);
  scene.background = fog;
  hemi.color.set('#d5e5f7'); hemi.groundColor.set('#a09a90'); hemi.intensity = 1.35;
  sun.color.set('#ffe0bd'); sun.intensity = 3.0;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.035; sun.shadow.radius = 3;

  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const lights = [];
  const old = [];
  scene.traverse((o) => old.push(o));
  for (const o of old) {
    if (o.isDirectionalLight && o !== sun) o.intensity = 0.12;
    if (o.isPointLight && o !== player.flashLight && o.distance >= 10) {
      lights.push({ position: o.position.clone(), color: o.color.clone(), intensity: 9, distance: 13 });
      scene.remove(o); continue;
    }
    if (o.isSprite && o.material.depthTest === false) {
      o.material.depthTest = true; o.material.opacity = 0.45;
    }
    if (!o.isMesh) continue;
    const m = o.material;
    if (m && m.isMeshBasicMaterial && m.transparent && m.blending === THREE.AdditiveBlending) m.opacity = 0.35;
    if (m && m.isMeshLambertMaterial) {
      const kind = o.name || 'props';
      const n = new THREE.MeshStandardMaterial({
        map: m.map, color: m.color, vertexColors: m.vertexColors, side: m.side,
        roughness: kind === 'glass' ? 0.16 : kind === 'cars' ? 0.48 : 0.86,
        metalness: kind === 'cars' ? 0.38 : kind === 'glass' ? 0.35 : 0,
      });
      if (n.map) {
        n.map.anisotropy = aniso;
        if (kind !== 'terrain') { n.bumpMap = n.map; n.bumpScale = kind === 'brick' ? 0.06 : 0.035; }
      }
      addDetail(n, kind);
      o.material = n; m.dispose();
    } else if (m && m.isMeshBasicMaterial && !m.transparent && m.color && m.color.getHexString() === 'f2b35e') {
      m.color.setRGB(3.2, 1.75, 0.65);
    } else if (o.isSprite && m.depthTest === false) {
      m.depthTest = true; m.opacity = 0.55;
    }
  }

  // Additional yard and street details, merged by material.
  const batches = new Map();
  const materials = {
    dark: new THREE.MeshStandardMaterial({ color: '#252b30', roughness: 0.55, metalness: 0.55 }),
    wood: new THREE.MeshStandardMaterial({ color: '#66503e', roughness: 0.92 }),
    grass: new THREE.MeshStandardMaterial({ color: '#8b7c5c', roughness: 1, side: THREE.DoubleSide }),
    snow: new THREE.MeshStandardMaterial({ color: '#e3e9ee', roughness: 0.9 }),
    stone: new THREE.MeshStandardMaterial({ color: '#666b6c', roughness: 0.95 }),
    lamp: new THREE.MeshStandardMaterial({ color: '#ffd9a0', emissive: '#ffb45c', emissiveIntensity: 4, roughness: 0.3 }),
    red: new THREE.MeshStandardMaterial({ color: '#8d3d2b', roughness: 0.65, metalness: 0.3 }),
  };
  function put(kind, geo, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0, rx = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    const mat = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
    g.applyMatrix4(mat);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!batches.has(kind)) batches.set(kind, []);
    batches.get(kind).push(g);
  }
  const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 10);
  const rock = new THREE.DodecahedronGeometry(1, 0);
  const glow = glowTex('rgba(255,210,150,0.8)', 'rgba(255,150,60,0)');

  for (let z = 140; z <= 290; z += 25) {
    for (const side of [-1, 1]) {
      if ((Math.round(z / 25) + (side > 0 ? 1 : 0)) % 2) continue;
      const x = roadX(z) - CX + side * 5.9, Z = z - CZ;
      if (!isFree(x, Z, 0.4)) continue;
      const y = snowY(x, Z);
      put('dark', cyl, x, y + 2.5, Z, 0.075, 5, 0.075);
      put('dark', cyl, x, y + 0.2, Z, 0.16, 0.4, 0.16);
      const lx = x - side * 0.65;
      put('dark', box, x - side * 0.32, y + 4.95, Z, 0.75, 0.08, 0.08);
      put('dark', box, lx, y + 4.9, Z, 0.55, 0.12, 0.32);
      put('lamp', box, lx, y + 4.82, Z, 0.42, 0.06, 0.23);
      put('snow', box, lx, y + 4.98, Z, 0.56, 0.06, 0.33);
      lights.push({ position: new THREE.Vector3(lx, y + 4.5, Z), color: new THREE.Color('#ffbf78'), intensity: 32, distance: 18 });
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
      s.position.set(lx, y + 4.78, Z); s.scale.setScalar(1.8); scene.add(s);
      TREE_COLLIDERS.push({ x, z: Z, r: 0.15 });
    }
  }

  // Collect all warm windows so nearby houses cast real light.
  for (const o of old) {
    if (o.isMesh && o.material && o.material.isMeshBasicMaterial && !o.material.transparent && o.geometry.attributes.position && o.geometry.attributes.position.count === 6) {
      o.geometry.computeBoundingBox();
      const c = o.geometry.boundingBox.getCenter(new THREE.Vector3());
      if (!lights.some((l) => l.position.distanceTo(c) < 5)) lights.push({ position: c.add(new THREE.Vector3(0, 0, 0.8)), color: new THREE.Color('#ffb96e'), intensity: 7, distance: 10 });
    }
  }

  const chimneys = [];
  HOUSES.forEach((hb, i) => {
    const [x, z, w, d] = hb.h;
    const ccx = (w >= d ? x + w * 0.72 : x + w / 2) - CX;
    const ccz = (w >= d ? z + d / 2 : z + d * 0.28) - CZ;
    if (i % 4 === 0 && Math.hypot(ccx, ccz) < 85) chimneys.push(new THREE.Vector3(ccx, hb.gmax + hb.wallH + hb.rh + 1.3, ccz));
    // Firewood stacks beside houses.
    if (i % 3 === 0) {
      const X = x - CX - 0.65, Z = z - CZ + d * 0.5;
      if (Math.hypot(X, Z) < 80 && isFree(X, Z, 0.3)) {
        const y = groundY(X, Z);
        for (let row = 0; row < 3; row++) for (let k = 0; k < 5 - row; k++) {
          put('wood', cyl, X, y + 0.14 + row * 0.24, Z + k * 0.27 + row * 0.13, 0.12, 0.8, 0.12, 0, 0, Math.PI / 2);
        }
        put('snow', box, X, y + 0.77, Z + 0.53, 0.9, 0.09, 0.9);
      }
    }
  });

  const blade = new THREE.BufferGeometry();
  blade.setAttribute('position', new THREE.Float32BufferAttribute([-0.035, 0, 0, 0.035, 0, 0, 0.08, 0.55, 0.02, -0.035, 0, 0, 0.08, 0.55, 0.02, 0, 0, 0], 3));
  blade.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0], 2));
  blade.computeVertexNormals();
  for (let i = 0; i < 1500; i++) {
    const x = (R() - 0.5) * 170, z = (R() - 0.5) * 170;
    if (!isFree(x, z, 0.1) || distToRoads(x + CX, z + CZ) < 6.5) continue;
    const y = snowY(x, z);
    if (i % 5 === 0) {
      const s = 0.12 + R() * 0.3;
      put('stone', rock, x, y + s * 0.15, z, s * 1.4, s * 0.65, s, R() * 6);
      put('snow', rock, x, y + s * 0.43, z, s * 1.1, s * 0.25, s * 0.8, R() * 6);
    } else {
      for (let k = 0; k < 5; k++) put('grass', blade, x + (R() - 0.5) * 0.3, y - 0.03, z + (R() - 0.5) * 0.3, 1, 0.5 + R() * 1.1, 1, R() * 6.28, (R() - 0.5) * 0.5, (R() - 0.5) * 0.5);
    }
  }
  for (const [kind, list] of batches) {
    // Copy tightly packed attributes before merging.
    for (let i = 0; i < list.length; i++) {
      const clean = new THREE.BufferGeometry();
      for (const name of ['position', 'normal', 'uv']) {
        const a = list[i].attributes[name];
        clean.setAttribute(name, new THREE.BufferAttribute(new Float32Array(a.array), a.itemSize));
      }
      list[i].dispose(); list[i] = clean;
    }
    const merged = mergeGeometries(list, false);
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, materials[kind]);
    mesh.castShadow = kind !== 'grass' && kind !== 'lamp'; mesh.receiveShadow = true;
    mesh.name = 'detail-' + kind; scene.add(mesh);
    list.forEach((g) => g.dispose());
  }

  // Fixed light count avoids shader recompilation as the player moves.
  const pool = [];
  for (let i = 0; i < 8; i++) {
    const l = new THREE.PointLight('#ffbf78', 0, 14, 1.6); scene.add(l); pool.push(l);
  }
  const flashlight = new THREE.SpotLight('#fff1d6', 0, 42, 0.43, 0.65, 1.3);
  scene.add(flashlight, flashlight.target);

  // Chimney smoke.
  const smokeTex = glowTex('rgba(210,215,220,0.55)', 'rgba(210,215,220,0)');
  const smoke = [];
  for (const c of chimneys) for (let k = 0; k < 7; k++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, depthWrite: false, opacity: 0 }));
    scene.add(s); smoke.push({ s, c, offset: k / 7 + R() * 0.1 });
  }

  // Persistent footprints.
  const fc = document.createElement('canvas'); fc.width = 32; fc.height = 64;
  const fg = fc.getContext('2d'); fg.fillStyle = 'rgba(255,255,255,1)';
  fg.beginPath(); fg.ellipse(16, 22, 10, 17, 0, 0, Math.PI * 2); fg.ellipse(16, 49, 8, 10, 0, 0, Math.PI * 2); fg.fill();
  const footTex = new THREE.CanvasTexture(fc);
  const footGeo = new THREE.PlaneGeometry(0.17, 0.32); footGeo.rotateX(-Math.PI / 2);
  const footMat = new THREE.MeshBasicMaterial({ color: '#526477', map: footTex, transparent: true, opacity: 0.42, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const MAXF = 160;
  const feet = new THREE.InstancedMesh(footGeo, footMat, MAXF);
  feet.frustumCulled = false; feet.count = 0; feet.renderOrder = 1; scene.add(feet);
  let footIndex = 0, footDist = 0, footSide = 1;
  const lastPlayer = player.pos.clone(), dummy = new THREE.Object3D();

  function clearFootprints() { feet.count = 0; footIndex = 0; footDist = 0; lastPlayer.copy(player.pos); }
  function addFootprint(onStep) {
    const dx = player.pos.x - lastPlayer.x, dz = player.pos.z - lastPlayer.z;
    const d = Math.hypot(dx, dz); lastPlayer.copy(player.pos);
    if (d > 3) return;
    footDist += d;
    if (footDist < 0.72) return;
    footDist = 0; footSide *= -1;
    const a = Math.atan2(dx, dz);
    const x = player.pos.x + Math.cos(a) * 0.13 * footSide, z = player.pos.z - Math.sin(a) * 0.13 * footSide;
    dummy.position.set(x, snowY(x, z) + 0.025, z);
    const e = 0.2;
    const nx = snowY(x - e, z) - snowY(x + e, z), nz = snowY(x, z - e) - snowY(x, z + e);
    const normal = new THREE.Vector3(nx, 2 * e, nz).normalize();
    dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
    dummy.rotateY(a);
    dummy.updateMatrix();
    feet.setMatrixAt(footIndex, dummy.matrix); feet.instanceMatrix.needsUpdate = true;
    footIndex = (footIndex + 1) % MAXF; feet.count = Math.min(MAXF, feet.count + 1);
    if (onStep) onStep();
  }

  const size = renderer.getSize(new THREE.Vector2());
  // MSAA render targets are expensive on Intel UHD — keep samples off; SMAA covers Ultra.
  const target = new THREE.WebGLRenderTarget(Math.max(1, size.x), Math.max(1, size.y), { type: THREE.HalfFloatType, samples: 0 });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const ao = new GTAOPass(scene, camera, size.x, size.y);
  ao.updateGtaoMaterial({ radius: 0.65, distanceExponent: 1.5, thickness: 1.2, scale: 1.0, samples: 12, distanceFallOff: 1.0, screenSpaceRadius: false });
  ao.blendIntensity = 0.85;
  const origOverride = ao.overrideVisibility.bind(ao);
  ao.overrideVisibility = () => {
    origOverride();
    scene.traverse((o) => {
      if (o === sky || o.isSprite || o.isPoints || o.isLine || (o.material && o.material.transparent)) {
        if (!ao._visibilityCache.has(o)) ao._visibilityCache.set(o, o.visible);
        o.visible = false;
      }
    });
  };
  composer.addPass(ao);
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.25, 0.45, 1.1);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const grade = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, time, grain: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float time; uniform float grain; varying vec2 vUv;
      void main(){
        vec4 c=texture2D(tDiffuse,vUv);
        float l=dot(c.rgb,vec3(0.2126,0.7152,0.0722));
        c.rgb=mix(vec3(l),c.rgb,1.06);
        c.rgb += (vec3(-0.008,0.002,0.014))*(1.0-l);
        vec2 q=vUv-0.5; float v=smoothstep(0.25,0.78,length(q*vec2(1.0,0.85)));
        c.rgb*=1.0-v*0.30;
        float n=fract(sin(dot(vUv*vec2(1920.0,1080.0)+fract(time)*61.0,vec2(12.9898,78.233)))*43758.5453);
        c.rgb+=(n-0.5)*0.012*grain;
        gl_FragColor=c;
      }`,
  });
  composer.addPass(grade);
  const smaa = new SMAAPass(); composer.addPass(smaa);

  let quality = 'medium', usePost = false, lightTimer = 0;
  const _flashDir = new THREE.Vector3();
  const _flashLift = new THREE.Vector3(0, 1.45, 0);
  const _lightScratch = [];
  function usesPost(q) { return q === 'high' || q === 'ultra'; }
  function setQuality(q) {
    quality = q;
    usePost = usesPost(q);
    ao.enabled = q === 'ultra';
    bloom.enabled = q === 'high' || q === 'ultra';
    smaa.enabled = q === 'ultra';
    grade.enabled = usePost;
    grade.uniforms.grain.value = q === 'ultra' ? 1 : 0.55;
    const active = q === 'low' || q === 'performance' ? 3 : q === 'medium' ? 5 : q === 'high' ? 6 : 8;
    pool.forEach((l, i) => { l.visible = i < active; if (i >= active) l.intensity = 0; });
    scene.fog.density = (q === 'low' || q === 'performance') ? 0.0135 : 0.0105;
    lightTimer = 0;
    if (usePost) resize();
  }
  function resize() {
    if (!usePost) return;
    const s = renderer.getSize(new THREE.Vector2());
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(Math.max(1, s.x), Math.max(1, s.y));
  }

  let elapsed = 0;
  function update(dt, playing, flashOn, onStep) {
    elapsed += dt; time.value = elapsed;
    sky.position.copy(camera.position);
    lightTimer -= dt;
    if (lightTimer <= 0) {
      lightTimer = quality === 'ultra' ? 0.18 : 0.28;
      while (_lightScratch.length < lights.length) _lightScratch.push({ l: null, d: 0 });
      for (let i = 0; i < lights.length; i++) {
        _lightScratch[i].l = lights[i];
        _lightScratch[i].d = lights[i].position.distanceToSquared(player.pos);
      }
      _lightScratch.length = lights.length;
      _lightScratch.sort((a, b) => a.d - b.d);
      pool.forEach((p, i) => {
        const item = _lightScratch[i];
        if (!item || !p.visible) { p.intensity = 0; return; }
        p.position.copy(item.l.position); p.color.copy(item.l.color); p.distance = item.l.distance;
        p.userData.base = item.l.intensity;
      });
    }
    pool.forEach((p, i) => {
      if (!p.visible) { p.intensity = 0; return; }
      const d = Math.sqrt(p.position.distanceToSquared(player.pos));
      p.intensity = (p.userData.base || 0) * (1 - THREE.MathUtils.smoothstep(d, 35, 60)) * (0.97 + 0.03 * Math.sin(elapsed * 7 + i * 2));
    });
    for (const sm of smoke) {
      const near = sm.c.distanceToSquared(player.pos) < 110 * 110;
      sm.s.visible = near && quality !== 'low' && quality !== 'performance';
      if (!sm.s.visible) continue;
      const t = (elapsed * 0.12 + sm.offset) % 1;
      sm.s.position.set(sm.c.x + t * 2.8 + Math.sin(t * 5 + sm.offset * 9) * 0.2, sm.c.y + t * 5.5, sm.c.z + t * 0.8);
      sm.s.scale.setScalar(0.5 + t * 2.8);
      sm.s.material.opacity = Math.sin(t * Math.PI) * 0.32;
    }
    camera.getWorldDirection(_flashDir);
    flashlight.position.copy(player.pos).add(_flashLift);
    flashlight.target.position.copy(flashlight.position).addScaledVector(_flashDir, 15);
    flashlight.intensity = flashOn ? 65 : 0;
    if (playing) addFootprint(onStep);
  }
  function render(dt) {
    // Low / Medium / Performance: direct render — no EffectComposer, SSAO, or Bloom.
    if (!usePost) renderer.render(scene, camera);
    else composer.render(dt);
  }
  return { setQuality, resize, update, render, clearFootprints, usesPost: () => usePost };
}
