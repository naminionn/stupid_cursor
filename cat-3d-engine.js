/* =========================================================================
   Cat Cursor 3D Desktop — Plush Seamless 3D SkinnedMesh Pet Engine
   - Sculpted single-mesh organic head (vertex-displaced high-res sphere, ZERO seam!)
   - Smooth rounded ellipsoid SkinnedMesh torso (sqrt(1-u^2) profile, ZERO pointy ends!)
   - Deeply tucked smooth rounded limbs & tail (ZERO floating caps or gaps!)
   - Flush glossy kawaii eyes + tiny cute nose + distinct species anatomy
   ========================================================================= */

import * as THREE from './vendor/three.module.js';

export const PET_PRESETS = {
  'orange-tabby': {
    id: 'orange-tabby',
    name: 'Mèo Mướp Cam',
    species: 'cat',
    coat: '#f2993f',
    accent: '#c96818',
    belly: '#fff3e2',
    earInner: '#f7b2ad',
    eyeRing: '#f5b82e',
    nose: '#f08294',
    stripes: true,
  },
  'black-cat': {
    id: 'black-cat',
    name: 'Mèo Đen',
    species: 'cat',
    coat: '#282830',
    accent: '#18181f',
    belly: '#363642',
    earInner: '#634850',
    eyeRing: '#f5c518',
    nose: '#f48fb1',
  },
  tuxedo: {
    id: 'tuxedo',
    name: 'Mèo Tuxedo',
    species: 'cat',
    coat: '#23262f',
    accent: '#15171e',
    belly: '#ffffff',
    earInner: '#f2a7b3',
    eyeRing: '#5ec972',
    nose: '#f08294',
    whitePaws: true,
  },
  calico: {
    id: 'calico',
    name: 'Mèo Tam Thể',
    species: 'cat',
    coat: '#fff9f0',
    accent: '#e88735',
    patch2: '#2e2b2b',
    belly: '#ffffff',
    earInner: '#f7b2ad',
    eyeRing: '#e8a832',
    nose: '#f08294',
    calico: true,
  },
  'white-cat': {
    id: 'white-cat',
    name: 'Mèo Trắng',
    species: 'cat',
    coat: '#f7f7fa',
    accent: '#e2e4ec',
    belly: '#ffffff',
    earInner: '#f9b8c2',
    eyeRing: '#58b4f5',
    nose: '#f598a8',
  },
  shiba: {
    id: 'shiba',
    name: 'Chó Shiba',
    species: 'dog',
    coat: '#e59a47',
    accent: '#c47427',
    belly: '#fff5e4',
    earInner: '#f2c1a7',
    eyeRing: '#3b2b20',
    nose: '#221d1c',
  },
  'red-panda': {
    id: 'red-panda',
    name: 'Gấu Trúc Đỏ',
    species: 'red-panda',
    coat: '#c9532b',
    accent: '#3b241d',
    belly: '#321e18',
    earInner: '#fff7ed',
    eyeRing: '#2e1d18',
    nose: '#211917',
    ringTail: true,
  },
  'grey-rabbit': {
    id: 'grey-rabbit',
    name: 'Thỏ Xám',
    species: 'rabbit',
    coat: '#b8bdc7',
    accent: '#8f96a3',
    belly: '#f5f6f8',
    earInner: '#f7b8c4',
    eyeRing: '#3e3342',
    nose: '#f28fa3',
  },
  chiikawa: {
    id: 'chiikawa',
    name: 'Chiikawa',
    species: 'chiikawa-biped',
    variant: 'chiikawa',
    coat: '#f5f6f3',
    accent: '#e5929d',
    belly: '#f5f6f3',
    earInner: '#f5f6f3',
    eyeRing: '#221e1d',
    nose: '#221e1d',
  },
  hachiware: {
    id: 'hachiware',
    name: 'Hachiware',
    species: 'chiikawa-biped',
    variant: 'hachiware',
    coat: '#ffffff',
    accent: '#59a9f5',
    belly: '#ffffff',
    earInner: '#59a9f5',
    eyeRing: '#1a1615',
    nose: '#1a1615',
  },
  usagi: {
    id: 'usagi',
    name: 'Usagi',
    species: 'chiikawa-biped',
    variant: 'usagi',
    coat: '#e6d6aa',
    accent: '#f5a9c8',
    belly: '#e6d6aa',
    earInner: '#f5a9c8',
    eyeRing: '#1a1615',
    nose: '#1a1615',
  },
  'dr-doom': {
    id: 'dr-doom',
    name: 'Dr. Doom',
    species: 'dr-doom',
    variant: 'dr-doom',
    coat: '#487b45',
    accent: '#9aa2ab',
    belly: '#3b6839',
    earInner: '#eab824',
    eyeRing: '#c85a17',
    nose: '#7d858e',
  },
  'spider-man': {
    id: 'spider-man',
    name: 'Spider-Man',
    species: 'spider-man',
    variant: 'spider-man',
    coat: '#df2626',
    accent: '#1e5ec2',
    belly: '#1e5ec2',
    earInner: '#ffffff',
    eyeRing: '#141418',
    nose: '#df2626',
  },
  draconia: {
    id: 'draconia',
    name: 'Draconia Malfoy',
    species: 'draconia',
    variant: 'draconia',
    coat: '#edd38c',
    accent: '#1f6d43',
    belly: '#27292e',
    earInner: '#fce4d6',
    eyeRing: '#38984c',
    nose: '#e8bba8',
  },
  'captain-america': {
    id: 'captain-america',
    name: 'Captain America',
    species: 'captain-america',
    variant: 'captain-america',
    coat: '#1976d2',
    accent: '#d62828',
    belly: '#ffffff',
    earInner: '#f7cbb2',
    eyeRing: '#18181b',
    nose: '#e6b196',
  },
  'iron-man': {
    id: 'iron-man',
    name: 'Iron Man',
    species: 'iron-man',
    variant: 'iron-man',
    coat: '#c91c1c',
    accent: '#f2c94c',
    belly: '#7dd3fc',
    earInner: '#a81414',
    eyeRing: '#38bdf8',
    nose: '#f2c94c',
  },
  thor: {
    id: 'thor',
    name: 'Thor',
    species: 'thor',
    variant: 'thor',
    coat: '#b82020',
    accent: '#b4bcc6',
    belly: '#4a3d35',
    earInner: '#f5ccb4',
    eyeRing: '#38bdf8',
    nose: '#e4b396',
  },
  goku: {
    id: 'goku',
    name: 'Goku',
    species: 'goku',
    variant: 'goku',
    coat: '#f38624',
    accent: '#1d5fb8',
    belly: '#1d5fb8',
    earInner: '#f6cab0',
    eyeRing: '#18181b',
    nose: '#e2ae90',
  },
  'goku-ssj2': {
    id: 'goku-ssj2',
    name: 'Goku SSJ2',
    species: 'goku',
    variant: 'goku-ssj2',
    coat: '#ee6c1a',
    accent: '#facc15',
    belly: '#1b4fa0',
    earInner: '#f6cab0',
    eyeRing: '#14b8a6',
    nose: '#e2ae90',
  },
  'goku-ssj3': {
    id: 'goku-ssj3',
    name: 'Goku SSJ3',
    species: 'goku',
    variant: 'goku-ssj3',
    coat: '#ee6c1a',
    accent: '#fde047',
    belly: '#1b4fa0',
    earInner: '#f6cab0',
    eyeRing: '#14b8a6',
    nose: '#e2ae90',
  },
};

export class CatSound {
  constructor() {
    this.ctx = null;
  }

  _ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  play(type, volume = 0.45) {
    if (volume <= 0.01) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(Math.min(0.6, volume * 0.45), now);
    master.connect(ctx.destination);

    if (type === 'meow') {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.28);
      osc.frequency.exponentialRampToValueAtTime(430, now + 0.44);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1100, now);
      filter.frequency.exponentialRampToValueAtTime(1600, now + 0.16);
      filter.frequency.exponentialRampToValueAtTime(900, now + 0.44);
      filter.Q.value = 2.2;

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.9, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.48);
    } else if (type === 'paw') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(135, now + 0.06);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'purr') {
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115, now);
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(26, now);
      lfoGain.gain.setValueAtTime(0.25, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.35, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      lfo.start(now);
      osc.stop(now + 0.58);
      lfo.stop(now + 0.58);
    } else if (type === 'dizzy') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(720, now);
      osc.frequency.exponentialRampToValueAtTime(360, now + 0.25);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.4);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.6);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.35, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.64);
    }
  }
}

function mat(hex, roughness = 0.78, vertexColors = false) {
  return new THREE.MeshStandardMaterial({
    color: vertexColors ? 0xffffff : new THREE.Color(hex),
    vertexColors,
    roughness,
    metalness: 0.0,
  });
}

function boneMat(hex) {
  return new THREE.MeshBasicMaterial({
    color: new THREE.Color(hex),
    depthTest: false,
    transparent: true,
    opacity: 0.92,
  });
}

function addBoneVisual(parent, toVec, colorHex, boneVisuals) {
  const grp = new THREE.Group();
  grp.renderOrder = 999;
  const joint = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), boneMat(colorHex));
  joint.renderOrder = 999;
  grp.add(joint);

  if (toVec && toVec.length() > 0.01) {
    const len = toVec.length();
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, len, 8), boneMat(colorHex));
    stick.position.copy(toVec).multiplyScalar(0.5);
    stick.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), toVec.clone().normalize());
    stick.renderOrder = 999;
    grp.add(stick);
  }
  parent.add(grp);
  boneVisuals.push(grp);
}

function blendColor(c1, c2, t) {
  return new THREE.Color().copy(c1).lerp(c2, Math.max(0, Math.min(1, t)));
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// =========================================================================
// Smooth Lofted SkinnedMesh Generator (with guaranteed outward normals)
// =========================================================================
function buildSeamlessLoftGeometry(rings, radialSegs = 28) {
  const positions = [];
  const colors = [];
  const skinIndices = [];
  const skinWeights = [];
  const indices = [];

  const numRings = rings.length;
  for (let r = 0; r < numRings; r++) {
    const ring = rings[r];
    for (let s = 0; s <= radialSegs; s++) {
      const theta = (s / radialSegs) * Math.PI * 2;
      const cy = Math.cos(theta);
      const sz = Math.sin(theta);

      const ry = cy >= 0 ? ring.ryTop : ring.ryBot;
      const px = ring.x;
      const py = ring.y + cy * ry;
      const pz = ring.z + sz * ring.rz;

      positions.push(px, py, pz);
      const c = ring.colorFn ? ring.colorFn(px, py, pz, theta, r / (numRings - 1)) : ring.color;
      colors.push(c.r, c.g, c.b);
      skinIndices.push(ring.b0, ring.b1, 0, 0);
      skinWeights.push(ring.w0, ring.w1, 0, 0);
    }
  }

  const stride = radialSegs + 1;
  const forwardX = rings.length > 1 && rings[rings.length - 1].x >= rings[0].x;
  for (let r = 0; r < numRings - 1; r++) {
    for (let s = 0; s < radialSegs; s++) {
      const a = r * stride + s;
      const b = a + stride;
      const c = b + 1;
      const d = a + 1;
      if (forwardX) {
        indices.push(a, d, b);
        indices.push(b, d, c);
      } else {
        indices.push(a, b, d);
        indices.push(b, c, d);
      }
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
  geom.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

// =========================================================================
// Plush Pillowy Tucked Leg (smooth hemisphere top deeply inside torso + round paw)
// ZERO mushroom caps, ZERO flat wafer paws!
// =========================================================================
function buildPlushLeg(parentBone, attachPos, opts, boneColor, boneVisuals) {
  const { upperLen, lowerLen, radius, pawLen, coatCol, pawCol, isHindRabbit } = opts;

  const legRoot = new THREE.Group();
  legRoot.position.copy(attachPos);
  parentBone.add(legRoot);

  const upper = new THREE.Bone();
  legRoot.add(upper);

  const lower = new THREE.Bone();
  lower.position.set(isHindRabbit ? 0.05 : 0, -upperLen, 0);
  upper.add(lower);

  const paw = new THREE.Bone();
  paw.position.set(isHindRabbit ? 0.09 : 0.025, -lowerLen, 0);
  lower.add(paw);

  addBoneVisual(upper, lower.position.clone(), boneColor, boneVisuals);
  addBoneVisual(lower, paw.position.clone(), boneColor, boneVisuals);

  // Build a smooth, pill-shaped continuous vertical capsule from y = +radius (deep inside torso!)
  // down to y = -(upperLen + lowerLen + radius*0.65) (soft round paw!)
  const topY = radius * 0.9;
  const botY = -(upperLen + lowerLen);
  const pawDrop = radius * 0.72;
  const steps = 18;
  const rings = [];

  for (let i = 0; i <= steps; i++) {
    const f = i / steps; // 0 = top dome inside body, 1 = bottom center of paw
    let y, rx, rz, x = 0;

    if (f < 0.22) {
      // Smooth hemispherical dome top tucked completely inside torso!
      const u = 1 - f / 0.22; // 1 -> 0
      const dome = Math.sqrt(Math.max(0.0001, 1 - u * u));
      y = u * topY;
      rx = radius * 1.15 * dome;
      rz = radius * 1.15 * dome;
    } else if (f < 0.78) {
      // Smooth plush leg shaft
      const t = (f - 0.22) / 0.56;
      y = THREE.MathUtils.lerp(0, botY, t);
      const r = THREE.MathUtils.lerp(radius * 1.12, radius * 0.88, t);
      rx = isHindRabbit ? r * 1.15 : r;
      rz = r;
      x = isHindRabbit ? Math.sin(t * Math.PI) * 0.05 + t * 0.06 : t * 0.02;
    } else {
      // Smooth rounded pillowy paw dome at bottom!
      const u = (f - 0.78) / 0.22; // 0 -> 1
      const dome = Math.sqrt(Math.max(0.0001, 1 - u * u));
      y = botY - u * pawDrop;
      const pawR = radius * 0.92;
      rx = (pawR + pawLen * (1 - u * 0.35)) * dome;
      rz = pawR * 1.02 * dome;
      x = (isHindRabbit ? 0.09 : 0.03) + pawLen * 0.38 * (1 - u * 0.5);
    }

    // Smooth skin weights across upper(0), lower(1), paw(2)
    let b0 = 0, b1 = 1, w0 = 1, w1 = 0;
    if (f < 0.36) {
      b0 = 0; b1 = 1; w0 = 1; w1 = 0;
    } else if (f < 0.68) {
      const blend = (f - 0.36) / 0.32;
      b0 = 0; b1 = 1; w0 = 1 - blend; w1 = blend;
    } else if (f < 0.86) {
      const blend = (f - 0.68) / 0.18;
      b0 = 1; b1 = 2; w0 = 1 - blend; w1 = blend;
    } else {
      b0 = 2; b1 = 1; w0 = 1; w1 = 0;
    }

    const col = f > 0.74 ? blendColor(coatCol, pawCol, smoothstep(0.74, 0.9, f)) : coatCol;
    rings.push({ x, y, rx, rz, b0, b1, w0, w1, col });
  }

  const radialSegs = 18;
  const positions = [];
  const colors = [];
  const skinIndices = [];
  const skinWeights = [];
  const indices = [];

  for (let r = 0; r < rings.length; r++) {
    const ring = rings[r];
    for (let s = 0; s <= radialSegs; s++) {
      const theta = (s / radialSegs) * Math.PI * 2;
      positions.push(ring.x + Math.cos(theta) * ring.rx, ring.y, Math.sin(theta) * ring.rz);
      colors.push(ring.col.r, ring.col.g, ring.col.b);
      skinIndices.push(ring.b0, ring.b1, 0, 0);
      skinWeights.push(ring.w0, ring.w1, 0, 0);
    }
  }
  const stride = radialSegs + 1;
  for (let r = 0; r < rings.length - 1; r++) {
    for (let s = 0; s < radialSegs; s++) {
      const a = r * stride + s;
      const b = a + stride;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
  geom.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
  geom.setIndex(indices);
  geom.computeVertexNormals();

  const mesh = new THREE.SkinnedMesh(geom, mat('#ffffff', 0.78, true));
  legRoot.add(mesh);
  legRoot.updateMatrixWorld(true);
  mesh.bind(new THREE.Skeleton([upper, lower, paw]));

  return { upper, lower, paw };
}

// =========================================================================
// Plush Seamless Tail (deeply rooted inside rounded rump!)
// =========================================================================
function buildSeamlessTail(pelvisBone, species, palette, boneVisuals) {
  const coatCol = new THREE.Color(palette.coat);
  const accentCol = new THREE.Color(palette.accent);
  const bellyCol = new THREE.Color(palette.belly);

  if (species === 'rabbit') {
    const puff = new THREE.Bone();
    puff.position.set(-0.32, 0.08, 0);
    pelvisBone.add(puff);
    const puffMesh = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 18), mat(palette.belly, 0.85));
    puffMesh.scale.set(0.95, 1.0, 1.08);
    puff.add(puffMesh);
    addBoneVisual(puff, new THREE.Vector3(-0.18, 0.06, 0), '#f472b6', boneVisuals);
    return [puff];
  }

  // Root tail slightly INSIDE the plush rounded rump so there is ZERO gap!
  const tailRoot = new THREE.Group();
  tailRoot.position.set(-0.24, 0.12, 0);
  pelvisBone.add(tailRoot);

  const isRedPanda = species === 'red-panda';
  const isDog = species === 'dog';
  const segLen = isRedPanda ? 0.27 : isDog ? 0.20 : 0.22;

  const tailBones = [];
  let parent = tailRoot;
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Bone();
    b.position.set(i === 0 ? 0 : -segLen, 0, 0);
    parent.add(b);
    addBoneVisual(b, new THREE.Vector3(-segLen, 0, 0), '#f472b6', boneVisuals);
    tailBones.push(b);
    parent = b;
  }

  const totalLen = segLen * 4;
  const steps = 24;
  const rings = [];
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const x = -f * totalLen;

    // Smooth hemispherical end caps on both ends
    let cap = 1;
    if (f < 0.08) cap = Math.sqrt(Math.max(0.0001, 1 - Math.pow(1 - f / 0.08, 2)));
    else if (f > 0.88) cap = Math.sqrt(Math.max(0.0001, 1 - Math.pow((f - 0.88) / 0.12, 2)));

    let baseR;
    if (isRedPanda) {
      baseR = 0.14 + Math.sin(f * Math.PI) * 0.13;
    } else if (isDog) {
      baseR = 0.135 * (1 - f * 0.25) + Math.sin(f * Math.PI) * 0.035;
    } else {
      baseR = 0.115 * (1 - f * 0.22);
    }
    const r = baseR * cap;

    const posF = f * 3;
    const b0 = Math.min(3, Math.floor(posF));
    const b1 = Math.min(3, b0 + 1);
    const w1 = posF - b0;
    const w0 = 1 - w1;

    const colorFn = (_px, _py, _pz, theta, frac) => {
      if (isRedPanda) {
        const s = smoothstep(-0.15, 0.15, Math.sin(frac * Math.PI * 9));
        return blendColor(accentCol, coatCol, s);
      }
      if (isDog) {
        const under = smoothstep(-0.1, -0.5, Math.cos(theta));
        return blendColor(coatCol, bellyCol, under * 0.85);
      }
      if (palette.stripes) {
        const s = smoothstep(0.25, 0.55, Math.sin(frac * Math.PI * 8));
        return blendColor(coatCol, accentCol, s * 0.85);
      }
      return coatCol;
    };

    rings.push({ x, y: 0, z: 0, ryTop: r, ryBot: r, rz: r, b0, b1, w0, w1, colorFn });
  }

  const geom = buildSeamlessLoftGeometry(rings, 18);
  const mesh = new THREE.SkinnedMesh(geom, mat('#ffffff', 0.8, true));
  tailRoot.add(mesh);
  tailRoot.updateMatrixWorld(true);
  mesh.bind(new THREE.Skeleton(tailBones));

  return tailBones;
}

// =========================================================================
// SINGLE-MESH ORGANIC SCULPTED HEAD (ZERO seams between skull, cheeks, snout!)
// Vertex-displaces one smooth high-res sphere with soft Gaussian bumps & vertex colors
// =========================================================================
function buildSculptedSingleMeshHead(head, species, palette, chub, bones, boneVisuals) {
  const coatCol = new THREE.Color(palette.coat);
  const accentCol = new THREE.Color(palette.accent);
  const bellyCol = new THREE.Color(palette.belly);
  const patch2Col = new THREE.Color(palette.patch2 || '#2e2b2b');
  const creamCol = new THREE.Color('#fff8ee');

  const coatM = mat(palette.coat);
  const earInnerM = mat(palette.earInner);
  const noseM = mat(palette.nose, 0.25);
  const eyeRingM = mat(palette.eyeRing, 0.16);
  const pupilM = mat('#121218', 0.08);
  const whiteM = mat('#ffffff', 0.05);
  const mouthInM = mat('#e86c84', 0.45);
  const creamM = mat('#fff8ee', 0.78);

  const headChub = 0.94 + chub * 0.09;

  // High-res unit sphere we organically sculpt into each species' exact 3D head shape!
  const geom = new THREE.SphereGeometry(0.45, 36, 28);
  const pos = geom.attributes.position;
  const colArr = new Float32Array(pos.count * 3);

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Normalized direction on unit sphere
    const len = Math.hypot(x, y, z) || 1;
    const nx = x / len;
    const ny = y / len;
    const nz = z / len;

    let col = coatCol.clone();

    if (species === 'dog') {
      // ---- SHIBA INU: Smooth sculpted fox-like tapered snout + wide marshmallow cheeks! ----
      x *= 1.02;
      y *= 0.94;
      z *= 1.12 * headChub;

      // Smooth protruding dog snout on front (+X, slightly below center)
      const snoutMask = Math.exp(-((ny + 0.16) ** 2 / 0.16 + (nz ** 2) / 0.16)) * smoothstep(0.2, 0.85, nx);
      x += snoutMask * 0.24;
      y -= snoutMask * 0.03;

      // Wide fluffy Shiba cheeks on lower sides
      const cheekMask = Math.exp(-((ny + 0.24) ** 2 / 0.14 + (Math.abs(nz) - 0.62) ** 2 / 0.16)) * smoothstep(-0.2, 0.5, nx);
      z += Math.sign(nz) * cheekMask * 0.11;
      y -= cheekMask * 0.02;

      // Soft cream Shiba lower-face & cheek coloration (urajiro markings!)
      const urajiro = smoothstep(-0.02, -0.32, ny - Math.abs(nz) * 0.15) * smoothstep(-0.15, 0.35, nx);
      col = blendColor(col, creamCol, urajiro * 0.95);

      // Cute cream eyebrow dots
      const browDist = Math.hypot(nx - 0.68, ny - 0.48, Math.abs(nz) - 0.34);
      const brow = 1 - smoothstep(0.08, 0.18, browDist);
      col = blendColor(col, creamCol, brow * 0.92);
    } else if (species === 'red-panda') {
      // ---- RED PANDA: Soft wide panda head + short muzzle + iconic white mask & tear marks ----
      x *= 0.98;
      y *= 0.92;
      z *= 1.16 * headChub;

      const snoutMask = Math.exp(-((ny + 0.18) ** 2 / 0.15 + (nz ** 2) / 0.18)) * smoothstep(0.3, 0.9, nx);
      x += snoutMask * 0.14;

      // White cheek & muzzle mask
      const lowerMask = smoothstep(0.02, -0.28, ny) * smoothstep(0.1, 0.6, nx);
      col = blendColor(col, creamCol, lowerMask * 0.95);

      // Dark russet tear stripes under eyes
      const tearDist = Math.hypot(nx - 0.72, ny + 0.14, Math.abs(nz) - 0.36);
      const tear = 1 - smoothstep(0.12, 0.24, tearDist);
      col = blendColor(col, accentCol, tear * 0.85);

      // White eyebrow spots
      const browDist = Math.hypot(nx - 0.68, ny - 0.48, Math.abs(nz) - 0.36);
      const brow = 1 - smoothstep(0.09, 0.19, browDist);
      col = blendColor(col, creamCol, brow * 0.95);
    } else if (species === 'rabbit') {
      // ---- GREY RABBIT: Soft rounded oval bunny head + chubby cheeks ----
      x *= 1.06;
      y *= 0.95;
      z *= 1.06 * headChub;

      const cheekMask = Math.exp(-((ny + 0.22) ** 2 / 0.16 + (Math.abs(nz) - 0.5) ** 2 / 0.18)) * smoothstep(0.0, 0.6, nx);
      z += Math.sign(nz) * cheekMask * 0.08;
      x += cheekMask * 0.04;

      const bellyFace = smoothstep(-0.08, -0.38, ny) * smoothstep(0.15, 0.65, nx);
      col = blendColor(col, bellyCol, bellyFace * 0.85);
    } else {
      // ---- CAT: Super plush round mochi head + soft chubby cheeks ----
      x *= 0.96;
      y *= 0.90;
      z *= 1.14 * headChub;

      // Soft puffy cheeks & subtle muzzle
      const cheekMask = Math.exp(-((ny + 0.24) ** 2 / 0.16 + (Math.abs(nz) - 0.45) ** 2 / 0.22)) * smoothstep(0.1, 0.7, nx);
      z += Math.sign(nz) * cheekMask * 0.06;
      x += cheekMask * 0.05;

      if (palette.id === 'tuxedo') {
        const tuxMuzzle = smoothstep(-0.06, -0.32, ny) * smoothstep(0.28, 0.72, nx);
        col = blendColor(col, bellyCol, tuxMuzzle * 0.96);
      } else if (palette.calico) {
        if (ny > -0.1 && nz < -0.05 && nx > -0.4) {
          col = blendColor(col, accentCol, smoothstep(-0.05, -0.25, nz) * smoothstep(-0.1, 0.15, ny));
        }
        if (ny > 0.0 && nz > 0.08) {
          col = blendColor(col, patch2Col, smoothstep(0.08, 0.28, nz) * smoothstep(0.0, 0.2, ny));
        }
      } else if (palette.stripes) {
        // Soft tabby forehead stripes
        if (ny > 0.42 && nx > 0.15 && Math.abs(nz) < 0.42) {
          const s = smoothstep(0.45, 0.75, Math.cos(nz * 22));
          col = blendColor(col, accentCol, s * 0.75 * smoothstep(0.42, 0.62, ny));
        }
      }
    }

    pos.setXYZ(i, x, y, z);
    colArr[i * 3] = col.r;
    colArr[i * 3 + 1] = col.g;
    colArr[i * 3 + 2] = col.b;
  }

  geom.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
  geom.computeVertexNormals();

  const headMesh = new THREE.Mesh(geom, mat('#ffffff', 0.78, true));
  head.add(headMesh);

  // ---- TINY CUTE NOSE (flush at tip of face/snout!) ----
  const noseX = species === 'dog' ? 0.66 : species === 'red-panda' ? 0.56 : species === 'rabbit' ? 0.48 : 0.44;
  const noseY = species === 'dog' ? -0.06 : -0.055;
  const noseR = species === 'dog' ? 0.048 : 0.036;
  const nose = new THREE.Mesh(new THREE.SphereGeometry(noseR, 14, 12), noseM);
  nose.position.set(noseX, noseY, 0);
  nose.scale.set(0.75, 0.68, 1.2);
  head.add(nose);

  // Animated lower jaw / mouth (or Shiba cute little pink tongue!)
  const jaw = new THREE.Group();
  jaw.position.set(noseX - 0.08, -0.14, 0);
  head.add(jaw);
  bones.jaw = jaw;
  const jMesh = new THREE.Mesh(new THREE.SphereGeometry(species === 'dog' ? 0.068 : 0.085, 12, 10), mouthInM);
  jMesh.position.set(0.05, -0.02, 0);
  jMesh.scale.set(1.0, 0.48, 0.88);
  jaw.add(jMesh);
  jaw.visible = species === 'dog';

  // ---- FLUSH, BIG, GLOSSY KAWAII EYES (hugging face curve smoothly, NOT popping out!) ----
  const eyesOpenGroup = new THREE.Group();
  const eyesClosedGroup = new THREE.Group();
  head.add(eyesOpenGroup);
  head.add(eyesClosedGroup);
  bones.eyesOpenGroup = eyesOpenGroup;
  bones.eyesClosedGroup = eyesClosedGroup;

  const eyeX = species === 'dog' ? 0.37 : species === 'rabbit' ? 0.38 : 0.36;
  const eyeY = 0.065;
  const eyeZ = species === 'rabbit' ? 0.22 : 0.215;
  const eyeScale = species === 'cat' ? 1.24 : 1.16;

  for (const side of [-1, 1]) {
    const z = side * eyeZ;
    const eyeGrp = new THREE.Group();
    eyeGrp.position.set(eyeX, eyeY, z);
    // Rotate slightly outward so the flat glossy eye hugs the round skull surface seamlessly!
    eyeGrp.rotation.y = -side * 0.42;
    eyesOpenGroup.add(eyeGrp);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.115 * eyeScale, 18, 16), eyeRingM);
    iris.scale.set(0.36, 1.04, 1.0);
    eyeGrp.add(iris);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.088 * eyeScale, 16, 14), pupilM);
    pupil.position.set(0.022, 0, 0);
    pupil.scale.set(0.32, 1.06, 0.92);
    eyeGrp.add(pupil);

    // Double white kawaii sparkle catchlights!
    const shine1 = new THREE.Mesh(new THREE.SphereGeometry(0.036 * eyeScale, 10, 10), whiteM);
    shine1.position.set(0.044, 0.038 * eyeScale, -side * 0.028);
    shine1.scale.set(0.5, 1, 1);
    eyeGrp.add(shine1);

    const shine2 = new THREE.Mesh(new THREE.SphereGeometry(0.017 * eyeScale, 8, 8), whiteM);
    shine2.position.set(0.043, -0.032 * eyeScale, side * 0.024);
    shine2.scale.set(0.5, 1, 1);
    eyeGrp.add(shine2);

    // Closed peaceful eyelid
    const lidGrp = new THREE.Group();
    lidGrp.position.set(eyeX, eyeY, z);
    lidGrp.rotation.y = -side * 0.42;
    const lid = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.14 * eyeScale, 6, 8), pupilM);
    lid.rotation.x = Math.PI / 2;
    lid.position.set(0.03, -0.01, 0);
    lidGrp.add(lid);
    eyesClosedGroup.add(lidGrp);
  }
  eyesClosedGroup.visible = false;

  // Rosy blush cheeks (for purr!)
  const blushGroup = new THREE.Group();
  for (const side of [-1, 1]) {
    const bl = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), mat('#ff7aa2', 0.65));
    bl.position.set(eyeX - 0.04, eyeY - 0.12, side * (eyeZ + 0.14));
    bl.scale.set(0.45, 0.55, 1.0);
    blushGroup.add(bl);
  }
  blushGroup.visible = false;
  head.add(blushGroup);
  bones.blushGroup = blushGroup;

  // ---- DISTINCT SPECIES EARS (tucked smoothly into skull!) ----
  bones.leftEar = buildSpeciesEar(head, -1, species, coatM, earInnerM, creamM, boneVisuals);
  bones.rightEar = buildSpeciesEar(head, 1, species, coatM, earInnerM, creamM, boneVisuals);
}

function buildSpeciesEar(head, side, species, coatM, innerM, creamM, boneVisuals) {
  const ear = new THREE.Bone();

  if (species === 'rabbit') {
    ear.position.set(-0.04, 0.31, side * 0.16);
    head.add(ear);
    const outer = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.54, 10, 14), coatM);
    outer.position.set(0, 0.30, 0);
    outer.scale.set(0.58, 1.0, 1.05);
    ear.add(outer);
    const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.42, 8, 12), innerM);
    inner.position.set(0.04, 0.29, 0);
    inner.scale.set(0.45, 1.0, 0.88);
    ear.add(inner);
    addBoneVisual(ear, new THREE.Vector3(0, 0.54, 0), '#facc15', boneVisuals);
  } else if (species === 'red-panda') {
    ear.position.set(-0.04, 0.29, side * 0.30);
    head.add(ear);
    const rim = new THREE.Mesh(new THREE.SphereGeometry(0.185, 16, 14), creamM);
    rim.position.set(0, 0.08, 0);
    rim.scale.set(0.55, 1.0, 1.0);
    ear.add(rim);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.125, 14, 12), coatM);
    core.position.set(0.04, 0.07, 0);
    core.scale.set(0.5, 0.9, 0.9);
    ear.add(core);
    addBoneVisual(ear, new THREE.Vector3(0, 0.22, 0), '#facc15', boneVisuals);
  } else if (species === 'dog') {
    ear.position.set(0.02, 0.30, side * 0.25);
    head.add(ear);
    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.175, 0.34, 16), coatM);
    outer.position.set(0.02, 0.14, 0);
    outer.rotation.z = -0.2;
    outer.rotation.x = side * 0.22;
    ear.add(outer);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.22, 12), creamM);
    inner.position.set(0.078, 0.12, 0);
    inner.rotation.z = -0.2;
    inner.rotation.x = side * 0.22;
    ear.add(inner);
    addBoneVisual(ear, new THREE.Vector3(0.05, 0.26, side * 0.06), '#facc15', boneVisuals);
  } else {
    ear.position.set(-0.02, 0.30, side * 0.25);
    head.add(ear);
    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.34, 16), coatM);
    outer.position.set(0, 0.13, 0);
    outer.rotation.x = side * 0.24;
    ear.add(outer);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.22, 12), innerM);
    inner.position.set(0.058, 0.11, 0);
    inner.rotation.x = side * 0.24;
    ear.add(inner);
    addBoneVisual(ear, new THREE.Vector3(0, 0.27, side * 0.06), '#facc15', boneVisuals);
  }

  return ear;
}

// =========================================================================
// Exact Reference-Matched Texture for Chiikawa, Hachiware & Usagi
// Canvas is 1536 x 512 (exact 3:1 aspect ratio matching circumference 3.64 : height 1.24!)
// -> ZERO vertical squishing: circles on canvas = 100% perfect round circles on 3D head!
// =========================================================================
function createChiikawaBodyTexture(variant, coatHex, accentHex, expr = 'normal') {
  const w = 1536;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  ctx.fillStyle = coatHex;
  ctx.fillRect(0, 0, w, h);

  // World scale check:
  // Horizontal equator circumference ≈ 3.64 units -> 1536 / 3.64 ≈ 422 px/unit
  // Vertical height = 1.24 units -> 512 / 1.24 ≈ 413 px/unit
  // Aspect ratio = 1.02 : 1 (PERFECT 1:1 isotropic pixel mapping on the 3D head!)
  const cx = w * 0.5;
  const ink = variant === 'chiikawa' ? '#332f2e' : '#161414';

  // ---- 1. HACHIWARE'S EXACT SKY-BLUE HOOD / SPLIT BANGS (from hachiware.jpg!) ----
  if (variant === 'hachiware') {
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, h * 0.255);
    ctx.lineTo(w * 0.72, h * 0.255);
    ctx.quadraticCurveTo(w * 0.57, h * 0.245, cx, h * 0.115);
    ctx.quadraticCurveTo(w * 0.43, h * 0.245, w * 0.28, h * 0.255);
    ctx.lineTo(0, h * 0.255);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(42, 118, 196, 0.35)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.72, h * 0.255);
    ctx.quadraticCurveTo(w * 0.57, h * 0.245, cx, h * 0.115);
    ctx.quadraticCurveTo(w * 0.43, h * 0.245, w * 0.28, h * 0.255);
    ctx.stroke();
  }

  // ---- 2. PINK OVAL CHEEK BLUSH WITH 4 DARK SLANTED HASH LINES (////) ----
  // Head spans canvasY = 0 .. 0.68*h (348px). Head equator = 0.35*h (180px).
  const eyeY = variant === 'usagi' ? h * 0.365 : h * 0.335;
  const eyeSpread = variant === 'usagi' ? 76 : 82;
  const cheekSpread = variant === 'usagi' ? 142 : 154;
  const cheekY = eyeY + 52;

  for (const side of [-1, 1]) {
    const chX = cx + side * cheekSpread;
    const chRx = variant === 'usagi' ? 42 : 48;
    const chRy = variant === 'usagi' ? 28 : 32;

    ctx.save();
    ctx.fillStyle = variant === 'chiikawa' ? '#e7959f' : '#ea9bb2';
    ctx.beginPath();
    ctx.ellipse(chX, cheekY, chRx, chRy, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(180, 95, 115, 0.32)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // 4 signature dark slanted hash lines inside each pink oval cheek!
    ctx.strokeStyle = ink;
    ctx.lineWidth = 6.8;
    ctx.lineCap = 'round';
    const offsets = [-21, -7, 7, 21];
    const heights = [10, 15, 14, 9];
    for (let k = 0; k < 4; k++) {
      const ox = offsets[k] * (chRx / 48);
      const hh = heights[k] * (chRy / 32);
      ctx.beginPath();
      ctx.moveTo(chX + ox + 4, cheekY - hh);
      ctx.lineTo(chX + ox - 4, cheekY + hh);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---- 3. SIGNATURE CHIIKAWA EYES + EXACT EYEBROWS PER CHARACTER ----
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const side of [-1, 1]) {
    const ex = cx + side * eyeSpread;

    if (expr === 'sleep') {
      ctx.lineWidth = 8.5;
      ctx.beginPath();
      ctx.arc(ex, eyeY + 4, 24, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else if (expr === 'purr') {
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(ex, eyeY + 14, 24, 1.15 * Math.PI, 1.85 * Math.PI);
      ctx.stroke();
    } else if (expr === 'dizzy') {
      ctx.lineWidth = 8.5;
      ctx.beginPath();
      if (side === -1) {
        ctx.moveTo(ex - 20, eyeY - 16);
        ctx.lineTo(ex + 14, eyeY);
        ctx.lineTo(ex - 20, eyeY + 16);
      } else {
        ctx.moveTo(ex + 20, eyeY - 16);
        ctx.lineTo(ex - 14, eyeY);
        ctx.lineTo(ex + 20, eyeY + 16);
      }
      ctx.stroke();
    } else {
      // Exact signature Chiikawa round eye (1:1 circle — ZERO squish!):
      // Charcoal circle + BIG round upper white dot + crisp lower white crescent arc!
      const er = variant === 'usagi' ? 30 : 35;
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(ex, eyeY, er, 0, Math.PI * 2);
      ctx.fill();

      // Big upper white circle highlight
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex, eyeY - er * 0.24, er * 0.42, 0, Math.PI * 2);
      ctx.fill();

      // Crisp lower white smile crescent inside bottom of eye!
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = er * 0.16;
      ctx.beginPath();
      ctx.arc(ex, eyeY + er * 0.12, er * 0.48, 0.22 * Math.PI, 0.78 * Math.PI);
      ctx.stroke();
    }

    // Exact Eyebrows per reference photo!
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;
    if (variant === 'usagi') {
      // USAGI's iconic HUGE sweeping outer curved eyebrows (from usagi.jpg!)
      ctx.lineWidth = 10.5;
      ctx.beginPath();
      if (side === -1) {
        ctx.moveTo(cx - 72, eyeY - 76);
        ctx.quadraticCurveTo(cx - 178, eyeY - 68, cx - 190, eyeY - 6);
      } else {
        ctx.moveTo(cx + 72, eyeY - 76);
        ctx.quadraticCurveTo(cx + 178, eyeY - 68, cx + 190, eyeY - 6);
      }
      ctx.stroke();
    } else if (variant === 'hachiware') {
      // HACHIWARE's tiny cute dark oval dot eyebrows (from hachiware.jpg!)
      ctx.beginPath();
      ctx.ellipse(ex, eyeY - 56, 13, 8.5, side * 0.12, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // CHIIKAWA's short gently-curved dark eyebrows (from chiikawa.png!)
      ctx.lineWidth = 9.5;
      ctx.beginPath();
      ctx.moveTo(ex - side * 16, eyeY - 58);
      ctx.quadraticCurveTo(ex, eyeY - 64, ex + side * 18, eyeY - 53);
      ctx.stroke();
    }
  }

  // ---- 4. EXACT MOUTH PER REFERENCE PHOTO ----
  const mouthY = eyeY + 42;
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineWidth = 9.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (expr === 'meow') {
    ctx.fillStyle = '#eb889e';
    ctx.beginPath();
    ctx.ellipse(cx, mouthY + 12, 24, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (variant === 'hachiware') {
    // HACHIWARE (from hachiware.jpg): ω upper lip + open smiling U mouth with pink tongue + chin pill!
    ctx.fillStyle = '#ef99ad';
    ctx.beginPath();
    ctx.arc(cx, mouthY + 8, 26, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx, mouthY - 12);
    ctx.lineTo(cx, mouthY + 2);
    ctx.moveTo(cx - 36, mouthY - 2);
    ctx.quadraticCurveTo(cx - 18, mouthY + 20, cx, mouthY + 2);
    ctx.quadraticCurveTo(cx + 18, mouthY + 20, cx + 36, mouthY - 2);
    ctx.stroke();

    ctx.lineWidth = 11.5;
    ctx.beginPath();
    ctx.moveTo(cx - 12, mouthY + 48);
    ctx.lineTo(cx + 12, mouthY + 48);
    ctx.stroke();
  } else if (variant === 'usagi') {
    // USAGI (from usagi.jpg): ω upper lip + signature cheeky asymmetric curved bottom smirk!
    ctx.beginPath();
    ctx.moveTo(cx, mouthY - 12);
    ctx.lineTo(cx, mouthY + 2);
    ctx.moveTo(cx - 32, mouthY - 2);
    ctx.quadraticCurveTo(cx - 16, mouthY + 18, cx, mouthY + 2);
    ctx.quadraticCurveTo(cx + 16, mouthY + 18, cx + 32, mouthY - 2);
    ctx.stroke();

    ctx.lineWidth = 9.5;
    ctx.beginPath();
    ctx.moveTo(cx - 18, mouthY + 10);
    ctx.quadraticCurveTo(cx - 12, mouthY + 34, cx + 10, mouthY + 28);
    ctx.stroke();
  } else {
    // CHIIKAWA (from chiikawa.png): ω upper lip with short center stem + delicate curved chin line!
    ctx.beginPath();
    ctx.moveTo(cx, mouthY - 12);
    ctx.lineTo(cx, mouthY + 2);
    ctx.moveTo(cx - 34, mouthY + 2);
    ctx.quadraticCurveTo(cx - 17, mouthY + 22, cx, mouthY + 2);
    ctx.quadraticCurveTo(cx + 17, mouthY + 22, cx + 34, mouthY + 2);
    ctx.stroke();

    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.arc(cx, mouthY + 18, 18, 0.25 * Math.PI, 0.75 * Math.PI);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// =========================================================================
// Exact Reference-Matched 3D Silhouette for Chiikawa, Hachiware & Usagi
// HUGE wide oblate squishy head + smaller bowl-shaped chubby tummy + tiny 45° arms & short legs!
// =========================================================================
function createChiikawaBipedRig(palette, chubbiness = 1.25) {
  const root = new THREE.Group();
  const bones = {};
  const boneVisuals = [];
  const variant = palette.variant || 'chiikawa';

  const coatCol = new THREE.Color(palette.coat);
  const chub = Math.max(0.9, Math.min(1.55, chubbiness || 1.25));

  const bodyRoot = new THREE.Group();
  root.add(bodyRoot);

  // Upright bone hierarchy inside the single seamless figure mesh
  const pelvisY = 0.28;
  const pelvis = new THREE.Bone();
  pelvis.position.set(0, pelvisY, 0);
  bodyRoot.add(pelvis);
  bones.pelvis = pelvis;

  const spine1 = new THREE.Bone();
  spine1.position.set(0, 0.18, 0);
  pelvis.add(spine1);
  bones.spine1 = spine1;
  addBoneVisual(pelvis, spine1.position.clone(), '#38bdf8', boneVisuals);

  const chest = new THREE.Bone();
  chest.position.set(0, 0.18, 0);
  spine1.add(chest);
  bones.chest = chest;
  addBoneVisual(spine1, chest.position.clone(), '#38bdf8', boneVisuals);

  const neck = new THREE.Bone();
  neck.position.set(0, 0.16, 0);
  chest.add(neck);
  bones.neck = neck;
  addBoneVisual(chest, neck.position.clone(), '#38bdf8', boneVisuals);

  const head = new THREE.Bone();
  head.position.set(0, 0.22, 0);
  neck.add(head);
  bones.head = head;
  addBoneVisual(neck, head.position.clone(), '#38bdf8', boneVisuals);
  addBoneVisual(head, new THREE.Vector3(0.32, 0, 0), '#38bdf8', boneVisuals);

  // ---- EXACT PROFILE FROM chiikawa.png / hachiware.jpg / usagi.jpg ----
  // Linear Y spacing so face UV has ZERO vertical distortion!
  // Total height: y = 0.18 (bottom of round tummy) -> y = 1.42 (top of wide round head)
  const yStart = 0.18;
  const yEnd = 1.42;
  const steps = 48;
  const radialSegs = 40;
  const positions = [];
  const uvs = [];
  const skinIndices = [];
  const skinWeights = [];
  const indices = [];

  // Smooth max (soft union of huge wide oblate head + smaller chubby round bowl tummy!)
  function smin(a, b, k) {
    const h = Math.max(k - Math.abs(a - b), 0.0) / k;
    return Math.min(a, b) - h * h * k * 0.25;
  }
  function smax(a, b, k) {
    return -smin(-a, -b, k);
  }

  const headCy = 0.98;
  const headRy = 0.44;
  const headRz = 0.62 * (0.9 + chub * 0.10); // HUGE wide squishy head (width > height!)
  const headRx = 0.52 * (0.9 + chub * 0.10);

  const bodyCy = 0.48;
  const bodyRy = 0.30;
  const bodyRz = 0.43 * (0.9 + chub * 0.10); // Narrower chubby bowl tummy underneath!
  const bodyRx = 0.38 * (0.9 + chub * 0.10);

  for (let r = 0; r <= steps; r++) {
    // Slightly denser sampling right at the bottom/top poles so caps stay silky round
    const tLin = r / steps;
    const y = THREE.MathUtils.lerp(yStart, yEnd, tLin);
    const frac = (y - yStart) / (yEnd - yStart);

    // Exact radius of head ellipsoid at height y
    const dh = (y - headCy) / headRy;
    const hRadZ = Math.abs(dh) < 1 ? headRz * Math.sqrt(Math.max(0.00001, 1 - dh * dh)) : 0;
    const hRadX = Math.abs(dh) < 1 ? headRx * Math.sqrt(Math.max(0.00001, 1 - dh * dh)) : 0;

    // Exact radius of chubby bowl tummy at height y
    const db = (y - bodyCy) / bodyRy;
    const bRadZ = Math.abs(db) < 1 ? bodyRz * Math.sqrt(Math.max(0.00001, 1 - db * db)) : 0;
    const bRadX = Math.abs(db) < 1 ? bodyRx * Math.sqrt(Math.max(0.00001, 1 - db * db)) : 0;

    // Soft smooth union with gentle cheek-to-torso crease (exact match to all 3 reference photos!)
    const rz = r === 0 || r === steps ? 0.004 : Math.max(0.004, smax(hRadZ, bRadZ, 0.045));
    const rx = r === 0 || r === steps ? 0.004 : Math.max(0.004, smax(hRadX, bRadX, 0.045));

    // Smooth bone weights across [pelvis(0), spine1(1), chest(2), neck(3), head(4)]
    const posF = frac * 4;
    const b0 = Math.min(4, Math.floor(posF));
    const b1 = Math.min(4, b0 + 1);
    const w1 = posF - b0;
    const w0 = 1 - w1;

    for (let s = 0; s <= radialSegs; s++) {
      const su = s / radialSegs; // 0.5 = dead-center FRONT (+X)
      const theta = (su - 0.5) * Math.PI * 2;
      positions.push(Math.cos(theta) * rx, y, Math.sin(theta) * rz);
      uvs.push(su, frac);
      skinIndices.push(b0, b1, 0, 0);
      skinWeights.push(w0, w1, 0, 0);
    }
  }

  const stride = radialSegs + 1;
  for (let r = 0; r < steps; r++) {
    for (let s = 0; s < radialSegs; s++) {
      const a = r * stride + s;
      const b = a + stride;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const beanGeom = new THREE.BufferGeometry();
  beanGeom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  beanGeom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  beanGeom.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
  beanGeom.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
  beanGeom.setIndex(indices);
  beanGeom.computeVertexNormals();

  const textures = {
    normal: createChiikawaBodyTexture(variant, palette.coat, palette.accent, 'normal'),
    sleep: createChiikawaBodyTexture(variant, palette.coat, palette.accent, 'sleep'),
    purr: createChiikawaBodyTexture(variant, palette.coat, palette.accent, 'purr'),
    dizzy: createChiikawaBodyTexture(variant, palette.coat, palette.accent, 'dizzy'),
    meow: createChiikawaBodyTexture(variant, palette.coat, palette.accent, 'meow'),
  };

  const beanMat = new THREE.MeshStandardMaterial({
    map: textures.normal,
    emissive: new THREE.Color(palette.coat),
    emissiveIntensity: variant === 'usagi' ? 0.08 : 0.14,
    roughness: 0.84,
    metalness: 0.0,
  });

  const beanMesh = new THREE.SkinnedMesh(beanGeom, beanMat);
  bodyRoot.add(beanMesh);
  bodyRoot.updateMatrixWorld(true);
  beanMesh.bind(new THREE.Skeleton([pelvis, spine1, chest, neck, head]));

  bones.eyesOpenGroup = new THREE.Group();
  bones.eyesClosedGroup = new THREE.Group();
  bones.blushGroup = new THREE.Group();
  bones.jaw = new THREE.Group();
  bones.beanMat = beanMat;
  bones.textures = textures;
  bones.currentExpr = 'normal';

  // ---- EXACT EARS FROM THE 3 REFERENCE PHOTOS ----
  const coatM = new THREE.MeshStandardMaterial({
    color: new THREE.Color(palette.coat),
    emissive: new THREE.Color(palette.coat),
    emissiveIntensity: variant === 'usagi' ? 0.08 : 0.14,
    roughness: 0.84,
    metalness: 0.0,
  });
  const hachiEarM = new THREE.MeshStandardMaterial({
    color: new THREE.Color(palette.accent),
    emissive: new THREE.Color(palette.accent),
    emissiveIntensity: 0.12,
    roughness: 0.84,
    metalness: 0.0,
  });
  const usagiInnerM = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#f5a9c8'),
    emissive: new THREE.Color('#f5a9c8'),
    emissiveIntensity: 0.10,
    roughness: 0.84,
    metalness: 0.0,
  });

  function makeExactEar(side) {
    const ear = new THREE.Bone();
    if (variant === 'usagi') {
      // USAGI (from usagi.jpg): TWO LONG close-set upright bunny ears curving gently inward at tips, tall pink inner strip!
      ear.position.set(0.0, 0.34, side * 0.145);
      head.add(ear);
      const outer = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.62, 12, 16), coatM);
      outer.position.set(0, 0.35, 0);
      outer.scale.set(0.58, 1.0, 1.05);
      outer.rotation.x = -side * 0.05;
      ear.add(outer);

      const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.48, 10, 14), usagiInnerM);
      inner.position.set(0.042, 0.34, 0);
      inner.scale.set(0.38, 1.0, 0.92);
      inner.rotation.x = -side * 0.05;
      ear.add(inner);

      addBoneVisual(ear, new THREE.Vector3(0, 0.64, 0), '#facc15', boneVisuals);
    } else if (variant === 'hachiware') {
      // HACHIWARE (from hachiware.jpg): BIG plump rounded-tip triangular sky-blue cat ears!
      ear.position.set(0.0, 0.28, side * 0.34);
      head.add(ear);
      // Rounded plush cat ear (sculpted flattened egg/cone with soft round tip!)
      const earGeo = new THREE.SphereGeometry(0.24, 18, 16);
      const ep = earGeo.attributes.position;
      for (let i = 0; i < ep.count; i++) {
        let ex = ep.getX(i), ey = ep.getY(i), ez = ep.getZ(i);
        // Taper top smoothly into a cute soft rounded triangle
        const topT = Math.max(0, (ey + 0.24) / 0.48);
        const taper = 1.0 - topT * 0.52;
        ep.setXYZ(i, ex * 0.58 * taper, ey * 1.18, ez * 1.05 * taper);
      }
      earGeo.computeVertexNormals();
      const outer = new THREE.Mesh(earGeo, hachiEarM);
      outer.position.set(0, 0.14, 0);
      outer.rotation.x = side * 0.34;
      ear.add(outer);
      addBoneVisual(ear, new THREE.Vector3(0, 0.28, side * 0.08), '#facc15', boneVisuals);
    } else {
      // CHIIKAWA (from chiikawa.png): TINY cute round/oval white bear nub-ears on top-sides!
      ear.position.set(0.0, 0.33, side * 0.33);
      head.add(ear);
      const outer = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 16), coatM);
      outer.position.set(0, 0.08, 0);
      outer.scale.set(0.68, 1.08, 0.95);
      outer.rotation.x = side * 0.22;
      ear.add(outer);
      addBoneVisual(ear, new THREE.Vector3(0, 0.15, 0), '#facc15', boneVisuals);
    }
    return ear;
  }
  bones.leftEar = makeExactEar(-1);
  bones.rightEar = makeExactEar(1);

  // ---- TINY TAPERED STUBBY ARMS (clearly poking out ~45° right below the wide cheeks!) & SHORT STUBBY LEGS ----
  const armZ = 0.43 * (0.9 + chub * 0.08);
  bones.fl = buildPlushLeg(chest, new THREE.Vector3(0.04, -0.09, -armZ), {
    upperLen: 0.13, lowerLen: 0.11, radius: 0.082, pawLen: 0.005, coatCol, pawCol: coatCol,
  }, '#4ade80', boneVisuals);
  bones.fr = buildPlushLeg(chest, new THREE.Vector3(0.04, -0.09, armZ), {
    upperLen: 0.13, lowerLen: 0.11, radius: 0.082, pawLen: 0.005, coatCol, pawCol: coatCol,
  }, '#4ade80', boneVisuals);

  // Short cute rounded legs right at the bottom of the bowl tummy!
  bones.bl = buildPlushLeg(pelvis, new THREE.Vector3(0.0, -0.04, -0.18), {
    upperLen: 0.08, lowerLen: 0.07, radius: 0.085, pawLen: 0.01, coatCol, pawCol: coatCol,
  }, '#fb923c', boneVisuals);
  bones.br = buildPlushLeg(pelvis, new THREE.Vector3(0.0, -0.04, 0.18), {
    upperLen: 0.08, lowerLen: 0.07, radius: 0.085, pawLen: 0.01, coatCol, pawCol: coatCol,
  }, '#fb923c', boneVisuals);

  // ---- TAILS ----
  if (variant === 'hachiware') {
    const tailBase = new THREE.Bone();
    tailBase.position.set(-0.34, 0.06, 0);
    pelvis.add(tailBase);
    const tailTip = new THREE.Bone();
    tailTip.position.set(-0.16, 0.04, 0);
    tailBase.add(tailTip);

    const baseMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.13, 8, 12), coatM);
    baseMesh.rotation.z = Math.PI / 2 - 0.22;
    baseMesh.position.set(-0.07, 0.02, 0);
    tailBase.add(baseMesh);

    const tipMesh = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 12), hachiEarM);
    tipMesh.position.set(-0.02, 0.02, 0);
    tailTip.add(tipMesh);

    addBoneVisual(tailBase, new THREE.Vector3(-0.16, 0.04, 0), '#f472b6', boneVisuals);
    bones.tail = [tailBase, tailTip];
  } else {
    const puff = new THREE.Bone();
    puff.position.set(-0.36, 0.05, 0);
    pelvis.add(puff);
    const puffMesh = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 16), coatM);
    puff.add(puffMesh);
    addBoneVisual(puff, new THREE.Vector3(-0.10, 0.03, 0), '#f472b6', boneVisuals);
    bones.tail = [puff];
  }

  return { root, bones, boneVisuals, species: 'chiikawa-biped', variant, pelvisY };
}

// =========================================================================
// Chibi Dr. Doom Metallic Iron Mask Texture (1024x512)
// Matches the uploaded Chibi Dr. Doom reference: riveted brushed-steel plates,
// fierce furrowed brow, amber-orange eyes, sculpted nose & vented jaw grille
// =========================================================================
function createDrDoomMaskTexture(expr = 'normal') {
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Brushed gunmetal steel base gradient
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#aeb5bd');
  grad.addColorStop(0.5, '#8e969f');
  grad.addColorStop(1, '#68707a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const eyeY = h * 0.48;

  // Forehead armor panel seam & rivets
  ctx.strokeStyle = '#3c424a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - 110, h * 0.24);
  ctx.quadraticCurveTo(cx, h * 0.30, cx + 110, h * 0.24);
  ctx.stroke();

  function drawRivet(rx, ry, rad = 6) {
    ctx.fillStyle = '#3a4048';
    ctx.beginPath();
    ctx.arc(rx, ry, rad + 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c8d0d8';
    ctx.beginPath();
    ctx.arc(rx - 1, ry - 1, rad * 0.65, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const ox of [-80, -48, -16, 16, 48, 80]) {
    drawRivet(cx + ox, h * 0.265 + Math.abs(ox) * -0.04, 5.5);
  }

  // Fierce metallic brow ridge shading
  ctx.fillStyle = '#c5ccd4';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx, eyeY - 12);
    ctx.lineTo(cx + side * 95, eyeY - 52);
    ctx.lineTo(cx + side * 120, eyeY - 22);
    ctx.lineTo(cx + side * 18, eyeY + 2);
    ctx.closePath();
    ctx.fill();
  }

  // Dark recessed eye sockets + intense amber-orange eyes peering out!
  for (const side of [-1, 1]) {
    const ex = cx + side * 66;
    ctx.fillStyle = '#181a1e';
    ctx.beginPath();
    ctx.moveTo(cx + side * 20, eyeY + 4);
    ctx.lineTo(cx + side * 112, eyeY - 18);
    ctx.lineTo(cx + side * 102, eyeY + 32);
    ctx.lineTo(cx + side * 24, eyeY + 30);
    ctx.closePath();
    ctx.fill();

    if (expr === 'sleep') {
      // Closed visor slits
      ctx.strokeStyle = '#555c66';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(ex - 26, eyeY + 12);
      ctx.lineTo(ex + 26, eyeY + 12);
      ctx.stroke();
    } else if (expr === 'dizzy') {
      // Glowing > < dizzy eyes
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (side === -1) {
        ctx.moveTo(ex - 16, eyeY - 2);
        ctx.lineTo(ex + 10, eyeY + 12);
        ctx.lineTo(ex - 16, eyeY + 24);
      } else {
        ctx.moveTo(ex + 16, eyeY - 2);
        ctx.lineTo(ex - 10, eyeY + 12);
        ctx.lineTo(ex + 16, eyeY + 24);
      }
      ctx.stroke();
    } else {
      // White sclera inside dark eye socket
      ctx.fillStyle = expr === 'meow' || expr === 'click' ? '#bbf7d0' : '#f4f0eb';
      ctx.beginPath();
      ctx.ellipse(ex, eyeY + 11, 31, 16, side * -0.14, 0, Math.PI * 2);
      ctx.fill();

      // Piercing amber-orange iris (glows arcane green on click/shout!)
      ctx.fillStyle = expr === 'meow' || expr === 'click' ? '#22c55e' : '#c85514';
      ctx.beginPath();
      ctx.arc(ex - side * 3, eyeY + 11, 14, 0, Math.PI * 2);
      ctx.fill();

      // Pupil + catchlight
      ctx.fillStyle = '#141214';
      ctx.beginPath();
      ctx.arc(ex - side * 3, eyeY + 11, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex - side * 3 - 4, eyeY + 7, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Sculpted angular steel nose plate
  ctx.fillStyle = '#bcc4cd';
  ctx.strokeStyle = '#404750';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(cx - 12, eyeY + 6);
  ctx.lineTo(cx + 12, eyeY + 6);
  ctx.lineTo(cx + 24, eyeY + 62);
  ctx.lineTo(cx - 24, eyeY + 62);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cheek armor plate seams + rivets (from reference image!)
  ctx.strokeStyle = '#3b414a';
  ctx.lineWidth = 4.5;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx + side * 26, eyeY + 46);
    ctx.lineTo(cx + side * 124, eyeY + 26);
    ctx.stroke();
    for (let k = 0; k < 5; k++) {
      drawRivet(cx + side * (42 + k * 19), eyeY + 52 - k * 4, 5);
    }
  }

  // Iconic menacing recessed steel mouth grille + vents!
  const my = eyeY + 96;
  ctx.fillStyle = '#252930';
  ctx.strokeStyle = '#48505a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(cx - 72, my - 18, 144, 46, 12);
  ctx.fill();
  ctx.stroke();

  // Metallic vertical teeth/grille bars
  ctx.fillStyle = '#8b949e';
  for (let gx = -52; gx <= 52; gx += 26) {
    ctx.fillRect(cx + gx - 6, my - 14, 12, 38);
  }
  // Horizontal grille slit
  ctx.fillStyle = '#181b20';
  ctx.fillRect(cx - 64, my + 2, 128, 7);

  // Chin steel block highlight
  ctx.fillStyle = '#adb5be';
  ctx.beginPath();
  ctx.roundRect(cx - 38, my + 34, 76, 26, 8);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// =========================================================================
// Chibi Dr. Doom 3D Rigged Hero (Forest-Green Hood, Cape, Tunic, Gold Clasps,
// Brushed-Steel Iron Mask, Armored Gauntlets & Steel Boots!)
// =========================================================================
function createDrDoomChibiRig(palette, chubbiness = 1.25) {
  const root = new THREE.Group();
  const bones = {};
  const boneVisuals = [];
  const chub = Math.max(0.9, Math.min(1.55, chubbiness || 1.25));

  const greenHex = palette.coat || '#487b45';
  const darkGreenHex = '#335c32';
  const steelHex = palette.accent || '#9aa2ab';
  const darkSteelHex = '#59616b';
  const goldHex = '#eab824';
  const beltHex = '#5d3b26';

  const cloakM = new THREE.MeshStandardMaterial({
    color: new THREE.Color(greenHex),
    roughness: 0.78,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });
  const tunicM = new THREE.MeshStandardMaterial({
    color: new THREE.Color(greenHex),
    roughness: 0.80,
    metalness: 0.03,
  });
  const innerHoodM = new THREE.MeshStandardMaterial({
    color: new THREE.Color(darkGreenHex),
    roughness: 0.88,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  const steelM = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#b8c1cc'),
    emissive: new THREE.Color('#2c323a'),
    emissiveIntensity: 0.25,
    roughness: 0.36,
    metalness: 0.28,
  });
  const darkSteelM = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#7c8590'),
    emissive: new THREE.Color('#1d2126'),
    emissiveIntensity: 0.2,
    roughness: 0.44,
    metalness: 0.25,
  });
  const goldM = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#f7c931'),
    emissive: new THREE.Color('#8a6200'),
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.28,
  });
  const beltM = new THREE.MeshStandardMaterial({
    color: new THREE.Color(beltHex),
    roughness: 0.72,
    metalness: 0.05,
  });

  // ---- UPRIGHT CHIBI HERO BONE HIERARCHY ----
  const pelvisY = 0.42;
  const pelvis = new THREE.Bone();
  pelvis.position.set(0, pelvisY, 0);
  root.add(pelvis);
  bones.pelvis = pelvis;

  const spine1 = new THREE.Bone();
  spine1.position.set(0, 0.18, 0);
  pelvis.add(spine1);
  bones.spine1 = spine1;
  addBoneVisual(pelvis, spine1.position.clone(), '#38bdf8', boneVisuals);

  const chest = new THREE.Bone();
  chest.position.set(0, 0.22, 0);
  spine1.add(chest);
  bones.chest = chest;
  addBoneVisual(spine1, chest.position.clone(), '#38bdf8', boneVisuals);

  const neck = new THREE.Bone();
  neck.position.set(0, 0.14, 0);
  chest.add(neck);
  bones.neck = neck;
  addBoneVisual(chest, neck.position.clone(), '#38bdf8', boneVisuals);

  const head = new THREE.Bone();
  head.position.set(0, 0.28, 0);
  neck.add(head);
  bones.head = head;
  addBoneVisual(neck, head.position.clone(), '#38bdf8', boneVisuals);
  addBoneVisual(head, new THREE.Vector3(0.32, 0, 0), '#38bdf8', boneVisuals);

  // ---- GREEN TUNIC + FLARED SKIRT HEM + BROWN BELT + GOLD BUCKLE ----
  const torsoScale = 0.90 + chub * 0.09;
  const upperTunic = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * torsoScale, 0.27 * torsoScale, 0.40, 22), tunicM);
  upperTunic.position.set(0, 0.16, 0);
  pelvis.add(upperTunic);

  // Flared green tunic skirt hem below belt
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.27 * torsoScale, 0.34 * torsoScale, 0.24, 24), tunicM);
  skirt.position.set(0, -0.05, 0);
  pelvis.add(skirt);

  // Brown leather belt wrapped tightly at waist
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.275 * torsoScale, 0.285 * torsoScale, 0.095, 24), beltM);
  belt.position.set(0, 0.05, 0);
  pelvis.add(belt);

  // Ornate gold rectangular belt buckle on front (+X)
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.13, 0.15), goldM);
  buckle.position.set(0.265 * torsoScale, 0.05, 0);
  pelvis.add(buckle);
  const buckleInner = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.075, 0.09), beltM);
  buckleInner.position.set(0.268 * torsoScale, 0.05, 0);
  pelvis.add(buckleInner);

  // Shoulder cloak collar + 2 iconic shiny gold clasps + braided gold cord!
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.25 * torsoScale, 0.075, 12, 24), cloakM);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(-0.02, 0.05, 0);
  chest.add(collar);

  for (const side of [-1, 1]) {
    const clasp = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 14), goldM);
    clasp.scale.set(0.55, 1.0, 1.0);
    clasp.position.set(0.24 * torsoScale, 0.02, side * 0.11);
    chest.add(clasp);
  }
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 10), goldM);
  cord.rotation.x = Math.PI / 2;
  cord.position.set(0.25 * torsoScale, 0.01, 0);
  chest.add(cord);

  // ---- METALLIC IRON MASK HEAD (with crisp riveted texture facing straight +X!) ----
  const maskTextures = {
    normal: createDrDoomMaskTexture('normal'),
    sleep: createDrDoomMaskTexture('sleep'),
    purr: createDrDoomMaskTexture('normal'),
    dizzy: createDrDoomMaskTexture('dizzy'),
    meow: createDrDoomMaskTexture('meow'),
    click: createDrDoomMaskTexture('click'),
  };
  const maskMat = new THREE.MeshStandardMaterial({
    map: maskTextures.normal,
    emissive: new THREE.Color('#30363e'),
    emissiveIntensity: 0.22,
    roughness: 0.36,
    metalness: 0.24,
  });

  // Sculpted angular chibi iron mask sphere (Three.js SphereGeometry u=0.5 ALREADY faces +X at rotation.y = 0!)
  const maskGeo = new THREE.SphereGeometry(0.39, 32, 24);
  const mPos = maskGeo.attributes.position;
  for (let i = 0; i < mPos.count; i++) {
    let x = mPos.getX(i), y = mPos.getY(i), z = mPos.getZ(i);
    const jawT = y < 0 ? 1 + y * 0.22 : 1;
    mPos.setXYZ(i, x * 0.96, y * 1.05, z * 1.04 * jawT);
  }
  maskGeo.computeVertexNormals();
  const maskMesh = new THREE.Mesh(maskGeo, maskMat);
  maskMesh.position.set(0.05, 0.0, 0);
  head.add(maskMesh);

  // ---- TRUE OPEN-FRONT DRAPED GREEN HOOD (ZERO triangles blocking the iron mask!) ----
  // SphereGeometry with thetaLength = 0.68 * PI has a clean wide circular opening at -Y;
  // rotating z = +PI/2 points the opening straight toward +X so the entire iron mask gleams clearly!
  const hoodGeo = new THREE.SphereGeometry(0.49, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.68);
  const hPos = hoodGeo.attributes.position;
  for (let i = 0; i < hPos.count; i++) {
    let x = hPos.getX(i), y = hPos.getY(i), z = hPos.getZ(i);
    // In hood-local coords before rotation.z = +PI/2: +Y is BACK (-X world), -Y is FRONT (+X world), -X is TOP (+Y world)!
    const topPeaking = x < -0.15 ? (-x - 0.15) * 0.28 : 0;
    hPos.setXYZ(i, x * 1.12 - topPeaking, y * 1.08, z * 1.12);
  }
  hoodGeo.computeVertexNormals();
  const hoodMesh = new THREE.Mesh(hoodGeo, cloakM);
  hoodMesh.rotation.z = Math.PI / 2;
  hoodMesh.position.set(0.02, 0.05, 0);
  head.add(hoodMesh);

  // Thick draped green hood opening rim framing the iron mask cleanly!
  const rimTorus = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.072, 14, 32), cloakM);
  rimTorus.rotation.y = Math.PI / 2;
  rimTorus.scale.set(1.06, 1.12, 0.85);
  rimTorus.position.set(0.24, 0.03, 0);
  head.add(rimTorus);

  // ---- SEAMLESS SYMMETRIC PLEATED 3D GREEN CAPE (SkinnedMesh centered strictly on -X BACK!) ----
  const capeRoot = new THREE.Group();
  capeRoot.position.set(-0.08 * torsoScale, 0.08, 0);
  chest.add(capeRoot);

  const capeBones = [];
  let cParent = capeRoot;
  const segDrop = 0.24;
  for (let i = 0; i < 3; i++) {
    const cb = new THREE.Bone();
    cb.position.set(0, i === 0 ? 0 : -segDrop, 0);
    cParent.add(cb);
    addBoneVisual(cb, new THREE.Vector3(-0.05, -segDrop, 0), '#f472b6', boneVisuals);
    capeBones.push(cb);
    cParent = cb;
  }

  // Build ONE continuous curved cloth surface with soft vertical pleats draping cleanly behind the back (-X)
  const rows = 18;
  const cols = 20;
  const cPos = [];
  const cSkinIdx = [];
  const cSkinW = [];
  const cIdx = [];
  const totalDrop = segDrop * 2.95;

  for (let r = 0; r <= rows; r++) {
    const v = r / rows; // 0 = shoulders/collar, 1 = bottom hem of cape
    const y = -v * totalDrop;
    // Flare smoothly wider & slightly further back toward the bottom hem!
    const radBack = (0.24 + v * 0.20) * torsoScale;
    const halfWidth = (0.31 + v * 0.22) * torsoScale;
    const arcSpan = Math.PI * (0.76 + v * 0.14); // wraps cleanly behind both shoulders symmetrically!

    // Smooth bone weights across [cb0, cb1, cb2]
    const posF = v * 2;
    const b0 = Math.min(2, Math.floor(posF));
    const b1 = Math.min(2, b0 + 1);
    const w1 = posF - b0;
    const w0 = 1 - w1;

    for (let s = 0; s <= cols; s++) {
      const u = s / cols; // 0 = left shoulder (-Z), 0.5 = center back (-X), 1 = right shoulder (+Z)
      const angle = (u - 0.5) * arcSpan; // centered strictly at 0 -> (-cos(0), sin(0)) = (-1, 0) = EXACT BACK (-X)!
      // Subtle sculpted vertical cloth pleats (stronger near bottom hem)
      const pleat = Math.cos((u - 0.5) * Math.PI * 6) * 0.028 * v;
      const x = -(Math.cos(angle) * radBack + pleat) - v * 0.08;
      const z = Math.sin(angle) * halfWidth;

      cPos.push(x, y, z);
      cSkinIdx.push(b0, b1, 0, 0);
      cSkinW.push(w0, w1, 0, 0);
    }
  }

  const cStride = cols + 1;
  for (let r = 0; r < rows; r++) {
    for (let s = 0; s < cols; s++) {
      const a = r * cStride + s;
      const b = a + cStride;
      const c = b + 1;
      const d = a + 1;
      cIdx.push(a, d, b);
      cIdx.push(b, d, c);
    }
  }

  const capeGeom = new THREE.BufferGeometry();
  capeGeom.setAttribute('position', new THREE.Float32BufferAttribute(cPos, 3));
  capeGeom.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(cSkinIdx, 4));
  capeGeom.setAttribute('skinWeight', new THREE.Float32BufferAttribute(cSkinW, 4));
  capeGeom.setIndex(cIdx);
  capeGeom.computeVertexNormals();

  const capeMesh = new THREE.SkinnedMesh(capeGeom, cloakM);
  capeRoot.add(capeMesh);
  capeRoot.updateMatrixWorld(true);
  capeMesh.bind(new THREE.Skeleton(capeBones));
  bones.tail = capeBones;

  // ---- ARTICULATED BRUSHED-STEEL ARMORED ARMS (Pauldron + Forearm + Gauntlet Fist!) ----
  function makeDoomArm(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.02, 0.02, side * 0.31 * torsoScale);
    chest.add(upper);

    // Rounded metallic shoulder pauldron
    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 14), steelM);
    pauldron.scale.set(1.0, 0.92, 1.08);
    upper.add(pauldron);

    const bicep = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.12, 8, 12), darkSteelM);
    bicep.position.set(0, -0.11, 0);
    upper.add(bicep);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.19, 0);
    upper.add(lower);

    // Armored elbow pad + flared metallic gauntlet cuff
    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 10), steelM);
    lower.add(elbow);

    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.102, 0.082, 0.16, 14), steelM);
    cuff.position.set(0.02, -0.08, 0);
    lower.add(cuff);

    const paw = new THREE.Bone();
    paw.position.set(0.03, -0.18, 0);
    lower.add(paw);

    // Clenched steel armored fist
    const fist = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 12), steelM);
    fist.scale.set(1.05, 0.95, 0.95);
    paw.add(fist);

    addBoneVisual(upper, lower.position.clone(), '#4ade80', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#4ade80', boneVisuals);
    return { upper, lower, paw };
  }
  bones.fl = makeDoomArm(-1);
  bones.fr = makeDoomArm(1);

  // ---- ARTICULATED STEEL ARMORED LEGS (Thigh + Round Knee Pad + Steel Boot!) ----
  function makeDoomLeg(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.0, -0.10, side * 0.16 * torsoScale);
    pelvis.add(upper);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.092, 0.10, 8, 12), darkSteelM);
    thigh.position.set(0, -0.09, 0);
    upper.add(thigh);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.17, 0);
    upper.add(lower);

    // Iconic round steel knee armor!
    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.092, 14, 12), steelM);
    knee.position.set(0.04, 0, 0);
    lower.add(knee);

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.082, 0.15, 14), steelM);
    shin.position.set(0, -0.08, 0);
    lower.add(shin);

    const paw = new THREE.Bone();
    paw.position.set(0.05, -0.16, 0);
    lower.add(paw);

    // Sturdy armored steel boot
    const boot = new THREE.Mesh(new THREE.SphereGeometry(0.10, 14, 12), steelM);
    boot.scale.set(1.32, 0.72, 1.0);
    paw.add(boot);

    addBoneVisual(upper, lower.position.clone(), '#fb923c', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#fb923c', boneVisuals);
    return { upper, lower, paw };
  }
  bones.bl = makeDoomLeg(-1);
  bones.br = makeDoomLeg(1);

  // Dummy ear & expression refs so shared animator runs cleanly
  bones.leftEar = new THREE.Bone();
  bones.rightEar = new THREE.Bone();
  bones.eyesOpenGroup = new THREE.Group();
  bones.eyesClosedGroup = new THREE.Group();
  bones.blushGroup = new THREE.Group();
  bones.jaw = new THREE.Group();
  bones.beanMat = maskMat;
  bones.textures = maskTextures;
  bones.currentExpr = 'normal';

  return { root, bones, boneVisuals, species: 'dr-doom', variant: 'dr-doom', pelvisY };
}

// =========================================================================
// Chibi Spider-Man Mask & Suit Textures (matches uploaded reference image!)
// =========================================================================
function createSpiderManMaskTexture(redHex = '#df2626', expr = 'normal') {
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Vibrant classic Spider-Man red base
  ctx.fillStyle = redHex;
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const webOriginY = h * 0.52;

  // Draw classic black radial web spokes + curved concentric rings radiating from center of face!
  ctx.strokeStyle = 'rgba(20, 16, 18, 0.85)';
  ctx.lineWidth = 3.2;

  const numSpokes = 16;
  for (let i = 0; i < numSpokes; i++) {
    const ang = (i / numSpokes) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, webOriginY);
    ctx.lineTo(cx + Math.cos(ang) * 560, webOriginY + Math.sin(ang) * 420);
    ctx.stroke();
  }

  // Concentric scalloped web rings across entire mask (front & back!)
  const ringRadii = [44, 92, 146, 206, 272, 345, 425];
  for (const r of ringRadii) {
    for (let i = 0; i < numSpokes; i++) {
      const a0 = (i / numSpokes) * Math.PI * 2;
      const a1 = ((i + 1) / numSpokes) * Math.PI * 2;
      const am = (a0 + a1) * 0.5;
      const x0 = cx + Math.cos(a0) * r;
      const y0 = webOriginY + Math.sin(a0) * r * 0.78;
      const x1 = cx + Math.cos(a1) * r;
      const y1 = webOriginY + Math.sin(a1) * r * 0.78;
      const xm = cx + Math.cos(am) * r * 0.88;
      const ym = webOriginY + Math.sin(am) * r * 0.78 * 0.88;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(xm, ym, x1, y1);
      ctx.stroke();
    }
  }

  // Additional subtle back-of-head vertical/horizontal web grid so back view looks super clean too
  ctx.lineWidth = 2.6;
  for (const bx of [64, 128, 192, 832, 896, 960]) {
    ctx.beginPath();
    ctx.moveTo(bx, 0);
    ctx.lineTo(bx, h);
    ctx.stroke();
  }
  for (const by of [90, 175, 260, 345, 425]) {
    ctx.beginPath();
    ctx.moveTo(0, by);
    ctx.lineTo(240, by);
    ctx.moveTo(784, by);
    ctx.lineTo(w, by);
    ctx.stroke();
  }

  // ---- ICONIC BIG EXPRESSIVE SPIDER-MAN LENSES (thick glossy black frame + bright white lens!) ----
  const eyeY = h * 0.49;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(cx + side * 66, eyeY);
    ctx.scale(side, 1);

    if (expr === 'sleep') {
      // Relaxed narrowed sleeping lenses
      ctx.fillStyle = '#121318';
      ctx.beginPath();
      ctx.moveTo(-42, 16);
      ctx.quadraticCurveTo(8, -2, 62, -16);
      ctx.quadraticCurveTo(50, 18, -42, 16);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f2f5fa';
      ctx.beginPath();
      ctx.moveTo(-26, 12);
      ctx.quadraticCurveTo(10, 4, 44, -4);
      ctx.quadraticCurveTo(34, 12, -26, 12);
      ctx.closePath();
      ctx.fill();
    } else if (expr === 'dizzy') {
      // Classic Spider-Man comic dizzy > < lenses!
      ctx.strokeStyle = '#121318';
      ctx.lineWidth = 22;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-22, -28);
      ctx.lineTo(24, 2);
      ctx.lineTo(-22, 32);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 10;
      ctx.stroke();
    } else {
      // Huge classic chibi Spider-Man almond lenses (squinting expressively on click/swing!)
      const squint = expr === 'click' || expr === 'run' || expr === 'meow' ? 0.78 : 1.0;
      // Outer thick black frame
      ctx.fillStyle = '#111216';
      ctx.beginPath();
      ctx.moveTo(-44, 18);
      ctx.bezierCurveTo(-48, -36 * squint, 16, -64 * squint, 72, -56 * squint);
      ctx.bezierCurveTo(68, 22, 24, 52, -44, 18);
      ctx.closePath();
      ctx.fill();

      // Inner bright white lens
      ctx.fillStyle = '#f7f9fc';
      ctx.beginPath();
      ctx.moveTo(-28, 13);
      ctx.bezierCurveTo(-28, -22 * squint, 14, -42 * squint, 50, -36 * squint);
      ctx.bezierCurveTo(46, 14, 18, 34, -28, 13);
      ctx.closePath();
      ctx.fill();

      // Subtle glossy highlight on upper lens
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(8, -12 * squint, 14, 6, -0.35, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createSpiderManTorsoTexture(redHex = '#df2626', blueHex = '#1e5ec2') {
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Royal cobalt-blue suit base
  ctx.fillStyle = blueHex;
  ctx.fillRect(0, 0, w, h);

  // Three.js CylinderGeometry UV: u = 0.25 is +X (FRONT!), u = 0.75 is -X (BACK!)
  // Wait: let's check CylinderGeometry UV:
  // x = r * sin(theta), z = r * cos(theta), u = theta / (2*PI).
  // At u = 0.25 (theta = PI/2): x = +r, z = 0 (+X FRONT!). At u = 0.75 (theta = 3*PI/2): x = -r, z = 0 (-X BACK!).
  const frontX = w * 0.25;
  const backX = w * 0.75;

  // Red upper shoulder yoke + red center front chest/abs strip + red back strip + red pointed belt!
  ctx.fillStyle = redHex;
  ctx.fillRect(0, 0, w, h * 0.24); // Red shoulders/collar yoke
  ctx.fillRect(frontX - 58, 0, 116, h * 0.88); // Red front chest & abs panel
  ctx.fillRect(backX - 54, 0, 108, h * 0.88); // Red back panel
  ctx.fillRect(0, h * 0.78, w, h * 0.14); // Red belt

  // Subtle black web lines on red chest/belt panels
  ctx.strokeStyle = 'rgba(20, 16, 18, 0.72)';
  ctx.lineWidth = 2.8;
  for (const ry of [60, 120, 190, 265, 340, 415]) {
    ctx.beginPath();
    ctx.moveTo(frontX - 58, ry);
    ctx.lineTo(frontX + 58, ry);
    ctx.moveTo(backX - 54, ry);
    ctx.lineTo(backX + 54, ry);
    ctx.stroke();
  }
  for (const rx of [-32, 0, 32]) {
    ctx.beginPath();
    ctx.moveTo(frontX + rx, 0);
    ctx.lineTo(frontX + rx, h * 0.88);
    ctx.moveTo(backX + rx, 0);
    ctx.lineTo(backX + rx, h * 0.88);
    ctx.stroke();
  }

  // Iconic BLACK SPIDER EMBLEM on front chest!
  function drawSpiderEmblem(sx, sy, scale) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#111216';
    ctx.strokeStyle = '#111216';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.ellipse(0, -14, 9, 11, 0, 0, Math.PI * 2); // head/thorax
    ctx.ellipse(0, 14, 13, 20, 0, 0, Math.PI * 2); // abdomen
    ctx.fill();
    for (const side of [-1, 1]) {
      // 4 classic angular spider legs per side
      ctx.beginPath();
      ctx.moveTo(side * 6, -12); ctx.lineTo(side * 24, -28); ctx.lineTo(side * 34, -44);
      ctx.moveTo(side * 8, -4);  ctx.lineTo(side * 30, -14); ctx.lineTo(side * 42, -24);
      ctx.moveTo(side * 8, 6);   ctx.lineTo(side * 30, 16);  ctx.lineTo(side * 40, 34);
      ctx.moveTo(side * 6, 16);  ctx.lineTo(side * 22, 32);  ctx.lineTo(side * 26, 48);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawSpiderEmblem(frontX, h * 0.36, 0.92);
  drawSpiderEmblem(backX, h * 0.40, 1.05);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// =========================================================================
// Chibi Spider-Man 3D Rigged Hero (Big Webbed Head, Classic Red/Blue Suit,
// Web-Shoot on Click, Acrobatic Web-Swing on Fast Move!)
// =========================================================================
function createSpiderManChibiRig(palette, chubbiness = 1.25) {
  const root = new THREE.Group();
  const bones = {};
  const boneVisuals = [];
  const chub = Math.max(0.9, Math.min(1.55, chubbiness || 1.25));

  const redHex = palette.coat || '#df2626';
  const blueHex = palette.accent || '#1e5ec2';

  const redM = new THREE.MeshStandardMaterial({
    color: new THREE.Color(redHex),
    emissive: new THREE.Color(redHex),
    emissiveIntensity: 0.12,
    roughness: 0.62,
    metalness: 0.04,
  });
  const blueM = new THREE.MeshStandardMaterial({
    color: new THREE.Color(blueHex),
    emissive: new THREE.Color(blueHex),
    emissiveIntensity: 0.10,
    roughness: 0.62,
    metalness: 0.04,
  });

  // ---- UPRIGHT CHIBI HERO BONE HIERARCHY ----
  const pelvisY = 0.42;
  const pelvis = new THREE.Bone();
  pelvis.position.set(0, pelvisY, 0);
  root.add(pelvis);
  bones.pelvis = pelvis;

  const spine1 = new THREE.Bone();
  spine1.position.set(0, 0.18, 0);
  pelvis.add(spine1);
  bones.spine1 = spine1;
  addBoneVisual(pelvis, spine1.position.clone(), '#38bdf8', boneVisuals);

  const chest = new THREE.Bone();
  chest.position.set(0, 0.22, 0);
  spine1.add(chest);
  bones.chest = chest;
  addBoneVisual(spine1, chest.position.clone(), '#38bdf8', boneVisuals);

  const neck = new THREE.Bone();
  neck.position.set(0, 0.12, 0);
  chest.add(neck);
  bones.neck = neck;
  addBoneVisual(chest, neck.position.clone(), '#38bdf8', boneVisuals);

  const head = new THREE.Bone();
  head.position.set(0, 0.34, 0);
  neck.add(head);
  bones.head = head;
  addBoneVisual(neck, head.position.clone(), '#38bdf8', boneVisuals);
  addBoneVisual(head, new THREE.Vector3(0.32, 0, 0), '#38bdf8', boneVisuals);

  // ---- RED & BLUE CLASSIC TORSO WITH BLACK SPIDER EMBLEM ----
  const torsoScale = 0.88 + chub * 0.09;
  const torsoTex = createSpiderManTorsoTexture(redHex, blueHex);
  const torsoMat = new THREE.MeshStandardMaterial({
    map: torsoTex,
    emissive: new THREE.Color('#221111'),
    emissiveIntensity: 0.12,
    roughness: 0.62,
    metalness: 0.04,
  });

  const torsoMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24 * torsoScale, 0.22 * torsoScale, 0.44, 24),
    torsoMat
  );
  torsoMesh.position.set(0, 0.18, 0);
  pelvis.add(torsoMesh);

  // Smooth rounded blue hips & red top collar cap
  const hipCap = new THREE.Mesh(new THREE.SphereGeometry(0.225 * torsoScale, 18, 14), blueM);
  hipCap.position.set(0, -0.02, 0);
  hipCap.scale.set(1.0, 0.78, 1.04);
  pelvis.add(hipCap);

  const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.235 * torsoScale, 18, 14), redM);
  shoulderCap.position.set(0, 0.0, 0);
  shoulderCap.scale.set(0.96, 0.62, 1.06);
  chest.add(shoulderCap);

  // ---- BIG ICONIC CHIBI SPIDER-MAN HEAD (with sculpted pear/dome silhouette matching reference!) ----
  const maskTextures = {
    normal: createSpiderManMaskTexture(redHex, 'normal'),
    sleep: createSpiderManMaskTexture(redHex, 'sleep'),
    purr: createSpiderManMaskTexture(redHex, 'normal'),
    dizzy: createSpiderManMaskTexture(redHex, 'dizzy'),
    meow: createSpiderManMaskTexture(redHex, 'meow'),
    click: createSpiderManMaskTexture(redHex, 'click'),
    run: createSpiderManMaskTexture(redHex, 'run'),
  };
  const maskMat = new THREE.MeshStandardMaterial({
    map: maskTextures.normal,
    emissive: new THREE.Color(redHex),
    emissiveIntensity: 0.12,
    roughness: 0.56,
    metalness: 0.04,
  });

  // Sculpted chibi Spider-Man head: slightly wider rounded forehead dome tapering cleanly to chibi chin!
  const headGeo = new THREE.SphereGeometry(0.45, 36, 28);
  const hp = headGeo.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    let x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    const topBulge = y > 0 ? 1 + (y / 0.45) * 0.09 : 1 + (y / 0.45) * 0.16;
    hp.setXYZ(i, x * 0.96 * topBulge, y * 1.12, z * 0.98 * topBulge);
  }
  headGeo.computeVertexNormals();
  const headMesh = new THREE.Mesh(headGeo, maskMat);
  head.add(headMesh);

  // ---- ARTICULATED RED-SHOULDER / BLUE-BICEP / RED-GLOVE ARMS ----
  function makeSpideyArm(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.01, -0.02, side * 0.27 * torsoScale);
    chest.add(upper);

    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 12), redM);
    upper.add(shoulder);

    const bicep = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.12, 8, 12), blueM);
    bicep.position.set(0, -0.10, 0);
    upper.add(bicep);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.18, 0);
    upper.add(lower);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.12, 8, 12), redM);
    forearm.position.set(0, -0.08, 0);
    lower.add(forearm);

    const paw = new THREE.Bone();
    paw.position.set(0.02, -0.18, 0);
    lower.add(paw);

    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.088, 14, 12), redM);
    glove.scale.set(1.08, 0.95, 0.95);
    paw.add(glove);

    addBoneVisual(upper, lower.position.clone(), '#4ade80', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#4ade80', boneVisuals);
    return { upper, lower, paw };
  }
  bones.fl = makeSpideyArm(-1);
  bones.fr = makeSpideyArm(1);

  // ---- ARTICULATED COBALT-BLUE LEGS + RED WEBBED BOOTS ----
  function makeSpideyLeg(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.0, -0.08, side * 0.135 * torsoScale);
    pelvis.add(upper);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.12, 8, 12), blueM);
    thigh.position.set(0, -0.09, 0);
    upper.add(thigh);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.17, 0);
    upper.add(lower);

    const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.11, 8, 12), redM);
    calf.position.set(0, -0.08, 0);
    lower.add(calf);

    const paw = new THREE.Bone();
    paw.position.set(0.05, -0.16, 0);
    lower.add(paw);

    const boot = new THREE.Mesh(new THREE.SphereGeometry(0.092, 14, 12), redM);
    boot.scale.set(1.32, 0.68, 0.95);
    paw.add(boot);

    addBoneVisual(upper, lower.position.clone(), '#fb923c', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#fb923c', boneVisuals);
    return { upper, lower, paw };
  }
  bones.bl = makeSpideyLeg(-1);
  bones.br = makeSpideyLeg(1);

  bones.leftEar = new THREE.Bone();
  bones.rightEar = new THREE.Bone();
  bones.tail = [];
  bones.eyesOpenGroup = new THREE.Group();
  bones.eyesClosedGroup = new THREE.Group();
  bones.blushGroup = new THREE.Group();
  bones.jaw = new THREE.Group();
  bones.beanMat = maskMat;
  bones.textures = maskTextures;
  bones.currentExpr = 'normal';

  return { root, bones, boneVisuals, species: 'spider-man', variant: 'spider-man', pelvisY };
}

// =========================================================================
// Chibi Draconia Malfoy Face & Slytherin Uniform Textures
// Matches uploaded reference: porcelain skin, big emerald-green anime eyes,
// winged lashes, gentle smile (normal) -> SERIOUS furrowed brows on click!
// =========================================================================
function createDraconiaFaceTexture(expr = 'normal') {
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#fde6d8';
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const eyeY = h * 0.56;
  const eyeSpread = 74;

  // Soft rosy peach blush under outer eyes
  for (const side of [-1, 1]) {
    const bx = cx + side * (eyeSpread + 24);
    const by = eyeY + 46;
    const rg = ctx.createRadialGradient(bx, by, 4, bx, by, 42);
    rg.addColorStop(0, expr === 'purr' ? 'rgba(244, 132, 152, 0.55)' : 'rgba(242, 158, 165, 0.36)');
    rg.addColorStop(1, 'rgba(242, 158, 165, 0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.ellipse(bx, by, 44, 24, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const isSerious = expr === 'click' || expr === 'meow';
  for (const side of [-1, 1]) {
    const ex = cx + side * eyeSpread;
    ctx.save();
    ctx.translate(ex, eyeY);

    if (expr === 'sleep') {
      ctx.strokeStyle = '#2b201c';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 8, 28, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();
    } else if (expr === 'purr') {
      ctx.strokeStyle = '#2b201c';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 18, 28, 1.15 * Math.PI, 1.85 * Math.PI);
      ctx.stroke();
    } else if (expr === 'dizzy') {
      ctx.strokeStyle = '#2b201c';
      ctx.lineWidth = 7.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (side === -1) {
        ctx.moveTo(-20, -16); ctx.lineTo(16, 4); ctx.lineTo(-20, 24);
      } else {
        ctx.moveTo(20, -16); ctx.lineTo(-16, 4); ctx.lineTo(20, 24);
      }
      ctx.stroke();
    } else {
      const eyeH = isSerious ? 31 : 38;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, 2, 37, eyeH, 0, 0, Math.PI * 2);
      ctx.fill();

      const ig = ctx.createLinearGradient(0, -eyeH * 0.7, 0, eyeH * 0.9);
      ig.addColorStop(0, '#174f29');
      ig.addColorStop(0.45, '#339448');
      ig.addColorStop(1, '#8ee68e');
      ctx.fillStyle = ig;
      ctx.beginPath();
      ctx.ellipse(-side * 2, 4, 24, eyeH * 0.78, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#142219';
      ctx.beginPath();
      ctx.ellipse(-side * 2, 5, 11, eyeH * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-side * 2 - 11, -10, 9.5, 0, Math.PI * 2);
      ctx.arc(-side * 2 + 10, 15, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#1f1816';
      ctx.lineWidth = isSerious ? 12 : 10.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (isSerious) {
        ctx.moveTo(-side * 34, -8);
        ctx.quadraticCurveTo(0, -eyeH - 2, side * 44, -22);
      } else {
        ctx.moveTo(-side * 34, -2);
        ctx.quadraticCurveTo(0, -eyeH - 6, side * 45, -16);
      }
      ctx.stroke();

      ctx.lineWidth = 3.5;
      ctx.strokeStyle = 'rgba(40, 28, 24, 0.55)';
      ctx.beginPath();
      ctx.arc(0, 6, 31, 0.25 * Math.PI, 0.75 * Math.PI);
      ctx.stroke();
    }

    ctx.strokeStyle = '#b48d48';
    ctx.lineWidth = isSerious ? 7.5 : 5.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (isSerious) {
      ctx.moveTo(-side * 32, -44);
      ctx.lineTo(side * 30, -64);
    } else {
      ctx.moveTo(-side * 30, -56);
      ctx.quadraticCurveTo(0, -64, side * 32, -52);
    }
    ctx.stroke();

    ctx.restore();
  }

  ctx.fillStyle = 'rgba(210, 155, 138, 0.5)';
  ctx.beginPath();
  ctx.arc(cx, eyeY + 34, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#9b645c';
  ctx.lineWidth = 4.8;
  ctx.lineCap = 'round';
  if (expr === 'meow') {
    ctx.fillStyle = '#d97380';
    ctx.beginPath();
    ctx.ellipse(cx, eyeY + 58, 12, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (expr === 'click') {
    ctx.strokeStyle = '#7e4d47';
    ctx.lineWidth = 5.4;
    ctx.beginPath();
    ctx.moveTo(cx - 16, eyeY + 58);
    ctx.quadraticCurveTo(cx, eyeY + 53, cx + 16, eyeY + 58);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(cx, eyeY + 46, 17, 0.22 * Math.PI, 0.78 * Math.PI);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createDraconiaUniformTexture(emeraldHex = '#1f6d43') {
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#25272d';
  ctx.fillRect(0, 0, w, h);

  const fx = w * 0.25;

  // Emerald-green robe lapels
  ctx.fillStyle = emeraldHex;
  ctx.beginPath();
  ctx.moveTo(fx - 76, 0);
  ctx.lineTo(fx + 76, 0);
  ctx.lineTo(fx + 58, h);
  ctx.lineTo(fx - 58, h);
  ctx.closePath();
  ctx.fill();

  // Grey V-neck Hogwarts knitted sweater
  ctx.fillStyle = '#787e86';
  ctx.beginPath();
  ctx.moveTo(fx - 56, 0);
  ctx.lineTo(fx + 56, 0);
  ctx.lineTo(fx + 48, h);
  ctx.lineTo(fx - 48, h);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#626870';
  ctx.fillRect(fx - 52, h * 0.76, 104, h * 0.14);

  // Crisp white shirt collar
  ctx.fillStyle = '#f5f6f8';
  ctx.beginPath();
  ctx.moveTo(fx - 42, 0);
  ctx.lineTo(fx + 42, 0);
  ctx.lineTo(fx, h * 0.38);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = emeraldHex;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(fx - 44, 0);
  ctx.lineTo(fx, h * 0.42);
  ctx.lineTo(fx + 44, 0);
  ctx.stroke();

  // Slytherin green-and-silver striped tie
  ctx.fillStyle = emeraldHex;
  ctx.beginPath();
  ctx.moveTo(fx - 12, 0);
  ctx.lineTo(fx + 12, 0);
  ctx.lineTo(fx + 15, h * 0.34);
  ctx.lineTo(fx, h * 0.41);
  ctx.lineTo(fx - 15, h * 0.34);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#d8dee6';
  ctx.lineWidth = 5;
  for (const ty of [34, 72, 110, 148]) {
    ctx.beginPath();
    ctx.moveTo(fx - 13, ty);
    ctx.lineTo(fx + 13, ty + 14);
    ctx.stroke();
  }

  // Tiny Slytherin crest shield on left robe chest
  const bx = fx + 74;
  const by = h * 0.36;
  ctx.fillStyle = '#1b5e39';
  ctx.strokeStyle = '#cfd6de';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(bx - 16, by - 20);
  ctx.lineTo(bx + 16, by - 20);
  ctx.lineTo(bx + 16, by + 8);
  ctx.lineTo(bx, by + 24);
  ctx.lineTo(bx - 16, by + 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createBlondeHairTexture(baseHex = '#f6dfa4') {
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Soft warm pastel honey-blonde gradient (lighter luminous crown, warmer golden roots/tips)
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0, '#edd086');
  g.addColorStop(0.22, baseHex);
  g.addColorStop(0.42, '#fff0c4'); // soft silky anime halo shine band!
  g.addColorStop(0.68, baseHex);
  g.addColorStop(1.0, '#e3be6d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Delicate silky vertical hair strands & soft shadow grooves
  for (let i = 0; i < 64; i++) {
    const x = (i / 64) * w;
    const isHighlight = i % 3 === 0;
    ctx.strokeStyle = isHighlight ? 'rgba(255, 250, 232, 0.34)' : 'rgba(176, 134, 62, 0.18)';
    ctx.lineWidth = isHighlight ? 2.5 : 3.2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + 6, h * 0.35, x - 6, h * 0.7, x, h);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// Helper: build a smooth tapered 3D anime hair strand along a 3D CatmullRomCurve3 (wide sculpted root -> delicate pointed tip!)
function buildTaperedHairStrand(points, maxRx, maxRz, material) {
  const curve = new THREE.CatmullRomCurve3(points);
  const segs = 20;
  const radSegs = 12;
  const frames = curve.computeFrenetFrames(segs, false);
  const pos = [];
  const uvs = [];
  const idx = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const pt = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];

    // Smooth plump anime lock profile: soft rounded root -> full sculpted mid -> delicate pointed tip!
    const env = i === 0 ? 0.05 : i === segs ? 0.02 : Math.sin(Math.pow(t, 0.72) * Math.PI);
    const rx = maxRx * env;
    const rz = maxRz * env;

    for (let s = 0; s <= radSegs; s++) {
      const u = s / radSegs;
      const th = u * Math.PI * 2;
      const cn = Math.cos(th) * rx;
      const cb = Math.sin(th) * rz;
      pos.push(
        pt.x + N.x * cn + B.x * cb,
        pt.y + N.y * cn + B.y * cb,
        pt.z + N.z * cn + B.z * cb
      );
      uvs.push(u, 1 - t);
    }
  }

  const stride = radSegs + 1;
  for (let i = 0; i < segs; i++) {
    for (let s = 0; s < radSegs; s++) {
      const a = i * stride + s;
      const b = a + stride;
      const c = b + 1;
      const d = a + 1;
      idx.push(a, d, b);
      idx.push(b, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(idx);
  geom.computeVertexNormals();
  return new THREE.Mesh(geom, material);
}

// =========================================================================
// Chibi Draconia Malfoy 3D Rigged Witch
// =========================================================================
function createDraconiaChibiRig(palette, chubbiness = 1.25) {
  const root = new THREE.Group();
  const bones = {};
  const boneVisuals = [];
  const chub = Math.max(0.9, Math.min(1.55, chubbiness || 1.25));

  const hairHex = palette.coat || '#f5dea2';
  const emeraldHex = palette.accent || '#1f6d43';

  const hairTex = createBlondeHairTexture(hairHex);
  const hairM = new THREE.MeshStandardMaterial({
    map: hairTex,
    emissive: new THREE.Color('#6b5320'),
    emissiveIntensity: 0.14,
    roughness: 0.50,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });
  const skinM = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#fde6d8'),
    emissive: new THREE.Color('#4a3028'),
    emissiveIntensity: 0.08,
    roughness: 0.72,
    metalness: 0.0,
  });
  const robeM = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#25272d'),
    roughness: 0.78,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  const skirtM = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#4b5058'),
    roughness: 0.78,
    metalness: 0.02,
  });
  const emeraldM = new THREE.MeshStandardMaterial({
    color: new THREE.Color(emeraldHex),
    emissive: new THREE.Color(emeraldHex),
    emissiveIntensity: 0.14,
    roughness: 0.65,
    metalness: 0.05,
  });
  const hoopM = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#191a1f'),
    roughness: 0.25,
    metalness: 0.45,
  });
  const shoeM = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1d1e24'),
    roughness: 0.42,
    metalness: 0.15,
  });

  const pelvisY = 0.42;
  const pelvis = new THREE.Bone();
  pelvis.position.set(0, pelvisY, 0);
  root.add(pelvis);
  bones.pelvis = pelvis;

  const spine1 = new THREE.Bone();
  spine1.position.set(0, 0.18, 0);
  pelvis.add(spine1);
  bones.spine1 = spine1;
  addBoneVisual(pelvis, spine1.position.clone(), '#38bdf8', boneVisuals);

  const chest = new THREE.Bone();
  chest.position.set(0, 0.20, 0);
  spine1.add(chest);
  bones.chest = chest;
  addBoneVisual(spine1, chest.position.clone(), '#38bdf8', boneVisuals);

  const neck = new THREE.Bone();
  neck.position.set(0, 0.12, 0);
  chest.add(neck);
  bones.neck = neck;
  addBoneVisual(chest, neck.position.clone(), '#38bdf8', boneVisuals);

  const head = new THREE.Bone();
  head.position.set(0, 0.34, 0);
  neck.add(head);
  bones.head = head;
  addBoneVisual(neck, head.position.clone(), '#38bdf8', boneVisuals);
  addBoneVisual(head, new THREE.Vector3(0.32, 0, 0), '#38bdf8', boneVisuals);

  const torsoScale = 0.88 + chub * 0.08;
  const uniTex = createDraconiaUniformTexture(emeraldHex);
  const uniMat = new THREE.MeshStandardMaterial({
    map: uniTex,
    roughness: 0.74,
    metalness: 0.04,
  });

  const torsoMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22 * torsoScale, 0.26 * torsoScale, 0.42, 24),
    uniMat
  );
  torsoMesh.position.set(0, 0.16, 0);
  pelvis.add(torsoMesh);

  const skirtMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25 * torsoScale, 0.35 * torsoScale, 0.24, 24),
    skirtM
  );
  skirtMesh.position.set(0, -0.06, 0);
  pelvis.add(skirtMesh);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.22 * torsoScale, 0.055, 10, 22), emeraldM);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(-0.02, 0.04, 0);
  chest.add(collar);

  const faceTextures = {
    normal: createDraconiaFaceTexture('normal'),
    sleep: createDraconiaFaceTexture('sleep'),
    purr: createDraconiaFaceTexture('purr'),
    dizzy: createDraconiaFaceTexture('dizzy'),
    meow: createDraconiaFaceTexture('meow'),
    click: createDraconiaFaceTexture('click'),
    run: createDraconiaFaceTexture('click'),
  };
  const faceMat = new THREE.MeshStandardMaterial({
    map: faceTextures.normal,
    emissive: new THREE.Color('#3b2620'),
    emissiveIntensity: 0.08,
    roughness: 0.68,
    metalness: 0.0,
  });

  const headGeo = new THREE.SphereGeometry(0.43, 36, 28);
  const hp = headGeo.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    let x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    const cheek = y < 0 ? 1 + (-y / 0.43) * 0.08 : 1;
    hp.setXYZ(i, x * 0.94, y * 0.98, z * 1.06 * cheek);
  }
  headGeo.computeVertexNormals();
  head.add(new THREE.Mesh(headGeo, faceMat));

  // Cute ears + iconic glossy BLACK HOOP EARRINGS tucked naturally beneath earlobes
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 12), skinM);
    ear.position.set(0.05, -0.05, side * 0.43);
    ear.scale.set(0.62, 0.96, 0.78);
    head.add(ear);

    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.020, 10, 20), hoopM);
    hoop.position.set(0.07, -0.145, side * 0.435);
    hoop.rotation.y = Math.PI / 2 - side * 0.28;
    head.add(hoop);
  }

  // ---- NENDOROID-STYLE SCULPTED VOLUMINOUS BLONDE HAIR (Matches reference photo + v20 silhouette!) ----
  // 1. Sculpted rounded hair dome with real center-part crease + ZERO underside under chin!
  const hairCrownGeo = new THREE.SphereGeometry(0.485, 40, 32);
  const hcPos = hairCrownGeo.attributes.position;
  for (let i = 0; i < hcPos.count; i++) {
    let x = hcPos.getX(i), y = hcPos.getY(i), z = hcPos.getZ(i);
    const len = Math.hypot(x, y, z) || 1;
    const nx = x / len, ny = y / len, nz = z / len;

    // Carve clean face opening on front (+X) all the way down past the chin!
    let shrink = 1.0;
    if (nx > 0.16 && ny < 0.52 && Math.abs(nz) < 0.82) {
      const faceMask =
        smoothstep(0.16, 0.42, nx) *
        (1 - smoothstep(0.30, 0.52, ny)) *
        (1 - smoothstep(0.56, 0.82, Math.abs(nz)));
      shrink = Math.min(shrink, 1.0 - faceMask * 0.34);
    }

    // CRITICAL: Tuck the entire bottom underside of the hair sphere (under chin/jaw/neck)
    // cleanly inside the head so it NEVER pokes out below the chin like a yellow scarf!
    if (ny < -0.22) {
      const bottomMask = smoothstep(-0.22, -0.58, ny);
      // Stronger recess on front/chin side, smooth taper on back so it meets the back hair sheet
      const frontWeight = smoothstep(-0.45, 0.15, nx);
      const bottomShrink = 1.0 - bottomMask * (0.26 + frontWeight * 0.16);
      shrink = Math.min(shrink, bottomShrink);
    }

    x *= shrink;
    y *= shrink;
    z *= shrink;

    // Real sculpted 3D center-part groove on top of head flanked by soft lifted blonde volume!
    if (ny > 0.35) {
      const topW = smoothstep(0.35, 0.72, ny);
      const partDip = Math.exp(-(nz * nz) / 0.018) * 0.045 * topW;
      const sideLift = Math.exp(-((Math.abs(nz) - 0.32) ** 2) / 0.065) * 0.048 * topW;
      y += sideLift - partDip;
    }

    // Soft sculpted hair strand ridges around back & sides
    const ang = Math.atan2(nz, nx);
    const rib = Math.cos(ang * 14) * 0.013 * (1 - Math.abs(ny) * 0.6);
    x = x * 1.03 + nx * rib;
    y = y * 1.03;
    z = z * 1.08 + nz * rib;

    hcPos.setXYZ(i, x, y, z);
  }
  hairCrownGeo.computeVertexNormals();
  const hairCrown = new THREE.Mesh(hairCrownGeo, hairM);
  hairCrown.position.set(-0.02, 0.035, 0);
  head.add(hairCrown);

  // 2. Graceful center-parted sweeping CURTAIN BANGS & lush shoulder-framing locks (v20 silhouette!)
  for (const side of [-1, 1]) {
    // Primary sweeping forehead curtain bang (smoothly hugs forehead -> sweeps beside brow -> tapers at temple)
    const mainBang = buildTaperedHairStrand([
      new THREE.Vector3(0.22, 0.43, side * 0.03),
      new THREE.Vector3(0.37, 0.34, side * 0.18),
      new THREE.Vector3(0.35, 0.16, side * 0.36),
      new THREE.Vector3(0.22, -0.04, side * 0.45),
      new THREE.Vector3(0.11, -0.17, side * 0.45),
    ], 0.056, 0.092, hairM);
    head.add(mainBang);

    // Secondary wispy inner bang accent for authentic layered anime volume
    const innerBang = buildTaperedHairStrand([
      new THREE.Vector3(0.25, 0.40, side * 0.05),
      new THREE.Vector3(0.39, 0.27, side * 0.16),
      new THREE.Vector3(0.37, 0.12, side * 0.28),
      new THREE.Vector3(0.29, 0.01, side * 0.37),
    ], 0.036, 0.056, hairM);
    head.add(innerBang);

    // Lush flowing side-back tress falling gracefully behind ears & flaring gently beside shoulders (v20 style!)
    const shoulderTress = buildTaperedHairStrand([
      new THREE.Vector3(-0.06, 0.24, side * 0.43),
      new THREE.Vector3(-0.12, -0.06, side * 0.47),
      new THREE.Vector3(-0.15, -0.38, side * 0.50),
      new THREE.Vector3(-0.16, -0.68, side * 0.53),
      new THREE.Vector3(-0.14, -0.92, side * 0.57),
    ], 0.088, 0.118, hairM);
    head.add(shoulderTress);
  }

  // 3. LUSH SILKY 3D BACK HAIR (v20 bell-flared Nendoroid silhouette, cleanly behind shoulders!)
  const hairRoot = new THREE.Group();
  hairRoot.position.set(-0.10, 0.06, 0);
  head.add(hairRoot);

  const hairBones = [];
  let hParent = hairRoot;
  const hSegDrop = 0.29;
  for (let i = 0; i < 3; i++) {
    const hb = new THREE.Bone();
    hb.position.set(0, i === 0 ? 0 : -hSegDrop, 0);
    hParent.add(hb);
    addBoneVisual(hb, new THREE.Vector3(-0.04, -hSegDrop, 0), '#f472b6', boneVisuals);
    hairBones.push(hb);
    hParent = hb;
  }

  const hRows = 20;
  const hCols = 28;
  const hPos = [];
  const hUvs = [];
  const hSkinI = [];
  const hSkinW = [];
  const hIdx = [];
  const totalHairDrop = hSegDrop * 3.0;

  for (let r = 0; r <= hRows; r++) {
    const v = r / hRows;
    const hemTaper = v > 0.80 ? Math.sqrt(Math.max(0.001, 1 - Math.pow((v - 0.80) / 0.20, 2))) : 1.0;
    const topTaper = v < 0.10 ? Math.sqrt(Math.max(0.001, 1 - Math.pow(1 - v / 0.10, 2))) : 1.0;
    const y = -v * totalHairDrop;

    // Lush Nendoroid bell-flared back hair (cleanly behind neck & shoulders, soft outward flare!)
    const flare = 1.0 + Math.sin(v * Math.PI * 0.85) * 0.24;
    const centerX = -0.24 - v * 0.08;
    const thickX = (0.13 + Math.sin(v * Math.PI) * 0.04) * hemTaper * topTaper;
    const widthZ = 0.48 * flare * (0.90 + hemTaper * 0.10);

    const posF = v * 2;
    const b0 = Math.min(2, Math.floor(posF));
    const b1 = Math.min(2, b0 + 1);
    const w1 = posF - b0;
    const w0 = 1 - w1;

    for (let s = 0; s <= hCols; s++) {
      const u = s / hCols;
      const th = u * Math.PI * 2;
      const cx = Math.cos(th);
      const sz = Math.sin(th);
      const strandWave = Math.cos(sz * Math.PI * 5) * 0.024 * v * hemTaper;
      // Gentle horseshoe wrap around back/sides (stays behind shoulders, never touches neck!)
      const backCurve = (sz * sz) * 0.11;
      const x = centerX + cx * thickX + backCurve - strandWave;
      const z = sz * widthZ;
      const yWave = y - Math.abs(Math.sin(sz * Math.PI * 3.5)) * 0.040 * v;

      hPos.push(x, yWave, z);
      hUvs.push(u * 2, 1 - v);
      hSkinI.push(b0, b1, 0, 0);
      hSkinW.push(w0, w1, 0, 0);
    }
  }

  const hStride = hCols + 1;
  for (let r = 0; r < hRows; r++) {
    for (let s = 0; s < hCols; s++) {
      const a = r * hStride + s;
      const b = a + hStride;
      const c = b + 1;
      const d = a + 1;
      hIdx.push(a, d, b);
      hIdx.push(b, d, c);
    }
  }

  const hairGeom = new THREE.BufferGeometry();
  hairGeom.setAttribute('position', new THREE.Float32BufferAttribute(hPos, 3));
  hairGeom.setAttribute('uv', new THREE.Float32BufferAttribute(hUvs, 2));
  hairGeom.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(hSkinI, 4));
  hairGeom.setAttribute('skinWeight', new THREE.Float32BufferAttribute(hSkinW, 4));
  hairGeom.setIndex(hIdx);
  hairGeom.computeVertexNormals();
  const hairSheet = new THREE.SkinnedMesh(hairGeom, hairM);
  hairRoot.add(hairSheet);
  hairRoot.updateMatrixWorld(true);
  hairSheet.bind(new THREE.Skeleton(hairBones));
  bones.tail = hairBones;

  function makeWitchArm(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.02, 0.0, side * 0.27 * torsoScale);
    chest.add(upper);

    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.10, 14, 12), robeM);
    upper.add(shoulder);

    const sleeveTop = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.105, 0.18, 14), robeM);
    sleeveTop.position.set(0, -0.09, 0);
    upper.add(sleeveTop);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.17, 0);
    upper.add(lower);

    const sleeveBot = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.13, 0.16, 14), robeM);
    sleeveBot.position.set(0, -0.07, 0);
    lower.add(sleeveBot);

    const paw = new THREE.Bone();
    paw.position.set(0.02, -0.17, 0);
    lower.add(paw);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.076, 14, 12), skinM);
    paw.add(hand);

    if (side === 1) {
      const wandGrp = new THREE.Group();
      wandGrp.position.set(0.04, -0.02, 0);
      wandGrp.rotation.z = -Math.PI * 0.42;
      paw.add(wandGrp);

      const wandWood = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.026, 0.46, 10),
        new THREE.MeshStandardMaterial({ color: '#3b2416', roughness: 0.45, metalness: 0.15 })
      );
      wandWood.position.set(0, 0.22, 0);
      wandGrp.add(wandWood);

      const grip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.029, 0.029, 0.06, 10),
        new THREE.MeshStandardMaterial({ color: '#cfd6df', roughness: 0.3, metalness: 0.4 })
      );
      grip.position.set(0, 0.04, 0);
      wandGrp.add(grip);

      const wandTip = new THREE.Bone();
      wandTip.position.set(0, 0.46, 0);
      wandGrp.add(wandTip);
      bones.wandTip = wandTip;

      const tipOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.042, 12, 10),
        new THREE.MeshBasicMaterial({ color: '#4ade80' })
      );
      tipOrb.visible = false;
      wandTip.add(tipOrb);
      bones.wandOrb = tipOrb;
    }

    addBoneVisual(upper, lower.position.clone(), '#4ade80', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#4ade80', boneVisuals);
    return { upper, lower, paw };
  }
  bones.fl = makeWitchArm(-1);
  bones.fr = makeWitchArm(1);

  function makeWitchLeg(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.0, -0.09, side * 0.125 * torsoScale);
    pelvis.add(upper);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.11, 8, 12), shoeM);
    thigh.position.set(0, -0.09, 0);
    upper.add(thigh);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.16, 0);
    upper.add(lower);

    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.064, 0.10, 8, 12), shoeM);
    shin.position.set(0, -0.07, 0);
    lower.add(shin);

    const paw = new THREE.Bone();
    paw.position.set(0.04, -0.15, 0);
    lower.add(paw);

    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 12), shoeM);
    shoe.scale.set(1.28, 0.68, 0.92);
    paw.add(shoe);

    addBoneVisual(upper, lower.position.clone(), '#fb923c', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#fb923c', boneVisuals);
    return { upper, lower, paw };
  }
  bones.bl = makeWitchLeg(-1);
  bones.br = makeWitchLeg(1);

  // ---- 3D NIMBUS FLYING BROOMSTICK (visible when moving fast!) ----
  const broom = new THREE.Group();
  broom.position.set(-0.04, -0.12, 0);
  pelvis.add(broom);

  const woodM = new THREE.MeshStandardMaterial({ color: '#6b3e22', roughness: 0.48, metalness: 0.12 });
  const goldBandM = new THREE.MeshStandardMaterial({ color: '#f0c030', emissive: '#785500', emissiveIntensity: 0.25, roughness: 0.3, metalness: 0.35 });
  const strawM = new THREE.MeshStandardMaterial({ color: '#d8ad50', emissive: '#594010', emissiveIntensity: 0.12, roughness: 0.85, metalness: 0.0 });

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 1.48, 14), woodM);
  shaft.rotation.z = Math.PI / 2;
  shaft.position.set(0.06, 0, 0);
  broom.add(shaft);

  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.07, 14), goldBandM);
  band.rotation.z = Math.PI / 2;
  band.position.set(-0.56, 0, 0);
  broom.add(band);

  const bristle = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.56, 16), strawM);
  bristle.rotation.z = -Math.PI / 2;
  bristle.position.set(-0.84, 0, 0);
  broom.add(bristle);

  const bristleBack = new THREE.Mesh(new THREE.SphereGeometry(0.175, 14, 12), strawM);
  bristleBack.scale.set(0.55, 1.0, 1.0);
  bristleBack.position.set(-1.10, 0, 0);
  broom.add(bristleBack);

  const broomTail = new THREE.Bone();
  broomTail.position.set(-1.15, 0, 0);
  broom.add(broomTail);
  bones.broomTail = broomTail;

  broom.visible = false;
  bones.broom = broom;

  bones.leftEar = new THREE.Bone();
  bones.rightEar = new THREE.Bone();
  bones.eyesOpenGroup = new THREE.Group();
  bones.eyesClosedGroup = new THREE.Group();
  bones.blushGroup = new THREE.Group();
  bones.jaw = new THREE.Group();
  bones.beanMat = faceMat;
  bones.textures = faceTextures;
  bones.currentExpr = 'normal';

  return { root, bones, boneVisuals, species: 'draconia', variant: 'draconia', pelvisY };
}

// =========================================================================
// Chibi Captain America Textures & 3D Rig
// (Left/Right Click Shield Throw, Slow Walk, Fast Heavy Motorcycle Cruiser!)
// =========================================================================
function createCapFaceTexture(blueHex = '#1976d2', expr = 'normal') {
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Vibrant heroic blue helmet base
  ctx.fillStyle = blueHex;
  ctx.fillRect(0, 0, w, h);

  // Subtle helmet panel seams on top & back
  ctx.strokeStyle = 'rgba(10, 35, 72, 0.25)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.62);
  ctx.lineTo(w, h * 0.62);
  ctx.stroke();

  const cx = w * 0.5;
  const eyeY = h * 0.49;
  const eyeSpread = 70;

  // Exposed lower face (skin) below nose bridge + jaw
  ctx.fillStyle = '#f6c8ae';
  ctx.beginPath();
  ctx.moveTo(cx - 142, eyeY + 12);
  ctx.quadraticCurveTo(cx - 132, eyeY + 152, cx, eyeY + 160);
  ctx.quadraticCurveTo(cx + 132, eyeY + 152, cx + 142, eyeY + 12);
  ctx.lineTo(cx + 125, eyeY - 12);
  ctx.lineTo(cx - 125, eyeY - 12);
  ctx.closePath();
  ctx.fill();

  // Brown leather helmet chinstrap framing cheeks + chin tab
  ctx.fillStyle = '#6f4528';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx + side * 144, eyeY + 10);
    ctx.lineTo(cx + side * 116, eyeY + 24);
    ctx.quadraticCurveTo(cx + side * 112, eyeY + 115, cx + side * 78, eyeY + 142);
    ctx.lineTo(cx + side * 98, eyeY + 154);
    ctx.quadraticCurveTo(cx + side * 140, eyeY + 122, cx + side * 148, eyeY + 16);
    ctx.closePath();
    ctx.fill();
  }
  // Chin strap bottom buckle pad
  ctx.fillStyle = '#5e381e';
  ctx.beginPath();
  ctx.roundRect(cx - 32, eyeY + 132, 64, 28, 10);
  ctx.fill();

  // Blue mask nose bridge + cheek mask cutout (iconic Captain America cowl!)
  ctx.fillStyle = blueHex;
  ctx.beginPath();
  ctx.moveTo(cx - 148, eyeY - 72);
  ctx.lineTo(cx + 148, eyeY - 72);
  ctx.lineTo(cx + 148, eyeY + 42);
  ctx.quadraticCurveTo(cx + 96, eyeY + 58, cx + 44, eyeY + 44);
  ctx.lineTo(cx + 22, eyeY + 18);
  ctx.lineTo(cx, eyeY + 34);
  ctx.lineTo(cx - 22, eyeY + 18);
  ctx.lineTo(cx - 44, eyeY + 44);
  ctx.quadraticCurveTo(cx - 96, eyeY + 58, cx - 148, eyeY + 42);
  ctx.closePath();
  ctx.fill();

  // Crisp mask rim shadow for sculptural 3D depth
  ctx.strokeStyle = '#0d4785';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx - 142, eyeY + 38);
  ctx.quadraticCurveTo(cx - 92, eyeY + 54, cx - 44, eyeY + 40);
  ctx.lineTo(cx - 20, eyeY + 18);
  ctx.lineTo(cx, eyeY + 32);
  ctx.lineTo(cx + 20, eyeY + 18);
  ctx.lineTo(cx + 44, eyeY + 40);
  ctx.quadraticCurveTo(cx + 92, eyeY + 54, cx + 142, eyeY + 38);
  ctx.stroke();

  // Skin-toned eye cutout openings inside the blue mask
  for (const side of [-1, 1]) {
    const ex = cx + side * eyeSpread;
    ctx.fillStyle = '#f6c8ae';
    ctx.beginPath();
    ctx.moveTo(ex - side * 46, eyeY - 12);
    ctx.quadraticCurveTo(ex, eyeY - 38, ex + side * 48, eyeY - 26);
    ctx.quadraticCurveTo(ex + side * 52, eyeY + 28, ex, eyeY + 32);
    ctx.quadraticCurveTo(ex - side * 44, eyeY + 26, ex - side * 46, eyeY - 12);
    ctx.closePath();
    ctx.fill();

    // Determined dark blue mask brow line
    ctx.strokeStyle = '#0c3d72';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - side * 46, eyeY - 10);
    ctx.quadraticCurveTo(ex, eyeY - 34, ex + side * 46, eyeY - 24);
    ctx.stroke();

    // Expressive chibi eyes
    ctx.save();
    ctx.translate(ex, eyeY + 2);
    if (expr === 'sleep') {
      ctx.strokeStyle = '#1f1a18';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(0, 4, 20, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else if (expr === 'dizzy') {
      ctx.strokeStyle = '#1f1a18';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 3.8; a += 0.2) {
        const rr = a * 2.1;
        const px = Math.cos(a) * rr;
        const py = Math.sin(a) * rr;
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else if (expr === 'purr') {
      ctx.strokeStyle = '#1f1a18';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(0, 10, 20, 1.15 * Math.PI, 1.85 * Math.PI);
      ctx.stroke();
    } else {
      // Crisp white sclera + large heroic dark chibi iris + sparkling catchlight
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, 2, 34, 24, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1c1816';
      ctx.beginPath();
      ctx.ellipse(-side * 2, 1, 21, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Main bright white sparkle
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-side * 8 - 5, -7, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(7, 8, 3.2, 0, Math.PI * 2);
      ctx.fill();

      // Fierce brow cut on top of sclera (stronger on click/run!)
      ctx.fillStyle = blueHex;
      const browDrop = expr === 'click' || expr === 'run' || expr === 'meow' ? 10 : 5;
      ctx.beginPath();
      ctx.moveTo(-side * 46, -24);
      ctx.lineTo(side * 48, -32);
      ctx.lineTo(side * 48, -14 + browDrop * 0.4);
      ctx.lineTo(-side * 46, -8 + browDrop);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Bold iconic white "A" centered on the blue helmet forehead!
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#0d4785';
  ctx.lineWidth = 6;
  ctx.lineJoin = 'round';
  ctx.font = '900 102px "Segoe UI Black", "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.strokeText('A', cx, eyeY - 88);
  ctx.fillText('A', cx, eyeY - 88);
  ctx.restore();

  // Cute subtle chibi nose shadow
  ctx.fillStyle = '#d99e7e';
  ctx.beginPath();
  ctx.ellipse(cx, eyeY + 52, 8, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Determined superhero mouth
  ctx.strokeStyle = '#2d1c15';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  if (expr === 'purr') {
    ctx.beginPath();
    ctx.arc(cx, eyeY + 76, 22, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (expr === 'sleep') {
    ctx.beginPath();
    ctx.ellipse(cx, eyeY + 86, 10, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#a85a52';
    ctx.fill();
  } else if (expr === 'click' || expr === 'meow') {
    // Battle-cry determined open mouth
    ctx.fillStyle = '#7f2424';
    ctx.beginPath();
    ctx.roundRect(cx - 28, eyeY + 74, 56, 24, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - 20, eyeY + 77, 40, 8);
  } else {
    // Classic stoic determined frown-arc matching reference photo!
    ctx.fillStyle = '#2d1c15';
    ctx.beginPath();
    ctx.moveTo(cx - 28, eyeY + 90);
    ctx.quadraticCurveTo(cx, eyeY + 72, cx + 28, eyeY + 90);
    ctx.quadraticCurveTo(cx, eyeY + 84, cx - 28, eyeY + 90);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCapSuitTexture(blueHex = '#1976d2', redHex = '#d62828') {
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Classic hero blue upper suit
  ctx.fillStyle = blueHex;
  ctx.fillRect(0, 0, w, h);

  // Red & white vertical abdominal stripes wrapped around torso!
  const stripeTop = h * 0.50;
  const stripeBot = h * 0.86;
  const numStripes = 16;
  const sw = w / numStripes;
  for (let i = 0; i < numStripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? redHex : '#f4f6fa';
    ctx.fillRect(i * sw, stripeTop, sw + 1, stripeBot - stripeTop);
  }

  // Brown utility belt at bottom of torso
  ctx.fillStyle = '#6f4528';
  ctx.fillRect(0, stripeBot - 8, w, h - stripeBot + 8);
  ctx.strokeStyle = '#3e2412';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, stripeBot - 8);
  ctx.lineTo(w, stripeBot - 8);
  ctx.stroke();

  const fx = w * 0.25;
  // Crisp metallic silver rectangular belt buckle on front
  ctx.fillStyle = '#cbd5e1';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(fx - 26, stripeBot - 12, 52, 46, 6);
  ctx.fill();
  ctx.stroke();

  // Brown leather shoulder harness straps with silver buckles!
  ctx.fillStyle = '#73482a';
  ctx.strokeStyle = '#462916';
  ctx.lineWidth = 3;
  for (const side of [-1, 1]) {
    ctx.fillRect(fx + side * 52 - 14, 0, 28, stripeTop + 8);
    ctx.strokeRect(fx + side * 52 - 14, 0, 28, stripeTop + 8);
    // Silver harness buckle
    ctx.fillStyle = '#d1d9e4';
    ctx.fillRect(fx + side * 52 - 13, h * 0.14, 26, 22);
    ctx.fillStyle = '#73482a';
  }

  // Bold 5-pointed white star on front chest!
  drawStar(ctx, fx, h * 0.28, 5, 58, 24, '#ffffff', '#0e498a');

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCapShieldTexture(redHex = '#d62828', blueHex = '#1557a8') {
  const s = 512;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d');
  const cx = s / 2;
  const cy = s / 2;

  const rings = [
    { r: 254, col: redHex },
    { r: 204, col: '#f5f7fb' },
    { r: 152, col: redHex },
    { r: 102, col: blueHex },
  ];
  for (const rg of rings) {
    ctx.fillStyle = rg.col;
    ctx.beginPath();
    ctx.arc(cx, cy, rg.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle concentric vibranium metal grooves
  ctx.strokeStyle = 'rgba(0,0,0,0.14)';
  ctx.lineWidth = 3;
  for (const r of [204, 152, 102]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Center crisp 5-pointed metallic white star
  drawStar(ctx, cx, cy, 5, 84, 34, '#ffffff', '#0d3b75');

  // Glossy specular diagonal sheen
  const sheen = ctx.createLinearGradient(0, 0, s, s);
  sheen.addColorStop(0, 'rgba(255,255,255,0.28)');
  sheen.addColorStop(0.45, 'rgba(255,255,255,0.0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.14)');
  ctx.fillStyle = sheen;
  ctx.beginPath();
  ctx.arc(cx, cy, 254, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildCapShieldMesh(shieldTex, radius = 0.36) {
  const grp = new THREE.Group();
  // Domed front face facing +X
  const frontGeo = new THREE.CircleGeometry(radius, 36);
  const fPos = frontGeo.attributes.position;
  for (let i = 0; i < fPos.count; i++) {
    const x = fPos.getX(i), y = fPos.getY(i);
    const rNorm = Math.min(1, Math.hypot(x, y) / radius);
    fPos.setZ(i, (1 - rNorm * rNorm) * radius * 0.22);
  }
  frontGeo.computeVertexNormals();

  const frontMat = new THREE.MeshStandardMaterial({
    map: shieldTex,
    roughness: 0.22,
    metalness: 0.42,
  });
  const frontMesh = new THREE.Mesh(frontGeo, frontMat);
  frontMesh.rotation.y = Math.PI / 2;
  frontMesh.position.x = 0.025;
  grp.add(frontMesh);

  // Metallic rim + dark brushed steel back
  const rimMat = new THREE.MeshStandardMaterial({ color: '#c8d2de', roughness: 0.28, metalness: 0.65 });
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.98, 0.048, 36), rimMat);
  rim.rotation.z = Math.PI / 2;
  grp.add(rim);

  return grp;
}

function createCapChibiRig(palette, chubbiness = 1.25) {
  const root = new THREE.Group();
  const bones = {};
  const boneVisuals = [];

  const blueHex = palette.coat || '#1976d2';
  const redHex = palette.accent || '#d62828';
  const blueM = new THREE.MeshStandardMaterial({ color: blueHex, roughness: 0.52, metalness: 0.08 });
  const darkBlueM = new THREE.MeshStandardMaterial({ color: '#104e91', roughness: 0.55, metalness: 0.1 });
  const redM = new THREE.MeshStandardMaterial({ color: redHex, roughness: 0.44, metalness: 0.08 });
  const whiteM = new THREE.MeshStandardMaterial({ color: '#f4f6fa', roughness: 0.45, metalness: 0.05 });
  const leatherM = new THREE.MeshStandardMaterial({ color: '#6f4528', roughness: 0.68, metalness: 0.05 });
  const skinM = new THREE.MeshStandardMaterial({ color: '#f6c8ae', roughness: 0.65, metalness: 0.0 });
  const chromeM = new THREE.MeshStandardMaterial({ color: '#dde4ee', roughness: 0.18, metalness: 0.82 });
  const tireM = new THREE.MeshStandardMaterial({ color: '#1b1d22', roughness: 0.85, metalness: 0.05 });
  const engineM = new THREE.MeshStandardMaterial({ color: '#2b303a', roughness: 0.42, metalness: 0.65 });
  const tankM = new THREE.MeshStandardMaterial({ color: '#133c78', roughness: 0.22, metalness: 0.55 });
  const headlightM = new THREE.MeshStandardMaterial({ color: '#fff8d6', emissive: '#fde68a', emissiveIntensity: 0.9, roughness: 0.15 });
  const taillightM = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#dc2626', emissiveIntensity: 0.85, roughness: 0.2 });

  const pelvisY = 0.50;
  const pelvis = new THREE.Bone();
  pelvis.position.set(0, pelvisY, 0);
  root.add(pelvis);
  bones.pelvis = pelvis;

  const spine1 = new THREE.Bone();
  spine1.position.set(0, 0.20, 0);
  pelvis.add(spine1);
  bones.spine1 = spine1;

  const chest = new THREE.Bone();
  chest.position.set(0, 0.20, 0);
  spine1.add(chest);
  bones.chest = chest;

  const neck = new THREE.Bone();
  neck.position.set(0, 0.15, 0);
  chest.add(neck);
  bones.neck = neck;

  const head = new THREE.Bone();
  head.position.set(0.01, 0.30, 0);
  neck.add(head);
  bones.head = head;

  addBoneVisual(pelvis, spine1.position.clone(), '#60a5fa', boneVisuals);
  addBoneVisual(spine1, chest.position.clone(), '#60a5fa', boneVisuals);
  addBoneVisual(chest, neck.position.clone(), '#60a5fa', boneVisuals);
  addBoneVisual(neck, head.position.clone(), '#60a5fa', boneVisuals);

  const torsoScale = 0.94 + (chubbiness - 1.0) * 0.25;
  const suitTex = createCapSuitTexture(blueHex, redHex);
  const suitMat = new THREE.MeshStandardMaterial({ map: suitTex, roughness: 0.5, metalness: 0.08 });

  const torsoMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24 * torsoScale, 0.26 * torsoScale, 0.44, 24),
    suitMat
  );
  torsoMesh.position.set(0, 0.18, 0);
  pelvis.add(torsoMesh);

  // Sculpted hero belt pouches on left & right hips
  for (const side of [-1, 1]) {
    const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.085, 0.075), leatherM);
    pouch.position.set(0.10, -0.01, side * 0.24 * torsoScale);
    pelvis.add(pouch);
  }

  // Chibi Captain America Head + Blue Winged Helmet
  const faceTextures = {
    normal: createCapFaceTexture(blueHex, 'normal'),
    sleep: createCapFaceTexture(blueHex, 'sleep'),
    purr: createCapFaceTexture(blueHex, 'purr'),
    dizzy: createCapFaceTexture(blueHex, 'dizzy'),
    meow: createCapFaceTexture(blueHex, 'click'),
    click: createCapFaceTexture(blueHex, 'click'),
    run: createCapFaceTexture(blueHex, 'normal'),
  };
  const faceMat = new THREE.MeshStandardMaterial({
    map: faceTextures.normal,
    roughness: 0.56,
    metalness: 0.04,
  });

  const headGeo = new THREE.SphereGeometry(0.45, 36, 28);
  const hp = headGeo.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    let x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    const cheek = y < 0 ? 1 + (-y / 0.45) * 0.06 : 1;
    hp.setXYZ(i, x * 0.96, y * 0.96, z * 1.05 * cheek);
  }
  headGeo.computeVertexNormals();
  head.add(new THREE.Mesh(headGeo, faceMat));

  // Cute exposed chibi ears + iconic 3D white helmet wings!
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.092, 14, 12), skinM);
    ear.position.set(-0.02, -0.05, side * 0.46);
    ear.scale.set(0.62, 1.0, 0.85);
    head.add(ear);

    // Sculpted 3-feather white wing attached cleanly to helmet temple!
    const wingGrp = new THREE.Group();
    wingGrp.position.set(-0.02, 0.14, side * 0.44);
    wingGrp.rotation.x = side * 0.42;
    wingGrp.rotation.y = -side * 0.25;
    wingGrp.rotation.z = 0.22;
    head.add(wingGrp);

    const feathers = [
      { y: 0.04, z: 0.09, sx: 0.14, sy: 0.045, sz: 0.20, rz: 0.12 },
      { y: 0.00, z: 0.07, sx: 0.12, sy: 0.042, sz: 0.16, rz: 0.02 },
      { y: -0.04, z: 0.05, sx: 0.10, sy: 0.038, sz: 0.12, rz: -0.08 },
    ];
    for (const f of feathers) {
      const fm = new THREE.Mesh(new THREE.BoxGeometry(f.sx, f.sy, f.sz), whiteM);
      fm.position.set(-0.04, f.y, side * f.z);
      fm.rotation.y = -side * 0.18;
      fm.rotation.z = f.rz;
      wingGrp.add(fm);
    }
  }

  // Iconic 3D Vibranium Shield texture & meshes
  const shieldTex = createCapShieldTexture(redHex, '#1455a4');

  // Back-strapped shield (visible while riding heavy motorcycle!)
  const backShield = buildCapShieldMesh(shieldTex, 0.36);
  backShield.position.set(-0.28 * torsoScale, 0.22, 0);
  backShield.rotation.y = Math.PI;
  backShield.rotation.z = -0.18;
  backShield.visible = false;
  pelvis.add(backShield);
  bones.backShield = backShield;

  // Arms: blue shoulder pauldrons + red/white sleeves + red cuffed gloves
  function makeCapArm(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.02, 0.02, side * 0.28 * torsoScale);
    chest.add(upper);

    // Blue shoulder pauldron with tiny red/white badge
    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), blueM);
    upper.add(pauldron);
    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.02, 12), redM);
    badge.rotation.x = Math.PI / 2;
    badge.position.set(0.01, -0.01, side * 0.108);
    upper.add(badge);

    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.076, 0.15, 14), whiteM);
    sleeve.position.set(0, -0.09, 0);
    upper.add(sleeve);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.15, 0);
    upper.add(lower);

    // Red superhero cuffed gauntlet
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.094, 0.084, 0.06, 14), redM);
    cuff.position.set(0, -0.02, 0);
    lower.add(cuff);
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.072, 0.12, 14), redM);
    forearm.position.set(0, -0.08, 0);
    lower.add(forearm);

    const paw = new THREE.Bone();
    paw.position.set(0.02, -0.15, 0);
    lower.add(paw);

    const fist = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 12), redM);
    paw.add(fist);

    // Mount iconic Vibranium Shield on LEFT forearm (side === -1, matching reference photo!)
    if (side === -1) {
      const armShield = buildCapShieldMesh(shieldTex, 0.36);
      armShield.position.set(0.11, 0.04, -0.14);
      armShield.rotation.y = Math.PI * 0.14;
      paw.add(armShield);
      bones.armShield = armShield;
    } else if (side === 1) {
      // Summonable 3D MJOLNIR in RIGHT hand for Captain America's "WORTHY!" double-click special!
      const uruM = new THREE.MeshStandardMaterial({ color: '#b4bcc6', roughness: 0.24, metalness: 0.72 });
      const handleM = new THREE.MeshStandardMaterial({ color: '#6b4528', roughness: 0.7, metalness: 0.05 });
      const capMj = new THREE.Group();
      capMj.position.set(0.05, -0.02, 0.02);
      capMj.rotation.z = -Math.PI * 0.45;
      const hdl = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.027, 0.28, 10), handleM);
      hdl.position.set(0, 0.08, 0);
      capMj.add(hdl);
      const headBlk = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.23, 0.30), uruM);
      headBlk.position.set(0, 0.25, 0);
      capMj.add(headBlk);
      const mjTip = new THREE.Bone();
      mjTip.position.set(0, 0.37, 0);
      capMj.add(mjTip);
      capMj.visible = false;
      paw.add(capMj);
      bones.capMjolnir = capMj;
      bones.capMjolnirTip = mjTip;
    }

    addBoneVisual(upper, lower.position.clone(), '#60a5fa', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#f87171', boneVisuals);
    return { upper, lower, paw };
  }
  bones.fl = makeCapArm(-1);
  bones.fr = makeCapArm(1);

  // Legs: blue hero pants + knee pads + chunky red cuffed boots
  function makeCapLeg(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.0, -0.07, side * 0.135 * torsoScale);
    pelvis.add(upper);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.088, 0.17, 14), blueM);
    thigh.position.set(0, -0.09, 0);
    upper.add(thigh);

    const kneePad = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.08), darkBlueM);
    kneePad.position.set(0.08, -0.13, 0);
    upper.add(kneePad);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.16, 0);
    upper.add(lower);

    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.102, 0.092, 0.06, 14), redM);
    bootCuff.position.set(0, -0.03, 0);
    lower.add(bootCuff);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.090, 0.086, 0.13, 14), redM);
    shin.position.set(0, -0.10, 0);
    lower.add(shin);

    const paw = new THREE.Bone();
    paw.position.set(0.04, -0.17, 0);
    lower.add(paw);

    const boot = new THREE.Mesh(new THREE.SphereGeometry(0.092, 14, 12), redM);
    boot.scale.set(1.32, 0.68, 0.96);
    paw.add(boot);

    addBoneVisual(upper, lower.position.clone(), '#60a5fa', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#f87171', boneVisuals);
    return { upper, lower, paw };
  }
  bones.bl = makeCapLeg(-1);
  bones.br = makeCapLeg(1);

  // ---- 3D HEAVY CRUISER MOTORCYCLE (Xe mô tô phân khối lớn — visible when moving fast!) ----
  const moto = new THREE.Group();
  moto.position.set(0.04, 0.0, 0);
  root.add(moto);

  function buildHeavyWheel(xPos, tireR = 0.25, tubeR = 0.095) {
    const wGrp = new THREE.Group();
    wGrp.position.set(xPos, tireR, 0);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(tireR - tubeR * 0.55, tubeR, 14, 24), tireM);
    wGrp.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(tireR * 0.58, tireR * 0.58, 0.12, 16), chromeM);
    rim.rotation.x = Math.PI / 2;
    wGrp.add(rim);
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(tireR * 1.05, 0.04, 0.135), engineM);
    wGrp.add(spoke);
    const spoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.04, tireR * 1.05, 0.135), engineM);
    wGrp.add(spoke2);
    moto.add(wGrp);
    return wGrp;
  }
  bones.frontWheel = buildHeavyWheel(0.68, 0.25, 0.09);
  bones.rearWheel = buildHeavyWheel(-0.62, 0.26, 0.11);

  // Heavy cruiser chassis & V-Twin engine block
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.24, 0.26), engineM);
  chassis.position.set(0.02, 0.30, 0);
  moto.add(chassis);

  // Twin chrome V-twin cylinders sticking slightly out both sides
  for (const ang of [-0.32, 0.32]) {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.24, 12), chromeM);
    cyl.position.set(0.10 + ang * 0.25, 0.36, 0);
    cyl.rotation.z = ang;
    moto.add(cyl);
  }

  // Sculpted metallic navy-blue teardrop fuel tank
  const tank = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), tankM);
  tank.scale.set(1.42, 0.72, 0.88);
  tank.position.set(0.22, 0.54, 0);
  moto.add(tank);

  // Black leather cruiser saddle + rear fender + red taillight
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.10, 0.26), tireM);
  seat.position.set(-0.18, 0.46, 0);
  moto.add(seat);

  const rearFender = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.22, 16, 1, false, 0, Math.PI), tankM);
  rearFender.rotation.x = Math.PI / 2;
  rearFender.rotation.z = 0.25;
  rearFender.position.set(-0.60, 0.30, 0);
  moto.add(rearFender);

  const tailLight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.12), taillightM);
  tailLight.position.set(-0.88, 0.44, 0);
  moto.add(tailLight);

  // Raked chrome twin front forks + wide cruiser handlebars + glowing headlight!
  for (const side of [-1, 1]) {
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.62, 10), chromeM);
    fork.position.set(0.54, 0.48, side * 0.11);
    fork.rotation.z = 0.46;
    moto.add(fork);

    // Chrome exhaust pipe along each side
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 0.86, 10), chromeM);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(-0.34, 0.22, side * 0.18);
    moto.add(pipe);
  }

  // Wide cruiser handlebar + black grips
  const hbar = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.64, 12), chromeM);
  hbar.rotation.x = Math.PI / 2;
  hbar.position.set(0.36, 0.72, 0);
  moto.add(hbar);
  for (const side of [-1, 1]) {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.14, 10), tireM);
    grip.rotation.x = Math.PI / 2;
    grip.position.set(0.36, 0.72, side * 0.28);
    moto.add(grip);
  }

  // Glowing round chrome headlight
  const hlHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.075, 0.13, 14), chromeM);
  hlHousing.rotation.z = Math.PI / 2;
  hlHousing.position.set(0.56, 0.64, 0);
  moto.add(hlHousing);
  const hlLens = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), headlightM);
  hlLens.scale.set(0.45, 1, 1);
  hlLens.position.set(0.62, 0.64, 0);
  moto.add(hlLens);

  // Exhaust anchor bone for 2D speed flame & smoke trail!
  const exhaustTip = new THREE.Bone();
  exhaustTip.position.set(-0.80, 0.22, 0);
  moto.add(exhaustTip);
  bones.exhaustTip = exhaustTip;

  moto.visible = false;
  bones.moto = moto;

  bones.leftEar = new THREE.Bone();
  bones.rightEar = new THREE.Bone();
  bones.eyesOpenGroup = new THREE.Group();
  bones.eyesClosedGroup = new THREE.Group();
  bones.blushGroup = new THREE.Group();
  bones.jaw = new THREE.Group();
  bones.tail = [];
  bones.beanMat = faceMat;
  bones.textures = faceTextures;
  bones.currentExpr = 'normal';

  return { root, bones, boneVisuals, species: 'captain-america', variant: 'captain-america', pelvisY };
}

// =========================================================================
// Chibi Iron Man Textures & 3D Rig
// (Left/Right Click Repulsor Beam, Slow Walk, Fast Supersonic Boot-Jet Flight!)
// =========================================================================
function createIronManFaceTexture(redHex = '#c91c1c', goldHex = '#f2c94c', expr = 'normal') {
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Hot-rod glossy crimson armor helmet base
  ctx.fillStyle = redHex;
  ctx.fillRect(0, 0, w, h);

  // Subtle dark metallic panel seams on back/sides of helmet
  ctx.strokeStyle = 'rgba(75, 8, 8, 0.45)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.62);
  ctx.lineTo(w, h * 0.62);
  ctx.stroke();

  const cx = w * 0.5;
  const eyeY = h * 0.51;
  const eyeSpread = 74;

  // Iconic sculpted metallic GOLD Iron Man faceplate with red forehead trapezoid notch!
  const goldGrad = ctx.createLinearGradient(cx, eyeY - 140, cx, eyeY + 145);
  goldGrad.addColorStop(0, '#fae078');
  goldGrad.addColorStop(0.5, goldHex);
  goldGrad.addColorStop(1, '#c99320');
  ctx.fillStyle = goldGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 56, eyeY - 135);
  ctx.lineTo(cx - 40, eyeY - 82);
  ctx.lineTo(cx + 40, eyeY - 82);
  ctx.lineTo(cx + 56, eyeY - 135);
  ctx.quadraticCurveTo(cx + 142, eyeY - 122, cx + 152, eyeY - 38);
  ctx.lineTo(cx + 150, eyeY + 34);
  ctx.quadraticCurveTo(cx + 124, eyeY + 86, cx + 96, eyeY + 122);
  ctx.lineTo(cx + 58, eyeY + 132);
  ctx.lineTo(cx + 44, eyeY + 104);
  ctx.lineTo(cx - 44, eyeY + 104);
  ctx.lineTo(cx - 58, eyeY + 132);
  ctx.lineTo(cx - 96, eyeY + 122);
  ctx.quadraticCurveTo(cx - 124, eyeY + 86, cx - 150, eyeY + 34);
  ctx.lineTo(cx - 152, eyeY - 38);
  ctx.quadraticCurveTo(cx - 142, eyeY - 122, cx - 56, eyeY - 135);
  ctx.closePath();
  ctx.fill();

  // Crisp dark red-gold panel outline around faceplate
  ctx.strokeStyle = '#6b1111';
  ctx.lineWidth = 6;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Iconic sculpted Iron Man brow ridge & cheek contour lines
  ctx.strokeStyle = 'rgba(130, 78, 12, 0.55)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - 140, eyeY - 26);
  ctx.lineTo(cx - 42, eyeY - 6);
  ctx.lineTo(cx, eyeY - 14);
  ctx.lineTo(cx + 42, eyeY - 6);
  ctx.lineTo(cx + 140, eyeY - 26);
  ctx.stroke();

  // Signature metallic mouth slit on lower gold jaw
  ctx.strokeStyle = '#6e430b';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 56, eyeY + 90);
  ctx.lineTo(cx - 42, eyeY + 78);
  ctx.lineTo(cx + 42, eyeY + 78);
  ctx.lineTo(cx + 56, eyeY + 90);
  ctx.stroke();

  // Glowing cyan-white LED eyes!
  for (const side of [-1, 1]) {
    const ex = cx + side * eyeSpread;
    ctx.save();
    ctx.translate(ex, eyeY + 4);

    if (expr === 'sleep') {
      // Dimmed horizontal standby slits when asleep
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(-42, -5, 84, 10, 5);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      ctx.roundRect(-32, -2, 64, 4, 2);
      ctx.fill();
    } else if (expr === 'dizzy') {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 7;
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 3.5; a += 0.22) {
        const rr = a * 2.1;
        const px = Math.cos(a) * rr;
        const py = Math.sin(a) * rr;
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else if (expr === 'purr') {
      // Happy glowing cyan ^ ^ eyes!
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(0, 12, 24, 1.15 * Math.PI, 1.85 * Math.PI);
      ctx.stroke();
    } else {
      // Dark recessed eye socket
      ctx.fillStyle = '#17202e';
      ctx.beginPath();
      ctx.moveTo(-side * 48, -10);
      ctx.lineTo(side * 48, -22);
      ctx.lineTo(side * 46, 12);
      ctx.lineTo(-side * 42, 16);
      ctx.closePath();
      ctx.fill();

      // Bright glowing cyan-white LED eye core (extra intense on click/run!)
      const isBoost = expr === 'click' || expr === 'run' || expr === 'meow';
      const eg = ctx.createRadialGradient(0, 0, 4, 0, 0, 46);
      eg.addColorStop(0, '#ffffff');
      eg.addColorStop(0.55, isBoost ? '#bae6fd' : '#7dd3fc');
      eg.addColorStop(1, isBoost ? '#38bdf8' : '#0284c7');
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.moveTo(-side * 42, -5);
      ctx.lineTo(side * 42, -16);
      ctx.lineTo(side * 40, 8);
      ctx.lineTo(-side * 36, 11);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createIronManArmorTexture(redHex = '#c91c1c', goldHex = '#f2c94c') {
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Glossy crimson chest armor base
  ctx.fillStyle = redHex;
  ctx.fillRect(0, 0, w, h);

  // Gold side rib armor plates
  ctx.fillStyle = goldHex;
  ctx.fillRect(0, h * 0.42, w * 0.10, h * 0.34);
  ctx.fillRect(w * 0.40, h * 0.42, w * 0.18, h * 0.34);
  ctx.fillRect(w * 0.90, h * 0.42, w * 0.10, h * 0.34);

  // Sleek mechanical armor panel lines
  ctx.strokeStyle = 'rgba(72, 8, 8, 0.55)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.56);
  ctx.lineTo(w, h * 0.56);
  ctx.moveTo(0, h * 0.72);
  ctx.lineTo(w, h * 0.72);
  ctx.stroke();

  // Back flight stabilizer flaps (at u = 0.75)
  const bx = w * 0.75;
  ctx.fillStyle = '#991b1b';
  ctx.strokeStyle = '#5c0c0c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(bx - 56, h * 0.16, 46, 120, 8);
  ctx.roundRect(bx + 10, h * 0.16, 46, 120, 8);
  ctx.fill();
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createIronManChibiRig(palette, chubbiness = 1.25) {
  const root = new THREE.Group();
  const bones = {};
  const boneVisuals = [];

  const redHex = palette.coat || '#c91c1c';
  const goldHex = palette.accent || '#f2c94c';
  const redM = new THREE.MeshStandardMaterial({ color: redHex, roughness: 0.24, metalness: 0.58 });
  const darkRedM = new THREE.MeshStandardMaterial({ color: '#8f1111', roughness: 0.30, metalness: 0.52 });
  const goldM = new THREE.MeshStandardMaterial({ color: goldHex, roughness: 0.22, metalness: 0.68 });
  const reactorRingM = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.25, metalness: 0.75 });
  const cyanGlowM = new THREE.MeshStandardMaterial({
    color: '#e0f2fe',
    emissive: '#38bdf8',
    emissiveIntensity: 1.35,
    roughness: 0.1,
    metalness: 0.1,
  });
  const flameOuterM = new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.85 });
  const flameInnerM = new THREE.MeshBasicMaterial({ color: '#ffffff' });

  const pelvisY = 0.50;
  const pelvis = new THREE.Bone();
  pelvis.position.set(0, pelvisY, 0);
  root.add(pelvis);
  bones.pelvis = pelvis;

  const spine1 = new THREE.Bone();
  spine1.position.set(0, 0.20, 0);
  pelvis.add(spine1);
  bones.spine1 = spine1;

  const chest = new THREE.Bone();
  chest.position.set(0, 0.20, 0);
  spine1.add(chest);
  bones.chest = chest;

  const neck = new THREE.Bone();
  neck.position.set(0, 0.15, 0);
  chest.add(neck);
  bones.neck = neck;

  const head = new THREE.Bone();
  head.position.set(0.01, 0.30, 0);
  neck.add(head);
  bones.head = head;

  addBoneVisual(pelvis, spine1.position.clone(), '#facc15', boneVisuals);
  addBoneVisual(spine1, chest.position.clone(), '#facc15', boneVisuals);
  addBoneVisual(chest, neck.position.clone(), '#facc15', boneVisuals);
  addBoneVisual(neck, head.position.clone(), '#facc15', boneVisuals);

  const torsoScale = 0.94 + (chubbiness - 1.0) * 0.24;
  const armorTex = createIronManArmorTexture(redHex, goldHex);
  const armorMat = new THREE.MeshStandardMaterial({ map: armorTex, roughness: 0.26, metalness: 0.55 });

  const torsoMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25 * torsoScale, 0.23 * torsoScale, 0.44, 24),
    armorMat
  );
  torsoMesh.position.set(0, 0.18, 0);
  pelvis.add(torsoMesh);

  // Sculpted armored pelvic brief
  const hipArmor = new THREE.Mesh(new THREE.SphereGeometry(0.235 * torsoScale, 18, 14), redM);
  hipArmor.scale.set(1.0, 0.72, 1.04);
  hipArmor.position.set(0, -0.02, 0);
  pelvis.add(hipArmor);

  // Iconic GLOWING 3D ARC REACTOR dead-center on chest!
  const reactorRing = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.018, 10, 20), reactorRingM);
  reactorRing.rotation.y = Math.PI / 2;
  reactorRing.position.set(0.24 * torsoScale, 0.26, 0);
  pelvis.add(reactorRing);

  const reactorCore = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.032, 20), cyanGlowM);
  reactorCore.rotation.z = Math.PI / 2;
  reactorCore.position.set(0.236 * torsoScale, 0.26, 0);
  pelvis.add(reactorCore);

  const reactorAnchor = new THREE.Bone();
  reactorAnchor.position.set(0.27 * torsoScale, 0.26, 0);
  pelvis.add(reactorAnchor);
  bones.reactorAnchor = reactorAnchor;

  // 3D Nano-Tech Energy Refocuser BACK WINGS (pop open on double-click UNIBEAM special!)
  bones.backWings = [];
  for (const side of [-1, 1]) {
    const wPivot = new THREE.Group();
    wPivot.position.set(-0.20 * torsoScale, 0.05, side * 0.12 * torsoScale);
    chest.add(wPivot);

    const blades = [
      { y: 0.26, z: side * 0.36, len: 0.62, h: 0.11, rx: side * 0.38 },
      { y: 0.06, z: side * 0.42, len: 0.72, h: 0.12, rx: side * 0.12 },
      { y: -0.14, z: side * 0.34, len: 0.56, h: 0.10, rx: -side * 0.18 },
    ];
    for (const b of blades) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.05, b.h, b.len), redM);
      blade.position.set(-0.06, b.y, b.z);
      blade.rotation.x = b.rx;
      wPivot.add(blade);

      const goldTip = new THREE.Mesh(new THREE.BoxGeometry(0.054, b.h * 0.55, b.len * 0.34), goldM);
      goldTip.position.set(-0.06, b.y + b.rx * 0.08, b.z + side * b.len * 0.35);
      goldTip.rotation.x = b.rx;
      wPivot.add(goldTip);

      const glowStrip = new THREE.Mesh(new THREE.BoxGeometry(0.056, b.h * 0.32, b.len * 0.78), cyanGlowM);
      glowStrip.position.set(-0.05, b.y, b.z);
      glowStrip.rotation.x = b.rx;
      wPivot.add(glowStrip);
    }
    wPivot.visible = false;
    bones.backWings.push({ grp: wPivot, side });
  }

  // Chibi Iron Man Helmet Head
  const faceTextures = {
    normal: createIronManFaceTexture(redHex, goldHex, 'normal'),
    sleep: createIronManFaceTexture(redHex, goldHex, 'sleep'),
    purr: createIronManFaceTexture(redHex, goldHex, 'purr'),
    dizzy: createIronManFaceTexture(redHex, goldHex, 'dizzy'),
    meow: createIronManFaceTexture(redHex, goldHex, 'click'),
    click: createIronManFaceTexture(redHex, goldHex, 'click'),
    run: createIronManFaceTexture(redHex, goldHex, 'run'),
  };
  const faceMat = new THREE.MeshStandardMaterial({
    map: faceTextures.normal,
    roughness: 0.22,
    metalness: 0.52,
  });

  const headGeo = new THREE.SphereGeometry(0.45, 36, 28);
  const hp = headGeo.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    let x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    const jawTaper = y < -0.05 ? 1 - ((-y - 0.05) / 0.45) * 0.14 : 1;
    hp.setXYZ(i, x * 0.96, y * 1.02, z * 1.02 * jawTaper);
  }
  headGeo.computeVertexNormals();
  head.add(new THREE.Mesh(headGeo, faceMat));

  // Sculpted metallic red side ear-pods on helmet
  for (const side of [-1, 1]) {
    const earPod = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.06, 16), darkRedM);
    earPod.rotation.x = Math.PI / 2;
    earPod.position.set(-0.02, -0.04, side * 0.44);
    head.add(earPod);
  }

  // Arms: red shoulder pauldrons + gold biceps + red gauntlets + GLOWING CYAN PALM REPULSORS!
  function makeIronArm(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.02, 0.02, side * 0.28 * torsoScale);
    chest.add(upper);

    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.118, 14, 12), redM);
    upper.add(pauldron);

    const bicep = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.076, 0.15, 14), goldM);
    bicep.position.set(0, -0.09, 0);
    upper.add(bicep);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.15, 0);
    upper.add(lower);

    const gauntlet = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.078, 0.16, 14), redM);
    gauntlet.position.set(0, -0.07, 0);
    lower.add(gauntlet);

    const paw = new THREE.Bone();
    paw.position.set(0.02, -0.16, 0);
    lower.add(paw);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.084, 14, 12), redM);
    paw.add(hand);

    // Glowing cyan palm repulsor emitter on BOTH hands!
    const palmOrb = new THREE.Mesh(new THREE.SphereGeometry(0.046, 12, 10), cyanGlowM);
    palmOrb.position.set(0.055, -0.01, 0);
    paw.add(palmOrb);

    addBoneVisual(upper, lower.position.clone(), '#facc15', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#38bdf8', boneVisuals);
    return { upper, lower, paw, palmOrb };
  }
  bones.fl = makeIronArm(-1);
  bones.fr = makeIronArm(1);

  // Legs: gold armored thighs + red knee pads + red thruster boots with 3D JET THRUSTER CONES!
  bones.jetFlames = [];
  function makeIronLeg(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.0, -0.07, side * 0.14 * torsoScale);
    pelvis.add(upper);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.088, 0.17, 14), goldM);
    thigh.position.set(0, -0.09, 0);
    upper.add(thigh);

    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 10), redM);
    knee.position.set(0.05, -0.14, 0);
    upper.add(knee);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.16, 0);
    upper.add(lower);

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.094, 0.086, 0.16, 14), redM);
    shin.position.set(0, -0.08, 0);
    lower.add(shin);

    const paw = new THREE.Bone();
    paw.position.set(0.04, -0.17, 0);
    lower.add(paw);

    const boot = new THREE.Mesh(new THREE.SphereGeometry(0.094, 14, 12), redM);
    boot.scale.set(1.34, 0.68, 0.96);
    paw.add(boot);

    // 3D Glowing Boot Jet Thruster Cone (visible when flying fast!)
    const jetGrp = new THREE.Group();
    jetGrp.position.set(-0.02, -0.07, 0);
    const outerCone = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.44, 14), flameOuterM);
    outerCone.rotation.x = Math.PI;
    outerCone.position.set(0, -0.22, 0);
    jetGrp.add(outerCone);
    const innerCone = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.30, 12), flameInnerM);
    innerCone.rotation.x = Math.PI;
    innerCone.position.set(0, -0.15, 0);
    jetGrp.add(innerCone);
    jetGrp.visible = false;
    paw.add(jetGrp);
    bones.jetFlames.push(jetGrp);

    addBoneVisual(upper, lower.position.clone(), '#facc15', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#38bdf8', boneVisuals);
    return { upper, lower, paw };
  }
  bones.bl = makeIronLeg(-1);
  bones.br = makeIronLeg(1);

  bones.leftEar = new THREE.Bone();
  bones.rightEar = new THREE.Bone();
  bones.eyesOpenGroup = new THREE.Group();
  bones.eyesClosedGroup = new THREE.Group();
  bones.blushGroup = new THREE.Group();
  bones.jaw = new THREE.Group();
  bones.tail = [];
  bones.beanMat = faceMat;
  bones.textures = faceTextures;
  bones.currentExpr = 'normal';

  return { root, bones, boneVisuals, species: 'iron-man', variant: 'iron-man', pelvisY };
}

// =========================================================================
// Chibi Thor Textures & 3D Rig
// (Left-Click: Mjolnir Throw, Right-Click: Stormbreaker Throw, Fast Move: Mjolnir Flight + Non-Clipping Cape!)
// =========================================================================
function createThorFaceTexture(expr = 'normal') {
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Metallic silver Asgardian helmet dome base
  ctx.fillStyle = '#aeb6c0';
  ctx.fillRect(0, 0, w, h);

  // Subtle metallic shading band on helmet
  ctx.fillStyle = '#9aa3ae';
  ctx.fillRect(0, h * 0.34, w, h * 0.08);
  ctx.strokeStyle = '#6c7582';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.42);
  ctx.lineTo(w, h * 0.42);
  ctx.stroke();

  const cx = w * 0.5;
  const eyeY = h * 0.53;
  const eyeSpread = 68;

  // Blonde Asgardian hair visible at back/nape beneath helmet
  ctx.fillStyle = '#d4aa57';
  ctx.fillRect(0, h * 0.62, w, h * 0.38);

  // Warm chibi face skin opening under the winged helmet
  ctx.fillStyle = '#f5ccb4';
  ctx.beginPath();
  ctx.moveTo(cx - 148, eyeY - 46);
  ctx.lineTo(cx + 148, eyeY - 46);
  ctx.lineTo(cx + 144, eyeY + 132);
  ctx.quadraticCurveTo(cx, eyeY + 168, cx - 144, eyeY + 132);
  ctx.closePath();
  ctx.fill();

  // Golden-blonde sideburns & neat Viking beard + mustache (matching reference photo!)
  ctx.fillStyle = '#c99c4c';
  // Sideburns
  ctx.fillRect(cx - 148, eyeY - 38, 28, 128);
  ctx.fillRect(cx + 120, eyeY - 38, 28, 128);
  // Full rounded Viking beard around lower jaw
  ctx.beginPath();
  ctx.moveTo(cx - 138, eyeY + 62);
  ctx.quadraticCurveTo(cx - 134, eyeY + 152, cx, eyeY + 164);
  ctx.quadraticCurveTo(cx + 134, eyeY + 152, cx + 138, eyeY + 62);
  ctx.lineTo(cx + 106, eyeY + 72);
  ctx.quadraticCurveTo(cx, eyeY + 114, cx - 106, eyeY + 72);
  ctx.closePath();
  ctx.fill();

  // Mustache arch above mouth
  ctx.fillStyle = '#cfa352';
  ctx.beginPath();
  ctx.moveTo(cx - 72, eyeY + 96);
  ctx.quadraticCurveTo(cx, eyeY + 54, cx + 72, eyeY + 96);
  ctx.quadraticCurveTo(cx, eyeY + 76, cx - 72, eyeY + 96);
  ctx.closePath();
  ctx.fill();

  // Silver helmet V-brow + sculpted side cheek-guards!
  ctx.fillStyle = '#b4bcc6';
  ctx.strokeStyle = '#6d7785';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx - 164, eyeY - 96);
  ctx.lineTo(cx + 164, eyeY - 96);
  ctx.lineTo(cx + 164, eyeY + 112);
  ctx.lineTo(cx + 124, eyeY + 126);
  ctx.lineTo(cx + 130, eyeY - 22);
  ctx.lineTo(cx + 42, eyeY - 28);
  ctx.lineTo(cx, eyeY - 6);
  ctx.lineTo(cx - 42, eyeY - 28);
  ctx.lineTo(cx - 130, eyeY - 22);
  ctx.lineTo(cx - 124, eyeY + 126);
  ctx.lineTo(cx - 164, eyeY + 112);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Determined golden-blonde eyebrows
  ctx.strokeStyle = '#b88635';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx + side * 26, eyeY - 12);
    ctx.lineTo(cx + side * 98, eyeY - 28);
    ctx.stroke();
  }

  // Expressive chibi eyes (glowing electric blue lightning eyes on click/run!)
  for (const side of [-1, 1]) {
    const ex = cx + side * eyeSpread;
    ctx.save();
    ctx.translate(ex, eyeY + 16);
    if (expr === 'sleep') {
      ctx.strokeStyle = '#251e1a';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(0, 4, 18, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else if (expr === 'dizzy') {
      ctx.strokeStyle = '#251e1a';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 3.8; a += 0.2) {
        const rr = a * 2.0;
        const px = Math.cos(a) * rr;
        const py = Math.sin(a) * rr;
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else if (expr === 'purr') {
      ctx.strokeStyle = '#251e1a';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(0, 10, 18, 1.15 * Math.PI, 1.85 * Math.PI);
      ctx.stroke();
    } else if (expr === 'click' || expr === 'run' || expr === 'meow') {
      // GOD OF THUNDER glowing electric cyan-white eyes!
      const eg = ctx.createRadialGradient(0, 0, 3, 0, 0, 26);
      eg.addColorStop(0, '#ffffff');
      eg.addColorStop(0.6, '#7dd3fc');
      eg.addColorStop(1, '#0284c7');
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.ellipse(0, 0, 20, 24, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Classic cute glossy dark chibi oval eyes matching reference photo!
      ctx.fillStyle = '#221d1a';
      ctx.beginPath();
      ctx.ellipse(0, 0, 17, 23, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-5, -8, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Subtle chibi nose
  ctx.fillStyle = '#dfae92';
  ctx.beginPath();
  ctx.ellipse(cx, eyeY + 46, 9, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mouth inside beard
  ctx.strokeStyle = '#6b4728';
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  if (expr === 'purr') {
    ctx.beginPath();
    ctx.arc(cx, eyeY + 80, 18, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (expr === 'click' || expr === 'meow') {
    ctx.fillStyle = '#7f2424';
    ctx.beginPath();
    ctx.roundRect(cx - 22, eyeY + 78, 44, 18, 8);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(cx - 20, eyeY + 88);
    ctx.quadraticCurveTo(cx, eyeY + 82, cx + 20, eyeY + 88);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createThorArmorTexture() {
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Dark Asgardian charcoal-brown armored leather base
  ctx.fillStyle = '#3d332c';
  ctx.fillRect(0, 0, w, h);

  // Subtle leather armor panel seams
  ctx.strokeStyle = '#241d18';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.72);
  ctx.lineTo(w, h * 0.72);
  ctx.stroke();

  const fx = w * 0.25;

  // Iconic silver geometric Asgardian V-chest crest!
  ctx.fillStyle = '#aeb7c2';
  ctx.strokeStyle = '#525a65';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(fx - 54, h * 0.14);
  ctx.lineTo(fx - 12, h * 0.30);
  ctx.lineTo(fx + 12, h * 0.30);
  ctx.lineTo(fx + 54, h * 0.14);
  ctx.lineTo(fx + 44, h * 0.44);
  ctx.lineTo(fx + 18, h * 0.68);
  ctx.lineTo(fx - 18, h * 0.68);
  ctx.lineTo(fx - 44, h * 0.44);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dark center cutout inside silver chest crest
  ctx.fillStyle = '#3d332c';
  ctx.fillRect(fx - 12, h * 0.34, 24, h * 0.24);

  // 6 Iconic metallic silver Asgardian chest discs!
  const discs = [
    { x: fx - 54, y: h * 0.16, r: 22 },
    { x: fx + 54, y: h * 0.16, r: 22 },
    { x: fx - 44, y: h * 0.42, r: 20 },
    { x: fx + 44, y: h * 0.42, r: 20 },
    { x: fx - 38, y: h * 0.66, r: 17 },
    { x: fx + 38, y: h * 0.66, r: 17 },
  ];
  for (const d of discs) {
    const dg = ctx.createRadialGradient(d.x - 5, d.y - 5, 2, d.x, d.y, d.r);
    dg.addColorStop(0, '#eef2f6');
    dg.addColorStop(0.65, '#aeb7c2');
    dg.addColorStop(1, '#646e7a');
    ctx.fillStyle = dg;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3e4650';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createThorChibiRig(palette, chubbiness = 1.25) {
  const root = new THREE.Group();
  const bones = {};
  const boneVisuals = [];

  const capeHex = palette.coat || '#b82020';
  const silverHex = palette.accent || '#b4bcc6';
  const capeM = new THREE.MeshStandardMaterial({ color: capeHex, roughness: 0.68, metalness: 0.04, side: THREE.DoubleSide });
  const silverM = new THREE.MeshStandardMaterial({ color: silverHex, roughness: 0.28, metalness: 0.68 });
  const chainM = new THREE.MeshStandardMaterial({ color: '#8f98a3', roughness: 0.42, metalness: 0.55 });
  const leatherM = new THREE.MeshStandardMaterial({ color: '#453830', roughness: 0.68, metalness: 0.08 });
  const navyM = new THREE.MeshStandardMaterial({ color: '#26344a', roughness: 0.65, metalness: 0.05 });
  const skinM = new THREE.MeshStandardMaterial({ color: '#f5ccb4', roughness: 0.64, metalness: 0.0 });
  const redAccentM = new THREE.MeshStandardMaterial({ color: '#b52828', roughness: 0.52, metalness: 0.06 });
  const uruM = new THREE.MeshStandardMaterial({ color: '#a8b1bc', roughness: 0.25, metalness: 0.72 });
  const handleM = new THREE.MeshStandardMaterial({ color: '#6b4528', roughness: 0.72, metalness: 0.05 });

  const pelvisY = 0.50;
  const pelvis = new THREE.Bone();
  pelvis.position.set(0, pelvisY, 0);
  root.add(pelvis);
  bones.pelvis = pelvis;

  const spine1 = new THREE.Bone();
  spine1.position.set(0, 0.20, 0);
  pelvis.add(spine1);
  bones.spine1 = spine1;

  const chest = new THREE.Bone();
  chest.position.set(0, 0.20, 0);
  spine1.add(chest);
  bones.chest = chest;

  const neck = new THREE.Bone();
  neck.position.set(0, 0.15, 0);
  chest.add(neck);
  bones.neck = neck;

  const head = new THREE.Bone();
  head.position.set(0.01, 0.30, 0);
  neck.add(head);
  bones.head = head;

  addBoneVisual(pelvis, spine1.position.clone(), '#38bdf8', boneVisuals);
  addBoneVisual(spine1, chest.position.clone(), '#38bdf8', boneVisuals);
  addBoneVisual(chest, neck.position.clone(), '#38bdf8', boneVisuals);
  addBoneVisual(neck, head.position.clone(), '#38bdf8', boneVisuals);

  const torsoScale = 0.96 + (chubbiness - 1.0) * 0.24;
  const armorTex = createThorArmorTexture();
  const armorMat = new THREE.MeshStandardMaterial({ map: armorTex, roughness: 0.48, metalness: 0.22 });

  const torsoMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.245 * torsoScale, 0.265 * torsoScale, 0.44, 24),
    armorMat
  );
  torsoMesh.position.set(0, 0.18, 0);
  pelvis.add(torsoMesh);

  // Armored leather tasset skirt flap at hips
  const tasset = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26 * torsoScale, 0.30 * torsoScale, 0.16, 20),
    leatherM
  );
  tasset.position.set(0, -0.05, 0);
  pelvis.add(tasset);

  // Red cape shoulder collar mantle + 2 gleaming 3D silver shoulder clasps!
  const capeCollar = new THREE.Mesh(new THREE.TorusGeometry(0.235 * torsoScale, 0.058, 10, 22), capeM);
  capeCollar.rotation.x = Math.PI / 2;
  capeCollar.position.set(-0.04, 0.06, 0);
  chest.add(capeCollar);
  for (const side of [-1, 1]) {
    const clasp = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.028, 14), silverM);
    clasp.rotation.z = Math.PI / 2;
    clasp.position.set(0.18 * torsoScale, 0.04, side * 0.15 * torsoScale);
    chest.add(clasp);
  }

  // ---- FLOWING 3D CRIMSON CAPE (Centered strictly BEHIND back — ZERO body clipping!) ----
  const capeRoot = new THREE.Group();
  capeRoot.position.set(-0.265 * torsoScale, 0.06, 0);
  chest.add(capeRoot);

  const capeBones = [];
  let cParent = capeRoot;
  const cSegDrop = 0.28;
  for (let i = 0; i < 3; i++) {
    const cb = new THREE.Bone();
    cb.position.set(0, i === 0 ? 0 : -cSegDrop, 0);
    cParent.add(cb);
    addBoneVisual(cb, new THREE.Vector3(-0.08, -cSegDrop, 0), '#f87171', boneVisuals);
    capeBones.push(cb);
    cParent = cb;
  }

  const cRows = 16;
  const cCols = 14;
  const cPos = [];
  const cUvs = [];
  const cSkinI = [];
  const cSkinW = [];
  const cIdx = [];
  const totalDrop = cSegDrop * 3.05;

  for (let r = 0; r <= cRows; r++) {
    const v = r / cRows;
    const y = -v * totalDrop;
    // Strictly negative X (swept cleanly AWAY from his back & boots so it NEVER clips!)
    const backX = -0.05 - v * 0.24;
    const halfW = (0.28 + v * 0.24) * torsoScale;
    const posF = v * 2;
    const b0 = Math.min(2, Math.floor(posF));
    const b1 = Math.min(2, b0 + 1);
    const w1 = posF - b0;
    const w0 = 1 - w1;

    for (let s = 0; s <= cCols; s++) {
      const u = s / cCols;
      const frac = u * 2 - 1; // -1 .. +1
      const pleat = Math.cos(frac * Math.PI * 2.5) * 0.030 * (0.25 + v * 0.75);
      // Gentle backward-curving arch (edges stay behind torso, never wrapping forward!)
      const edgeSweep = -(frac * frac) * 0.04;
      const x = backX + pleat + edgeSweep;
      const z = frac * halfW;

      cPos.push(x, y, z);
      cUvs.push(u, 1 - v);
      cSkinI.push(b0, b1, 0, 0);
      cSkinW.push(w0, w1, 0, 0);
    }
  }

  const cStride = cCols + 1;
  for (let r = 0; r < cRows; r++) {
    for (let s = 0; s < cCols; s++) {
      const a = r * cStride + s;
      const b = a + cStride;
      const c = b + 1;
      const d = a + 1;
      cIdx.push(a, b, d);
      cIdx.push(b, c, d);
    }
  }

  const capeGeom = new THREE.BufferGeometry();
  capeGeom.setAttribute('position', new THREE.Float32BufferAttribute(cPos, 3));
  capeGeom.setAttribute('uv', new THREE.Float32BufferAttribute(cUvs, 2));
  capeGeom.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(cSkinI, 4));
  capeGeom.setAttribute('skinWeight', new THREE.Float32BufferAttribute(cSkinW, 4));
  capeGeom.setIndex(cIdx);
  capeGeom.computeVertexNormals();
  const capeMesh = new THREE.SkinnedMesh(capeGeom, capeM);
  capeRoot.add(capeMesh);
  capeRoot.updateMatrixWorld(true);
  capeMesh.bind(new THREE.Skeleton(capeBones));
  bones.tail = capeBones;

  // Chibi Thor Head + Tall Sweeping 3D Silver Winged Helmet!
  const faceTextures = {
    normal: createThorFaceTexture('normal'),
    sleep: createThorFaceTexture('sleep'),
    purr: createThorFaceTexture('purr'),
    dizzy: createThorFaceTexture('dizzy'),
    meow: createThorFaceTexture('click'),
    click: createThorFaceTexture('click'),
    run: createThorFaceTexture('run'),
  };
  const faceMat = new THREE.MeshStandardMaterial({
    map: faceTextures.normal,
    roughness: 0.46,
    metalness: 0.16,
  });

  const headGeo = new THREE.SphereGeometry(0.45, 36, 28);
  const hp = headGeo.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    let x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    hp.setXYZ(i, x * 0.96, y * 1.0, z * 1.02);
  }
  headGeo.computeVertexNormals();
  head.add(new THREE.Mesh(headGeo, faceMat));

  // Tall iconic sweeping 3D silver helmet wings on left & right sides (matching reference photo!)
  for (const side of [-1, 1]) {
    const wingGrp = new THREE.Group();
    wingGrp.position.set(-0.02, 0.18, side * 0.44);
    wingGrp.rotation.x = side * 0.14;
    wingGrp.rotation.y = -side * 0.12;
    wingGrp.rotation.z = -0.14;
    head.add(wingGrp);

    const feathers = [
      { y: 0.16, x: -0.02, sx: 0.16, sy: 0.34, sz: 0.055, rx: side * 0.24 },
      { y: 0.05, x: -0.05, sx: 0.15, sy: 0.26, sz: 0.052, rx: side * 0.18 },
      { y: -0.05, x: -0.07, sx: 0.13, sy: 0.18, sz: 0.048, rx: side * 0.12 },
    ];
    for (const f of feathers) {
      const fm = new THREE.Mesh(new THREE.BoxGeometry(f.sx, f.sy, f.sz), silverM);
      fm.position.set(f.x, f.y, side * 0.03);
      fm.rotation.x = f.rx;
      wingGrp.add(fm);
    }
  }

  // Arms: silver chainmail sleeves + crimson/leather bracers + MJOLNIR in right hand!
  function makeThorArm(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.02, 0.02, side * 0.28 * torsoScale);
    chest.add(upper);

    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 12), chainM);
    upper.add(shoulder);

    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.076, 0.15, 14), chainM);
    sleeve.position.set(0, -0.09, 0);
    upper.add(sleeve);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.15, 0);
    upper.add(lower);

    const bracerTop = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.080, 0.08, 14), redAccentM);
    bracerTop.position.set(0, -0.04, 0);
    lower.add(bracerTop);
    const bracerBot = new THREE.Mesh(new THREE.CylinderGeometry(0.080, 0.074, 0.08, 14), leatherM);
    bracerBot.position.set(0, -0.11, 0);
    lower.add(bracerBot);

    const paw = new THREE.Bone();
    paw.position.set(0.02, -0.16, 0);
    lower.add(paw);

    const fist = new THREE.Mesh(new THREE.SphereGeometry(0.080, 14, 12), skinM);
    paw.add(fist);

    // Mount iconic 3D MJOLNIR HAMMER in RIGHT hand (side === 1, matching reference photo!)
    if (side === 1) {
      const mjolnir = new THREE.Group();
      mjolnir.position.set(0.05, -0.02, 0.02);
      mjolnir.rotation.z = -Math.PI * 0.45;
      paw.add(mjolnir);

      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.028, 0.30, 10), handleM);
      handle.position.set(0, 0.08, 0);
      mjolnir.add(handle);

      const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), silverM);
      pommel.position.set(0, -0.08, 0);
      mjolnir.add(pommel);

      const hammerHead = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.24, 0.32), uruM);
      hammerHead.position.set(0, 0.26, 0);
      mjolnir.add(hammerHead);

      // Raised silver cap emblems on hammer faces
      for (const s of [-1, 1]) {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 12), silverM);
        cap.rotation.x = Math.PI / 2;
        cap.position.set(0, 0.26, s * 0.162);
        mjolnir.add(cap);
      }

      const mjTip = new THREE.Bone();
      mjTip.position.set(0, 0.38, 0);
      mjolnir.add(mjTip);
      bones.mjolnir = mjolnir;
      bones.mjolnirTip = mjTip;
    }

    addBoneVisual(upper, lower.position.clone(), '#38bdf8', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#f87171', boneVisuals);
    return { upper, lower, paw };
  }
  bones.fl = makeThorArm(-1);
  bones.fr = makeThorArm(1);

  // Legs: dark navy pants + armored dark-brown boots with silver star trim!
  function makeThorLeg(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.0, -0.07, side * 0.14 * torsoScale);
    pelvis.add(upper);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.088, 0.17, 14), navyM);
    thigh.position.set(0, -0.09, 0);
    upper.add(thigh);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.16, 0);
    upper.add(lower);

    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.102, 0.092, 0.06, 14), silverM);
    bootCuff.position.set(0, -0.03, 0);
    lower.add(bootCuff);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.088, 0.14, 14), leatherM);
    shin.position.set(0, -0.10, 0);
    lower.add(shin);

    const paw = new THREE.Bone();
    paw.position.set(0.04, -0.17, 0);
    lower.add(paw);

    const boot = new THREE.Mesh(new THREE.SphereGeometry(0.094, 14, 12), leatherM);
    boot.scale.set(1.34, 0.68, 0.96);
    paw.add(boot);

    addBoneVisual(upper, lower.position.clone(), '#38bdf8', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#f87171', boneVisuals);
    return { upper, lower, paw };
  }
  bones.bl = makeThorLeg(-1);
  bones.br = makeThorLeg(1);

  bones.leftEar = new THREE.Bone();
  bones.rightEar = new THREE.Bone();
  bones.eyesOpenGroup = new THREE.Group();
  bones.eyesClosedGroup = new THREE.Group();
  bones.blushGroup = new THREE.Group();
  bones.jaw = new THREE.Group();
  bones.beanMat = faceMat;
  bones.textures = faceTextures;
  bones.currentExpr = 'normal';

  return { root, bones, boneVisuals, species: 'thor', variant: 'thor', pelvisY };
}

// =========================================================================
// Chibi Son Goku Rig Builder (Base Goku, SSJ2, SSJ3) — High-Craft Nendoroid Sculpt
// =========================================================================
function createGokuHairTexture(variant = 'goku') {
  const w = 256;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  const isSSJ2 = variant === 'goku-ssj2';
  const isSSJ3 = variant === 'goku-ssj3';

  // Vertical gradient: v=0 (top of canvas = tip) to v=1 (bottom of canvas = root)
  // Note: buildGokuHairLock sets uv.y = 1 - t so t=0 (root) maps to bottom (y=h) and t=1 (tip) maps to top (y=0)!
  const grad = ctx.createLinearGradient(0, h, 0, 0);
  if (isSSJ3) {
    grad.addColorStop(0.0, '#c87d14');
    grad.addColorStop(0.28, '#efb324');
    grad.addColorStop(0.68, '#fde047');
    grad.addColorStop(1.0, '#fff7a8');
  } else if (isSSJ2) {
    grad.addColorStop(0.0, '#be740e');
    grad.addColorStop(0.30, '#e8a81c');
    grad.addColorStop(0.68, '#facc15');
    grad.addColorStop(1.0, '#fef08a');
  } else {
    // Base Goku: crisp cel-shaded jet-black with subtle slate anime specular band
    grad.addColorStop(0.0, '#0e0f14');
    grad.addColorStop(0.42, '#171922');
    grad.addColorStop(0.62, '#343a4a');
    grad.addColorStop(0.76, '#181a24');
    grad.addColorStop(1.0, '#101218');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Fine anime hair-strand lines for crisp sculpted depth
  for (let i = 0; i < 18; i++) {
    const x = (i / 18) * w;
    ctx.strokeStyle = isSSJ2 || isSSJ3
      ? i % 3 === 0 ? 'rgba(255, 255, 235, 0.34)' : 'rgba(146, 82, 8, 0.24)'
      : i % 3 === 0 ? 'rgba(98, 108, 132, 0.28)' : 'rgba(4, 4, 8, 0.42)';
    ctx.lineWidth = i % 3 === 0 ? 4 : 3;
    ctx.beginPath();
    ctx.moveTo(x, h);
    ctx.lineTo(x + (i % 2 === 0 ? 5 : -5), 0);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

// Sculpted curved 3D anime hair lock along a CatmullRomCurve3 (chiseled DBZ cross-section, broad anchored root -> sharp curved tip!)
function buildGokuHairLock(points, maxRx, maxRz, material, opts = {}) {
  const curve = new THREE.CatmullRomCurve3(points);
  const segs = opts.segs || 16;
  const radSegs = 8; // Chiseled 8-side anime cross-section catches crisp cel highlights!
  const frames = curve.computeFrenetFrames(segs, false);
  const rootScale = opts.rootScale ?? 0.78;
  const peakT = opts.peakT ?? 0.24;
  const pos = [];
  const uvs = [];
  const idx = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const pt = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];

    let env;
    if (i === segs) {
      env = 0.012;
    } else if (t < peakT) {
      const k = t / peakT;
      env = rootScale + (1.0 - rootScale) * Math.sin(k * Math.PI * 0.5);
    } else {
      const k = (t - peakT) / (1.0 - peakT);
      env = Math.pow(Math.max(0, 1.0 - k), 0.78);
    }

    const rx = maxRx * env;
    const rz = maxRz * env;

    for (let s = 0; s <= radSegs; s++) {
      const u = s / radSegs;
      const th = u * Math.PI * 2;
      // Subtle 4-fluted diamond-oval anime hair cross-section for crisp sculpted ridges!
      const ridge = 1.0 + 0.12 * Math.cos(th * 4);
      const cn = Math.cos(th) * rx * ridge;
      const cb = Math.sin(th) * rz * ridge;
      pos.push(
        pt.x + N.x * cn + B.x * cb,
        pt.y + N.y * cn + B.y * cb,
        pt.z + N.z * cn + B.z * cb
      );
      uvs.push(u, 1 - t);
    }
  }

  const stride = radSegs + 1;
  for (let i = 0; i < segs; i++) {
    for (let s = 0; s < radSegs; s++) {
      const a = i * stride + s;
      const b = a + stride;
      const c = b + 1;
      const d = a + 1;
      idx.push(a, d, b);
      idx.push(b, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(idx);
  geom.computeVertexNormals();
  return new THREE.Mesh(geom, material);
}

function createGokuFaceTexture(variant = 'goku', expr = 'normal') {
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  const isSSJ2 = variant === 'goku-ssj2';
  const isSSJ3 = variant === 'goku-ssj3';
  const isSSJ = isSSJ2 || isSSJ3;

  // Clean warm Nendoroid chibi skin base across entire head sphere (3D hair dome handles hair coverage!)
  ctx.fillStyle = isSSJ ? '#fbd3b6' : '#fcd8be';
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const eyeY = isSSJ ? h * 0.535 : h * 0.515;
  const eyeSpread = isSSJ ? 70 : 68;

  // Soft warm anime cheek tint & gentle lower jaw shading
  for (const side of [-1, 1]) {
    const bx = cx + side * (eyeSpread + 24);
    const by = eyeY + 46;
    const rg = ctx.createRadialGradient(bx, by, 4, bx, by, 42);
    rg.addColorStop(0, isSSJ ? 'rgba(226, 138, 110, 0.30)' : 'rgba(244, 146, 138, 0.34)');
    rg.addColorStop(1, 'rgba(244, 146, 138, 0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.ellipse(bx, by, 44, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle manga cheek-contour dashes on Base Goku (matching image_3.png!)
  if (!isSSJ) {
    ctx.strokeStyle = 'rgba(138, 84, 66, 0.45)';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + side * 86, eyeY + 44);
      ctx.lineTo(cx + side * 114, eyeY + 42);
      ctx.moveTo(cx + side * 90, eyeY + 53);
      ctx.lineTo(cx + side * 110, eyeY + 52);
      ctx.stroke();
    }
  }

  // Expressive Dragon Ball Z Chibi Eyes!
  for (const side of [-1, 1]) {
    const ex = cx + side * eyeSpread;
    ctx.save();
    ctx.translate(ex, eyeY);

    if (expr === 'sleep') {
      ctx.strokeStyle = '#241b17';
      ctx.lineWidth = 8.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 8, 24, 0.14 * Math.PI, 0.86 * Math.PI);
      ctx.stroke();
    } else if (expr === 'dizzy') {
      ctx.strokeStyle = '#241b17';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 3.8; a += 0.2) {
        const rr = a * 2.3;
        const px = Math.cos(a) * rr;
        const py = Math.sin(a) * rr;
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else if (expr === 'purr') {
      ctx.strokeStyle = '#241b17';
      ctx.lineWidth = 8.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 16, 24, 1.15 * Math.PI, 1.85 * Math.PI);
      ctx.stroke();
    } else if (isSSJ) {
      // ---- FIERCE SUPER SAIYAN 2 / 3 ANIME EYES (matching image_2.png & image.png!) ----
      const eyeH = isSSJ3 ? 25 : 32;
      const eyeW = isSSJ3 ? 44 : 46;
      const innerTopY = isSSJ3 ? -eyeH * 0.22 : -eyeH * 0.32;
      const outerTopY = isSSJ3 ? -eyeH * 1.05 : -eyeH * 1.08;
      const outerBotY = eyeH * 0.72;
      const innerBotY = eyeH * 0.68;

      // Crisp pure white sclera
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-side * (eyeW * 0.86), innerTopY);
      ctx.lineTo(side * (eyeW * 0.96), outerTopY);
      ctx.lineTo(side * (eyeW * 0.80), outerBotY);
      ctx.lineTo(-side * (eyeW * 0.78), innerBotY);
      ctx.closePath();
      ctx.fill();

      // Clip inside eye shape so iris never bleeds outside eyelids!
      ctx.save();
      ctx.clip();

      // Vivid glowing teal-emerald Super Saiyan iris with rich anime gradient!
      const irisX = -side * 5;
      const irisY = isSSJ3 ? 3 : 2;
      const irisRx = isSSJ3 ? 17 : 20;
      const irisRy = isSSJ3 ? 17 : 22;
      const ig = ctx.createLinearGradient(irisX, irisY - irisRy, irisX, irisY + irisRy);
      ig.addColorStop(0.0, '#065f5b');
      ig.addColorStop(0.45, '#0d9488');
      ig.addColorStop(0.85, '#2dd4bf');
      ig.addColorStop(1.0, '#99f6e4');
      ctx.fillStyle = ig;
      ctx.beginPath();
      ctx.ellipse(irisX, irisY, irisRx, irisRy, 0, 0, Math.PI * 2);
      ctx.fill();

      // Crisp dark iris rim
      ctx.strokeStyle = '#0f2f33';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Sharp focused black pupil
      ctx.fillStyle = '#0b1120';
      ctx.beginPath();
      ctx.ellipse(irisX, irisY, isSSJ3 ? 7 : 8.5, isSSJ3 ? 8 : 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glossy anime catchlights
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(irisX - 7, irisY - 7, 5.5, 0, Math.PI * 2);
      ctx.arc(irisX + 6, irisY + 7, 2.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Bold black anime eye frame (thick upper lash + crisp lower rim)
      ctx.strokeStyle = '#141418';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = isSSJ3 ? 9 : 9.5;
      ctx.beginPath();
      ctx.moveTo(-side * (eyeW * 0.90), innerTopY);
      ctx.lineTo(side * (eyeW * 1.00), outerTopY);
      ctx.stroke();

      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(side * (eyeW * 0.96), outerTopY);
      ctx.lineTo(side * (eyeW * 0.80), outerBotY);
      ctx.lineTo(-side * (eyeW * 0.78), innerBotY);
      ctx.lineTo(-side * (eyeW * 0.86), innerTopY);
      ctx.stroke();
    } else {
      // ---- BASE GOKU: ICONIC HUGE BRIGHT CHIBI DRAGON BALL EYES (matching image_3.png!) ----
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-side * 34, -38);
      ctx.quadraticCurveTo(0, -48, side * 42, -32);
      ctx.quadraticCurveTo(side * 45, 16, side * 32, 34);
      ctx.quadraticCurveTo(0, 40, -side * 30, 34);
      ctx.quadraticCurveTo(-side * 40, 2, -side * 34, -38);
      ctx.closePath();
      ctx.fill();

      // Iconic bold DBZ black oval pupil placed slightly inward like image_3.png
      const px = -side * 7;
      ctx.fillStyle = '#111116';
      ctx.beginPath();
      ctx.ellipse(px, 3, 14, 21, 0, 0, Math.PI * 2);
      ctx.fill();

      // Crisp anime catchlight
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(px - 4.5, -7, 5.2, 0, Math.PI * 2);
      ctx.fill();

      // Bold black anime eye contour (open inner corner just like Toriyama's signature DBZ eyes!)
      ctx.strokeStyle = '#141418';
      ctx.lineCap = 'round';
      ctx.lineWidth = 8.5;
      ctx.beginPath();
      ctx.moveTo(-side * 35, -36);
      ctx.quadraticCurveTo(0, -48, side * 43, -30);
      ctx.stroke();

      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(side * 42, -30);
      ctx.quadraticCurveTo(side * 45, 16, side * 32, 34);
      ctx.quadraticCurveTo(0, 40, -side * 30, 34);
      ctx.stroke();

      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-side * 34, -36);
      ctx.quadraticCurveTo(-side * 38, 0, -side * 30, 34);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---- EYEBROWS (Base & SSJ2) OR ICONIC FURROWED BROW RIDGE (SSJ3 — NO EYEBROWS!) ----
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (isSSJ3) {
    // Prominent sculpted SSJ3 brow ridge shadow + deep V-frown crease (matching image.png!)
    ctx.fillStyle = 'rgba(196, 128, 94, 0.55)';
    ctx.beginPath();
    ctx.moveTo(cx - 122, eyeY - 46);
    ctx.quadraticCurveTo(cx - 58, eyeY - 54, cx, eyeY - 12);
    ctx.quadraticCurveTo(cx + 58, eyeY - 54, cx + 122, eyeY - 46);
    ctx.lineTo(cx + 114, eyeY - 22);
    ctx.quadraticCurveTo(cx + 52, eyeY - 26, cx, eyeY + 6);
    ctx.quadraticCurveTo(cx - 52, eyeY - 26, cx - 114, eyeY - 22);
    ctx.closePath();
    ctx.fill();

    // Bold brow ridge furrow lines
    ctx.strokeStyle = '#6c3e26';
    ctx.lineWidth = 7;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + side * 6, eyeY - 6);
      ctx.quadraticCurveTo(cx + side * 52, eyeY - 36, cx + side * 116, eyeY - 36);
      ctx.stroke();
    }
    // Deep forehead V-tension creases above nose bridge
    ctx.strokeStyle = '#8b5438';
    ctx.lineWidth = 4.8;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + side * 10, eyeY - 18);
      ctx.lineTo(cx + side * 40, eyeY - 64);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + side * 24, eyeY - 18);
      ctx.lineTo(cx + side * 56, eyeY - 52);
      ctx.stroke();
    }
  } else if (isSSJ2) {
    // Fierce thick golden SSJ2 eyebrows pressed right over eyes (matching image_2.png!)
    for (const side of [-1, 1]) {
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#613c08';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(cx + side * 10, eyeY - 10);
      ctx.lineTo(cx + side * 124, eyeY - 56);
      ctx.lineTo(cx + side * 122, eyeY - 38);
      ctx.lineTo(cx + side * 12, eyeY + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    // Subtle nose-bridge frown crease
    ctx.strokeStyle = '#8b5438';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 8, eyeY - 14);
    ctx.lineTo(cx - 14, eyeY - 32);
    ctx.moveTo(cx + 8, eyeY - 14);
    ctx.lineTo(cx + 14, eyeY - 32);
    ctx.stroke();
  } else {
    // Base Goku: iconic bold expressive black Toriyama eyebrows!
    ctx.strokeStyle = '#141418';
    ctx.lineWidth = 14;
    const isBattle = expr === 'click' || expr === 'meow';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      if (isBattle) {
        ctx.moveTo(cx + side * 18, eyeY - 34);
        ctx.lineTo(cx + side * 112, eyeY - 62);
      } else {
        ctx.moveTo(cx + side * 22, eyeY - 52);
        ctx.quadraticCurveTo(cx + side * 72, eyeY - 66, cx + side * 114, eyeY - 46);
      }
      ctx.stroke();
    }
  }

  // Cute anime chibi nose
  ctx.strokeStyle = '#9c6248';
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(cx - 2, eyeY + 34);
  ctx.lineTo(cx - 8, eyeY + 46);
  ctx.lineTo(cx + 5, eyeY + 48);
  ctx.stroke();

  // Mouth expressions
  ctx.strokeStyle = '#3b241c';
  ctx.lineWidth = 5.5;
  ctx.lineCap = 'round';
  if (expr === 'click' || expr === 'meow') {
    // Fierce DBZ battle shout!
    ctx.fillStyle = '#8b1e24';
    ctx.beginPath();
    ctx.roundRect(cx - 34, eyeY + 62, 68, 36, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - 26, eyeY + 65, 52, 9);
  } else if (expr === 'purr') {
    ctx.beginPath();
    ctx.arc(cx, eyeY + 66, 24, 0.14 * Math.PI, 0.86 * Math.PI);
    ctx.stroke();
  } else if (isSSJ) {
    // Determined tight serious Super Saiyan mouth (matching image.png & image_2.png!)
    ctx.beginPath();
    ctx.moveTo(cx - 20, eyeY + 72);
    ctx.quadraticCurveTo(cx, eyeY + 67, cx + 20, eyeY + 72);
    ctx.stroke();
    // Subtle lower lip shadow
    ctx.strokeStyle = 'rgba(138, 84, 66, 0.45)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx - 10, eyeY + 82);
    ctx.lineTo(cx + 10, eyeY + 82);
    ctx.stroke();
  } else {
    // Warm cheerful Base Goku smile (matching image_3.png!)
    ctx.beginPath();
    ctx.moveTo(cx - 30, eyeY + 64);
    ctx.quadraticCurveTo(cx, eyeY + 84, cx + 30, eyeY + 64);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createGokuGiTexture(variant = 'goku', coatHex = '#f29b2e') {
  const w = 512;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Vibrant Goku Orange Gi base
  ctx.fillStyle = coatHex;
  ctx.fillRect(0, 0, w, h);

  // Subtle martial arts gi folds
  ctx.strokeStyle = 'rgba(130, 48, 8, 0.24)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    const x = 40 + i * 82;
    ctx.beginPath();
    ctx.moveTo(x, h * 0.16);
    ctx.quadraticCurveTo(x + 10, h * 0.46, x - 6, h * 0.72);
    ctx.stroke();
  }

  const fx = w * 0.25; // Front of CylinderGeometry (+X)

  // Deep blue undershirt V-neck opening at front chest
  ctx.fillStyle = variant === 'goku' ? '#1967b8' : '#1b4fa0';
  ctx.beginPath();
  ctx.moveTo(fx - 64, 0);
  ctx.lineTo(fx + 64, 0);
  ctx.lineTo(fx + 50, h * 0.26);
  ctx.lineTo(fx, h * 0.48);
  ctx.lineTo(fx - 50, h * 0.26);
  ctx.closePath();
  ctx.fill();

  // Crisp Gi crossover lapel borders
  ctx.strokeStyle = '#a8420a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(fx - 60, h * 0.04);
  ctx.lineTo(fx + 8, h * 0.52);
  ctx.moveTo(fx + 60, h * 0.04);
  ctx.lineTo(fx - 6, h * 0.50);
  ctx.stroke();

  // White diagonal Power Pole strap on Base Goku (matching image_3.png!)
  if (variant === 'goku') {
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(fx - 58, 0);
    ctx.lineTo(fx + 64, h * 0.74);
    ctx.stroke();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Deep blue martial arts Obi belt around waist
  ctx.fillStyle = variant === 'goku' ? '#1967b8' : '#1b4fa0';
  ctx.fillRect(0, h * 0.73, w, h * 0.17);
  ctx.strokeStyle = '#0f2f68';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.73);
  ctx.lineTo(w, h * 0.73);
  ctx.moveTo(0, h * 0.90);
  ctx.lineTo(w, h * 0.90);
  ctx.moveTo(0, h * 0.815);
  ctx.lineTo(w, h * 0.815);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createGokuChibiRig(palette, chubbiness = 1.25) {
  const root = new THREE.Group();
  const bones = {};
  const boneVisuals = [];
  const variant = palette.variant || 'goku';
  const isSSJ2 = variant === 'goku-ssj2';
  const isSSJ3 = variant === 'goku-ssj3';
  const isSSJ = isSSJ2 || isSSJ3;

  const giHex = palette.coat || (isSSJ ? '#ee6c1a' : '#f29b2e');
  const blueHex = variant === 'goku' ? '#1967b8' : '#1b4fa0';

  const giM = new THREE.MeshStandardMaterial({ color: giHex, roughness: 0.60, metalness: 0.04 });
  const blueM = new THREE.MeshStandardMaterial({ color: blueHex, roughness: 0.56, metalness: 0.06 });
  const skinM = new THREE.MeshStandardMaterial({ color: isSSJ ? '#fbd3b6' : '#fcd8be', roughness: 0.64, metalness: 0.0 });
  const whiteM = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.55, metalness: 0.02 });
  const redTrimM = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.52, metalness: 0.05 });
  const goldTrimM = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.42, metalness: 0.25 });
  const bootM = new THREE.MeshStandardMaterial({
    color: isSSJ2 ? '#2c3e55' : blueHex,
    roughness: isSSJ2 ? 0.38 : 0.50,
    metalness: isSSJ2 ? 0.25 : 0.08,
  });

  // Hand-painted anime gradient hair textures for crisp cel-shaded 3D spikes!
  const hairTex = createGokuHairTexture(variant);
  const hairMainM = isSSJ3
    ? new THREE.MeshStandardMaterial({ map: hairTex, emissive: '#b45309', emissiveIntensity: 0.20, roughness: 0.40, metalness: 0.06 })
    : isSSJ2
    ? new THREE.MeshStandardMaterial({ map: hairTex, emissive: '#a16207', emissiveIntensity: 0.16, roughness: 0.42, metalness: 0.06 })
    : new THREE.MeshStandardMaterial({ map: hairTex, roughness: 0.54, metalness: 0.10 });
  const hairDomeM = isSSJ3
    ? new THREE.MeshStandardMaterial({ color: '#f3be2e', emissive: '#b45309', emissiveIntensity: 0.18, roughness: 0.44, metalness: 0.05 })
    : isSSJ2
    ? new THREE.MeshStandardMaterial({ color: '#ebb324', emissive: '#9a5a08', emissiveIntensity: 0.14, roughness: 0.46, metalness: 0.05 })
    : new THREE.MeshStandardMaterial({ color: '#151720', roughness: 0.56, metalness: 0.08 });

  const pelvisY = 0.49;
  const pelvis = new THREE.Bone();
  pelvis.position.set(0, pelvisY, 0);
  root.add(pelvis);
  bones.pelvis = pelvis;

  const spine1 = new THREE.Bone();
  spine1.position.set(0, 0.19, 0);
  pelvis.add(spine1);
  bones.spine1 = spine1;

  const chest = new THREE.Bone();
  chest.position.set(0, 0.19, 0);
  spine1.add(chest);
  bones.chest = chest;

  const neck = new THREE.Bone();
  neck.position.set(0, 0.13, 0);
  chest.add(neck);
  bones.neck = neck;

  const head = new THREE.Bone();
  head.position.set(0.01, 0.30, 0);
  neck.add(head);
  bones.head = head;

  addBoneVisual(pelvis, spine1.position.clone(), '#38bdf8', boneVisuals);
  addBoneVisual(spine1, chest.position.clone(), '#38bdf8', boneVisuals);
  addBoneVisual(chest, neck.position.clone(), '#38bdf8', boneVisuals);
  addBoneVisual(neck, head.position.clone(), '#38bdf8', boneVisuals);

  const torsoScale = 0.94 + (chubbiness - 1.0) * 0.22;
  const giTex = createGokuGiTexture(variant, giHex);
  const giTorsoMat = new THREE.MeshStandardMaterial({ map: giTex, roughness: 0.58, metalness: 0.04 });

  const torsoMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.235 * torsoScale, 0.255 * torsoScale, 0.42, 24),
    giTorsoMat
  );
  torsoMesh.position.set(0, 0.17, 0);
  pelvis.add(torsoMesh);

  // Orange gi lower tunic / waist flare
  const giSkirt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.252 * torsoScale, 0.285 * torsoScale, 0.14, 20),
    giM
  );
  giSkirt.position.set(0, -0.05, 0);
  pelvis.add(giSkirt);

  // 3D Blue Obi Belt knot + hanging front sash tails
  const beltTorus = new THREE.Mesh(new THREE.TorusGeometry(0.248 * torsoScale, 0.042, 10, 22), blueM);
  beltTorus.rotation.x = Math.PI / 2;
  beltTorus.position.set(0, 0.03, 0);
  pelvis.add(beltTorus);

  if (variant !== 'goku-ssj2') {
    const beltKnot = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 10), blueM);
    beltKnot.position.set(0.25 * torsoScale, 0.03, 0);
    pelvis.add(beltKnot);

    for (const s of [-1, 1]) {
      const sashTail = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.21, 0.070), blueM);
      sashTail.position.set(0.26 * torsoScale, -0.08, s * 0.046);
      sashTail.rotation.x = s * 0.18;
      sashTail.rotation.z = 0.10;
      pelvis.add(sashTail);
    }
  }

  // Base Goku: Iconic Power Pole (Như Ý Bổng) strapped diagonally across back (matching image_3.png!)
  if (variant === 'goku') {
    const poleGrp = new THREE.Group();
    poleGrp.position.set(-0.24 * torsoScale, 0.02, 0.04);
    poleGrp.rotation.x = 0.82;
    chest.add(poleGrp);

    const sheathM = new THREE.MeshStandardMaterial({ color: '#b88f58', roughness: 0.60, metalness: 0.05 });
    const poleM = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.30, metalness: 0.20 });
    const sheath = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.78, 12), sheathM);
    poleGrp.add(sheath);
    const poleEnd = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.24, 12), poleM);
    poleEnd.position.set(0, 0.46, 0);
    poleGrp.add(poleEnd);
    const cordRing = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.016, 8, 14), whiteM);
    cordRing.rotation.x = Math.PI / 2;
    cordRing.position.set(0, 0.16, 0);
    poleGrp.add(cordRing);
  }

  // ---- NENDOROID CHIBI HEAD (Soft cheeks + luminous anime face!) ----
  const faceTextures = {
    normal: createGokuFaceTexture(variant, 'normal'),
    sleep: createGokuFaceTexture(variant, 'sleep'),
    purr: createGokuFaceTexture(variant, 'purr'),
    dizzy: createGokuFaceTexture(variant, 'dizzy'),
    meow: createGokuFaceTexture(variant, 'click'),
    click: createGokuFaceTexture(variant, 'click'),
    run: createGokuFaceTexture(variant, 'normal'),
  };
  const faceMat = new THREE.MeshStandardMaterial({
    map: faceTextures.normal,
    emissive: isSSJ ? '#d6a485' : '#dfb398',
    emissiveIntensity: 0.09,
    roughness: 0.68,
    metalness: 0.0,
  });

  const headGeo = new THREE.SphereGeometry(0.455, 36, 28);
  const hp = headGeo.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    let x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
    // Soft adorable chibi cheeks on lower face (just like Draconia & reference figures!)
    const cheek = y < 0 ? 1 + (-y / 0.455) * 0.075 : 1;
    hp.setXYZ(i, x * 0.94, y * 0.96, z * 1.07 * cheek);
  }
  headGeo.computeVertexNormals();
  head.add(new THREE.Mesh(headGeo, faceMat));

  // Cute sculpted chibi ears
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.096, 14, 12), skinM);
    ear.scale.set(0.55, 1.04, 0.68);
    ear.position.set(0.02, -0.04, side * 0.47);
    head.add(ear);
  }

  // ---- CARVED SEAMLESS 3D HAIR DOME (Clean face opening + ZERO chin/neck clipping!) ----
  const hairCrownGeo = new THREE.SphereGeometry(0.49, 36, 28);
  const hcPos = hairCrownGeo.attributes.position;
  const openTopY = isSSJ3 ? 0.46 : 0.36; // SSJ3 shows higher forehead so furrowed brow ridge shines clearly!
  for (let i = 0; i < hcPos.count; i++) {
    let x = hcPos.getX(i), y = hcPos.getY(i), z = hcPos.getZ(i);
    const len = Math.hypot(x, y, z) || 1;
    const nx = x / len, ny = y / len, nz = z / len;

    let shrink = 1.0;
    // Carve clean face opening on front (+X)
    if (nx > 0.14 && ny < openTopY + 0.18 && Math.abs(nz) < 0.85) {
      const faceMask =
        smoothstep(0.14, 0.38, nx) *
        (1 - smoothstep(openTopY - 0.04, openTopY + 0.18, ny)) *
        (1 - smoothstep(0.58, 0.85, Math.abs(nz)));
      shrink = Math.min(shrink, 1.0 - faceMask * 0.36);
    }
    // Tuck underside under chin/neck cleanly inside head
    if (ny < -0.20) {
      const bottomMask = smoothstep(-0.20, -0.58, ny);
      const frontWeight = smoothstep(-0.42, 0.15, nx);
      shrink = Math.min(shrink, 1.0 - bottomMask * (0.24 + frontWeight * 0.18));
    }

    x *= shrink * 1.01;
    y *= shrink * 1.01;
    z *= shrink * 1.08;
    hcPos.setXYZ(i, x, y, z);
  }
  hairCrownGeo.computeVertexNormals();
  const hairCrown = new THREE.Mesh(hairCrownGeo, hairDomeM);
  hairCrown.position.set(-0.025, 0.03, 0);
  head.add(hairCrown);

  // Sharp anime sideburn locks framing both temples in front of ears
  for (const s of [-1, 1]) {
    head.add(buildGokuHairLock([
      new THREE.Vector3(0.18, 0.24, s * 0.44),
      new THREE.Vector3(0.22, 0.08, s * 0.46),
      new THREE.Vector3(0.16, -0.09, s * 0.44),
    ], 0.052, 0.068, hairMainM, { segs: 10 }));
  }

  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  if (variant === 'goku') {
    // =========================================================================
    // BASE GOKU HAIR — Iconic Asymmetric Curved Black DBZ Spikes (image_3.png!)
    // Reminder: +Z = viewer's LEFT (4 wild spikes), -Z = viewer's RIGHT (3 wild spikes), +X = FRONT
    // =========================================================================
    // 1. GIANT iconic top banana-curved spike sweeping UP & arching toward viewer's left (+Z)!
    head.add(buildGokuHairLock([
      V(-0.02, 0.34, 0.02),
      V(-0.02, 0.62, 0.14),
      V(-0.04, 0.88, 0.30),
      V(-0.08, 1.08, 0.46),
    ], 0.22, 0.19, hairMainM));

    // 2. Secondary tall crown-back spike arching up-back
    head.add(buildGokuHairLock([
      V(-0.14, 0.32, -0.04),
      V(-0.26, 0.58, -0.02),
      V(-0.40, 0.78, 0.04),
      V(-0.52, 0.90, 0.10),
    ], 0.21, 0.18, hairMainM));

    // 3. VIEWER'S LEFT (+Z): Iconic 4 sweeping curved black spikes!
    // Left-upper huge curved blade
    head.add(buildGokuHairLock([
      V(0.02, 0.28, 0.24),
      V(0.02, 0.46, 0.54),
      V(-0.02, 0.58, 0.82),
      V(-0.08, 0.62, 1.04),
    ], 0.20, 0.17, hairMainM));
    // Left-mid bold curved spike
    head.add(buildGokuHairLock([
      V(-0.04, 0.16, 0.30),
      V(-0.06, 0.24, 0.60),
      V(-0.10, 0.24, 0.86),
      V(-0.14, 0.16, 1.04),
    ], 0.19, 0.16, hairMainM));
    // Left-lower curved spike
    head.add(buildGokuHairLock([
      V(-0.08, 0.02, 0.32),
      V(-0.10, 0.02, 0.58),
      V(-0.14, -0.04, 0.78),
      V(-0.18, -0.14, 0.92),
    ], 0.16, 0.14, hairMainM));
    // Left-bottom small cheek-back spike
    head.add(buildGokuHairLock([
      V(-0.16, -0.10, 0.30),
      V(-0.20, -0.14, 0.50),
      V(-0.24, -0.22, 0.66),
    ], 0.13, 0.12, hairMainM, { segs: 12 }));

    // 4. VIEWER'S RIGHT (-Z): Iconic 3 sweeping curved black spikes!
    // Right-upper curved blade
    head.add(buildGokuHairLock([
      V(-0.02, 0.28, -0.24),
      V(-0.06, 0.42, -0.52),
      V(-0.10, 0.48, -0.78),
      V(-0.14, 0.48, -0.96),
    ], 0.19, 0.16, hairMainM));
    // Right-mid bold horizontal-sweeping spike
    head.add(buildGokuHairLock([
      V(-0.08, 0.12, -0.32),
      V(-0.12, 0.14, -0.60),
      V(-0.16, 0.10, -0.84),
      V(-0.20, 0.02, -0.98),
    ], 0.18, 0.15, hairMainM));
    // Right-lower sweeping spike near ear
    head.add(buildGokuHairLock([
      V(-0.14, -0.04, -0.32),
      V(-0.18, -0.08, -0.54),
      V(-0.22, -0.15, -0.74),
    ], 0.15, 0.13, hairMainM, { segs: 12 }));

    // 5. Back curved spikes (clean 360° silhouette!)
    head.add(buildGokuHairLock([
      V(-0.28, 0.22, 0.0),
      V(-0.50, 0.28, 0.0),
      V(-0.70, 0.22, 0.0),
    ], 0.20, 0.22, hairMainM, { segs: 12 }));
    head.add(buildGokuHairLock([
      V(-0.30, 0.04, 0.14),
      V(-0.52, 0.02, 0.24),
      V(-0.68, -0.08, 0.30),
    ], 0.16, 0.16, hairMainM, { segs: 12 }));
    head.add(buildGokuHairLock([
      V(-0.30, 0.04, -0.14),
      V(-0.52, 0.02, -0.24),
      V(-0.68, -0.08, -0.30),
    ], 0.16, 0.16, hairMainM, { segs: 12 }));

    // 6. Iconic Base Goku Forehead Bangs hanging right between & beside his huge eyes (image_3.png!)
    // Center thick curved bang
    head.add(buildGokuHairLock([
      V(0.24, 0.38, 0.02),
      V(0.41, 0.28, 0.03),
      V(0.45, 0.14, 0.01),
      V(0.42, 0.02, -0.01),
    ], 0.088, 0.092, hairMainM, { segs: 12 }));
    // Viewer's left (+Z) sweeping curved bang
    head.add(buildGokuHairLock([
      V(0.20, 0.36, 0.16),
      V(0.36, 0.24, 0.24),
      V(0.39, 0.09, 0.29),
      V(0.34, -0.03, 0.32),
    ], 0.085, 0.090, hairMainM, { segs: 12 }));
    // Viewer's right (-Z) sweeping curved bang
    head.add(buildGokuHairLock([
      V(0.20, 0.36, -0.16),
      V(0.36, 0.24, -0.24),
      V(0.39, 0.09, -0.29),
      V(0.34, -0.03, -0.32),
    ], 0.085, 0.090, hairMainM, { segs: 12 }));
  } else if (isSSJ2) {
    // =========================================================================
    // GOKU SSJ2 HAIR — Towering Layered Curved Golden Flame Locks (image_2.png!)
    // =========================================================================
    // 1. Central towering upward-sweeping golden flame crest
    head.add(buildGokuHairLock([
      V(0.02, 0.34, 0.0),
      V(-0.02, 0.66, -0.04),
      V(-0.08, 0.96, -0.10),
      V(-0.14, 1.18, -0.16),
    ], 0.22, 0.21, hairMainM));

    // Twin tall crown flame spikes flanking center
    for (const s of [-1, 1]) {
      head.add(buildGokuHairLock([
        V(0.04, 0.34, s * 0.16),
        V(-0.02, 0.62, s * 0.28),
        V(-0.10, 0.88, s * 0.36),
        V(-0.16, 1.08, s * 0.38),
      ], 0.19, 0.18, hairMainM));

      // Front-upper golden flame locks leaping upward from forehead hairline
      head.add(buildGokuHairLock([
        V(0.18, 0.34, s * 0.12),
        V(0.24, 0.56, s * 0.20),
        V(0.20, 0.76, s * 0.28),
        V(0.12, 0.92, s * 0.32),
      ], 0.16, 0.15, hairMainM));

      // Mid-side dramatic curving golden blades sweeping UP & OUT!
      head.add(buildGokuHairLock([
        V(-0.02, 0.26, s * 0.30),
        V(-0.08, 0.44, s * 0.54),
        V(-0.14, 0.64, s * 0.70),
        V(-0.20, 0.80, s * 0.78),
      ], 0.18, 0.16, hairMainM));

      // Lower-side curved flare locks above & behind ears
      head.add(buildGokuHairLock([
        V(-0.10, 0.14, s * 0.34),
        V(-0.16, 0.24, s * 0.58),
        V(-0.22, 0.36, s * 0.74),
        V(-0.26, 0.44, s * 0.82),
      ], 0.16, 0.14, hairMainM));

      // Bottom nape-side spiky flare
      head.add(buildGokuHairLock([
        V(-0.18, -0.02, s * 0.32),
        V(-0.24, 0.02, s * 0.54),
        V(-0.28, 0.08, s * 0.68),
      ], 0.14, 0.13, hairMainM, { segs: 12 }));
    }

    // Back layered upward-arching golden flame spikes (clean sculpted 360° & back-view silhouette!)
    head.add(buildGokuHairLock([
      V(-0.18, 0.28, 0.0),
      V(-0.38, 0.56, 0.0),
      V(-0.48, 0.84, 0.0),
      V(-0.52, 1.06, 0.0),
    ], 0.23, 0.24, hairMainM));
    for (const s of [-1, 1]) {
      head.add(buildGokuHairLock([
        V(-0.24, 0.16, s * 0.18),
        V(-0.40, 0.36, s * 0.32),
        V(-0.48, 0.58, s * 0.42),
        V(-0.50, 0.74, s * 0.46),
      ], 0.20, 0.19, hairMainM));
      head.add(buildGokuHairLock([
        V(-0.26, -0.04, s * 0.16),
        V(-0.38, 0.04, s * 0.30),
        V(-0.44, 0.18, s * 0.42),
      ], 0.17, 0.16, hairMainM, { segs: 12 }));
      // Clean nape lock curving gently down-out behind ears
      head.add(buildGokuHairLock([
        V(-0.28, -0.14, s * 0.10),
        V(-0.36, -0.24, s * 0.18),
        V(-0.36, -0.34, s * 0.22),
      ], 0.13, 0.14, hairMainM, { segs: 10 }));
    }
    // Center nape lock bridging lower skull smoothly
    head.add(buildGokuHairLock([
      V(-0.28, -0.06, 0.0),
      V(-0.40, -0.18, 0.0),
      V(-0.40, -0.32, 0.0),
    ], 0.18, 0.20, hairMainM, { segs: 10 }));

    // Iconic SSJ2 Sweeping Curved Forehead Bangs (matching image_2.png!)
    // Big lush sweeping curved bang from upper forehead arching down toward viewer's left (+Z)
    head.add(buildGokuHairLock([
      V(0.24, 0.40, 0.04),
      V(0.42, 0.34, 0.18),
      V(0.44, 0.18, 0.32),
      V(0.36, 0.02, 0.42),
    ], 0.115, 0.105, hairMainM, { segs: 14 }));
    // Second sweeping curved bang framing viewer's right (-Z) forehead
    head.add(buildGokuHairLock([
      V(0.24, 0.38, -0.04),
      V(0.42, 0.30, -0.18),
      V(0.43, 0.16, -0.30),
      V(0.35, 0.02, -0.38),
    ], 0.105, 0.095, hairMainM, { segs: 14 }));
    // Crisp sharp central V-spike right over forehead center
    head.add(buildGokuHairLock([
      V(0.26, 0.38, 0.02),
      V(0.42, 0.26, 0.06),
      V(0.45, 0.12, 0.08),
    ], 0.072, 0.075, hairMainM, { segs: 12 }));
  } else {
    // =========================================================================
    // GOKU SSJ3 HAIR — Massive Golden Lion-Mane + Flowing Spiky Locks (image.png!)
    // =========================================================================
    // 1. Towering central flame spike
    head.add(buildGokuHairLock([
      V(-0.02, 0.35, 0.0),
      V(-0.06, 0.68, 0.0),
      V(-0.10, 0.98, 0.0),
      V(-0.12, 1.22, 0.0),
    ], 0.24, 0.22, hairMainM));

    // 2. Massive symmetrical spiky golden halo radiating around the ENTIRE head (matching image.png!)
    for (const s of [-1, 1]) {
      // Upper crown flame spikes
      head.add(buildGokuHairLock([
        V(-0.02, 0.34, s * 0.16),
        V(-0.08, 0.62, s * 0.32),
        V(-0.14, 0.88, s * 0.44),
        V(-0.18, 1.06, s * 0.50),
      ], 0.21, 0.19, hairMainM));

      // Upper-side radiating mane spikes
      head.add(buildGokuHairLock([
        V(-0.06, 0.28, s * 0.28),
        V(-0.12, 0.46, s * 0.56),
        V(-0.18, 0.62, s * 0.78),
        V(-0.22, 0.72, s * 0.92),
      ], 0.20, 0.18, hairMainM));

      // Mid-side huge horizontal-flaring mane spikes
      head.add(buildGokuHairLock([
        V(-0.10, 0.14, s * 0.34),
        V(-0.16, 0.22, s * 0.64),
        V(-0.22, 0.26, s * 0.88),
        V(-0.26, 0.24, 1.04 * s),
      ], 0.20, 0.17, hairMainM));

      // Lower-cheek wide flaring spikes
      head.add(buildGokuHairLock([
        V(-0.14, -0.02, s * 0.34),
        V(-0.20, -0.04, s * 0.64),
        V(-0.24, -0.10, s * 0.88),
        V(-0.28, -0.18, s * 1.02),
      ], 0.19, 0.16, hairMainM));

      // Shoulder-height curved flaring locks
      head.add(buildGokuHairLock([
        V(-0.18, -0.16, s * 0.30),
        V(-0.24, -0.26, s * 0.58),
        V(-0.28, -0.40, s * 0.78),
        V(-0.30, -0.54, s * 0.88),
      ], 0.18, 0.16, hairMainM));
    }

    // 3. SIGNATURE SINGLE CURVED SSJ3 FOREHEAD BANG (prominent curved golden lock leaving browless furrowed forehead visible!)
    head.add(buildGokuHairLock([
      V(0.22, 0.44, -0.02),
      V(0.45, 0.40, -0.10),
      V(0.51, 0.24, -0.14),
      V(0.47, 0.06, -0.09),
    ], 0.115, 0.105, hairMainM, { segs: 14 }));

    // 3.5 DENSE BACK-CROWN, OCCIPUT & NAPE HAIR VOLUME (completely covers round skull from back & side views!)
    // Center upper-back towering arch sweeping back over the crown
    head.add(buildGokuHairLock([
      V(-0.04, 0.36, 0.0),
      V(-0.28, 0.56, 0.0),
      V(-0.54, 0.52, 0.0),
      V(-0.74, 0.34, 0.0),
    ], 0.26, 0.28, hairMainM));
    // Twin upper-back flanking arches
    for (const s of [-1, 1]) {
      head.add(buildGokuHairLock([
        V(-0.08, 0.34, s * 0.18),
        V(-0.30, 0.50, s * 0.30),
        V(-0.52, 0.42, s * 0.38),
        V(-0.68, 0.22, s * 0.42),
      ], 0.22, 0.22, hairMainM));

      // Mid-back occipital overlapping cascade covering the entire rear skull
      head.add(buildGokuHairLock([
        V(-0.18, 0.26, s * 0.20),
        V(-0.42, 0.24, s * 0.34),
        V(-0.60, 0.06, s * 0.42),
        V(-0.68, -0.22, s * 0.44),
      ], 0.23, 0.22, hairMainM));

      // Nape-to-shoulder thick golden fill locks bridging skull seamlessly into flowing mane
      head.add(buildGokuHairLock([
        V(-0.24, 0.12, s * 0.16),
        V(-0.46, 0.0, s * 0.26),
        V(-0.58, -0.26, s * 0.32),
        V(-0.60, -0.52, s * 0.34),
      ], 0.22, 0.21, hairMainM));
    }
    // Center mid-back & nape thick golden waterfall bridge
    head.add(buildGokuHairLock([
      V(-0.18, 0.28, 0.0),
      V(-0.44, 0.22, 0.0),
      V(-0.62, -0.02, 0.0),
      V(-0.66, -0.34, 0.0),
    ], 0.27, 0.30, hairMainM));
    head.add(buildGokuHairLock([
      V(-0.24, 0.08, 0.0),
      V(-0.48, -0.08, 0.0),
      V(-0.56, -0.36, 0.0),
      V(-0.54, -0.64, 0.0),
    ], 0.26, 0.28, hairMainM));

    // 4. Articulated 3-Bone Cascading Long SSJ3 Golden Mane flowing behind torso past knees!
    const maneRoot = new THREE.Group();
    maneRoot.position.set(-0.20, 0.12, 0);
    head.add(maneRoot);

    const maneBones = [];
    let mParent = maneRoot;
    const segLen = 0.36;
    for (let i = 0; i < 3; i++) {
      const mb = new THREE.Bone();
      mb.position.set(i === 0 ? 0 : -0.05, i === 0 ? 0 : -segLen, 0);
      mParent.add(mb);
      addBoneVisual(mb, new THREE.Vector3(-0.08, -segLen, 0), '#facc15', boneVisuals);
      maneBones.push(mb);
      mParent = mb;
    }

    // Tier 0 (upper back + wide dramatic shoulder-to-elbow curved golden spikes visible from front!)
    maneBones[0].add(buildGokuHairLock([
      V(-0.04, 0.04, 0),
      V(-0.18, -0.22, 0),
      V(-0.26, -0.52, 0),
      V(-0.28, -0.78, 0),
    ], 0.26, 0.28, hairMainM));
    for (const s of [-1, 1]) {
      maneBones[0].add(buildGokuHairLock([
        V(0.0, 0.0, s * 0.24),
        V(-0.10, -0.22, s * 0.56),
        V(-0.14, -0.46, s * 0.80),
        V(-0.16, -0.68, s * 0.88),
      ], 0.22, 0.20, hairMainM));
    }

    // Tier 1 (mid back + hip-framing curved golden locks visible from front!)
    maneBones[1].add(buildGokuHairLock([
      V(-0.04, 0.06, 0),
      V(-0.14, -0.22, 0),
      V(-0.20, -0.50, 0),
      V(-0.20, -0.74, 0),
    ], 0.24, 0.26, hairMainM));
    for (const s of [-1, 1]) {
      maneBones[1].add(buildGokuHairLock([
        V(0.0, 0.04, s * 0.22),
        V(-0.08, -0.20, s * 0.52),
        V(-0.12, -0.44, s * 0.70),
        V(-0.12, -0.66, s * 0.72),
      ], 0.20, 0.19, hairMainM));
    }

    // Tier 2 (lower flowing golden tail tips reaching behind knees!)
    maneBones[2].add(buildGokuHairLock([
      V(-0.02, 0.08, 0),
      V(-0.10, -0.18, 0),
      V(-0.12, -0.44, 0),
      V(-0.08, -0.66, 0),
    ], 0.20, 0.22, hairMainM));
    for (const s of [-1, 1]) {
      maneBones[2].add(buildGokuHairLock([
        V(-0.02, 0.06, s * 0.16),
        V(-0.08, -0.16, s * 0.30),
        V(-0.10, -0.38, s * 0.36),
        V(-0.08, -0.54, s * 0.32),
      ], 0.16, 0.15, hairMainM));
    }

    bones.tail = maneBones;
  }

  if (!bones.tail) {
    bones.tail = [];
  }

  // ---- BASE GOKU PROP: FLYING NIMBUS (CÂN ĐẨU VÂN — visible when running fast!) ----
  if (variant === 'goku') {
    const nimbus = new THREE.Group();
    nimbus.position.set(0.0, -0.44, 0);
    pelvis.add(nimbus);

    const cloudMainM = new THREE.MeshStandardMaterial({
      color: '#ffd644',
      emissive: '#f59e0b',
      emissiveIntensity: 0.22,
      roughness: 0.78,
      metalness: 0.0,
    });
    const cloudHighlightM = new THREE.MeshStandardMaterial({
      color: '#fef08a',
      emissive: '#fbbf24',
      emissiveIntensity: 0.18,
      roughness: 0.82,
      metalness: 0.0,
    });

    const puffs = [
      { x: 0.18, y: 0.02, z: 0.0, r: 0.25, m: cloudMainM },
      { x: 0.42, y: -0.02, z: 0.0, r: 0.19, m: cloudHighlightM },
      { x: 0.02, y: 0.05, z: 0.22, r: 0.21, m: cloudHighlightM },
      { x: 0.02, y: 0.05, z: -0.22, r: 0.21, m: cloudHighlightM },
      { x: -0.14, y: 0.01, z: 0.0, r: 0.24, m: cloudMainM },
      { x: -0.34, y: -0.01, z: 0.15, r: 0.18, m: cloudMainM },
      { x: -0.34, y: -0.01, z: -0.15, r: 0.18, m: cloudMainM },
      { x: -0.52, y: 0.01, z: 0.0, r: 0.16, m: cloudHighlightM },
      { x: -0.72, y: 0.02, z: 0.0, r: 0.11, m: cloudMainM },
      { x: -0.88, y: 0.03, z: 0.0, r: 0.075, m: cloudHighlightM },
    ];
    for (const pf of puffs) {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(pf.r, 14, 12), pf.m);
      sp.scale.set(1.15, 0.72, 1.05);
      sp.position.set(pf.x, pf.y, pf.z);
      nimbus.add(sp);
    }

    const nimbusTail = new THREE.Bone();
    nimbusTail.position.set(-0.92, 0.02, 0);
    nimbus.add(nimbusTail);
    bones.nimbusTail = nimbusTail;
    nimbus.visible = false;
    bones.nimbus = nimbus;
  }

  // ---- ARMS: Blue undershirt short sleeve + muscular chibi arm + Blue wristbands + fists ----
  function makeGokuArm(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.02, 0.03, side * 0.27 * torsoScale);
    chest.add(upper);

    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 12), blueM);
    upper.add(shoulder);
    const armSkin = new THREE.Mesh(new THREE.CylinderGeometry(0.080, 0.074, 0.14, 14), skinM);
    armSkin.position.set(0, -0.09, 0);
    upper.add(armSkin);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.15, 0);
    upper.add(lower);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.072, 0.08, 14), skinM);
    forearm.position.set(0, -0.04, 0);
    lower.add(forearm);
    const wristBand = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.078, 0.085, 14), blueM);
    wristBand.position.set(0, -0.11, 0);
    lower.add(wristBand);

    const paw = new THREE.Bone();
    paw.position.set(0.02, -0.16, 0);
    lower.add(paw);

    const fist = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 12), skinM);
    paw.add(fist);

    addBoneVisual(upper, lower.position.clone(), '#38bdf8', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#f87171', boneVisuals);
    return { upper, lower, paw };
  }
  bones.fl = makeGokuArm(-1);
  bones.fr = makeGokuArm(1);

  // ---- LEGS: Baggy Orange Gi pants + Martial Arts Boots ----
  function makeGokuLeg(side) {
    const upper = new THREE.Bone();
    upper.position.set(0.0, -0.07, side * 0.14 * torsoScale);
    pelvis.add(upper);

    const thigh = new THREE.Mesh(new THREE.SphereGeometry(0.118, 14, 12), giM);
    thigh.scale.set(0.96, 1.18, 0.98);
    thigh.position.set(0, -0.09, 0);
    upper.add(thigh);

    const lower = new THREE.Bone();
    lower.position.set(0, -0.16, 0);
    upper.add(lower);

    const cuffMat = variant === 'goku' ? whiteM : isSSJ3 ? goldTrimM : bootM;
    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.092, 0.042, 14), cuffMat);
    bootCuff.position.set(0, -0.025, 0);
    lower.add(bootCuff);

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.090, 0.084, 0.14, 14), bootM);
    shin.position.set(0, -0.10, 0);
    lower.add(shin);

    if (isSSJ3) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.13, 0.028), redTrimM);
      stripe.position.set(0.082, -0.095, 0);
      lower.add(stripe);
    }

    const paw = new THREE.Bone();
    paw.position.set(0.04, -0.17, 0);
    lower.add(paw);

    const boot = new THREE.Mesh(new THREE.SphereGeometry(0.092, 14, 12), bootM);
    boot.scale.set(1.36, 0.68, 0.96);
    paw.add(boot);

    addBoneVisual(upper, lower.position.clone(), '#38bdf8', boneVisuals);
    addBoneVisual(lower, paw.position.clone(), '#f87171', boneVisuals);
    return { upper, lower, paw };
  }
  bones.bl = makeGokuLeg(-1);
  bones.br = makeGokuLeg(1);

  bones.leftEar = new THREE.Bone();
  bones.rightEar = new THREE.Bone();
  bones.eyesOpenGroup = new THREE.Group();
  bones.eyesClosedGroup = new THREE.Group();
  bones.blushGroup = new THREE.Group();
  bones.jaw = new THREE.Group();
  bones.beanMat = faceMat;
  bones.textures = faceTextures;
  bones.currentExpr = 'normal';

  return { root, bones, boneVisuals, species: 'goku', variant, pelvisY };
}

// =========================================================================
// Build Complete Plush Seamless 3D Rig
// =========================================================================
function createRiggedPet3D(palette, chubbiness = 1.25) {
  if (palette.species === 'chiikawa-biped') {
    return createChiikawaBipedRig(palette, chubbiness);
  }
  if (palette.species === 'dr-doom') {
    return createDrDoomChibiRig(palette, chubbiness);
  }
  if (palette.species === 'spider-man') {
    return createSpiderManChibiRig(palette, chubbiness);
  }
  if (palette.species === 'draconia') {
    return createDraconiaChibiRig(palette, chubbiness);
  }
  if (palette.species === 'captain-america') {
    return createCapChibiRig(palette, chubbiness);
  }
  if (palette.species === 'iron-man') {
    return createIronManChibiRig(palette, chubbiness);
  }
  if (palette.species === 'thor') {
    return createThorChibiRig(palette, chubbiness);
  }
  if (palette.species === 'goku') {
    return createGokuChibiRig(palette, chubbiness);
  }
  const root = new THREE.Group();
  const bones = {};
  const boneVisuals = [];
  const species = palette.species || 'cat';

  const coatCol = new THREE.Color(palette.coat);
  const accentCol = new THREE.Color(palette.accent);
  const bellyCol = new THREE.Color(palette.belly);
  const patch2Col = new THREE.Color(palette.patch2 || '#2e2b2b');
  const pawCol = palette.whitePaws ? new THREE.Color('#ffffff') : bellyCol;

  const chub = Math.max(0.9, Math.min(1.55, chubbiness || 1.25));

  const bodyRoot = new THREE.Group();
  root.add(bodyRoot);

  // ---- SPINE BONE HIERARCHY ----
  const pelvisY = species === 'rabbit' ? 0.46 : species === 'dog' ? 0.54 : 0.48;
  const pelvis = new THREE.Bone();
  pelvis.position.set(-0.32, pelvisY, 0);
  bodyRoot.add(pelvis);
  bones.pelvis = pelvis;

  const spineLen = species === 'rabbit' ? 0.26 : 0.32;
  const spine1 = new THREE.Bone();
  spine1.position.set(spineLen, species === 'rabbit' ? 0.05 : 0.02, 0);
  pelvis.add(spine1);
  bones.spine1 = spine1;
  addBoneVisual(pelvis, spine1.position.clone(), '#38bdf8', boneVisuals);

  const chest = new THREE.Bone();
  chest.position.set(spineLen, species === 'rabbit' ? 0.07 : 0.03, 0);
  spine1.add(chest);
  bones.chest = chest;
  addBoneVisual(spine1, chest.position.clone(), '#38bdf8', boneVisuals);

  const neck = new THREE.Bone();
  neck.position.set(species === 'rabbit' ? 0.14 : 0.20, species === 'dog' ? 0.16 : 0.13, 0);
  chest.add(neck);
  bones.neck = neck;
  addBoneVisual(chest, neck.position.clone(), '#38bdf8', boneVisuals);

  // Head sits snugly into the plush neck/chest — ZERO skinny gap!
  const head = new THREE.Bone();
  head.position.set(0.11, species === 'dog' ? 0.16 : 0.13, 0);
  neck.add(head);
  bones.head = head;
  addBoneVisual(neck, head.position.clone(), '#38bdf8', boneVisuals);
  addBoneVisual(head, new THREE.Vector3(0.28, 0, 0), '#38bdf8', boneVisuals);

  // ---- PLUSH ROUNDED ELLIPSOID TORSO SKINNED MESH (sqrt(1-u^2) = pillowy round ends!) ----
  const xPelvis = pelvis.position.x;
  const xSpine = xPelvis + spine1.position.x;
  const xChest = xSpine + chest.position.x;
  const xNeck = xChest + neck.position.x;

  const yPelvis = pelvis.position.y;
  const yChest = yPelvis + spine1.position.y + chest.position.y;
  const yNeck = yChest + neck.position.y;

  const xStart = xPelvis - 0.38;
  const xEnd = xNeck + 0.18;
  const numTorsoRings = 28;
  const torsoProfiles = [];

  for (let i = 0; i <= numTorsoRings; i++) {
    const f = i / numTorsoRings; // 0 = rear rump, 1 = inside head/neck
    // Cosine-spaced x gives dense, ultra-smooth rounded domes at BOTH ends!
    const u = -Math.cos(f * Math.PI); // -1 -> +1
    const x = THREE.MathUtils.lerp(xStart, xEnd, (u + 1) * 0.5);
    const frac = (u + 1) * 0.5;

    // Smooth pillowy ellipsoid envelope: sqrt(1 - u^2) — NEVER pointy!
    const ellip = Math.sqrt(Math.max(0.0001, 1 - u * u));

    let y;
    if (frac < 0.72) {
      y = THREE.MathUtils.lerp(yPelvis, yChest, frac / 0.72);
    } else {
      y = THREE.MathUtils.lerp(yChest, yNeck + 0.04, (frac - 0.72) / 0.28);
    }

    let ryTop, ryBot, rz;
    if (species === 'rabbit') {
      const pear = 1.18 - frac * 0.34;
      ryTop = 0.36 * ellip * pear * (0.85 + chub * 0.16);
      ryBot = 0.40 * ellip * pear * (0.85 + chub * 0.20);
      rz = 0.40 * ellip * pear * (0.84 + chub * 0.22);
    } else if (species === 'dog') {
      const ruff = frac > 0.62 && frac < 0.95 ? 0.08 * Math.sin(((frac - 0.62) / 0.33) * Math.PI) : 0;
      ryTop = (0.35 * ellip + ruff) * (0.88 + chub * 0.14);
      ryBot = (0.38 * ellip + ruff * 0.7) * (0.86 + chub * 0.18);
      rz = (0.38 * ellip + ruff * 1.1) * (0.86 + chub * 0.20);
    } else {
      // Plush chubby mochi-loaf cat & red panda!
      const bellySag = ellip * 0.10 * chub;
      ryTop = 0.36 * ellip * (0.88 + chub * 0.16);
      ryBot = (0.37 * ellip + bellySag) * (0.88 + chub * 0.19);
      rz = 0.42 * ellip * (0.84 + chub * 0.24);
    }

    let b0 = 0, b1 = 1, w0 = 1, w1 = 0;
    if (frac < 0.34) {
      const t = frac / 0.34;
      b0 = 0; b1 = 1; w0 = 1 - t * 0.5; w1 = t * 0.5;
    } else if (frac < 0.64) {
      const t = (frac - 0.34) / 0.30;
      b0 = 1; b1 = 2; w0 = 1 - t; w1 = t;
    } else if (frac < 0.85) {
      const t = (frac - 0.64) / 0.21;
      b0 = 2; b1 = 3; w0 = 1 - t; w1 = t;
    } else {
      b0 = 3; b1 = 2; w0 = 0.92; w1 = 0.08;
    }

    const colorFn = (_px, _py, pz, theta, ringF) => {
      const cy = Math.cos(theta);
      if (cy < -0.25 && ringF > 0.12 && ringF < 0.94) {
        return blendColor(coatCol, bellyCol, smoothstep(-0.25, -0.58, cy));
      }
      if (species === 'red-panda' && cy < 0.05) {
        return blendColor(coatCol, bellyCol, smoothstep(0.05, -0.3, cy));
      }
      if (palette.stripes && cy > 0.15 && ringF > 0.18 && ringF < 0.78) {
        const s = smoothstep(0.35, 0.65, Math.sin(ringF * Math.PI * 11));
        return blendColor(coatCol, accentCol, s * 0.82);
      }
      if (palette.calico && cy > -0.1) {
        if (ringF > 0.14 && ringF < 0.45 && pz > -0.05) {
          return blendColor(coatCol, patch2Col, smoothstep(-0.05, 0.12, pz));
        }
        if (ringF > 0.46 && ringF < 0.78 && pz < 0.08) {
          return blendColor(coatCol, accentCol, smoothstep(0.08, -0.1, pz));
        }
      }
      return coatCol;
    };

    torsoProfiles.push({ x, y, z: 0, ryTop, ryBot, rz, b0, b1, w0, w1, colorFn });
  }

  const torsoGeom = buildSeamlessLoftGeometry(torsoProfiles, 28);
  const torsoMesh = new THREE.SkinnedMesh(torsoGeom, mat('#ffffff', 0.78, true));
  bodyRoot.add(torsoMesh);
  bodyRoot.updateMatrixWorld(true);
  torsoMesh.bind(new THREE.Skeleton([pelvis, spine1, chest, neck]));

  // ---- SCULPTED SINGLE-MESH HEAD ----
  buildSculptedSingleMeshHead(head, species, palette, chub, bones, boneVisuals);

  // ---- 4 DEEPLY TUCKED PLUSH LEGS (top dome hidden inside torso!) ----
  const legZ = (species === 'rabbit' ? 0.19 : 0.19) * (0.9 + chub * 0.10);
  const legCoat = species === 'red-panda' ? accentCol : coatCol;

  if (species === 'rabbit') {
    bones.fl = buildPlushLeg(chest, new THREE.Vector3(0.12, -0.06, -legZ * 0.8), {
      upperLen: 0.18, lowerLen: 0.15, radius: 0.105, pawLen: 0.05, coatCol: legCoat, pawCol,
    }, '#4ade80', boneVisuals);
    bones.fr = buildPlushLeg(chest, new THREE.Vector3(0.12, -0.06, legZ * 0.8), {
      upperLen: 0.18, lowerLen: 0.15, radius: 0.105, pawLen: 0.05, coatCol: legCoat, pawCol,
    }, '#4ade80', boneVisuals);
    bones.bl = buildPlushLeg(pelvis, new THREE.Vector3(-0.02, -0.04, -legZ * 1.05), {
      upperLen: 0.21, lowerLen: 0.18, radius: 0.145, pawLen: 0.13, coatCol: legCoat, pawCol, isHindRabbit: true,
    }, '#fb923c', boneVisuals);
    bones.br = buildPlushLeg(pelvis, new THREE.Vector3(-0.02, -0.04, legZ * 1.05), {
      upperLen: 0.21, lowerLen: 0.18, radius: 0.145, pawLen: 0.13, coatCol: legCoat, pawCol, isHindRabbit: true,
    }, '#fb923c', boneVisuals);
  } else {
    const legLen = species === 'dog' ? 0.22 : 0.19;
    const rad = (species === 'red-panda' ? 0.135 : 0.12) * (0.92 + chub * 0.08);
    bones.fl = buildPlushLeg(chest, new THREE.Vector3(0.12, -0.06, -legZ), {
      upperLen: legLen, lowerLen: legLen * 0.82, radius: rad, pawLen: 0.045, coatCol: legCoat, pawCol,
    }, '#4ade80', boneVisuals);
    bones.fr = buildPlushLeg(chest, new THREE.Vector3(0.12, -0.06, legZ), {
      upperLen: legLen, lowerLen: legLen * 0.82, radius: rad, pawLen: 0.045, coatCol: legCoat, pawCol,
    }, '#4ade80', boneVisuals);
    bones.bl = buildPlushLeg(pelvis, new THREE.Vector3(-0.05, -0.05, -legZ), {
      upperLen: legLen, lowerLen: legLen * 0.82, radius: rad * 1.05, pawLen: 0.045, coatCol: legCoat, pawCol,
    }, '#fb923c', boneVisuals);
    bones.br = buildPlushLeg(pelvis, new THREE.Vector3(-0.05, -0.05, legZ), {
      upperLen: legLen, lowerLen: legLen * 0.82, radius: rad * 1.05, pawLen: 0.045, coatCol: legCoat, pawCol,
    }, '#fb923c', boneVisuals);
  }

  // ---- SEAMLESS TUCKED TAIL ----
  bones.tail = buildSeamlessTail(pelvis, species, palette, boneVisuals);

  return { root, bones, boneVisuals, species, pelvisY };
}

// =========================================================================
// Smooth Damped Bone Pose Animator
// =========================================================================
function damp(current, target, lambda, dt) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

function dampRot(obj, tx, ty, tz, lambda, dt) {
  obj.rotation.x = damp(obj.rotation.x, tx, lambda, dt);
  obj.rotation.y = damp(obj.rotation.y, ty, lambda, dt);
  obj.rotation.z = damp(obj.rotation.z, tz, lambda, dt);
}

function animateRigSmooth(rig, state, t, animProgress, yaw, dt) {
  const { root, bones, species, pelvisY } = rig;
  const isSleep = state === 'sleep';
  const isLieDown = state === 'lie-down';
  const isSit = state === 'sit';
  const isWakeUp = state === 'wake-up';
  const isWalk = state === 'walk';
  const isRun = state === 'run';
  const isMoving = isWalk || isRun;
  const isDizzy = state === 'dizzy';
  const isPurr = state === 'purr';
  const isMeow = state === 'volume';
  const isScroll = state === 'scroll';
  const isLeftClick = state === 'left-click';
  const isRightClick = state === 'right-click';
  const isMiddleClick = state === 'middle-click';
  const isSpecial = state === 'special';
  const isDanceSad = state === 'dance-sad';
  const isDanceRock = state === 'dance-rock';
  const isDance = state === 'dance' || isDanceSad || isDanceRock;
  const isMovie = state === 'movie';
  const beatEnergy = isDance ? Math.max(0.32, Math.min(1.0, animProgress || 0.7)) : 0;
  const grooveFreq = isDanceRock ? 16.5 : isDanceSad ? 2.8 : 9.6;
  const groove = Math.sin(t * grooveFreq);
  const groove2 = Math.sin(t * (grooveFreq * 0.5));
  const beatBounce = isDanceSad ? 0 : Math.abs(groove) * beatEnergy * (isDanceRock ? 1.55 : 1.0);

  const blend = isLieDown || isSleep || isSit || isWakeUp || isMovie ? 6.5 : 14.0;
  const gaitSpeed = isRun ? 16.5 : 10.5;
  const phase = t * gaitSpeed;
  const breathe = Math.sin(t * (isSleep ? 2.0 : 3.0));
  const blinkOffset = rig.variant === 'hachiware' ? 1.5 : rig.variant === 'usagi' ? 2.9 : 0;
  const blink = !isSleep && !isLieDown && !isDizzy && !isPurr && ((t + blinkOffset) % 5.2 > 5.06);

  let rootY = 0;
  let rootRx = 0, rootRy = yaw, rootRz = 0;
  let pelY = pelvisY;
  let pelRx = 0, pelRy = 0, pelRz = 0;
  let spRx = 0, spRy = 0, spRz = 0;
  let chRx = 0, chRy = 0, chRz = 0;
  let nkRx = 0, nkRy = 0, nkRz = 0;
  let hdRx = 0, hdRy = 0, hdRz = 0;

  const legT = {
    fl: { u: [0, 0, 0], l: [0, 0, 0] },
    fr: { u: [0, 0, 0], l: [0, 0, 0] },
    bl: { u: [0, 0, 0], l: [0, 0, 0] },
    br: { u: [0, 0, 0], l: [0, 0, 0] },
  };

  if (species === 'goku') {
    // ---- CHIBI SON GOKU ANIMATIONS (Base / SSJ2 / SSJ3) ----
    // Left-Click: Punch (Đấm), Right-Click: Kick (Đá), Double-Click: Kamehameha!
    // Fast Run: Base = Riding Flying Nimbus (Cân Đẩu Vân), SSJ2/SSJ3 = Supersonic Flight!
    const isBase = rig.variant === 'goku';
    const isSSJ3 = rig.variant === 'goku-ssj3';
    legT.fl.u[0] = -0.30;
    legT.fr.u[0] = 0.30;
    legT.fl.l[2] = 0.22;
    legT.fr.l[2] = 0.22;

    if (bones.nimbus) bones.nimbus.visible = isBase && isRun;

    if (isMoving) {
      if (isRun) {
        const hover = Math.sin(t * (isSSJ3 ? 11.0 : 8.8));
        if (isBase) {
          // BASE GOKU: Surfing joyfully on the Flying Nimbus (Cân Đẩu Vân)!
          rootY = 0.56 + hover * 0.08;
          pelRz = -0.22 + hover * 0.04;
          hdRz = 0.16;
          // Heroic surfing balance arms
          legT.fl.u[2] = 0.48;
          legT.fl.u[0] = -0.72;
          legT.fl.l[2] = 0.18;
          legT.fr.u[2] = 0.65;
          legT.fr.u[0] = 0.62;
          legT.fr.l[2] = 0.22;
          // Wide martial-arts stance planted on the cloud
          legT.bl.u[2] = 0.36;
          legT.bl.l[2] = -0.45;
          legT.br.u[2] = -0.18;
          legT.br.l[2] = -0.28;
        } else {
          // SSJ2 & SSJ3: High-speed DBZ Bukujutsu Flight!
          rootY = (isSSJ3 ? 0.60 : 0.54) + hover * 0.07;
          pelRz = -0.84 + hover * 0.035;
          hdRz = 0.68;
          // Right fist punched forward, left arm swept back for aerodynamic speed
          legT.fr.u[2] = 2.15;
          legT.fr.u[0] = 0.18;
          legT.fr.l[2] = 0.10;
          legT.fl.u[2] = -0.52;
          legT.fl.u[0] = -0.42;
          legT.fl.l[2] = 0.25;
          // Streamlined flying legs (one knee slightly tucked)
          legT.bl.u[2] = -0.22;
          legT.bl.l[2] = -0.14;
          legT.br.u[2] = 0.22;
          legT.br.l[2] = -0.48;
        }
      } else {
        // Confident martial artist walk
        const step = Math.sin(phase);
        rootY = Math.abs(step) * 0.065;
        pelRx = step * 0.045;
        legT.bl.u[2] = step * 0.52;
        legT.br.u[2] = -step * 0.52;
        legT.fl.u[2] = -step * 0.42;
        legT.fr.u[2] = step * 0.42;
      }
    } else if (isSit) {
      pelY = pelvisY - 0.16;
      legT.bl.u[2] = 1.15;
      legT.br.u[2] = 1.15;
      legT.fl.u[2] = 0.25;
      legT.fr.u[2] = 0.25;
    } else if (isLieDown) {
      pelY = 0.38;
      pelRz = 0.95;
      hdRz = -0.22;
      legT.fl.u[0] = -0.55;
      legT.fr.u[0] = 0.55;
    } else if (isSleep) {
      pelY = 0.42 + breathe * 0.012;
      pelRz = 1.38;
      hdRz = -0.18;
      legT.fl.u[0] = -0.45;
      legT.fr.u[0] = 0.45;
    } else if (isWakeUp) {
      pelY = THREE.MathUtils.lerp(0.42, pelvisY, animProgress);
      pelRz = (1 - animProgress) * 1.15;
    } else if (isDizzy) {
      if (animProgress < 0.35) {
        const p = animProgress / 0.35;
        rootY = Math.sin(p * Math.PI) * 0.46;
        rootRy = yaw + p * Math.PI * 2;
        pelY = THREE.MathUtils.lerp(pelvisY, 0.44, p);
        pelRz = p * 1.44;
      } else {
        rootY = 0;
        pelY = 0.44;
        pelRz = 1.46;
        hdRz = -0.12;
        const kick = Math.sin(t * 20) * 0.48;
        legT.bl.u[2] = 0.40 + kick;
        legT.br.u[2] = 0.40 - kick;
        legT.fl.u[0] = -1.05;
        legT.fr.u[0] = 1.05;
      }
    } else if (isPurr) {
      pelRx = Math.sin(t * 14) * 0.12;
      legT.fr.u[2] = 1.10;
      legT.fl.u[2] = 0.35;
    } else if (isSpecial) {
      // ---- KAMEHAMEHA! (0..28% Cupped Charge at Hip -> 28..88% Two-Handed Forward Thrust -> Fade) ----
      const p = Math.min(1, animProgress);
      const env = thorSpecialEnvelope(p);
      const powerShake = Math.sin(t * 36) * (isSSJ3 ? 0.018 : 0.012) * env;
      rootY = (isBase ? 0.08 : isSSJ3 ? 0.28 : 0.18) * env + powerShake;

      if (p < 0.28) {
        // KA-ME-HA-ME... Cupping ki orb tightly at right hip!
        const ch = Math.min(1, p / 0.20);
        chRy = -0.58 * ch;
        pelRz = -0.10 * ch;
        hdRy = 0.48 * ch; // Eyes locked forward toward target
        legT.fl.u[2] = 0.72 * ch;
        legT.fl.u[0] = 0.56 * ch;
        legT.fl.l[2] = 0.55 * ch;
        legT.fr.u[2] = 0.45 * ch;
        legT.fr.u[0] = 0.12 * ch;
        legT.fr.l[2] = 0.65 * ch;
        legT.bl.u[2] = 0.30 * ch;
        legT.bl.l[2] = -0.35 * ch;
        legT.br.u[2] = -0.22 * ch;
        legT.br.l[2] = -0.25 * ch;
      } else {
        // ...HAAAA!! Both palms thrust straight forward unleashing the Kamehameha beam!
        const fire = Math.min(1, (p - 0.28) / 0.10) * env;
        chRy = 0.04 * fire;
        pelRz = -0.18 * fire;
        hdRz = 0.14 * fire;
        legT.fl.u[2] = 1.56 * fire;
        legT.fl.u[0] = 0.30 * fire;
        legT.fl.l[2] = 0.08;
        legT.fr.u[2] = 1.56 * fire;
        legT.fr.u[0] = -0.30 * fire;
        legT.fr.l[2] = 0.08;
        legT.bl.u[2] = 0.34 * fire;
        legT.bl.l[2] = -0.32 * fire;
        legT.br.u[2] = -0.28 * fire;
        legT.br.l[2] = -0.22 * fire;
      }
    } else if (isDance) {
      rootY = beatBounce * 0.16;
      pelRx = groove2 * 0.15 * beatEnergy;
      hdRz = -0.08 + beatBounce * 0.22;
      legT.fr.u[2] = 1.05 + beatBounce * 0.55;
      legT.fl.u[2] = 0.45 + Math.max(0, -groove) * 0.65 * beatEnergy;
      legT.bl.u[2] = groove * 0.24 * beatEnergy;
      legT.br.u[2] = -groove * 0.24 * beatEnergy;
    } else if (isLeftClick || isRightClick || isMiddleClick || isMeow) {
      const p = Math.sin(Math.min(1, animProgress) * Math.PI);
      const power = Math.max(0.72, p);
      if (isLeftClick) {
        // ---- LEFT-CLICK: MARTIAL ARTS PUNCH (Đấm)! ----
        rootY = 0.06 * power;
        chRy = 0.48 * power;
        pelRz = -0.14 * power;
        hdRy = -0.28 * power;
        // Right fist punches straight forward!
        legT.fr.u[2] = 1.64 * power;
        legT.fr.u[0] = 0.22;
        legT.fr.l[2] = 0.06;
        // Left arm pulled back in tight martial arts guard
        legT.fl.u[2] = -0.42 * power;
        legT.fl.u[0] = -0.35;
        legT.fl.l[2] = 0.85 * power;
        // Fighting stance legs
        legT.bl.u[2] = 0.28 * power;
        legT.br.u[2] = -0.26 * power;
      } else if (isRightClick) {
        // ---- RIGHT-CLICK: HIGH MARTIAL ARTS KICK (Đá)! ----
        rootY = 0.14 * power;
        pelRz = 0.28 * power; // Lean back to counterbalance high kick
        chRy = -0.32 * power;
        hdRz = -0.16 * power;
        // Right leg whips high & straight forward!
        legT.br.u[2] = 1.72 * power;
        legT.br.u[0] = 0.16 * power;
        legT.br.l[2] = 0.08;
        // Left leg planted/tucked
        legT.bl.u[2] = -0.26 * power;
        legT.bl.l[2] = -0.22 * power;
        // Both arms in tight martial arts guard
        legT.fl.u[2] = 0.72 * power;
        legT.fl.l[2] = 0.65 * power;
        legT.fr.u[2] = -0.28 * power;
        legT.fr.l[2] = 0.55 * power;
      } else {
        // Middle-click / Meow: Jumping martial arts uppercut!
        rootY = p * 0.36;
        chRy = 0.30 * power;
        legT.fr.u[2] = 2.35 * power;
        legT.fl.u[2] = -0.35 * power;
        legT.bl.u[2] = 0.35 * power;
        legT.br.u[2] = -0.20 * power;
      }
    } else if (isScroll) {
      const p = Math.sin(Math.min(1, animProgress) * Math.PI * 2);
      rootY = Math.abs(p) * 0.28;
      pelRx = p * 0.16;
    } else {
      // Idle: Martial arts ready bounce
      pelY = pelvisY + breathe * 0.014;
      hdRy = Math.sin(t * 1.1) * 0.12;
      legT.fr.u[2] = 0.26 + breathe * 0.03;
      legT.fl.u[2] = 0.18 - breathe * 0.03;
      legT.fr.l[2] = 0.32;
      legT.fl.l[2] = 0.28;
    }
  } else if (species === 'thor') {
    // ---- CHIBI THOR ANIMATIONS (Slow Walk, Fast Mjolnir Flight, Left-Click: Mjolnir Throw, Right-Click: Stormbreaker Throw!) ----
    legT.fl.u[0] = -0.34;
    legT.fr.u[0] = 0.34;
    legT.fl.l[2] = 0.20;
    legT.fr.l[2] = 0.20;

    // Hide handheld Mjolnir only while throwing Mjolnir (left-click)
    if (bones.mjolnir) bones.mjolnir.visible = !isLeftClick;

    if (isMoving) {
      if (isRun) {
        // ICONIC THOR MJOLNIR FLIGHT! Right fist + Mjolnir punched forward, body soaring, red cape billowing cleanly back!
        const hover = Math.sin(t * 8.5);
        rootY = 0.54 + hover * 0.08;
        pelRz = -0.78 + hover * 0.04;
        hdRz = 0.64;
        // Right arm punched straight ahead holding Mjolnir!
        legT.fr.u[2] = 2.25;
        legT.fr.u[0] = 0.16;
        legT.fr.l[2] = 0.08;
        // Left arm swept heroically back for balance
        legT.fl.u[2] = -0.45;
        legT.fl.u[0] = -0.45;
        // Streamlined flying legs
        legT.bl.u[2] = -0.18;
        legT.bl.l[2] = -0.12;
        legT.br.u[2] = -0.05;
        legT.br.l[2] = -0.10;
      } else {
        // Confident Asgardian walk holding Mjolnir
        const step = Math.sin(phase);
        rootY = Math.abs(step) * 0.065;
        pelRx = step * 0.045;
        legT.bl.u[2] = step * 0.50;
        legT.br.u[2] = -step * 0.50;
        legT.fl.u[2] = -step * 0.40;
        legT.fr.u[2] = 0.18 + step * 0.32;
      }
    } else if (isSit) {
      pelY = pelvisY - 0.16;
      legT.bl.u[2] = 1.15;
      legT.br.u[2] = 1.15;
      legT.fl.u[2] = 0.25;
      legT.fr.u[2] = 0.32;
    } else if (isLieDown) {
      pelY = 0.38;
      pelRz = 0.95;
      hdRz = -0.22;
      legT.fl.u[0] = -0.55;
      legT.fr.u[0] = 0.55;
    } else if (isSleep) {
      pelY = 0.42 + breathe * 0.012;
      pelRz = 1.38;
      hdRz = -0.18;
      legT.fl.u[0] = -0.45;
      legT.fr.u[0] = 0.45;
    } else if (isWakeUp) {
      pelY = THREE.MathUtils.lerp(0.42, pelvisY, animProgress);
      pelRz = (1 - animProgress) * 1.15;
    } else if (isDizzy) {
      if (animProgress < 0.35) {
        const p = animProgress / 0.35;
        rootY = Math.sin(p * Math.PI) * 0.46;
        rootRy = yaw + p * Math.PI * 2;
        pelY = THREE.MathUtils.lerp(pelvisY, 0.44, p);
        pelRz = p * 1.44;
      } else {
        rootY = 0;
        pelY = 0.44;
        pelRz = 1.46;
        hdRz = -0.12;
        const kick = Math.sin(t * 20) * 0.48;
        legT.bl.u[2] = 0.40 + kick;
        legT.br.u[2] = 0.40 - kick;
        legT.fl.u[0] = -1.05;
        legT.fr.u[0] = 1.05;
      }
    } else if (isPurr) {
      pelRx = Math.sin(t * 14) * 0.12;
      legT.fr.u[2] = 1.05;
    } else if (isSpecial) {
      // ---- AWAKENING RUNE (double-click special): levitates, Mjolnir raised to the sky, arms flung open ----
      const p = Math.min(1, animProgress);
      const rise = p < 0.18 ? p / 0.18 : p > 0.86 ? Math.max(0, (1 - p) / 0.14) : 1;
      const hum = Math.sin(t * 22) * 0.012 * rise;
      rootY = 0.34 * rise + hum;
      pelRx = Math.sin(t * 3.2) * 0.04 * rise;
      hdRz = 0.24 * rise;
      legT.fr.u[2] = 0.3 + 2.6 * rise; // Mjolnir thrust overhead to call the lightning
      legT.fr.u[0] = 0.18;
      legT.fr.l[2] = 0.05;
      legT.fl.u[0] = -0.35 - 0.9 * rise; // left arm flung wide, palm crackling
      legT.fl.u[2] = 0.35 * rise;
      legT.bl.u[2] = 0.18 * rise;
      legT.bl.l[2] = -0.38 * rise;
      legT.br.u[2] = 0.08 * rise;
      legT.br.l[2] = -0.30 * rise;
    } else if (isDance) {
      // THOR ROCK-AND-ROLL GROOVE: headbanging + pumping Mjolnir to the music beat!
      rootY = beatBounce * 0.16;
      pelRx = groove2 * 0.16 * beatEnergy;
      hdRz = -0.10 + beatBounce * 0.24;
      hdRx = groove2 * 0.18 * beatEnergy;
      legT.fr.u[2] = 1.15 + beatBounce * 0.55;
      legT.fr.u[0] = 0.25;
      legT.fl.u[2] = 0.35 + Math.max(0, -groove) * 0.65 * beatEnergy;
      legT.fl.u[0] = -0.45;
      legT.bl.u[2] = groove * 0.22 * beatEnergy;
      legT.br.u[2] = -groove * 0.22 * beatEnergy;
    } else if (isLeftClick || isRightClick || isMiddleClick || isMeow) {
      // LEFT-CLICK: Hurls Mjolnir! RIGHT-CLICK: Hurls Stormbreaker!
      const p = Math.sin(Math.min(1, animProgress) * Math.PI);
      const power = Math.max(0.68, p);
      if (isMiddleClick) rootY = p * 0.28;
      if (isLeftClick) {
        // Powerful Mjolnir throw with right arm!
        chRy = 0.34 * power;
        pelRz = -0.08 * power;
        legT.fr.u[2] = 1.55 * power;
        legT.fr.u[0] = 0.45;
        legT.fr.l[2] = 0.10;
        legT.fl.u[2] = -0.45 * power;
        legT.fl.u[0] = -0.52;
      } else {
        // Powerful Stormbreaker throw with left arm (right-click / middle-click)!
        chRy = -0.34 * power;
        pelRz = -0.08 * power;
        legT.fl.u[2] = 1.55 * power;
        legT.fl.u[0] = -0.45;
        legT.fl.l[2] = 0.10;
        legT.fr.u[2] = -0.35 * power;
        legT.fr.u[0] = 0.52;
      }
    } else if (isScroll) {
      const p = Math.sin(Math.min(1, animProgress) * Math.PI * 2);
      rootY = Math.abs(p) * 0.28;
      pelRx = p * 0.16;
    } else {
      pelY = pelvisY + breathe * 0.012;
      hdRy = Math.sin(t * 1.1) * 0.12;
      legT.fr.u[2] = 0.20 + breathe * 0.03;
      legT.fl.u[2] = 0.08 - breathe * 0.03;
    }
  } else if (species === 'iron-man') {
    // ---- CHIBI IRON MAN ANIMATIONS (Walk slow, Supersonic Boot-Jet Flight fast, Left/Right-Hand Repulsor Blast on Click!) ----
    legT.fl.u[0] = -0.34;
    legT.fr.u[0] = 0.34;
    legT.fl.l[2] = 0.20;
    legT.fr.l[2] = 0.20;

    if (bones.jetFlames) {
      const flick = 0.85 + Math.sin(t * 42) * 0.22;
      for (const jf of bones.jetFlames) {
        jf.visible = isRun || isSpecial;
        if (isRun || isSpecial) jf.scale.set(1, flick * (isSpecial ? 0.8 : 1), 1);
      }
    }
    if (bones.backWings) {
      const openK = isSpecial ? Math.min(1, animProgress < 0.16 ? animProgress / 0.16 : animProgress > 0.88 ? Math.max(0, (1 - animProgress) / 0.12) : 1) : 0;
      for (const w of bones.backWings) {
        w.grp.visible = isSpecial;
        if (isSpecial) {
          w.grp.rotation.y = w.side * (0.15 + openK * 0.55);
          w.grp.scale.set(1, 0.4 + 0.6 * openK, 0.4 + 0.6 * openK);
        }
      }
    }

    if (isMoving) {
      if (isRun) {
        // SUPERSONIC JET FLIGHT WITH BOOT THRUSTERS!
        const hover = Math.sin(t * 9.5);
        rootY = 0.56 + hover * 0.08;
        pelRz = -0.86 + hover * 0.04;
        hdRz = 0.72;
        // Classic Iron Man swept-back stabilizer arms!
        legT.fl.u[2] = -0.58;
        legT.fl.u[0] = -0.42;
        legT.fl.l[2] = 0.10;
        legT.fr.u[2] = -0.58;
        legT.fr.u[0] = 0.42;
        legT.fr.l[2] = 0.10;
        // Straight streamlined legs with glowing jet boots firing backward!
        legT.bl.u[2] = -0.14;
        legT.bl.l[2] = -0.06;
        legT.br.u[2] = -0.08;
        legT.br.l[2] = -0.06;
      } else {
        // Confident armored walk when moving slow
        const step = Math.sin(phase);
        rootY = Math.abs(step) * 0.065;
        pelRx = step * 0.045;
        legT.bl.u[2] = step * 0.50;
        legT.br.u[2] = -step * 0.50;
        legT.fl.u[2] = -step * 0.40;
        legT.fr.u[2] = step * 0.40;
      }
    } else if (isSit) {
      pelY = pelvisY - 0.16;
      legT.bl.u[2] = 1.15;
      legT.br.u[2] = 1.15;
      legT.fl.u[2] = 0.25;
      legT.fr.u[2] = 0.25;
    } else if (isLieDown) {
      pelY = 0.38;
      pelRz = 0.95;
      hdRz = -0.22;
      legT.fl.u[0] = -0.55;
      legT.fr.u[0] = 0.55;
    } else if (isSleep) {
      pelY = 0.42 + breathe * 0.012;
      pelRz = 1.38;
      hdRz = -0.18;
      legT.fl.u[0] = -0.45;
      legT.fr.u[0] = 0.45;
    } else if (isWakeUp) {
      pelY = THREE.MathUtils.lerp(0.42, pelvisY, animProgress);
      pelRz = (1 - animProgress) * 1.15;
    } else if (isDizzy) {
      if (animProgress < 0.35) {
        const p = animProgress / 0.35;
        rootY = Math.sin(p * Math.PI) * 0.46;
        rootRy = yaw + p * Math.PI * 2;
        pelY = THREE.MathUtils.lerp(pelvisY, 0.44, p);
        pelRz = p * 1.44;
      } else {
        rootY = 0;
        pelY = 0.44;
        pelRz = 1.46;
        hdRz = -0.12;
        const kick = Math.sin(t * 20) * 0.48;
        legT.bl.u[2] = 0.40 + kick;
        legT.br.u[2] = 0.40 - kick;
        legT.fl.u[0] = -1.05;
        legT.fr.u[0] = 1.05;
      }
    } else if (isPurr) {
      pelRx = Math.sin(t * 14) * 0.12;
      legT.fr.u[2] = 1.0;
    } else if (isSpecial) {
      // ---- IRON MAN UNIBEAM OVERDRIVE: Back nano-wings open wide, hovers, chest reactor fires mega energy blast! ----
      const p = Math.min(1, animProgress);
      const env = thorSpecialEnvelope(p);
      const recoil = p > 0.22 && p < 0.84 ? Math.sin(t * 36) * 0.04 : 0;
      rootY = 0.34 * env;
      pelRz = 0.18 * env + recoil;
      hdRz = -0.10 * env;
      legT.fl.u[0] = -0.34 - 1.05 * env;
      legT.fl.u[2] = -0.30 * env;
      legT.fr.u[0] = 0.34 + 1.05 * env;
      legT.fr.u[2] = -0.30 * env;
      legT.bl.u[2] = 0.18 * env;
      legT.br.u[2] = -0.14 * env;
    } else if (isDance) {
      // IRON MAN HOVER-GROOVE: bobbing slightly off the floor vibing with repulsor palms!
      rootY = 0.10 + beatBounce * 0.18;
      pelRx = groove2 * 0.16 * beatEnergy;
      hdRx = groove2 * 0.20 * beatEnergy;
      hdRz = beatBounce * 0.16;
      legT.fl.u[2] = 0.75 + Math.max(0, groove) * 0.75 * beatEnergy;
      legT.fr.u[2] = 0.75 + Math.max(0, -groove) * 0.75 * beatEnergy;
      legT.fl.u[0] = -0.45;
      legT.fr.u[0] = 0.45;
      legT.bl.u[2] = groove * 0.20 * beatEnergy;
      legT.br.u[2] = -groove * 0.20 * beatEnergy;
    } else if (isLeftClick || isRightClick || isMiddleClick || isMeow) {
      // CLICK LEFT -> LEFT HAND REPULSOR BLAST! CLICK RIGHT -> RIGHT HAND REPULSOR BLAST!
      const p = Math.sin(Math.min(1, animProgress) * Math.PI);
      const blast = Math.max(0.68, p);
      if (isMiddleClick) {
        // Dual-hand hover repulsor blast!
        rootY = p * 0.30;
        pelRz = 0.10 * blast;
        legT.fl.u[2] = 1.48 * blast;
        legT.fl.u[0] = -0.28;
        legT.fl.l[2] = 0.08;
        legT.fr.u[2] = 1.48 * blast;
        legT.fr.u[0] = 0.28;
        legT.fr.l[2] = 0.08;
      } else if (isLeftClick) {
        // Left-hand repulsor blast!
        chRy = -0.26 * blast;
        pelRz = 0.08 * blast;
        legT.fl.u[2] = 1.52 * blast;
        legT.fl.u[0] = -0.26;
        legT.fl.l[2] = 0.06;
        legT.fr.u[2] = -0.35 * blast;
        legT.fr.u[0] = 0.52;
      } else {
        // Right-hand repulsor blast!
        chRy = 0.26 * blast;
        pelRz = 0.08 * blast;
        legT.fr.u[2] = 1.52 * blast;
        legT.fr.u[0] = 0.26;
        legT.fr.l[2] = 0.06;
        legT.fl.u[2] = -0.35 * blast;
        legT.fl.u[0] = -0.52;
      }
    } else if (isScroll) {
      const p = Math.sin(Math.min(1, animProgress) * Math.PI * 2);
      rootY = Math.abs(p) * 0.28;
      pelRx = p * 0.16;
    } else {
      pelY = pelvisY + breathe * 0.012;
      hdRy = Math.sin(t * 1.1) * 0.12;
      legT.fl.u[2] = 0.18 + breathe * 0.03;
      legT.fr.u[2] = 0.18 - breathe * 0.03;
    }
  } else if (species === 'captain-america') {
    // ---- CHIBI CAPTAIN AMERICA ANIMATIONS (Walk slow, Heavy Motorcycle fast, Left/Right-Hand Shield Throw on Click!) ----
    legT.fl.u[0] = -0.36;
    legT.fr.u[0] = 0.36;
    legT.fl.l[2] = 0.22;
    legT.fr.l[2] = 0.22;

    const isThrowing = isLeftClick || isRightClick || isMiddleClick || isMeow;
    if (bones.moto) bones.moto.visible = isRun;
    if (bones.backShield) bones.backShield.visible = isRun;
    if (bones.armShield) bones.armShield.visible = !isRun && !isThrowing;
    if (bones.capMjolnir) bones.capMjolnir.visible = isSpecial;

    if (isMoving) {
      if (isRun) {
        // RIDING HEAVY CRUISER MOTORCYCLE!
        const rev = Math.sin(t * 28) * 0.012;
        pelY = 0.62 + rev;
        pelRz = -0.22;
        hdRz = 0.20;
        // Both red-gloved hands reach forward to grip the wide chrome handlebars
        legT.fl.u[2] = 1.12;
        legT.fl.u[0] = -0.18;
        legT.fl.l[2] = 0.22;
        legT.fr.u[2] = 1.12;
        legT.fr.u[0] = 0.18;
        legT.fr.l[2] = 0.22;
        // Straddling the cruiser bike saddle with knees bent onto footpegs
        legT.bl.u[2] = 0.92;
        legT.bl.u[0] = -0.34;
        legT.bl.l[2] = -0.95;
        legT.br.u[2] = 0.92;
        legT.br.u[0] = 0.34;
        legT.br.l[2] = -0.95;
        if (bones.frontWheel) bones.frontWheel.rotation.z = -t * 18;
        if (bones.rearWheel) bones.rearWheel.rotation.z = -t * 18;
      } else {
        // Slow brisk hero walk holding shield on left forearm
        const step = Math.sin(phase);
        rootY = Math.abs(step) * 0.07;
        pelRx = step * 0.05;
        legT.bl.u[2] = step * 0.52;
        legT.br.u[2] = -step * 0.52;
        legT.fl.u[2] = 0.26 - step * 0.22;
        legT.fr.u[2] = step * 0.44;
      }
    } else if (isSit) {
      pelY = pelvisY - 0.16;
      legT.bl.u[2] = 1.15;
      legT.br.u[2] = 1.15;
      legT.fl.u[2] = 0.30;
      legT.fr.u[2] = 0.24;
    } else if (isLieDown) {
      pelY = 0.38;
      pelRz = 0.95;
      hdRz = -0.22;
      legT.fl.u[0] = -0.55;
      legT.fr.u[0] = 0.55;
    } else if (isSleep) {
      pelY = 0.42 + breathe * 0.012;
      pelRz = 1.38;
      hdRz = -0.18;
      legT.fl.u[0] = -0.45;
      legT.fr.u[0] = 0.45;
    } else if (isWakeUp) {
      pelY = THREE.MathUtils.lerp(0.42, pelvisY, animProgress);
      pelRz = (1 - animProgress) * 1.15;
    } else if (isDizzy) {
      if (animProgress < 0.35) {
        const p = animProgress / 0.35;
        rootY = Math.sin(p * Math.PI) * 0.46;
        rootRy = yaw + p * Math.PI * 2;
        pelY = THREE.MathUtils.lerp(pelvisY, 0.44, p);
        pelRz = p * 1.44;
      } else {
        rootY = 0;
        pelY = 0.44;
        pelRz = 1.46;
        hdRz = -0.12;
        const kick = Math.sin(t * 20) * 0.48;
        legT.bl.u[2] = 0.40 + kick;
        legT.br.u[2] = 0.40 - kick;
        legT.fl.u[0] = -1.05;
        legT.fr.u[0] = 1.05;
      }
    } else if (isPurr) {
      pelRx = Math.sin(t * 14) * 0.12;
      legT.fr.u[2] = 1.05;
    } else if (isSpecial) {
      // ---- CAPTAIN AMERICA "WORTHY!" (Endgame): Shield in left hand, raises Mjolnir high w/ lightning -> SLAMS ground! ----
      const p = Math.min(1, animProgress);
      if (p < 0.62) {
        const r = Math.min(1, p / 0.22);
        rootY = 0.28 * r + Math.sin(t * 20) * 0.015;
        pelRz = 0.12 * r;
        hdRz = 0.16 * r;
        legT.fr.u[2] = 2.75 * r;
        legT.fr.u[0] = 0.20;
        legT.fr.l[2] = 0.06;
        legT.fl.u[2] = 0.72 * r;
        legT.fl.u[0] = -0.45;
      } else {
        const slam = Math.min(1, (p - 0.62) / 0.12);
        rootY = (1 - slam) * 0.28;
        pelY = pelvisY - 0.12 * slam;
        pelRz = -0.34 * slam;
        hdRz = 0.20 * slam;
        legT.fr.u[2] = THREE.MathUtils.lerp(2.75, 0.55, slam);
        legT.fr.u[0] = 0.15;
        legT.fl.u[2] = 0.45;
        legT.fl.u[0] = -0.65;
        legT.bl.u[2] = 0.55 * slam;
        legT.br.u[2] = -0.35 * slam;
      }
    } else if (isDance) {
      // CAPTAIN AMERICA HERO GROOVE: tapping shield & right fist to the rhythm!
      rootY = beatBounce * 0.14;
      pelRx = groove2 * 0.15 * beatEnergy;
      hdRx = groove2 * 0.18 * beatEnergy;
      hdRz = beatBounce * 0.14;
      legT.fl.u[2] = 0.45 + Math.max(0, groove) * 0.50 * beatEnergy;
      legT.fr.u[2] = 0.55 + Math.max(0, -groove) * 0.75 * beatEnergy;
      legT.bl.u[2] = groove * 0.22 * beatEnergy;
      legT.br.u[2] = -groove * 0.22 * beatEnergy;
    } else if (isThrowing) {
      // CLICK LEFT -> LEFT HAND THROWS SHIELD! CLICK RIGHT -> RIGHT HAND THROWS SHIELD!
      const p = Math.sin(Math.min(1, animProgress) * Math.PI);
      const throwPower = Math.max(0.65, p);
      if (isMiddleClick) rootY = p * 0.26;
      if (isLeftClick) {
        // Left-hand discus throw!
        chRy = -0.34 * throwPower;
        pelRz = -0.08 * throwPower;
        legT.fl.u[2] = 1.48 * throwPower;
        legT.fl.u[0] = -0.52;
        legT.fl.l[2] = 0.12;
        legT.fr.u[2] = -0.45 * throwPower;
        legT.fr.u[0] = 0.55;
      } else {
        // Right-hand discus throw (right-click / middle-click / shout)!
        chRy = 0.34 * throwPower;
        pelRz = -0.08 * throwPower;
        legT.fr.u[2] = 1.48 * throwPower;
        legT.fr.u[0] = 0.52;
        legT.fr.l[2] = 0.12;
        legT.fl.u[2] = -0.45 * throwPower;
        legT.fl.u[0] = -0.55;
      }
    } else if (isScroll) {
      const p = Math.sin(Math.min(1, animProgress) * Math.PI * 2);
      rootY = Math.abs(p) * 0.28;
      pelRx = p * 0.16;
    } else {
      pelY = pelvisY + breathe * 0.012;
      hdRy = Math.sin(t * 1.1) * 0.12;
      legT.fl.u[2] = 0.26 + breathe * 0.03;
      legT.fr.u[2] = 0.08 - breathe * 0.03;
    }
  } else if (species === 'draconia') {
    // ---- CHIBI DRACONIA MALFOY ANIMATIONS (Walk slow, Broomstick Fly fast, Serious Wand Blast on Click!) ----
    legT.fl.u[0] = -0.36;
    legT.fr.u[0] = 0.36;
    legT.fl.l[2] = 0.20;
    legT.fr.l[2] = 0.25;
    if (bones.broom) bones.broom.visible = isRun;
    if (bones.wandOrb) bones.wandOrb.visible = isLeftClick || isRightClick || isMiddleClick || isMeow;

    if (isMoving) {
      if (isRun) {
        // FLYING ON NIMBUS BROOMSTICK!
        const hover = Math.sin(t * 7.5);
        rootY = 0.44 + hover * 0.10;
        pelRz = -0.26 + hover * 0.05;
        hdRz = 0.24;
        legT.fl.u[2] = 0.95;
        legT.fl.u[0] = 0.20;
        legT.fr.u[2] = 0.72;
        legT.fr.u[0] = 0.18;
        legT.bl.u[2] = 0.75;
        legT.bl.l[2] = -1.15;
        legT.br.u[2] = 0.65;
        legT.br.l[2] = -1.10;
      } else {
        const step = Math.sin(phase);
        rootY = Math.abs(step) * 0.07;
        pelRx = step * 0.05;
        legT.bl.u[2] = step * 0.50;
        legT.br.u[2] = -step * 0.50;
        legT.fl.u[2] = -step * 0.36;
        legT.fr.u[2] = step * 0.36;
      }
    } else if (isSit) {
      pelY = pelvisY - 0.16;
      legT.bl.u[2] = 1.15;
      legT.br.u[2] = 1.15;
      legT.fl.u[2] = 0.28;
      legT.fr.u[2] = 0.38;
    } else if (isLieDown) {
      pelY = 0.38;
      pelRz = 0.95;
      hdRz = -0.22;
      legT.fl.u[0] = -0.55;
      legT.fr.u[0] = 0.55;
    } else if (isSleep) {
      pelY = 0.42 + breathe * 0.012;
      pelRz = 1.38;
      hdRz = -0.18;
      legT.fl.u[0] = -0.45;
      legT.fr.u[0] = 0.45;
    } else if (isWakeUp) {
      pelY = THREE.MathUtils.lerp(0.42, pelvisY, animProgress);
      pelRz = (1 - animProgress) * 1.15;
    } else if (isDizzy) {
      if (animProgress < 0.35) {
        const p = animProgress / 0.35;
        rootY = Math.sin(p * Math.PI) * 0.46;
        rootRy = yaw + p * Math.PI * 2;
        pelY = THREE.MathUtils.lerp(pelvisY, 0.44, p);
        pelRz = p * 1.44;
      } else {
        rootY = 0;
        pelY = 0.44;
        pelRz = 1.46;
        hdRz = -0.12;
        const kick = Math.sin(t * 20) * 0.48;
        legT.bl.u[2] = 0.40 + kick;
        legT.br.u[2] = 0.40 - kick;
        legT.fl.u[0] = -1.05;
        legT.fr.u[0] = 1.05;
      }
    } else if (isPurr) {
      pelRx = Math.sin(t * 14) * 0.12;
      legT.fr.u[2] = 0.85;
    } else if (isSpecial) {
      // ---- DRACONIA MALFOY "SECTUMSEMPRA!": Serious rapid wand-slashing curse combo! ----
      const p = Math.min(1, animProgress);
      const env = thorSpecialEnvelope(p);
      const slash = Math.sin(p * Math.PI * 6);
      rootY = 0.16 * env;
      chRy = slash * 0.48 * env;
      pelRz = -0.10 * env;
      hdRz = 0.06 * env;
      legT.fr.u[2] = 1.45 * env;
      legT.fr.u[0] = 0.35 + slash * 0.72 * env;
      legT.fr.l[2] = 0.12;
      legT.fl.u[2] = -0.38 * env;
      legT.fl.u[0] = -0.62;
    } else if (isDance) {
      // DRACONIA MALFOY MAGICAL CONDUCTOR SWAY: swaying & conducting the music with her wand!
      rootY = beatBounce * 0.14;
      pelRx = groove2 * 0.16 * beatEnergy;
      hdRx = groove2 * 0.20 * beatEnergy;
      hdRz = beatBounce * 0.12;
      legT.fr.u[2] = 0.85 + Math.sin(t * 9.6) * 0.48 * beatEnergy;
      legT.fr.u[0] = 0.35 + groove2 * 0.25 * beatEnergy;
      legT.fl.u[2] = 0.35 + Math.max(0, -groove) * 0.55 * beatEnergy;
      legT.bl.u[2] = groove * 0.18 * beatEnergy;
      legT.br.u[2] = -groove * 0.18 * beatEnergy;
    } else if (isMeow || isLeftClick || isRightClick || isMiddleClick) {
      // SERIOUS FACE + THRUSTS WAND CLEANLY FORWARD AWAY FROM FACE CASTING EMERALD SPELL BLAST!
      const p = Math.sin(Math.min(1, animProgress) * Math.PI);
      const thrust = Math.max(0.65, p);
      if (isMiddleClick) rootY = p * 0.24;
      chRy = 0.16 * thrust;
      pelRz = -0.06 * thrust;
      hdRz = 0.04 * thrust;
      legT.fr.u[2] = 1.42 * thrust;
      legT.fr.u[0] = 0.42;
      legT.fr.l[2] = 0.08;
      legT.fl.u[2] = -0.35 * thrust;
      legT.fl.u[0] = -0.55;
    } else if (isScroll) {
      const p = Math.sin(Math.min(1, animProgress) * Math.PI * 2);
      rootY = Math.abs(p) * 0.28;
      pelRx = p * 0.16;
    } else {
      pelY = pelvisY + breathe * 0.012;
      hdRy = Math.sin(t * 1.1) * 0.12;
      legT.fr.u[2] = 0.28 + breathe * 0.04;
      legT.fl.u[2] = 0.08 - breathe * 0.03;
    }
  } else if (species === 'spider-man') {
    // ---- CHIBI SPIDER-MAN ANIMATIONS (Walk slow, Web-Swing fast, Raise Arm + Web-Shoot on Click!) ----
    legT.fl.u[0] = -0.40;
    legT.fr.u[0] = 0.40;
    legT.fl.l[2] = 0.25;
    legT.fr.l[2] = 0.25;

    if (isMoving) {
      if (isRun) {
        // ICONIC ACROBATIC WEB-SWINGING POSE! Leaps into the air holding a silk web-line overhead!
        const swing = Math.sin(t * 7.5);
        rootY = 0.38 + Math.abs(swing) * 0.14;
        pelRz = -0.32 + swing * 0.14; // dynamic pendulum tilt!
        pelRx = swing * 0.16;
        hdRz = 0.28;
        // Right arm reaches HIGH UP-AND-FORWARD holding the taut silk swing web!
        legT.fr.u[2] = 2.45 + swing * 0.12;
        legT.fr.u[0] = 0.18;
        legT.fr.l[2] = 0.10;
        // Left arm sweeps back heroically for mid-air balance
        legT.fl.u[2] = -0.85;
        legT.fl.u[0] = -0.65;
        // Iconic tucked Spider-Man mid-air knee + trailing back leg!
        legT.bl.u[2] = 1.15;
        legT.bl.l[2] = -1.25;
        legT.br.u[2] = -0.58;
        legT.br.l[2] = -0.45;
      } else {
        // Normal confident chibi walk when moving mouse slowly!
        const step = Math.sin(phase);
        rootY = Math.abs(step) * 0.08;
        pelRx = step * 0.06;
        legT.bl.u[2] = step * 0.56;
        legT.br.u[2] = -step * 0.56;
        legT.bl.l[2] = -Math.max(0, -step) * 0.45;
        legT.br.l[2] = -Math.max(0, step) * 0.45;
        legT.fl.u[2] = -step * 0.45;
        legT.fr.u[2] = step * 0.45;
      }
    } else if (isSit) {
      // Classic Spider-Man crouched perch pose!
      pelY = pelvisY - 0.16;
      pelRz = -0.25;
      hdRz = 0.22;
      legT.bl.u[2] = 1.25;
      legT.bl.l[2] = -1.3;
      legT.br.u[2] = 1.25;
      legT.br.l[2] = -1.3;
      legT.fl.u[2] = 0.55;
      legT.fr.u[2] = 0.55;
    } else if (isLieDown) {
      pelY = 0.38;
      pelRz = 0.95;
      hdRz = -0.22;
      legT.fl.u[0] = -0.6;
      legT.fr.u[0] = 0.6;
    } else if (isSleep) {
      pelY = 0.42 + breathe * 0.012;
      pelRz = 1.38;
      hdRz = -0.18;
      legT.fl.u[0] = -0.45;
      legT.fr.u[0] = 0.45;
      legT.fl.u[2] = 0.45;
      legT.fr.u[2] = 0.45;
    } else if (isWakeUp) {
      pelY = THREE.MathUtils.lerp(0.42, pelvisY, animProgress);
      pelRz = (1 - animProgress) * 1.15;
    } else if (isDizzy) {
      if (animProgress < 0.35) {
        const p = animProgress / 0.35;
        rootY = Math.sin(p * Math.PI) * 0.48;
        rootRy = yaw + p * Math.PI * 2;
        pelY = THREE.MathUtils.lerp(pelvisY, 0.44, p);
        pelRz = p * 1.44;
      } else {
        rootY = 0;
        pelY = 0.44;
        pelRz = 1.46;
        hdRz = -0.12;
        const kick = Math.sin(t * 20) * 0.52;
        legT.bl.u[2] = 0.42 + kick;
        legT.br.u[2] = 0.42 - kick;
        legT.fl.u[0] = -1.1;
        legT.fr.u[0] = 1.1;
      }
    } else if (isPurr) {
      pelRx = Math.sin(t * 14) * 0.14;
      legT.fl.u[2] = 0.85;
      legT.fr.u[2] = 0.85;
    } else if (isSpecial) {
      // ---- SPIDER-MAN "WEB BLOSSOM!": High-speed 360° spinning mid-air web barrage in ALL directions! ----
      const p = Math.min(1, animProgress);
      const env = thorSpecialEnvelope(p);
      rootY = 0.42 * env;
      rootRy = yaw + p * Math.PI * 8;
      pelRz = -0.16 * env;
      legT.fl.u[2] = 1.65 * env;
      legT.fl.u[0] = -0.95 * env;
      legT.fl.l[2] = 0.06;
      legT.fr.u[2] = 1.65 * env;
      legT.fr.u[0] = 0.95 * env;
      legT.fr.l[2] = 0.06;
      legT.bl.u[2] = 0.65 * env;
      legT.bl.l[2] = -1.05 * env;
      legT.br.u[2] = -0.35 * env;
      legT.br.l[2] = -0.85 * env;
    } else if (isDance) {
      // SPIDER-MAN FUNKY HIP-HOP GROOVE!
      rootY = beatBounce * 0.18;
      pelRx = groove2 * 0.20 * beatEnergy;
      hdRx = groove2 * 0.22 * beatEnergy;
      legT.fl.u[2] = 0.70 + Math.max(0, groove) * 0.90 * beatEnergy;
      legT.fr.u[2] = 0.70 + Math.max(0, -groove) * 0.90 * beatEnergy;
      legT.bl.u[2] = groove * 0.28 * beatEnergy;
      legT.br.u[2] = -groove * 0.28 * beatEnergy;
    } else if (isMeow) {
      // Double web-shooter heroic pose ("THWIP!")
      const p = Math.sin(Math.min(1, animProgress) * Math.PI);
      rootY = p * 0.22;
      legT.fl.u[2] = p * 1.95;
      legT.fr.u[2] = p * 1.95;
      legT.fl.l[2] = 0.05;
      legT.fr.l[2] = 0.05;
    } else if (isScroll) {
      // Acrobatic mid-air somersault bounce!
      const p = Math.sin(Math.min(1, animProgress) * Math.PI * 2);
      rootY = Math.abs(p) * 0.34;
      pelRz = p * 0.28;
    } else if (isLeftClick || isRightClick || isMiddleClick) {
      // ICONIC RAISE-ARM + WEB-SHOOTING POSE ON EVERY CLICK!
      const p = Math.sin(Math.min(1, animProgress) * Math.PI);
      const lift = Math.max(0.55, p); // stays raised cleanly through the web-shoot burst!
      if (isMiddleClick) {
        rootY = p * 0.32;
        pelRz = -0.14 * lift;
        legT.fl.u[2] = 1.95 * lift;
        legT.fr.u[2] = 1.95 * lift;
        legT.fl.l[2] = 0.05;
        legT.fr.l[2] = 0.05;
      } else if (isLeftClick) {
        chRy = -0.22 * lift;
        pelRz = -0.10 * lift;
        legT.fl.u[2] = 1.95 * lift;
        legT.fl.l[2] = 0.05;
        legT.fr.u[2] = -0.35 * lift;
      } else if (isRightClick) {
        chRy = 0.22 * lift;
        pelRz = -0.10 * lift;
        legT.fr.u[2] = 1.95 * lift;
        legT.fr.l[2] = 0.05;
        legT.fl.u[2] = -0.35 * lift;
      }
    } else {
      // Heroic Spider-Man chibi idle stance (matches reference photo!)
      pelY = pelvisY + breathe * 0.012;
      hdRy = Math.sin(t * 1.2) * 0.14;
      legT.fl.u[2] = 0.10 + breathe * 0.03;
      legT.fr.u[2] = 0.18 - breathe * 0.03;
    }
  } else if (species === 'dr-doom') {
    // ---- HEROIC CHIBI DR. DOOM ANIMATIONS ----
    legT.fl.u[0] = -0.35;
    legT.fr.u[0] = 0.35;
    legT.fl.l[2] = 0.45; // heroic bent gauntlets!
    legT.fr.l[2] = 0.45;

    if (isMoving) {
      if (isRun) {
        // Sinister Sorcerer Supreme dark-magic levitation flight with cape streaming back!
        const hover = Math.sin(t * 7.5);
        rootY = 0.54 + hover * 0.08;
        pelRz = -0.44 + hover * 0.04;
        hdRz = 0.32;
        legT.bl.u[2] = -0.28;
        legT.bl.l[2] = -0.20;
        legT.br.u[2] = -0.10;
        legT.br.l[2] = -0.18;
        legT.fl.u[2] = -0.32;
        legT.fl.u[0] = -0.58;
        legT.fl.l[2] = 0.25;
        legT.fr.u[2] = 0.55;
        legT.fr.u[0] = 0.48;
        legT.fr.l[2] = 0.22;
      } else {
        // Commanding armored march!
        const march = Math.sin(phase);
        rootY = Math.abs(march) * 0.08;
        pelRx = march * 0.06;
        legT.bl.u[2] = march * 0.55;
        legT.br.u[2] = -march * 0.55;
        legT.fl.u[2] = -march * 0.42;
        legT.fr.u[2] = march * 0.42;
      }
    } else if (isSit) {
      pelY = pelvisY - 0.16;
      legT.bl.u[2] = 1.15;
      legT.br.u[2] = 1.15;
      legT.fl.u[2] = 0.35;
      legT.fr.u[2] = 0.35;
    } else if (isLieDown) {
      pelY = 0.38;
      pelRz = 0.95;
      hdRz = -0.25;
      legT.fl.u[0] = -0.65;
      legT.fr.u[0] = 0.65;
    } else if (isSleep) {
      // Resting flat on his cloak ON the floor, arms crossed/relaxed!
      pelY = 0.42 + breathe * 0.012;
      pelRz = 1.38;
      hdRz = -0.18;
      legT.fl.u[0] = -0.5;
      legT.fr.u[0] = 0.5;
      legT.fl.u[2] = 0.5;
      legT.fr.u[2] = 0.5;
    } else if (isWakeUp) {
      pelY = THREE.MathUtils.lerp(0.42, pelvisY, animProgress);
      pelRz = (1 - animProgress) * 1.15;
    } else if (isDizzy) {
      if (animProgress < 0.35) {
        const p = animProgress / 0.35;
        rootY = Math.sin(p * Math.PI) * 0.46;
        rootRy = yaw + p * Math.PI * 2;
        pelY = THREE.MathUtils.lerp(pelvisY, 0.44, p);
        pelRz = p * 1.44;
      } else {
        // Knocked flat onto his cape ON the floor (y >= 0), boots kicking!
        rootY = 0;
        pelY = 0.44;
        pelRz = 1.46;
        hdRz = -0.12;
        const kick = Math.sin(t * 20) * 0.50;
        legT.bl.u[2] = 0.40 + kick;
        legT.br.u[2] = 0.40 - kick;
        legT.fl.u[0] = -1.1;
        legT.fr.u[0] = 1.1;
      }
    } else if (isPurr) {
      // Proud armored chuckle wiggle!
      pelRx = Math.sin(t * 14) * 0.12;
      legT.fl.u[2] = 0.65;
      legT.fr.u[2] = 0.65;
    } else if (isSpecial) {
      // ---- DR. DOOM "DOOM'S DECREE!": Levitates with intense emerald occult aura & layered spinning magic circles! ----
      const p = Math.min(1, animProgress);
      const env = thorSpecialEnvelope(p);
      rootY = 0.40 * env + Math.sin(t * 10) * 0.03 * env;
      pelRz = 0.08 * env;
      hdRz = -0.06 * env;
      legT.fl.u[2] = 1.75 * env;
      legT.fl.u[0] = -0.72 * env;
      legT.fl.l[2] = 0.25;
      legT.fr.u[2] = 1.75 * env;
      legT.fr.u[0] = 0.72 * env;
      legT.fr.l[2] = 0.25;
      legT.bl.u[2] = -0.18 * env;
      legT.br.u[2] = -0.10 * env;
    } else if (isDance) {
      // DR. DOOM RHYTHMIC SYMPHONY NOD & GAUNTLET GROOVE!
      rootY = beatBounce * 0.12;
      pelRx = groove2 * 0.14 * beatEnergy;
      hdRz = -0.06 + beatBounce * 0.18;
      hdRx = groove2 * 0.14 * beatEnergy;
      legT.fl.u[2] = 0.75 + Math.max(0, groove) * 0.60 * beatEnergy;
      legT.fr.u[2] = 0.75 + Math.max(0, -groove) * 0.60 * beatEnergy;
      legT.bl.u[2] = groove * 0.18 * beatEnergy;
      legT.br.u[2] = -groove * 0.18 * beatEnergy;
    } else if (isMeow) {
      // Raises both gauntlets triumphantly ("DOOM!")
      const p = Math.sin(Math.min(1, animProgress) * Math.PI);
      rootY = p * 0.18;
      legT.fl.u[2] = p * 1.85;
      legT.fr.u[2] = p * 1.85;
      legT.fl.u[0] = -0.65;
      legT.fr.u[0] = 0.65;
    } else if (isScroll) {
      const p = Math.sin(Math.min(1, animProgress) * Math.PI * 2);
      rootY = Math.abs(p) * 0.28;
      pelRx = p * 0.16;
    } else if (isLeftClick || isRightClick || isMiddleClick) {
      // Sinister Latverian dark-magic gauntlet blast pose!
      const p = Math.sin(Math.min(1, animProgress) * Math.PI);
      const blast = Math.max(0.68, p);
      if (isMiddleClick) {
        rootY = p * 0.34;
        pelRz = 0.10 * blast;
        legT.fl.u[2] = 1.52 * blast;
        legT.fl.u[0] = -0.32;
        legT.fl.l[2] = 0.10;
        legT.fr.u[2] = 1.52 * blast;
        legT.fr.u[0] = 0.32;
        legT.fr.l[2] = 0.10;
      } else if (isLeftClick) {
        chRy = -0.30 * blast;
        pelRz = 0.06 * blast;
        legT.fl.u[2] = 1.54 * blast;
        legT.fl.u[0] = -0.30;
        legT.fl.l[2] = 0.10;
        legT.fr.u[2] = -0.30 * blast;
        legT.fr.u[0] = 0.52;
      } else if (isRightClick) {
        chRy = 0.30 * blast;
        pelRz = 0.06 * blast;
        legT.fr.u[2] = 1.54 * blast;
        legT.fr.u[0] = 0.30;
        legT.fr.l[2] = 0.10;
        legT.fl.u[2] = -0.30 * blast;
        legT.fl.u[0] = -0.52;
      }
    } else {
      // Iconic commanding Chibi Dr. Doom idle pose (left fist raised like the reference photo!)
      pelY = pelvisY + breathe * 0.012;
      hdRy = Math.sin(t * 1.1) * 0.12;
      legT.fl.u[2] = 0.55 + breathe * 0.05;
      legT.fl.l[2] = 0.75;
      legT.fr.u[2] = -0.10;
    }
  } else if (species === 'chiikawa-biped') {
    // ---- ADORABLE BIPEDAL CHIIKAWA / HACHIWARE / USAGI ANIMATIONS ----
    const isUsagi = rig.variant === 'usagi';
    // Rest arms angled clearly outward-downward (~55°) right under the wide cheeks (matches all 3 reference photos!)
    legT.fl.u[0] = -1.05;
    legT.fr.u[0] = 1.05;

    if (isMoving) {
      const waddle = Math.sin(phase);
      const bounce = Math.abs(Math.sin(phase));
      rootY = bounce * (isUsagi ? (isRun ? 0.34 : 0.22) : (isRun ? 0.22 : 0.12));
      pelRx = waddle * (isRun ? 0.16 : 0.11); // Cute side-to-side waddle!
      pelRz = isRun ? -0.14 : -0.06; // Lean forward happily

      // Little feet marching!
      legT.bl.u[2] = waddle * (isRun ? 0.85 : 0.58);
      legT.br.u[2] = -waddle * (isRun ? 0.85 : 0.58);

      // Little arms swinging / raised happily when running!
      if (isRun) {
        legT.fl.u[0] = -1.15;
        legT.fr.u[0] = 1.15;
        legT.fl.u[2] = -waddle * 0.55;
        legT.fr.u[2] = waddle * 0.55;
      } else {
        legT.fl.u[2] = -waddle * 0.45;
        legT.fr.u[2] = waddle * 0.45;
      }
    } else if (isSit) {
      // Sits down plumply on floor with little feet sticking forward!
      pelY = pelvisY - 0.12;
      pelRz = 0.12;
      legT.bl.u[2] = 1.15;
      legT.br.u[2] = 1.15;
      legT.fl.u[0] = -0.35;
      legT.fr.u[0] = 0.35;
      hdRz = -0.08 + breathe * 0.03;
    } else if (isLieDown) {
      // Smoothly leans forward onto tummy ON the floor (y >= 0, never sinking under floor!)
      pelY = 0.42;
      pelRz = -1.05;
      hdRz = 0.30;
      legT.fl.u[2] = 0.65;
      legT.fr.u[2] = 0.65;
      legT.bl.u[2] = -0.45;
      legT.br.u[2] = -0.45;
    } else if (isSleep) {
      // Lying flat & cozy on tummy ON the floor (y >= 0), gentle breathing!
      pelY = 0.46 + breathe * 0.012;
      pelRz = -1.36;
      hdRz = 0.22;
      legT.fl.u[2] = 0.85;
      legT.fr.u[2] = 0.85;
      legT.bl.u[2] = -0.65;
      legT.br.u[2] = -0.65;
    } else if (isWakeUp) {
      const p = Math.sin(Math.min(1, animProgress) * Math.PI);
      pelY = THREE.MathUtils.lerp(0.46, pelvisY, animProgress);
      pelRz = -(1 - animProgress) * 1.1;
      legT.fl.u[0] = -1.05 - p * 0.8;
      legT.fr.u[0] = 1.05 + p * 0.8;
    } else if (isDizzy) {
      if (animProgress < 0.35) {
        const p = animProgress / 0.35;
        rootY = Math.sin(p * Math.PI) * 0.48;
        rootRy = yaw + p * Math.PI * 2;
        pelY = THREE.MathUtils.lerp(pelvisY, 0.48, p);
        pelRz = p * 1.42; // tips backward onto its back ON the floor!
      } else {
        // Fallen flat on its back ON the floor (y >= 0), face up, little feet kicking in the air!
        rootY = 0;
        pelY = 0.48;
        pelRz = 1.44;
        hdRz = -0.15;
        const kick = Math.sin(t * 20) * 0.55;
        legT.bl.u[2] = 0.45 + kick;
        legT.br.u[2] = 0.45 - kick;
        legT.fl.u[0] = -1.25;
        legT.fr.u[0] = 1.25;
        legT.fl.u[2] = -kick * 0.5;
        legT.fr.u[2] = kick * 0.5;
      }
    } else if (isPurr) {
      pelRx = Math.sin(t * 14) * 0.16;
      legT.fl.u[0] = -1.1;
      legT.fr.u[0] = 1.1;
    } else if (isDance) {
      // CHIIKAWA / HACHIWARE / USAGI ADORABLE HAPPY DANCE (swaying hips + waving little arms up & down!)
      rootY = beatBounce * 0.18;
      pelRx = groove2 * 0.22 * beatEnergy;
      hdRx = groove2 * 0.18 * beatEnergy;
      legT.fl.u[0] = -0.75 - Math.max(0, groove) * 1.15 * beatEnergy;
      legT.fr.u[0] = 0.75 + Math.max(0, -groove) * 1.15 * beatEnergy;
      legT.fl.u[2] = 0.35 + Math.max(0, groove) * 0.55 * beatEnergy;
      legT.fr.u[2] = 0.35 + Math.max(0, -groove) * 0.55 * beatEnergy;
      legT.bl.u[2] = groove * 0.26 * beatEnergy;
      legT.br.u[2] = -groove * 0.26 * beatEnergy;
    } else if (isMeow) {
      // Cheerful "Yaha!" / "Wa!" jump with both arms up!
      const p = Math.sin(Math.min(1, animProgress) * Math.PI);
      rootY = p * 0.25;
      hdRz = p * 0.16;
      legT.fl.u[0] = -0.45 - p * 1.4;
      legT.fr.u[0] = 0.45 + p * 1.4;
    } else if (isScroll) {
      const p = Math.sin(Math.min(1, animProgress) * Math.PI * 2);
      rootY = Math.abs(p) * 0.32;
      pelRx = p * 0.22;
    } else if (isLeftClick || isRightClick || isMiddleClick) {
      const p = Math.sin(Math.min(1, animProgress) * Math.PI);
      if (isMiddleClick) {
        rootY = p * 0.42;
        legT.fl.u[0] = -0.45 - p * 1.5;
        legT.fr.u[0] = 0.45 + p * 1.5;
      } else if (isLeftClick) {
        legT.fl.u[2] = p * 1.5;
        legT.fl.u[0] = -0.45 - p * 0.7;
      } else if (isRightClick) {
        legT.fr.u[2] = p * 1.5;
        legT.fr.u[0] = 0.45 + p * 0.7;
      }
    } else {
      // Cute alive idle breathing & subtle head sway
      pelY = pelvisY + breathe * 0.015;
      hdRx = Math.sin(t * 1.6) * 0.07;
      hdRy = Math.sin(t * 1.1) * 0.12;
      legT.fl.u[0] = -0.45 - breathe * 0.06;
      legT.fr.u[0] = 0.45 + breathe * 0.06;
    }
  } else if (isMoving) {
    if (species === 'rabbit') {
      const hop = Math.sin(phase);
      const hopUp = Math.max(0, hop);
      rootY = hopUp * 0.44;
      pelRz = Math.cos(phase) * 0.22;
      spRz = -Math.cos(phase) * 0.14;
      legT.fl.u[2] = hop * 0.58;
      legT.fr.u[2] = hop * 0.58;
      legT.bl.u[2] = -hop * 0.78;
      legT.br.u[2] = -hop * 0.78;
      legT.bl.l[2] = hopUp * 0.65;
      legT.br.l[2] = hopUp * 0.65;
    } else {
      const amp = isRun ? 0.65 : 0.44;
      rootY = Math.abs(Math.sin(phase)) * (isRun ? 0.15 : 0.065);
      const s1 = Math.sin(phase);
      const s2 = Math.sin(phase + Math.PI);
      const c1 = Math.max(0, Math.cos(phase));
      const c2 = Math.max(0, Math.cos(phase + Math.PI));

      legT.fl.u[2] = s1 * amp;
      legT.fl.l[2] = -c1 * 0.45;
      legT.br.u[2] = s1 * amp;
      legT.br.l[2] = c1 * 0.4;

      legT.fr.u[2] = s2 * amp;
      legT.fr.l[2] = -c2 * 0.45;
      legT.bl.u[2] = s2 * amp;
      legT.bl.l[2] = c2 * 0.4;

      spRz = Math.cos(phase) * (isRun ? 0.12 : 0.05);
      spRy = Math.sin(phase) * 0.07;
      hdRz = -spRz * 0.6;
    }
  } else if (isSit) {
    pelY = pelvisY - 0.13;
    pelRz = 0.38;
    spRz = -0.10;
    chRz = -0.16;
    hdRz = -0.10 + breathe * 0.03;
    hdRy = Math.sin(t * 1.1) * 0.14;
    legT.bl.u[2] = -0.85;
    legT.br.u[2] = -0.85;
    legT.bl.l[2] = 0.68;
    legT.br.l[2] = 0.68;
    legT.fl.u[2] = -0.28;
    legT.fr.u[2] = -0.28;
  } else if (isLieDown) {
    pelY = 0.38;
    pelRz = 0.02;
    spRy = 0.34;
    chRy = 0.34;
    nkRy = 0.20;
    hdRz = -0.16;
    hdRy = 0.16;
    legT.fl.u[2] = 0.80;
    legT.fr.u[2] = 0.80;
    legT.bl.u[2] = -0.85;
    legT.br.u[2] = -0.85;
  } else if (isSleep) {
    pelY = 0.34 + breathe * 0.012;
    spRy = 0.58;
    chRy = 0.56;
    nkRy = 0.34;
    hdRz = -0.24;
    hdRy = 0.22;
    legT.fl.u[2] = 1.05;
    legT.fr.u[2] = 1.0;
    legT.bl.u[2] = -1.0;
    legT.br.u[2] = -1.0;
  } else if (isWakeUp) {
    const p = Math.sin(Math.min(1, animProgress) * Math.PI);
    pelY = THREE.MathUtils.lerp(0.36, pelvisY, animProgress);
    spRz = -p * 0.22;
    chRz = p * 0.16;
    hdRz = p * 0.18;
    legT.fl.u[2] = p * 0.5;
    legT.fr.u[2] = p * 0.5;
  } else if (isDizzy) {
    if (animProgress < 0.35) {
      const p = animProgress / 0.35;
      rootY = Math.sin(p * Math.PI) * 0.45;
      rootRy = yaw + p * Math.PI * 2;
      pelRx = p * Math.PI * 0.88; // barrel-roll onto back ON the floor!
    } else {
      // Rolled belly-up ON the floor (universal floor clamp keeps back/head strictly at y >= 0!)
      rootY = 0;
      pelY = 0.44;
      pelRx = Math.PI * 0.88;
      hdRz = -0.16;
      hdRx = -0.20;
      const kick = Math.sin(t * 20) * 0.45;
      legT.fl.u[2] = 0.48 + kick;
      legT.fr.u[2] = 0.48 - kick;
      legT.bl.u[2] = -0.40 - kick;
      legT.br.u[2] = -0.40 + kick;
    }
  } else if (isPurr) {
    spRy = Math.sin(t * 14) * 0.16;
    hdRx = Math.sin(t * 14) * 0.20;
    hdRz = 0.10;
  } else if (isDance) {
    // QUADRUPED PETS (CATS, SHIBA, RED PANDA, RABBIT) HAPPY MUSIC VIBE:
    // Adorable side-to-side head bob + rhythmic bounce + alternating front paw taps!
    rootY = beatBounce * 0.16;
    pelRx = groove2 * 0.14 * beatEnergy;
    spRy = groove2 * 0.16 * beatEnergy;
    hdRx = groove2 * 0.28 * beatEnergy;
    hdRz = 0.08 + beatBounce * 0.16;
    legT.fl.u[2] = Math.max(0, groove) * 0.65 * beatEnergy;
    legT.fr.u[2] = Math.max(0, -groove) * 0.65 * beatEnergy;
    legT.fl.l[2] = -Math.max(0, groove) * 0.35 * beatEnergy;
    legT.fr.l[2] = -Math.max(0, -groove) * 0.35 * beatEnergy;
  } else if (isMeow) {
    const p = Math.sin(Math.min(1, animProgress) * Math.PI);
    nkRz = p * 0.22;
    hdRz = p * 0.20;
  } else if (isScroll) {
    const p = Math.sin(Math.min(1, animProgress) * Math.PI * 2);
    rootY = Math.abs(p) * 0.32;
    rootRz = p * 0.22;
  } else if (isLeftClick || isRightClick || isMiddleClick) {
    const p = Math.sin(Math.min(1, animProgress) * Math.PI);
    if (isMiddleClick) {
      rootY = p * 0.46;
      pelRz = p * 0.22;
      legT.fl.u[2] = p * 1.35;
      legT.fr.u[2] = p * 1.35;
      legT.fl.l[2] = -p * 0.35;
      legT.fr.l[2] = -p * 0.35;
    } else if (isLeftClick) {
      chRy = -p * 0.20;
      legT.fl.u[2] = p * 1.45;
      legT.fl.l[2] = -p * 0.3;
    } else if (isRightClick) {
      chRy = p * 0.20;
      legT.fr.u[2] = p * 1.45;
      legT.fr.l[2] = -p * 0.3;
    }
  } else {
    pelY = pelvisY + breathe * 0.014;
    hdRz = breathe * 0.035;
    hdRy = Math.sin(t * 1.3) * 0.14;
  }

  if (isDanceSad) {
    // UNIVERSAL MELANCHOLIC BALLAD SWAY (Sad/slow music: drooping head, gentle sighs, slow sway!)
    rootY = 0;
    pelY = pelvisY - 0.05 + Math.sin(t * 2.2) * 0.015;
    pelRx = groove2 * 0.11;
    pelRz = -0.10;
    hdRz = -0.24 + Math.sin(t * 2.2) * 0.05;
    hdRx = groove2 * 0.14;
    if (species === 'chiikawa-biped' || species === 'dr-doom' || species === 'spider-man' || species === 'draconia' || species === 'captain-america' || species === 'iron-man' || species === 'thor' || species === 'goku') {
      legT.fl.u[2] = -0.12 + groove2 * 0.08;
      legT.fr.u[2] = -0.12 - groove2 * 0.08;
      legT.fl.u[0] = -0.25;
      legT.fr.u[0] = 0.25;
      legT.bl.u[2] = 0.08;
      legT.br.u[2] = 0.08;
    } else {
      legT.fl.u[2] = 0.05;
      legT.fr.u[2] = 0.05;
    }
  } else if (isDanceRock) {
    // UNIVERSAL ROCK / MÚA LỬA OVERDRIVE (Wild headbanging + high jumps + pumping arms!)
    rootY = beatBounce * 0.20;
    pelRx = groove2 * 0.22 * beatEnergy;
    hdRz = -0.18 + beatBounce * 0.36;
    hdRx = groove * 0.24 * beatEnergy;
    if (species === 'chiikawa-biped' || species === 'dr-doom' || species === 'spider-man' || species === 'draconia' || species === 'captain-america' || species === 'iron-man' || species === 'thor' || species === 'goku') {
      legT.fl.u[2] = 1.15 + Math.max(0, groove) * 0.85 * beatEnergy;
      legT.fr.u[2] = 1.15 + Math.max(0, -groove) * 0.85 * beatEnergy;
      legT.fl.u[0] = -0.55;
      legT.fr.u[0] = 0.55;
      legT.bl.u[2] = groove * 0.42 * beatEnergy;
      legT.br.u[2] = -groove * 0.42 * beatEnergy;
    } else {
      spRy = groove * 0.24 * beatEnergy;
      legT.fl.u[2] = Math.max(0, groove) * 0.95 * beatEnergy;
      legT.fr.u[2] = Math.max(0, -groove) * 0.95 * beatEnergy;
    }
  } else if (isMovie) {
    // ---- UNIVERSAL MOVIE MODE: Sitting in Red Velvet Cinema Chair & Munching Popcorn! ----
    // 2.2-second eating cycle: 0..0.24 scoop -> 0.24..0.54 lift kernel to mouth -> 0.54..0.86 happy munch -> 0.86..1.0 relax
    const mCycle = (t * 0.48) % 1;
    const isBip =
      species === 'chiikawa-biped' ||
      species === 'dr-doom' ||
      species === 'spider-man' ||
      species === 'draconia' ||
      species === 'captain-america' ||
      species === 'iron-man' ||
      species === 'thor' ||
      species === 'goku';

    let reachK = 0; // 0 = rest/scoop, 1 = lifted right to mouth!
    if (mCycle < 0.24) {
      reachK = 0;
    } else if (mCycle < 0.48) {
      const k = (mCycle - 0.24) / 0.24;
      reachK = Math.sin(k * Math.PI * 0.5);
    } else if (mCycle < 0.58) {
      reachK = 1.0;
    } else if (mCycle < 0.78) {
      const k = (mCycle - 0.58) / 0.20;
      reachK = Math.cos(k * Math.PI * 0.5);
    } else {
      reachK = 0;
    }
    const isMunch = mCycle >= 0.54 && mCycle < 0.88;
    const munchBob = isMunch ? Math.sin((mCycle - 0.54) * Math.PI * 18) * 0.065 : 0;

    if (isBip) {
      rootY = 0;
      pelY = 0.46 + breathe * 0.008;
      pelRz = 0.10; // Cozy relaxed lean back into velvet cushion
      pelRx = Math.sin(t * 1.1) * 0.025;
      // Head slightly tilted up watching the big screen + cute rhythmic munch bobs!
      hdRz = 0.08 + munchBob + Math.sin(t * 0.9) * 0.03;
      hdRy = Math.sin(t * 0.7) * 0.10;

      // Seated legs dangling comfortably over the front of the cinema cushion!
      legT.bl.u[2] = 1.32;
      legT.br.u[2] = 1.32;
      legT.bl.l[2] = -1.12;
      legT.br.l[2] = -1.12;
      legT.bl.u[0] = -0.10;
      legT.br.u[0] = 0.10;

      // Left arm hugging the striped popcorn bucket snugly on the lap
      legT.fl.u[2] = 0.78;
      legT.fl.u[0] = 0.26;
      legT.fl.l[2] = 0.72;

      // Right arm scoops popcorn from bucket -> lifts cleanly up to mouth!
      const scoopDip = mCycle < 0.24 ? Math.sin((mCycle / 0.24) * Math.PI) * 0.22 : 0;
      legT.fr.u[2] = 0.76 - scoopDip + reachK * 0.96;
      legT.fr.u[0] = -0.34 - reachK * 0.28;
      legT.fr.l[2] = 0.62 + reachK * 0.72;
    } else {
      // Quadruped pets sit upright adorably on the red velvet cinema seat!
      rootY = 0;
      pelY = 0.44 + breathe * 0.008;
      pelRz = 0.64;
      spRz = 0.16;
      hdRz = -0.62 + munchBob;
      hdRy = Math.sin(t * 0.8) * 0.12;
      legT.bl.u[2] = 0.95;
      legT.br.u[2] = 0.95;
      legT.bl.l[2] = -0.85;
      legT.br.l[2] = -0.85;
      // Front-left paw resting beside popcorn tub
      legT.fl.u[2] = 0.35;
      legT.fl.l[2] = 0.30;
      // Front-right paw lifting popcorn up to mouth!
      legT.fr.u[2] = 0.35 + reachK * 0.95;
      legT.fr.u[0] = -0.20 - reachK * 0.22;
      legT.fr.l[2] = 0.35 + reachK * 0.65;
    }
  }

  root.position.y = damp(root.position.y, rootY, 14, dt);
  root.rotation.x = damp(root.rotation.x, rootRx, 12, dt);
  root.rotation.y = rootRy;
  root.rotation.z = damp(root.rotation.z, rootRz, 12, dt);

  bones.pelvis.position.y = damp(bones.pelvis.position.y, pelY, blend, dt);
  dampRot(bones.pelvis, pelRx, pelRy, pelRz, blend, dt);
  dampRot(bones.spine1, spRx, spRy, spRz, blend, dt);
  dampRot(bones.chest, chRx, chRy, chRz, blend, dt);
  dampRot(bones.neck, nkRx, nkRy, nkRz, blend, dt);
  dampRot(bones.head, hdRx, hdRy, hdRz, blend, dt);

  for (const k of ['fl', 'fr', 'bl', 'br']) {
    dampRot(bones[k].upper, legT[k].u[0], legT[k].u[1], legT[k].u[2], blend, dt);
    dampRot(bones[k].lower, legT[k].l[0], legT[k].l[1], legT[k].l[2], blend, dt);
  }

  const movieCycle = (t * 0.48) % 1;
  const movieHappyMunch = isMovie && movieCycle >= 0.56 && movieCycle < 0.84;
  const closedEyes = isSleep || isPurr || (isDance && !isDanceRock) || blink || isDizzy || movieHappyMunch || (isLieDown && Math.sin(t * 3) > 0);
  if (bones.beanMat && bones.textures) {
    let expr = 'normal';
    if (isDizzy) expr = 'dizzy';
    else if (isDanceSad) expr = 'sleep';
    else if (isDanceRock && bones.textures.click) expr = 'click';
    else if (isSpecial && bones.textures.click) expr = 'click';
    else if (movieHappyMunch && bones.textures.purr) expr = 'purr';
    else if (isPurr || isDance) expr = 'purr';
    else if (isMeow) expr = 'meow';
    else if ((isLeftClick || isRightClick || isMiddleClick) && bones.textures.click) expr = 'click';
    else if (isRun && bones.textures.run) expr = 'run';
    else if (isSleep || blink || (isLieDown && Math.sin(t * 3) > 0)) expr = 'sleep';
    if (bones.currentExpr !== expr) {
      bones.beanMat.map = bones.textures[expr];
      bones.beanMat.needsUpdate = true;
      bones.currentExpr = expr;
    }
  } else {
    bones.eyesOpenGroup.visible = !closedEyes;
    bones.eyesClosedGroup.visible = closedEyes;
    bones.blushGroup.visible = isPurr || movieHappyMunch;
    if (species !== 'dog') {
      bones.jaw.visible = isMeow || movieHappyMunch;
      if (isMeow) bones.jaw.rotation.z = -Math.sin(Math.min(1, animProgress) * Math.PI) * 0.4;
      else if (movieHappyMunch) bones.jaw.rotation.z = -Math.abs(Math.sin(t * 16)) * 0.28;
    }
  }

  const twitch = !isSleep && !isLieDown && !isDizzy && Math.sin(t * 5.7) > 0.96 ? 0.28 : 0;
  const rightBunnyFlop = species === 'rabbit' ? 0.24 : 0;
  const usagiBounce = rig.variant === 'usagi' && isMoving ? Math.sin(phase) * 0.16 : 0;
  // When dizzy/upside-down on floor, fold long rabbit ears back along the floor so they never poke through the ground!
  const earFoldZ = isDizzy && species === 'rabbit' ? -1.35 : isSleep ? -0.25 : 0;
  dampRot(bones.leftEar, -0.08 - twitch, 0, earFoldZ + usagiBounce, 10, dt);
  dampRot(bones.rightEar, 0.08 + twitch * 0.5, 0, (isDizzy && species === 'rabbit' ? -1.35 : (isSleep ? -0.25 : -rightBunnyFlop)) - usagiBounce, 10, dt);

  if (species === 'draconia') {
    // Long blonde hair streaming smoothly back in the wind (dramatic when riding broomstick!)
    for (let i = 0; i < bones.tail.length; i++) {
      const seg = bones.tail[i];
      const wind = isMovie ? 0.36 : isRun ? 0.48 : isMoving ? 0.22 : 0.05;
      const wave = Math.sin(t * (isRun ? 13 : isMoving ? 8 : 2.4) - i * 0.7) * (isRun ? 0.14 : 0.05);
      const tz = isSleep || isDizzy ? -0.05 : -(wind + wave);
      dampRot(seg, 0, wave * 0.45, tz, blend, dt);
    }
  } else if (species === 'dr-doom' || species === 'thor' || species === 'goku') {
    // Flowing cape / SSJ3 golden mane billowing cleanly BEHIND back (draped over chair backrest in movie mode!)
    for (let i = 0; i < bones.tail.length; i++) {
      const seg = bones.tail[i];
      const billow = isMovie ? 0.38 : isSpecial ? 0.52 : isRun ? (species === 'goku' ? 0.32 : species === 'thor' ? 0.28 : 0.42) : isMoving ? 0.20 : 0.08;
      const wave = Math.sin(t * (isSpecial ? 18 : isRun ? 15 : isMoving ? 9 : 2.8) - i * 0.75) * (isMovie ? 0.025 : isSpecial ? 0.14 : isRun ? 0.12 : isMoving ? 0.08 : 0.035);
      const tz = isSleep || isDizzy ? -0.08 : -Math.max(0.05, billow + wave);
      dampRot(seg, 0, wave * 0.42, tz, blend, dt);
    }
  } else if (species !== 'rabbit' && !(species === 'chiikawa-biped' && rig.variant !== 'hachiware')) {
    for (let i = 0; i < bones.tail.length; i++) {
      const seg = bones.tail[i];
      let tz, ty;
      if (isMovie) {
        // Curl pet tail neatly to the side of the cinema seat cushion instead of poking through the backrest!
        ty = 0.72 + Math.sin(t * 2.4 - i * 0.4) * 0.08;
        tz = -0.18;
      } else if (isSleep || isLieDown) {
        ty = isSleep ? -0.62 : -0.35;
        tz = -0.1;
      } else if (species === 'dog') {
        tz = i === 0 ? -1.05 : -0.78;
        ty = Math.sin(t * (isMoving ? 14 : 6) - i * 0.4) * 0.22;
      } else if (species === 'red-panda') {
        tz = i === 0 ? -0.15 : 0.05;
        ty = Math.sin(t * (isMoving ? 8 : 2.6) - i * 0.6) * 0.18;
      } else {
        const wave = Math.sin(t * (isMoving ? 10 : 3.4) - i * 0.75);
        tz = i === 0 ? -0.58 + Math.cos(t * 2.5) * 0.12 : -0.22;
        ty = wave * (0.28 + i * 0.08);
      }
      dampRot(seg, 0, ty, tz, blend, dt);
    }
  }
}

export class StickerPet3DRenderer {
  constructor(bufSize = 220) {
    // Expanded frustum (2.65 vs legacy 1.72) gives +54% headroom on all 4 sides so tall spiky hair
    // (Goku Base/SSJ2/SSJ3), flying poses, and sticker outlines NEVER get sliced by the WebGL frame!
    this.frustum = 2.65;
    this.frustumRatio = this.frustum / 1.72;
    const scaledBuf = Math.round(bufSize * this.frustumRatio);
    this.bufSize = scaledBuf;
    this.lastRenderTime = performance.now();

    this.webglCanvas = document.createElement('canvas');
    this.webglCanvas.width = scaledBuf;
    this.webglCanvas.height = scaledBuf;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.webglCanvas,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    this.renderer.setSize(scaledBuf, scaledBuf, false);
    this.renderer.setClearColor(0x000000, 0);

    this.scene = new THREE.Scene();
    const hemi = new THREE.HemisphereLight(0xffffff, 0xd4cfc7, 1.45);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfffaf0, 1.1);
    key.position.set(4, 8, 6);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0xdbeafe, 0.55);
    rim.position.set(-5, 4, -4);
    this.scene.add(rim);

    const frustum = this.frustum;
    this.camera = new THREE.OrthographicCamera(-frustum, frustum, frustum, -frustum, 0.1, 30);
    this.camera.position.set(0, 3.2, 4.4);
    this.camera.lookAt(0, 0.5, 0);

    this.maskCanvas = document.createElement('canvas');
    this.maskCanvas.width = scaledBuf;
    this.maskCanvas.height = scaledBuf;
    this.maskCtx = this.maskCanvas.getContext('2d');

    this.currentKey = '';
    this.rig = null;
  }

  _ensureRig(settings) {
    const base = PET_PRESETS[settings.pet] || PET_PRESETS['orange-tabby'];
    const palette = {
      ...base,
      coat: settings.coatColor ? settings.coatColor : base.coat,
      accent: settings.accentColor ? settings.accentColor : base.accent,
    };
    const chub = Math.round((settings.chubbiness || 1.25) * 20) / 20;
    const key = `${palette.id}|${palette.coat}|${palette.accent}|${chub}`;
    if (key !== this.currentKey || !this.rig) {
      if (this.rig) this.scene.remove(this.rig.root);
      this.rig = createRiggedPet3D(palette, chub);
      this.scene.add(this.rig.root);
      this.currentKey = key;
    }
    const showBones = Boolean(settings.showBones);
    for (const bv of this.rig.boneVisuals) {
      bv.visible = showBones;
    }
  }

  render(targetCtx, x, y, settings, state, t, animProgress, yaw) {
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastRenderTime) / 1000));
    this.lastRenderTime = now;

    this._ensureRig(settings);
    // Special technique (double-click) is implemented for all 6 heroes; animals fall back to middle-click leap
    const hasSpecial =
      this.rig.species === 'thor' ||
      this.rig.species === 'iron-man' ||
      this.rig.species === 'spider-man' ||
      this.rig.species === 'dr-doom' ||
      this.rig.species === 'captain-america' ||
      this.rig.species === 'draconia' ||
      this.rig.species === 'goku';
    if (state === 'special' && !hasSpecial) state = 'middle-click';
    animateRigSmooth(this.rig, state, t, animProgress, yaw, dt);
    this.rig.root.updateMatrixWorld(true);

    // ---- UNIVERSAL 3D FLOOR-CONTACT RULE (applies to ALL 11 characters & ALL poses!) ----
    // Measure lowest world Y across torso, head, and paws; lift root so NOTHING ever sinks below y = 0!
    const tmpV = new THREE.Vector3();
    const { bones } = this.rig;
    const isBiped =
      this.rig.species === 'chiikawa-biped' ||
      this.rig.species === 'dr-doom' ||
      this.rig.species === 'spider-man' ||
      this.rig.species === 'draconia' ||
      this.rig.species === 'captain-america' ||
      this.rig.species === 'iron-man' ||
      this.rig.species === 'thor' ||
      this.rig.species === 'goku';
    const bodySamples = isBiped
      ? [
          { b: bones.pelvis, r: 0.34 },
          { b: bones.spine1, r: 0.34 },
          { b: bones.chest, r: 0.36 },
          { b: bones.head, r: 0.46 },
          { b: bones.bl.paw, r: 0.08 },
          { b: bones.br.paw, r: 0.08 },
        ]
      : [
          { b: bones.pelvis, r: 0.36 },
          { b: bones.spine1, r: 0.38 },
          { b: bones.chest, r: 0.36 },
          { b: bones.head, r: 0.40 },
          { b: bones.fl.paw, r: 0.09 },
          { b: bones.fr.paw, r: 0.09 },
          { b: bones.bl.paw, r: 0.09 },
          { b: bones.br.paw, r: 0.09 },
        ];

    let lowestY = Infinity;
    for (const s of bodySamples) {
      s.b.getWorldPosition(tmpV);
      if (tmpV.y - s.r < lowestY) lowestY = tmpV.y - s.r;
    }
    if (state !== 'movie' && lowestY < 0) {
      this.rig.root.position.y += -lowestY;
      this.rig.root.updateMatrixWorld(true);
    }

    // ---- UNIVERSAL 3D MOVIE MODE PROP: Red Velvet Cinema Armchair + Striped Popcorn Bucket + Held Kernel! ----
    if (state === 'movie') {
      if (!this.rig._movieProp) {
        this.rig._movieProp = createMovieChairProp(isBiped, this.rig.species);
        this.rig.root.add(this.rig._movieProp.group);
        if (bones.fr && bones.fr.paw) {
          bones.fr.paw.add(this.rig._movieProp.kernel);
        }
      }
      this.rig._movieProp.group.visible = true;
      const mCycle = (t * 0.48) % 1;
      // Show golden buttered popcorn kernel in right hand from scoop until it pops into mouth!
      this.rig._movieProp.kernel.visible = mCycle >= 0.14 && mCycle < 0.56;
      // Subtle happy jiggle on popcorn bucket when scooping
      const scoopBump = mCycle < 0.24 ? Math.sin((mCycle / 0.24) * Math.PI) * 0.04 : 0;
      this.rig._movieProp.bucket.rotation.z = 0.10 + scoopBump;
      this.rig.root.updateMatrixWorld(true);
    } else if (this.rig._movieProp) {
      this.rig._movieProp.group.visible = false;
      this.rig._movieProp.kernel.visible = false;
    }

    // Special technique & Super Saiyan flight emissive body glow
    const isGokuSSJ = this.rig.species === 'goku' && this.rig.variant !== 'goku';
    const isGokuSSJ3 = this.rig.variant === 'goku-ssj3';
    const isGlowSpecial =
      state === 'special' &&
      (this.rig.species === 'thor' ||
        this.rig.species === 'dr-doom' ||
        this.rig.species === 'captain-america' ||
        this.rig.species === 'iron-man' ||
        this.rig.species === 'goku');
    const isGokuRunGlow = isGokuSSJ && state === 'run';
    let glowHex = '#7dd3fc';
    let glowStrength = 0;
    if (isGlowSpecial) {
      if (this.rig.species === 'dr-doom') glowHex = '#4ade80';
      else if (isGokuSSJ) glowHex = '#fde047';
      else glowHex = '#7dd3fc';
      const mult = isGokuSSJ3 ? 0.42 : isGokuSSJ ? 0.34 : 0.30;
      glowStrength = thorSpecialEnvelope(animProgress) * (mult + Math.sin(t * 19) * 0.08);
    } else if (isGokuRunGlow) {
      glowHex = '#facc15';
      glowStrength = (isGokuSSJ3 ? 0.32 : 0.22) + Math.sin(t * 18) * 0.06;
    }
    applyRigGlow(this.rig, glowStrength, glowHex);
    this.renderer.render(this.scene, this.camera);

    const size = settings.size || 1.0;
    const drawSize = 152 * this.frustumRatio * size;
    const half = drawSize / 2;

    const projectLocal = (wx, wy, wz) => {
      tmpV.set(wx, wy, wz).project(this.camera);
      return {
        x: tmpV.x * half,
        y: -tmpV.y * half,
      };
    };

    // Compute true animated 3D footprint on the floor (y = 0) after floor-contact clamping!
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, minY = Infinity;
    const headWorld = new THREE.Vector3();
    const pelvisWorld = new THREE.Vector3();
    for (const s of bodySamples) {
      s.b.getWorldPosition(tmpV);
      if (s.b === bones.head) headWorld.copy(tmpV);
      if (s.b === bones.pelvis) pelvisWorld.copy(tmpV);
      if (tmpV.x - s.r < minX) minX = tmpV.x - s.r;
      if (tmpV.x + s.r > maxX) maxX = tmpV.x + s.r;
      if (tmpV.z - s.r < minZ) minZ = tmpV.z - s.r;
      if (tmpV.z + s.r > maxZ) maxZ = tmpV.z + s.r;
      if (tmpV.y - s.r < minY) minY = tmpV.y - s.r;
    }
    const floorCx = (minX + maxX) * 0.5;
    const floorCz = (minZ + maxZ) * 0.5;
    const floorCenter = projectLocal(floorCx, 0.0, floorCz);
    const pLeft = projectLocal(minX, 0.0, floorCz);
    const pRight = projectLocal(maxX, 0.0, floorCz);
    const pBack = projectLocal(floorCx, 0.0, minZ);
    const pFront = projectLocal(floorCx, 0.0, maxZ);

    // Shadow shrinks & softens gently when jumping in the air
    const airLift = Math.max(0, minY);
    const airScale = Math.max(0.65, 1 - airLift * 0.35);
    const shadowRx = Math.max(22 * size, Math.abs(pRight.x - pLeft.x) * 0.50 * airScale);
    const shadowRy = Math.max(9.0 * size, Math.abs(pFront.y - pBack.y) * 0.50 * airScale);

    // Project live 3D head top for dizzy stars / Zzz / speech bubble!
    const headTopOffset = state === 'dizzy' && !isBiped ? 0.72 : 0.45;
    const headPt = projectLocal(headWorld.x, headWorld.y + headTopOffset, headWorld.z);

    targetCtx.save();
    targetCtx.translate(x, y);

    // 1. Dynamic floor shadow strictly matching the character's real 3D footprint on the floor!
    if (settings.showShadow !== false) {
      targetCtx.fillStyle = `rgba(0, 0, 0, ${(0.18 * airScale).toFixed(3)})`;
      targetCtx.beginPath();
      targetCtx.ellipse(floorCenter.x, floorCenter.y, shadowRx, shadowRy, 0, 0, Math.PI * 2);
      targetCtx.fill();
    }

    // 1.4 SPECIAL TECHNIQUE BACK-LAYER AURAS & MAGIC CIRCLES (drawn BEHIND the hero!)
    if (state === 'special') {
      const bodyPt = projectLocal(pelvisWorld.x, pelvisWorld.y + 0.2, pelvisWorld.z);
      if (this.rig.species === 'thor') {
        drawThorRuneCircle(targetCtx, floorCenter.x, floorCenter.y, bodyPt.x, bodyPt.y, Math.min(1, animProgress), t, size);
      } else if (this.rig.species === 'dr-doom') {
        drawDoomSpecialAuraBack(targetCtx, floorCenter.x, floorCenter.y, bodyPt.x, bodyPt.y, Math.min(1, animProgress), t, size);
      } else if (this.rig.species === 'captain-america') {
        drawCapWorthyBack(targetCtx, floorCenter.x, floorCenter.y, bodyPt.x, bodyPt.y, Math.min(1, animProgress), t, size);
      } else if (this.rig.species === 'goku') {
        const auraStyle = this.rig.variant === 'goku' ? 'blue' : 'gold';
        const auraScale = this.rig.variant === 'goku-ssj3' ? 1.48 : this.rig.variant === 'goku-ssj2' ? 1.05 : 1.0;
        drawGokuKiAuraBack(targetCtx, floorCenter.x, floorCenter.y, bodyPt.x, bodyPt.y, auraStyle, auraScale, Math.min(1, animProgress), t, size);
      }
    }

    // 1.5 BEHIND-CHARACTER FLIGHT / EXHAUST TRAILS (Drawn BEFORE 3D sprite when moving South/East/West so trails NEVER cover the face!)
    const runBackBehind = Math.sin(yaw) <= 0.15;
    if (state === 'run') {
      const aimX = Math.cos(yaw);
      const aimY = -Math.sin(yaw);
      const dirLen = Math.hypot(aimX, aimY) || 1;
      if (this.rig.species === 'dr-doom') {
        const bodyPt = projectLocal(pelvisWorld.x, pelvisWorld.y + 0.15, pelvisWorld.z);
        drawDoomFlightMist(targetCtx, bodyPt.x, bodyPt.y, -aimX / dirLen, -aimY / dirLen, t, size);
      } else if (this.rig.species === 'goku') {
        if (this.rig.variant === 'goku' && runBackBehind && bones.nimbusTail) {
          const nt = new THREE.Vector3();
          bones.nimbusTail.getWorldPosition(nt);
          const np = projectLocal(nt.x, nt.y, nt.z);
          drawNimbusCloudTrail(targetCtx, np.x, np.y, -aimX / dirLen, -aimY / dirLen, t, size);
        } else if (this.rig.variant !== 'goku') {
          const bodyPt = projectLocal(pelvisWorld.x, pelvisWorld.y + 0.18, pelvisWorld.z);
          const ssjScale = this.rig.variant === 'goku-ssj3' ? 1.42 : 0.96;
          drawGokuKiAuraBack(targetCtx, floorCenter.x, floorCenter.y, bodyPt.x, bodyPt.y, 'gold', ssjScale, 0.5, t, size);
          if (runBackBehind) {
            drawGokuFlightTrail(targetCtx, bodyPt.x, bodyPt.y, -aimX / dirLen, -aimY / dirLen, ssjScale, t, size);
          }
        }
      } else if (runBackBehind && this.rig.species === 'iron-man') {
        for (const legBone of [bones.bl.paw, bones.br.paw]) {
          const bw = new THREE.Vector3();
          legBone.getWorldPosition(bw);
          const bp = projectLocal(bw.x, bw.y, bw.z);
          drawIronManJetTrail(targetCtx, bp.x, bp.y, -aimX / dirLen, -aimY / dirLen, t, size);
        }
      } else if (runBackBehind && this.rig.species === 'captain-america' && bones.exhaustTip) {
        const et = new THREE.Vector3();
        bones.exhaustTip.getWorldPosition(et);
        const ep = projectLocal(et.x, et.y, et.z);
        drawMotoExhaustTrail(targetCtx, ep.x, ep.y, -aimX / dirLen, -aimY / dirLen, t, size);
      } else if (runBackBehind && this.rig.species === 'draconia' && bones.broomTail) {
        const bt = new THREE.Vector3();
        bones.broomTail.getWorldPosition(bt);
        const bp = projectLocal(bt.x, bt.y, bt.z);
        drawBroomSparkleTrail(targetCtx, bp.x, bp.y, -aimX / dirLen, -aimY / dirLen, t, size);
      }
    }

    // 2. Crisp white vinyl sticker outline
    if (settings.stickerOutline !== false) {
      const ow = Math.max(2, Math.min(10, settings.outlineWidth || 5)) * size;
      const mCtx = this.maskCtx;
      mCtx.clearRect(0, 0, this.bufSize, this.bufSize);
      mCtx.globalCompositeOperation = 'source-over';
      mCtx.drawImage(this.webglCanvas, 0, 0);
      mCtx.globalCompositeOperation = 'source-in';
      mCtx.fillStyle = '#ffffff';
      mCtx.fillRect(0, 0, this.bufSize, this.bufSize);
      mCtx.globalCompositeOperation = 'source-over';

      const steps = 12;
      for (let i = 0; i < steps; i++) {
        const ang = (i / steps) * Math.PI * 2;
        targetCtx.drawImage(
          this.maskCanvas,
          -half + Math.cos(ang) * ow,
          -half + Math.sin(ang) * ow,
          drawSize,
          drawSize
        );
      }
    }

    // 3. Draw crisp 3D WebGL pet on top
    targetCtx.drawImage(this.webglCanvas, -half, -half, drawSize, drawSize);

    // 3.5 Spider-Man LIVE SILK WEB VFX (Web-Swing overhead line when running fast, Web-Shoot strand + web-splat on every click!)
    if (this.rig.species === 'spider-man') {
      const facing = Math.cos(yaw) >= 0 ? 1 : -1;
      const aimX = Math.cos(yaw);
      const aimY = -Math.sin(yaw);

      if (state === 'special') {
        const bodyPt = projectLocal(pelvisWorld.x, pelvisWorld.y + 0.22, pelvisWorld.z);
        const headTop = projectLocal(headWorld.x, headWorld.y + 0.62, headWorld.z);
        drawSpideyWebBlossom(targetCtx, bodyPt.x, bodyPt.y, headTop.x, headTop.y, Math.min(1, animProgress), t, size);
      } else if (state === 'run') {
        // Draw taut glowing silk SWING WEB from raised right hand UP-AND-FORWARD into the sky!
        const handW = new THREE.Vector3();
        bones.fr.paw.getWorldPosition(handW);
        const hPt = projectLocal(handW.x, handW.y, handW.z);
        const anchorX = hPt.x + aimX * 72 * size;
        const anchorY = hPt.y - 125 * size;
        drawSpiderWebLine(targetCtx, hPt.x, hPt.y, anchorX, anchorY, 1.0, size, false);
      } else if (state === 'left-click' || state === 'right-click' || state === 'middle-click' || state === 'volume') {
        // Fire live animated white silk WEB-SHOOT strand + web splatter burst from raised wrist(s)!
        const p = Math.min(1, animProgress);
        const shootLen = (25 + Math.sin(Math.min(1, p * 1.3) * Math.PI * 0.5) * 82) * size;
        const alpha = p > 0.75 ? (1 - p) / 0.25 : 1.0;
        const dirLen = Math.hypot(aimX, aimY) || 1;
        const dx = (aimX / dirLen) * shootLen;
        const dy = (aimY / dirLen) * shootLen - 16 * size;

        const hands = [];
        if (state === 'left-click' || state === 'middle-click' || state === 'volume') hands.push(bones.fl.paw);
        if (state === 'right-click' || state === 'middle-click' || state === 'volume') hands.push(bones.fr.paw);
        for (const hBone of hands) {
          const hw = new THREE.Vector3();
          hBone.getWorldPosition(hw);
          const hp = projectLocal(hw.x, hw.y, hw.z);
          drawSpiderWebLine(targetCtx, hp.x, hp.y, hp.x + dx, hp.y + dy, alpha, size, true);
        }
      }
    }

    // 3.6 Draconia Malfoy LIVE SLYTHERIN WAND SPELL BLAST (on click) & BROOMSTICK STARDUST TRAIL (on fast run!)
    if (this.rig.species === 'draconia') {
      const aimX = Math.cos(yaw);
      const aimY = -Math.sin(yaw);
      const dirLen = Math.hypot(aimX, aimY) || 1;

      if (state === 'special') {
        const bodyPt = projectLocal(pelvisWorld.x, pelvisWorld.y + 0.20, pelvisWorld.z);
        const headTop = projectLocal(headWorld.x, headWorld.y + 0.62, headWorld.z);
        let wandPt = bodyPt;
        if (bones.wandTip) {
          const wt = new THREE.Vector3();
          bones.wandTip.getWorldPosition(wt);
          wandPt = projectLocal(wt.x, wt.y, wt.z);
        }
        drawDraconiaSectumsempra(targetCtx, wandPt.x, wandPt.y, aimX / dirLen, aimY / dirLen, headTop.x, headTop.y, Math.min(1, animProgress), t, size);
      } else if (state === 'run' && bones.broomTail) {
        if (!runBackBehind) {
          const bt = new THREE.Vector3();
          bones.broomTail.getWorldPosition(bt);
          const bp = projectLocal(bt.x, bt.y, bt.z);
          drawBroomSparkleTrail(targetCtx, bp.x, bp.y, -aimX / dirLen, -aimY / dirLen, t, size);
        }
      } else if (
        (state === 'left-click' || state === 'right-click' || state === 'middle-click' || state === 'volume') &&
        bones.wandTip
      ) {
        const wt = new THREE.Vector3();
        bones.wandTip.getWorldPosition(wt);
        const wp = projectLocal(wt.x, wt.y, wt.z);
        const p = Math.min(1, animProgress);
        const alpha = p > 0.78 ? (1 - p) / 0.22 : 1.0;
        const beamLen = (28 + Math.sin(Math.min(1, p * 1.3) * Math.PI * 0.5) * 92) * size;
        const tx = wp.x + (aimX / dirLen) * beamLen;
        const ty = wp.y + (aimY / dirLen) * beamLen - 8 * size;
        drawMagicSpellBlast(targetCtx, wp.x, wp.y, tx, ty, alpha, t, size);
      }
    }

    // 3.7 Captain America LIVE FLYING VIBRANIUM SHIELD (Left-Click = Left Hand, Right-Click = Right Hand) & MOTORCYCLE EXHAUST (Run!)
    if (this.rig.species === 'captain-america') {
      const aimX = Math.cos(yaw);
      const aimY = -Math.sin(yaw);
      const dirLen = Math.hypot(aimX, aimY) || 1;

      if (state === 'special') {
        const bodyPt = projectLocal(pelvisWorld.x, pelvisWorld.y + 0.22, pelvisWorld.z);
        const headTop = projectLocal(headWorld.x, headWorld.y + 0.62, headWorld.z);
        let mjPt = headTop;
        if (bones.capMjolnirTip) {
          const mt = new THREE.Vector3();
          bones.capMjolnirTip.getWorldPosition(mt);
          mjPt = projectLocal(mt.x, mt.y, mt.z);
        }
        drawCapWorthyFront(targetCtx, bodyPt.x, bodyPt.y, floorCenter.x, floorCenter.y, mjPt.x, mjPt.y, headTop.x, headTop.y, Math.min(1, animProgress), t, size);
      } else if (state === 'run' && bones.exhaustTip) {
        if (!runBackBehind) {
          const et = new THREE.Vector3();
          bones.exhaustTip.getWorldPosition(et);
          const ep = projectLocal(et.x, et.y, et.z);
          drawMotoExhaustTrail(targetCtx, ep.x, ep.y, -aimX / dirLen, -aimY / dirLen, t, size);
        }
      } else if (state === 'left-click' || state === 'right-click' || state === 'middle-click' || state === 'volume') {
        const throwBone = state === 'left-click' ? bones.fl.paw : bones.fr.paw;
        const hw = new THREE.Vector3();
        throwBone.getWorldPosition(hw);
        const hp = projectLocal(hw.x, hw.y, hw.z);
        const p = Math.min(1, animProgress);
        const boomerang = Math.sin(p * Math.PI);
        const dist = (16 + boomerang * 74) * size;
        // Slight outward arc depending on left vs right hand!
        const perpX = -aimY / dirLen;
        const perpY = aimX / dirLen;
        const arcSign = state === 'left-click' ? -1 : 1;
        const arcOffset = Math.sin(p * Math.PI) * 14 * size * arcSign;
        const sx = hp.x + (aimX / dirLen) * dist + perpX * arcOffset;
        const sy = hp.y + (aimY / dirLen) * dist + perpY * arcOffset - 6 * size;
        drawCapFlyingShield(targetCtx, hp.x, hp.y, sx, sy, p, t, size);
      }
    }

    // 3.8 Iron Man LIVE REPULSOR PLASMA BLAST (Left-Click = Left Hand, Right-Click = Right Hand) & SUPERSONIC BOOT JET TRAIL (Run!)
    if (this.rig.species === 'iron-man') {
      const aimX = Math.cos(yaw);
      const aimY = -Math.sin(yaw);
      const dirLen = Math.hypot(aimX, aimY) || 1;

      if (state === 'special') {
        const headTop = projectLocal(headWorld.x, headWorld.y + 0.62, headWorld.z);
        let rPt = projectLocal(pelvisWorld.x, pelvisWorld.y + 0.26, pelvisWorld.z);
        if (bones.reactorAnchor) {
          const ra = new THREE.Vector3();
          bones.reactorAnchor.getWorldPosition(ra);
          rPt = projectLocal(ra.x, ra.y, ra.z);
        }
        drawIronManUnibeam(targetCtx, rPt.x, rPt.y, aimX / dirLen, aimY / dirLen, headTop.x, headTop.y, Math.min(1, animProgress), t, size);
      } else if (state === 'run') {
        if (!runBackBehind) {
          for (const legBone of [bones.bl.paw, bones.br.paw]) {
            const bw = new THREE.Vector3();
            legBone.getWorldPosition(bw);
            const bp = projectLocal(bw.x, bw.y, bw.z);
            drawIronManJetTrail(targetCtx, bp.x, bp.y, -aimX / dirLen, -aimY / dirLen, t, size);
          }
        }
      } else if (state === 'left-click' || state === 'right-click' || state === 'middle-click' || state === 'volume') {
        const hands = [];
        if (state === 'left-click' || state === 'middle-click') hands.push(bones.fl.paw);
        if (state === 'right-click' || state === 'middle-click' || state === 'volume') hands.push(bones.fr.paw);
        const p = Math.min(1, animProgress);
        const alpha = p > 0.78 ? (1 - p) / 0.22 : 1.0;
        const beamLen = (26 + Math.sin(Math.min(1, p * 1.35) * Math.PI * 0.5) * 86) * size;
        for (const hBone of hands) {
          const hw = new THREE.Vector3();
          hBone.getWorldPosition(hw);
          const hp = projectLocal(hw.x, hw.y, hw.z);
          const tx = hp.x + (aimX / dirLen) * beamLen;
          const ty = hp.y + (aimY / dirLen) * beamLen - 6 * size;
          drawRepulsorBlast(targetCtx, hp.x, hp.y, tx, ty, alpha, t, size);
        }
      }
    }

    // 3.9 Thor LIVE MJOLNIR (Left-Click), STORMBREAKER (Right-Click) & ASGARDIAN LIGHTNING FLIGHT TRAIL (Run!)
    if (this.rig.species === 'thor') {
      const aimX = Math.cos(yaw);
      const aimY = -Math.sin(yaw);
      const dirLen = Math.hypot(aimX, aimY) || 1;

      if (state === 'special') {
        const bodyPt = projectLocal(pelvisWorld.x, pelvisWorld.y + 0.22, pelvisWorld.z);
        const headTop = projectLocal(headWorld.x, headWorld.y + 0.62, headWorld.z);
        let hamPt = headTop;
        if (bones.mjolnirTip) {
          const mt = new THREE.Vector3();
          bones.mjolnirTip.getWorldPosition(mt);
          hamPt = projectLocal(mt.x, mt.y, mt.z);
        }
        drawThorAwakeningAura(targetCtx, bodyPt.x, bodyPt.y, hamPt.x, hamPt.y, headTop.x, headTop.y, Math.min(1, animProgress), t, size);
      } else if (state === 'run' && bones.mjolnirTip) {
        const mt = new THREE.Vector3();
        bones.mjolnirTip.getWorldPosition(mt);
        const mp = projectLocal(mt.x, mt.y, mt.z);
        drawThorFlightLightning(targetCtx, mp.x, mp.y, -aimX / dirLen, -aimY / dirLen, t, size);
      } else if (state === 'left-click' || state === 'right-click' || state === 'middle-click' || state === 'volume') {
        const isStormbreaker = state === 'right-click' || state === 'middle-click';
        const throwBone = isStormbreaker ? bones.fl.paw : bones.fr.paw;
        const hw = new THREE.Vector3();
        throwBone.getWorldPosition(hw);
        const hp = projectLocal(hw.x, hw.y, hw.z);
        const p = Math.min(1, animProgress);
        const boomerang = Math.sin(p * Math.PI);
        const dist = (16 + boomerang * 62) * size;
        const tx = hp.x + (aimX / dirLen) * dist;
        const ty = hp.y + (aimY / dirLen) * dist - 6 * size;
        drawThorWeaponThrow(targetCtx, hp.x, hp.y, tx, ty, isStormbreaker, p, t, size);
      }
    }

    // 3.10 Dr. Doom SINISTER DARK-MAGIC ELDRITCH RUNE & CURSE BLAST (on click / DOOM!) + DOOM'S DECREE (special!)
    if (this.rig.species === 'dr-doom' && state === 'special') {
      const bodyPt = projectLocal(pelvisWorld.x, pelvisWorld.y + 0.22, pelvisWorld.z);
      const headTop = projectLocal(headWorld.x, headWorld.y + 0.62, headWorld.z);
      drawDoomSpecialFront(targetCtx, bodyPt.x, bodyPt.y, headTop.x, headTop.y, Math.min(1, animProgress), t, size);
    } else if (
      this.rig.species === 'dr-doom' &&
      (state === 'left-click' || state === 'right-click' || state === 'middle-click' || state === 'volume')
    ) {
      const aimX = Math.cos(yaw);
      const aimY = -Math.sin(yaw);
      const dirLen = Math.hypot(aimX, aimY) || 1;
      const hands = [];
      if (state === 'left-click' || state === 'middle-click' || state === 'volume') hands.push(bones.fl.paw);
      if (state === 'right-click' || state === 'middle-click' || state === 'volume') hands.push(bones.fr.paw);
      const p = Math.min(1, animProgress);
      const alpha = p > 0.78 ? (1 - p) / 0.22 : 1.0;
      const beamLen = (26 + Math.sin(Math.min(1, p * 1.35) * Math.PI * 0.5) * 76) * size;
      for (const hBone of hands) {
        const hw = new THREE.Vector3();
        hBone.getWorldPosition(hw);
        const hp = projectLocal(hw.x, hw.y, hw.z);
        const tx = hp.x + (aimX / dirLen) * beamLen;
        const ty = hp.y + (aimY / dirLen) * beamLen - 6 * size;
        drawDoomEldritchBlast(targetCtx, hp.x, hp.y, tx, ty, alpha, t, size);
      }
    }

    // 3.105 Goku LIVE PUNCH / KICK IMPACT, NIMBUS / SSJ2 / SSJ3 FLIGHT LIGHTNING & KAMEHAMEHA!
    if (this.rig.species === 'goku') {
      const aimX = Math.cos(yaw);
      const aimY = -Math.sin(yaw);
      const dirLen = Math.hypot(aimX, aimY) || 1;
      const ndx = aimX / dirLen;
      const ndy = aimY / dirLen;
      const variant = this.rig.variant;
      const isBase = variant === 'goku';
      const isSSJ3 = variant === 'goku-ssj3';
      const ssjScale = isSSJ3 ? 1.48 : 1.0;

      if (state === 'special') {
        const bodyPt = projectLocal(pelvisWorld.x, pelvisWorld.y + 0.18, pelvisWorld.z);
        const headTop = projectLocal(headWorld.x, headWorld.y + 1.25, headWorld.z);
        // Compute midpoint between Goku's two cupped hands for Kamehameha origin!
        const lhw = new THREE.Vector3();
        const rhw = new THREE.Vector3();
        bones.fl.paw.getWorldPosition(lhw);
        bones.fr.paw.getWorldPosition(rhw);
        const midW = lhw.add(rhw).multiplyScalar(0.5);
        const kamePt = projectLocal(midW.x, midW.y, midW.z);
        const p = Math.min(1, animProgress);

        if (!isBase) {
          // Front crackling golden SSJ2 / SSJ3 lightning snapping around Goku!
          drawGokuLightningFront(targetCtx, bodyPt.x, bodyPt.y, ssjScale, thorSpecialEnvelope(p), t, size);
        }
        drawGokuKamehameha(targetCtx, kamePt.x, kamePt.y, ndx, ndy, headTop.x, headTop.y, variant, p, t, size);
      } else if (state === 'run') {
        if (isBase && !runBackBehind && bones.nimbusTail) {
          const nt = new THREE.Vector3();
          bones.nimbusTail.getWorldPosition(nt);
          const np = projectLocal(nt.x, nt.y, nt.z);
          drawNimbusCloudTrail(targetCtx, np.x, np.y, -ndx, -ndy, t, size);
        } else if (!isBase) {
          const bodyPt = projectLocal(pelvisWorld.x, pelvisWorld.y + 0.18, pelvisWorld.z);
          if (!runBackBehind) {
            drawGokuFlightTrail(targetCtx, bodyPt.x, bodyPt.y, -ndx, -ndy, ssjScale, t, size);
          }
          // Crackling golden Super Saiyan 2 / 3 lightning around Goku while flying!
          drawGokuLightningFront(targetCtx, bodyPt.x, bodyPt.y, ssjScale * 0.92, 0.95, t, size);
        }
      } else if (state === 'left-click') {
        // Punch impact shockwave + starburst at right fist!
        const hw = new THREE.Vector3();
        bones.fr.paw.getWorldPosition(hw);
        const hp = projectLocal(hw.x, hw.y, hw.z);
        drawGokuPunchFX(targetCtx, hp.x, hp.y, ndx, ndy, !isBase, Math.min(1, animProgress), size);
      } else if (state === 'right-click') {
        // High kick sweeping crescent slash + impact star at right boot!
        const kw = new THREE.Vector3();
        bones.br.paw.getWorldPosition(kw);
        const kp = projectLocal(kw.x, kw.y, kw.z);
        drawGokuKickFX(targetCtx, kp.x, kp.y, ndx, ndy, !isBase, Math.min(1, animProgress), size);
      }
    }

    // 3.11 ROCK / MÚA LỬA BLAZING FIRE-SPINNING ORBITAL RINGS AROUND CHARACTER!
    if (state === 'dance-rock') {
      const bodyPt = projectLocal(pelvisWorld.x, pelvisWorld.y + 0.18, pelvisWorld.z);
      drawRockFireDance(targetCtx, bodyPt.x, bodyPt.y, t, Math.max(0.4, animProgress || 0.8), size);
    }

    // 4. FX overlays anchored to the live projected 3D head position!
    const facing = Math.cos(yaw) >= 0 ? 1 : -1;
    const shoutText =
      this.rig.variant === 'goku-ssj3'
        ? 'SSJ3!!'
        : this.rig.variant === 'goku-ssj2'
        ? 'SSJ2!!'
        : this.rig.variant === 'goku'
        ? 'OSSU!'
        : this.rig.variant === 'thor'
        ? 'FOR ASGARD!'
        : this.rig.variant === 'iron-man'
        ? 'REPULSOR!'
        : this.rig.variant === 'captain-america'
        ? 'AVENGERS!'
        : this.rig.variant === 'draconia'
        ? 'STUPEFY!'
        : this.rig.variant === 'spider-man'
        ? 'THWIP!'
        : this.rig.variant === 'dr-doom'
        ? 'DOOM!'
        : this.rig.variant === 'usagi'
        ? 'YAHA!'
        : this.rig.variant === 'chiikawa'
        ? 'WA!!'
        : this.rig.variant === 'hachiware'
        ? 'NAA!'
        : 'MEOW!';
    targetCtx.save();
    targetCtx.translate(headPt.x, headPt.y);
    targetCtx.scale(size, size);
    drawStateFX(
      targetCtx,
      state,
      t,
      animProgress,
      facing,
      shoutText,
      this.rig.variant === 'dr-doom',
      this.rig.variant === 'dr-doom' ||
        this.rig.variant === 'spider-man' ||
        this.rig.variant === 'draconia' ||
        this.rig.variant === 'captain-america' ||
        this.rig.variant === 'iron-man' ||
        this.rig.variant === 'thor' ||
        this.rig.species === 'goku'
    );
    targetCtx.restore();

    targetCtx.restore();
  }
}

// ---- Rig emissive glow (used by special techniques & SSJ flight) ----
function applyRigGlow(rig, k, hex) {
  if (!rig._glowMats) {
    rig._glowMats = [];
    const seen = new Set();
    rig.root.traverse((o) => {
      const m = o.material;
      if (o.isMesh && m && !Array.isArray(m) && m.emissive && m !== rig.bones.beanMat && !seen.has(m)) {
        seen.add(m);
        rig._glowMats.push({ m, c: m.emissive.clone(), i: m.emissiveIntensity });
      }
    });
    rig._glowColor = new THREE.Color(hex);
    rig._glowK = 0;
  }
  if (k <= 0 && rig._glowK === 0) return;
  if (hex) rig._glowColor.set(hex);
  rig._glowK = Math.max(0, k);
  for (const g of rig._glowMats) {
    g.m.emissive.copy(g.c).lerp(rig._glowColor, rig._glowK);
    g.m.emissiveIntensity = g.i + (0.75 - g.i) * rig._glowK;
  }
}

// ---- GOKU VFX HELPERS (Ki Aura, Golden Lightning, Flying Nimbus, Punch/Kick, Kamehameha!) ----
function drawGoldBolt(ctx, x0, y0, x1, y1, segs, jitter, seed, size, alpha, widthScale = 1.0) {
  const dx = x1 - x0, dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const pts = [];
  for (let i = 0; i <= segs; i++) {
    const f = i / segs;
    const j = i === 0 || i === segs ? 0 : (hash01(i, seed) - 0.5) * 2 * jitter;
    pts.push([x0 + dx * f + nx * j, y0 + dy * f + ny * j]);
  }
  const stroke = (col, w) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = w * widthScale;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  };
  stroke(`rgba(245, 158, 11, ${(0.50 * alpha).toFixed(3)})`, 7.2 * size);
  stroke(`rgba(253, 224, 71, ${(0.92 * alpha).toFixed(3)})`, 3.4 * size);
  stroke(`rgba(255, 255, 255, ${alpha.toFixed(3)})`, 1.5 * size);
}

function drawGokuKiAuraBack(ctx, fx, fy, bx, by, style, intensity, p, t, size) {
  const env = p === 0.5 ? 1.0 : thorSpecialEnvelope(p);
  if (env <= 0.01) return;
  ctx.save();
  const isGold = style === 'gold';
  const sc = intensity * size;

  // 1. Soft radiant glow halo behind Goku
  const glowR = (54 + Math.sin(t * 14) * 5) * sc;
  const ag = ctx.createRadialGradient(bx, by - 6 * size, 6 * sc, bx, by - 6 * size, glowR);
  if (isGold) {
    ag.addColorStop(0, `rgba(254, 249, 195, ${(0.72 * env).toFixed(3)})`);
    ag.addColorStop(0.45, `rgba(250, 204, 21, ${(0.50 * env).toFixed(3)})`);
    ag.addColorStop(0.8, `rgba(245, 158, 11, ${(0.22 * env).toFixed(3)})`);
    ag.addColorStop(1, 'rgba(245, 158, 11, 0)');
  } else {
    ag.addColorStop(0, `rgba(224, 242, 254, ${(0.72 * env).toFixed(3)})`);
    ag.addColorStop(0.45, `rgba(56, 189, 248, ${(0.48 * env).toFixed(3)})`);
    ag.addColorStop(0.8, `rgba(2, 132, 199, ${(0.22 * env).toFixed(3)})`);
    ag.addColorStop(1, 'rgba(2, 132, 199, 0)');
  }
  ctx.fillStyle = ag;
  ctx.beginPath();
  ctx.arc(bx, by - 6 * size, glowR, 0, Math.PI * 2);
  ctx.fill();

  // 2. Blazing Dragon Ball spiky flame tongues surging upward around body!
  const numSpikes = isGold ? (intensity > 1.2 ? 15 : 11) : 10;
  for (let layer = 0; layer < 2; layer++) {
    const isInner = layer === 1;
    ctx.fillStyle = isGold
      ? isInner
        ? `rgba(254, 249, 195, ${(0.68 * env).toFixed(3)})`
        : `rgba(250, 204, 21, ${(0.52 * env).toFixed(3)})`
      : isInner
      ? `rgba(224, 242, 254, ${(0.66 * env).toFixed(3)})`
      : `rgba(56, 189, 248, ${(0.50 * env).toFixed(3)})`;

    ctx.beginPath();
    const baseRx = (isInner ? 26 : 38) * sc;
    const baseRy = (isInner ? 32 : 46) * sc;
    for (let i = 0; i <= numSpikes * 2; i++) {
      const a = (i / (numSpikes * 2)) * Math.PI * 2 - Math.PI / 2;
      const isTip = i % 2 === 0;
      const flicker = Math.sin(t * (isInner ? 22 : 16) + i * 2.1 + layer * 1.7);
      // Elongate upward flame spikes at the top
      const upBoost = Math.max(0, -Math.sin(a)) * (isInner ? 18 : 28) * sc;
      const spikeLen = isTip ? (14 + flicker * 7) * sc + upBoost : 0;
      const rx = baseRx + spikeLen * 0.72;
      const ry = baseRy + spikeLen;
      const px = bx + Math.cos(a) * rx;
      const py = by - 6 * size + Math.sin(a) * ry;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  // 3. Ground shockwave ki ring under feet
  const ringRx = (38 + Math.sin(t * 12) * 5) * sc;
  ctx.strokeStyle = isGold
    ? `rgba(253, 224, 71, ${(0.62 * env).toFixed(3)})`
    : `rgba(125, 211, 252, ${(0.62 * env).toFixed(3)})`;
  ctx.lineWidth = (isGold && intensity > 1.2 ? 4.2 : 3.0) * size;
  ctx.beginPath();
  ctx.ellipse(fx, fy, ringRx, ringRx * 0.34, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

function drawGokuLightningFront(ctx, bx, by, intensity, alpha, t, size) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const seed = Math.floor(t * 18);
  const isSSJ3 = intensity > 1.2;
  const numBolts = isSSJ3 ? 8 : 5;
  const wScale = isSSJ3 ? 1.18 : 0.88;

  for (let i = 0; i < numBolts; i++) {
    const a0 = (i / numBolts) * Math.PI * 2 + hash01(i * 3 + 1, seed) * 0.65;
    const a1 = a0 + (hash01(i * 3 + 2, seed) > 0.5 ? 1 : -1) * (0.55 + hash01(i * 3 + 3, seed) * 0.55);
    const r0 = (26 + hash01(i + 11, seed) * 10) * size * (isSSJ3 ? 1.25 : 1.0);
    const r1 = (40 + hash01(i + 23, seed) * 16) * size * (isSSJ3 ? 1.35 : 1.02);
    drawGoldBolt(
      ctx,
      bx + Math.cos(a0) * r0,
      by - 6 * size + Math.sin(a0) * r0 * 1.15,
      bx + Math.cos(a1) * r1,
      by - 8 * size + Math.sin(a1) * r1 * 1.12,
      isSSJ3 ? 5 : 4,
      (isSSJ3 ? 7.5 : 5.0) * size,
      seed + i * 17,
      size,
      alpha * 0.90,
      wScale
    );
  }
  ctx.restore();
}

function drawNimbusCloudTrail(ctx, tx, ty, dx, dy, t, size) {
  ctx.save();
  // Fluffy golden-yellow Flying Nimbus cloud puffs trailing behind!
  for (let i = 0; i < 6; i++) {
    const ph = (t * 2.4 + i * 0.165) % 1;
    const dist = (8 + ph * 64) * size;
    const wobble = Math.sin(t * 10 + i * 2.3) * 6 * size;
    const px = tx + dx * dist - dy * wobble;
    const py = ty + dy * dist + dx * wobble;
    const r = (13 - ph * 8.5) * size;
    const alpha = (1 - ph) * 0.82;
    ctx.fillStyle = i % 2 === 0
      ? `rgba(255, 214, 68, ${alpha.toFixed(3)})`
      : `rgba(254, 240, 138, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(px, py, Math.max(1.5, r), 0, Math.PI * 2);
    ctx.fill();
  }
  // Crisp anime wind speed lines
  ctx.strokeStyle = 'rgba(254, 249, 195, 0.72)';
  ctx.lineWidth = 2.2 * size;
  ctx.lineCap = 'round';
  for (let k = -1; k <= 1; k += 2) {
    const ox = -dy * k * 14 * size;
    const oy = dx * k * 14 * size;
    ctx.beginPath();
    ctx.moveTo(tx + ox + dx * 6 * size, ty + oy + dy * 6 * size);
    ctx.lineTo(tx + ox + dx * 48 * size, ty + oy + dy * 48 * size);
    ctx.stroke();
  }
  ctx.restore();
}

function drawGokuFlightTrail(ctx, bx, by, dx, dy, intensity, t, size) {
  ctx.save();
  ctx.lineCap = 'round';
  const len = (58 + Math.sin(t * 24) * 10) * size * intensity;
  const ex = bx + dx * len;
  const ey = by + dy * len;

  const grad = ctx.createLinearGradient(bx, by, ex, ey);
  grad.addColorStop(0, 'rgba(254, 249, 195, 0.90)');
  grad.addColorStop(0.45, 'rgba(250, 204, 21, 0.58)');
  grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 26 * size * intensity;
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(ex, ey);
  ctx.stroke();

  // Trailing golden lightning streak
  const seed = Math.floor(t * 20);
  drawGoldBolt(ctx, bx, by, ex, ey, 5, 8 * size * intensity, seed + 31, size, 0.85, intensity > 1.2 ? 1.2 : 0.9);
  ctx.restore();
}

function drawGokuPunchFX(ctx, hx, hy, dx, dy, isSSJ, p, size) {
  const alpha = p < 0.15 ? p / 0.15 : Math.max(0, 1 - (p - 0.15) / 0.85);
  if (alpha <= 0.02) return;
  ctx.save();
  const ix = hx + dx * 16 * size;
  const iy = hy + dy * 16 * size;
  const ringR = (10 + p * 26) * size;

  // Shockwave impact ring
  ctx.strokeStyle = isSSJ
    ? `rgba(250, 204, 21, ${(0.85 * alpha).toFixed(3)})`
    : `rgba(56, 189, 248, ${(0.85 * alpha).toFixed(3)})`;
  ctx.lineWidth = (4.5 - p * 2.5) * size;
  ctx.beginPath();
  ctx.arc(ix, iy, ringR, 0, Math.PI * 2);
  ctx.stroke();

  // Manga impact starburst
  drawStar(
    ctx,
    ix,
    iy,
    6,
    (16 + p * 8) * size * alpha,
    (6 + p * 2) * size * alpha,
    '#ffffff',
    isSSJ ? '#f59e0b' : '#0284c7'
  );

  // Speed lines behind fist
  ctx.strokeStyle = `rgba(255, 255, 255, ${(0.9 * alpha).toFixed(3)})`;
  ctx.lineWidth = 2.4 * size;
  ctx.lineCap = 'round';
  for (let k = -1; k <= 1; k++) {
    const ox = -dy * k * 8 * size;
    const oy = dx * k * 8 * size;
    ctx.beginPath();
    ctx.moveTo(hx + ox - dx * 14 * size, hy + oy - dy * 14 * size);
    ctx.lineTo(hx + ox + dx * 10 * size, hy + oy + dy * 10 * size);
    ctx.stroke();
  }
  ctx.restore();
}

function drawGokuKickFX(ctx, kx, ky, dx, dy, isSSJ, p, size) {
  const alpha = p < 0.15 ? p / 0.15 : Math.max(0, 1 - (p - 0.15) / 0.85);
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.lineCap = 'round';
  const ang = Math.atan2(dy, dx);
  const arcR = (22 + p * 14) * size;

  ctx.save();
  ctx.translate(kx, ky);
  ctx.rotate(ang);
  // Sweeping martial-arts crescent kick arc!
  ctx.strokeStyle = isSSJ
    ? `rgba(250, 204, 21, ${(0.75 * alpha).toFixed(3)})`
    : `rgba(56, 189, 248, ${(0.75 * alpha).toFixed(3)})`;
  ctx.lineWidth = 10 * size;
  ctx.beginPath();
  ctx.arc(0, 0, arcR, -1.1, 1.1);
  ctx.stroke();

  ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
  ctx.lineWidth = 3.8 * size;
  ctx.beginPath();
  ctx.arc(0, 0, arcR, -0.95, 0.95);
  ctx.stroke();
  ctx.restore();

  // Impact star at tip of kick
  drawStar(
    ctx,
    kx + dx * (arcR * 0.85),
    ky + dy * (arcR * 0.85),
    5,
    14 * size * alpha,
    5 * size * alpha,
    '#ffffff',
    isSSJ ? '#eab308' : '#0284c7'
  );
  ctx.restore();
}

// KAMEHAMEHA!
// - Base Goku: Blue ki orb + Blue Kamehameha beam
// - SSJ2: Blue Kamehameha beam wrapped in Golden Outer Aura + crackling golden lightning
// - SSJ3: Same as SSJ2, noticeably BIGGER, THICKER, LONGER, and MORE INTENSE!
function drawGokuKamehameha(ctx, ox, oy, dx, dy, headX, headY, variant, p, t, size) {
  const env = thorSpecialEnvelope(p);
  if (env <= 0.01) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const isBase = variant === 'goku';
  const isSSJ3 = variant === 'goku-ssj3';
  const powerScale = isSSJ3 ? 1.42 : variant === 'goku-ssj2' ? 1.08 : 1.0;
  const seed = Math.floor(t * 20);

  // 1. Glowing Blue-White Kamehameha Charge Orb at Goku's cupped hands!
  const chargePulse = Math.sin(t * 36) * 3.5;
  const orbR = (12 + Math.min(1, p / 0.28) * 14 * powerScale + chargePulse) * size * env;
  if (!isBase) {
    // Golden outer aura wrapping the charging Kamehameha orb on SSJ2/SSJ3!
    const gOrb = ctx.createRadialGradient(ox, oy, orbR * 0.55, ox, oy, orbR * 1.65);
    gOrb.addColorStop(0, `rgba(254, 240, 138, ${(0.85 * env).toFixed(3)})`);
    gOrb.addColorStop(0.55, `rgba(250, 204, 21, ${(0.55 * env).toFixed(3)})`);
    gOrb.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = gOrb;
    ctx.beginPath();
    ctx.arc(ox, oy, orbR * 1.65, 0, Math.PI * 2);
    ctx.fill();
  }
  const bOrb = ctx.createRadialGradient(ox, oy, 2 * size, ox, oy, orbR);
  bOrb.addColorStop(0, '#ffffff');
  bOrb.addColorStop(0.45, `rgba(125, 211, 252, ${(0.95 * env).toFixed(3)})`);
  bOrb.addColorStop(0.85, `rgba(2, 132, 199, ${(0.72 * env).toFixed(3)})`);
  bOrb.addColorStop(1, 'rgba(2, 132, 199, 0)');
  ctx.fillStyle = bOrb;
  ctx.beginPath();
  ctx.arc(ox, oy, orbR, 0, Math.PI * 2);
  ctx.fill();

  // 2. Fire phase (p >= 0.28): UNLEASH THE KAMEHAMEHA BEAM!
  if (p >= 0.28) {
    const fireK = Math.min(1, (p - 0.28) / 0.10) * env;
    const beamLen = (36 + fireK * (isSSJ3 ? 132 : isBase ? 102 : 114)) * size;
    const tx = ox + dx * beamLen;
    const ty = oy + dy * beamLen;
    const pulse = 1 + Math.sin(t * 44) * 0.12;
    const ang = Math.atan2(dy, dx);

    // SSJ2 & SSJ3: Blazing GOLDEN OUTER AURA SHEATH wrapping the blue Kamehameha beam!
    if (!isBase) {
      ctx.strokeStyle = `rgba(245, 158, 11, ${(0.42 * fireK).toFixed(3)})`;
      ctx.lineWidth = 46 * size * powerScale * pulse;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, ty); ctx.stroke();

      ctx.strokeStyle = `rgba(250, 204, 21, ${(0.72 * fireK).toFixed(3)})`;
      ctx.lineWidth = 34 * size * powerScale * pulse;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, ty); ctx.stroke();
    }

    // Core BLUE KAMEHAMEHA BEAM (for ALL 3 forms — Base, SSJ2, SSJ3!)
    ctx.strokeStyle = `rgba(2, 132, 199, ${(0.62 * fireK).toFixed(3)})`;
    ctx.lineWidth = 26 * size * powerScale * pulse;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, ty); ctx.stroke();

    ctx.strokeStyle = `rgba(56, 189, 248, ${(0.92 * fireK).toFixed(3)})`;
    ctx.lineWidth = 17 * size * powerScale * pulse;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, ty); ctx.stroke();

    ctx.strokeStyle = `rgba(255, 255, 255, ${fireK.toFixed(3)})`;
    ctx.lineWidth = 8.5 * size * powerScale * pulse;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, ty); ctx.stroke();

    // Expanding shockwave energy rings racing down the beam!
    const numRings = isSSJ3 ? 4 : 3;
    for (let i = 0; i < numRings; i++) {
      const f = (t * 3.0 + i / numRings) % 1;
      const mx = ox + dx * beamLen * f;
      const my = oy + dy * beamLen * f;
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(ang);
      ctx.strokeStyle = !isBase
        ? `rgba(253, 224, 71, ${((1 - f) * 0.9 * fireK).toFixed(3)})`
        : `rgba(224, 242, 254, ${((1 - f) * 0.9 * fireK).toFixed(3)})`;
      ctx.lineWidth = (isSSJ3 ? 3.2 : 2.4) * size;
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.5 * size * powerScale, (15 + f * 10) * size * powerScale, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // SSJ2 & SSJ3: Crackling golden lightning bolts spiraling along the Kamehameha beam!
    if (!isBase) {
      const beamBolts = isSSJ3 ? 4 : 2;
      const nx = -dy, ny = dx;
      for (let b = 0; b < beamBolts; b++) {
        const side = b % 2 === 0 ? 1 : -1;
        const spread = (14 + (b >= 2 ? 10 : 0)) * size * powerScale;
        const s0 = 0.08 + (b * 0.14);
        const s1 = Math.min(0.98, s0 + 0.55);
        drawGoldBolt(
          ctx,
          ox + dx * beamLen * s0 + nx * side * spread * 0.6,
          oy + dy * beamLen * s0 + ny * side * spread * 0.6,
          ox + dx * beamLen * s1 - nx * side * spread * 0.7,
          oy + dy * beamLen * s1 - ny * side * spread * 0.7,
          isSSJ3 ? 6 : 5,
          9 * size * powerScale,
          seed + b * 29,
          size,
          fireK * 0.95,
          isSSJ3 ? 1.25 : 0.95
        );
      }
    }

    // Blinding tip flare at beam front!
    const tipR = (20 * powerScale + Math.sin(t * 38) * 3) * size * fireK;
    if (!isBase) {
      drawStar(ctx, tx, ty, 6, tipR * 1.35, tipR * 0.52, '#fef08a', '#f59e0b');
    }
    drawStar(ctx, tx, ty, 4, tipR, tipR * 0.38, '#ffffff', '#0284c7');
  }

  // Technique banner above head
  if (isBase) {
    drawSpecialBanner(ctx, headX, headY - 8 * size, 'KAMEHAMEHA!', '#e0f2fe', '#0369a1', p, size);
  } else if (isSSJ3) {
    drawSpecialBanner(ctx, headX, headY - 12 * size, 'SSJ3 KAMEHAMEHA!', '#fef08a', '#92400e', p, size);
  } else {
    drawSpecialBanner(ctx, headX, headY - 10 * size, 'KAMEHAMEHA!', '#fef9c3', '#b45309', p, size);
  }
  ctx.restore();
}

// Charge (0-18%) -> Awakened (18-86%) -> Release shockwave & fade (86-100%)
function thorSpecialEnvelope(p) {
  p = Math.max(0, Math.min(1, p));
  if (p < 0.18) return p / 0.18;
  if (p > 0.86) return Math.max(0, (1 - p) / 0.14);
  return 1;
}

function hash01(i, seed) {
  const v = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

function drawJaggedBolt(ctx, x0, y0, x1, y1, segs, jitter, seed, size, alpha) {
  const dx = x1 - x0, dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const pts = [];
  for (let i = 0; i <= segs; i++) {
    const f = i / segs;
    const j = i === 0 || i === segs ? 0 : (hash01(i, seed) - 0.5) * 2 * jitter;
    pts.push([x0 + dx * f + nx * j, y0 + dy * f + ny * j]);
  }
  const stroke = (col, w) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  };
  stroke(`rgba(56, 189, 248, ${(0.55 * alpha).toFixed(3)})`, 7 * size);
  stroke(`rgba(186, 230, 253, ${(0.9 * alpha).toFixed(3)})`, 3.2 * size);
  stroke(`rgba(255, 255, 255, ${alpha.toFixed(3)})`, 1.4 * size);
}

function drawThorRuneCircle(ctx, fx, fy, bx, by, p, t, size) {
  const env = thorSpecialEnvelope(p);
  if (env <= 0.01) return;
  ctx.save();
  ctx.lineCap = 'round';

  // Soft electric aura glowing BEHIND the body
  const ar = (52 + Math.sin(t * 9) * 4) * size;
  const ag = ctx.createRadialGradient(bx, by, 4 * size, bx, by, ar);
  ag.addColorStop(0, `rgba(224, 242, 254, ${(0.55 * env).toFixed(3)})`);
  ag.addColorStop(0.45, `rgba(56, 189, 248, ${(0.32 * env).toFixed(3)})`);
  ag.addColorStop(1, 'rgba(14, 116, 144, 0)');
  ctx.fillStyle = ag;
  ctx.beginPath();
  ctx.arc(bx, by, ar, 0, Math.PI * 2);
  ctx.fill();

  // Light pillar rising from the rune circle
  const pw = 30 * size;
  const pg = ctx.createLinearGradient(fx, fy, fx, fy - 120 * size);
  pg.addColorStop(0, `rgba(125, 211, 252, ${(0.35 * env).toFixed(3)})`);
  pg.addColorStop(1, 'rgba(125, 211, 252, 0)');
  ctx.fillStyle = pg;
  ctx.fillRect(fx - pw, fy - 120 * size, pw * 2, 120 * size);

  // Glowing runic circle on the floor (perspective ellipse), grows in during the charge
  const grow = Math.min(1, p / 0.18);
  const rx = 44 * size * (0.4 + 0.6 * grow);
  const ry = rx * 0.36;
  ctx.strokeStyle = `rgba(56, 189, 248, ${(0.5 * env).toFixed(3)})`;
  ctx.lineWidth = 6 * size;
  ctx.beginPath();
  ctx.ellipse(fx, fy, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = `rgba(224, 242, 254, ${(0.95 * env).toFixed(3)})`;
  ctx.lineWidth = 2 * size;
  ctx.beginPath();
  ctx.ellipse(fx, fy, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(fx, fy, rx * 0.72, ry * 0.72, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Rotating Elder-Futhark-style rune glyphs between the two rings
  const glyphs = [
    [[0, -1], [0, 1], [0, -0.2], [0.7, -0.9]],
    [[0, -1], [0, 1], [0, -1], [0.7, -0.3], [0, 0.3]],
    [[-0.6, -1], [0, 0], [0.6, -1], [0, 0], [0, 1]],
    [[0, -1], [0, 1], [0, -1], [0.7, -0.4], [0, 0.1], [0.7, 1]],
  ];
  const n = 8;
  ctx.strokeStyle = `rgba(240, 249, 255, ${env.toFixed(3)})`;
  ctx.lineWidth = 1.6 * size;
  for (let i = 0; i < n; i++) {
    const a = t * 1.6 + (i / n) * Math.PI * 2;
    const gx = fx + Math.cos(a) * rx * 0.86;
    const gy = fy + Math.sin(a) * ry * 0.86;
    const g = glyphs[i % glyphs.length];
    const s = 4.2 * size;
    ctx.beginPath();
    ctx.moveTo(gx + g[0][0] * s, gy + g[0][1] * s);
    for (let k = 1; k < g.length; k++) ctx.lineTo(gx + g[k][0] * s, gy + g[k][1] * s);
    ctx.stroke();
  }
  ctx.restore();
}

function drawThorAwakeningAura(ctx, bx, by, hx, hy, headX, headY, p, t, size) {
  const env = thorSpecialEnvelope(p);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const seed = Math.floor(t * 14); // lightning re-strikes ~14 times per second

  if (env > 0.01) {
    // Crackling lightning arcs wrapping around the glowing body
    for (let i = 0; i < 6; i++) {
      const a0 = hash01(i, seed) * Math.PI * 2;
      const a1 = a0 + 0.9 + hash01(i + 9, seed) * 1.4;
      const r0 = (26 + hash01(i + 3, seed) * 8) * size;
      const r1 = (40 + hash01(i + 5, seed) * 14) * size;
      drawJaggedBolt(
        ctx,
        bx + Math.cos(a0) * r0, by + Math.sin(a0) * r0 * 1.25,
        bx + Math.cos(a1) * r1, by + Math.sin(a1) * r1 * 1.25,
        5, 6 * size, seed + i * 31, size, env * (0.65 + hash01(i, seed + 1) * 0.35)
      );
    }

    // Sky bolt striking down onto raised Mjolnir while awakened
    if (p > 0.2 && p < 0.86 && hash01(1, seed) > 0.25) {
      drawJaggedBolt(ctx, hx + (hash01(2, seed) - 0.5) * 30 * size, hy - 95 * size, hx, hy, 7, 9 * size, seed + 77, size, env);
      const hg = ctx.createRadialGradient(hx, hy, 1, hx, hy, 16 * size);
      hg.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      hg.addColorStop(0.5, 'rgba(125, 211, 252, 0.6)');
      hg.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.arc(hx, hy, 16 * size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Floating electric sparks rising around the hero
    for (let i = 0; i < 8; i++) {
      const ph = (t * 1.6 + i * 0.125) % 1;
      const sx = bx + (hash01(i, 3) - 0.5) * 70 * size;
      const sy = by + 26 * size - ph * 70 * size;
      ctx.fillStyle = `rgba(224, 242, 254, ${((1 - ph) * env).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, (2.6 - ph * 1.4) * size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // DAMAGE RELEASE: expanding thunder shockwave ring at the end of the technique
  if (p > 0.8) {
    const q = (p - 0.8) / 0.2;
    const rr = (24 + q * 90) * size;
    ctx.strokeStyle = `rgba(186, 230, 253, ${(1 - q).toFixed(3)})`;
    ctx.lineWidth = (7 - q * 5) * size;
    ctx.beginPath();
    ctx.ellipse(bx, by + 18 * size, rr, rr * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      drawJaggedBolt(
        ctx,
        bx + Math.cos(a) * rr * 0.5, by + 18 * size + Math.sin(a) * rr * 0.21,
        bx + Math.cos(a) * rr, by + 18 * size + Math.sin(a) * rr * 0.42,
        3, 4 * size, seed + i * 13, size, 1 - q
      );
    }
  }

  // Technique name banner above the head
  drawSpecialBanner(ctx, headX, headY - 6 * size, 'AWAKENING RUNE!', '#e0f2fe', '#0c4a6e', p, size);
  ctx.restore();
}

function drawSpecialBanner(ctx, x, y, text, fill, stroke, p, size) {
  const a = p < 0.1 ? p / 0.1 : p > 0.9 ? (1 - p) / 0.1 : 1;
  if (a <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, a));
  ctx.font = `900 ${Math.round(12 * size)}px "Segoe UI Black", "Segoe UI", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 4 * size;
  ctx.strokeStyle = stroke;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
  ctx.restore();
}

// 1. IRON MAN — UNIBEAM OVERDRIVE (Wings open + massive chest Arc Reactor energy blast!)
function drawIronManUnibeam(ctx, rx, ry, dx, dy, headX, headY, p, t, size) {
  const env = thorSpecialEnvelope(p);
  if (env <= 0.01) return;
  ctx.save();
  ctx.lineCap = 'round';

  const chargeR = (14 + env * 12 + Math.sin(t * 32) * 3) * size;
  const cg = ctx.createRadialGradient(rx, ry, 2 * size, rx, ry, chargeR);
  cg.addColorStop(0, '#ffffff');
  cg.addColorStop(0.4, 'rgba(125, 211, 252, 0.9)');
  cg.addColorStop(1, 'rgba(14, 165, 233, 0)');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(rx, ry, chargeR, 0, Math.PI * 2);
  ctx.fill();

  if (p > 0.18) {
    const fireK = Math.min(1, (p - 0.18) / 0.12) * env;
    const beamLen = (32 + fireK * 92) * size;
    const tx = rx + dx * beamLen;
    const ty = ry + dy * beamLen;
    const pulse = 1 + Math.sin(t * 42) * 0.14;

    ctx.strokeStyle = `rgba(14, 165, 233, ${(0.42 * fireK).toFixed(3)})`;
    ctx.lineWidth = 30 * size * pulse;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(tx, ty); ctx.stroke();

    ctx.strokeStyle = `rgba(56, 189, 248, ${(0.82 * fireK).toFixed(3)})`;
    ctx.lineWidth = 17 * size * pulse;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(tx, ty); ctx.stroke();

    ctx.strokeStyle = `rgba(255, 255, 255, ${fireK.toFixed(3)})`;
    ctx.lineWidth = 8.5 * size * pulse;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(tx, ty); ctx.stroke();

    const ang = Math.atan2(dy, dx);
    for (let i = 0; i < 3; i++) {
      const f = (t * 2.8 + i * 0.33) % 1;
      const mx = rx + dx * beamLen * f;
      const my = ry + dy * beamLen * f;
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(ang);
      ctx.strokeStyle = `rgba(224, 242, 254, ${((1 - f) * fireK).toFixed(3)})`;
      ctx.lineWidth = 2.4 * size;
      ctx.beginPath();
      ctx.ellipse(0, 0, 5 * size, (14 + f * 8) * size, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    drawStar(ctx, tx, ty, 4, 22 * size * fireK, 8 * size * fireK, '#ffffff', '#0284c7');
  }

  drawSpecialBanner(ctx, headX, headY - 6 * size, 'UNIBEAM!', '#e0f2fe', '#0369a1', p, size);
  ctx.restore();
}

// 2. SPIDER-MAN — WEB BLOSSOM (360° spinning web frenzy shooting silk & web-splats everywhere!)
function drawSpideyWebBlossom(ctx, bx, by, headX, headY, p, t, size) {
  const env = thorSpecialEnvelope(p);
  if (env <= 0.01) return;
  ctx.save();
  const numStrands = 10;
  for (let i = 0; i < numStrands; i++) {
    const a = t * 5.2 + (i / numStrands) * Math.PI * 2;
    const wave = 0.65 + 0.35 * Math.sin(t * 14 + i * 1.9);
    const len = (48 + wave * 38) * size * env;
    const x1 = bx + Math.cos(a) * len;
    const y1 = by + Math.sin(a) * len * 0.72;
    drawSpiderWebLine(ctx, bx + Math.cos(a) * 14 * size, by + Math.sin(a) * 10 * size, x1, y1, env * 0.92, size * 0.85, i % 2 === 0);
  }
  drawSpecialBanner(ctx, headX, headY - 8 * size, 'WEB BLOSSOM!', '#ffffff', '#b91c1c', p, size);
  ctx.restore();
}

// 3. DR. DOOM — DOOM'S DECREE (Surging emerald aura + layered rotating occult magic circles!)
function drawDoomSpecialAuraBack(ctx, fx, fy, bx, by, p, t, size) {
  const env = thorSpecialEnvelope(p);
  if (env <= 0.01) return;
  ctx.save();

  const ar = (62 + Math.sin(t * 10) * 6) * size;
  const ag = ctx.createRadialGradient(bx, by, 6 * size, bx, by, ar);
  ag.addColorStop(0, `rgba(134, 239, 172, ${(0.65 * env).toFixed(3)})`);
  ag.addColorStop(0.45, `rgba(34, 197, 94, ${(0.42 * env).toFixed(3)})`);
  ag.addColorStop(1, 'rgba(5, 46, 22, 0)');
  ctx.fillStyle = ag;
  ctx.beginPath();
  ctx.arc(bx, by, ar, 0, Math.PI * 2);
  ctx.fill();

  const rx = 50 * size * Math.min(1, 0.35 + 0.65 * Math.min(1, p / 0.18));
  const ry = rx * 0.38;
  ctx.strokeStyle = `rgba(34, 197, 94, ${(0.55 * env).toFixed(3)})`;
  ctx.lineWidth = 5.5 * size;
  ctx.beginPath(); ctx.ellipse(fx, fy, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = `rgba(187, 247, 208, ${(0.95 * env).toFixed(3)})`;
  ctx.lineWidth = 2.0 * size;
  ctx.beginPath(); ctx.ellipse(fx, fy, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(fx, fy, rx * 0.72, ry * 0.72, 0, 0, Math.PI * 2); ctx.stroke();

  for (let tri = 0; tri < 2; tri++) {
    const off = t * 1.8 + tri * (Math.PI / 3);
    ctx.beginPath();
    for (let k = 0; k < 3; k++) {
      const a = off + (k * Math.PI * 2) / 3;
      const px = fx + Math.cos(a) * rx * 0.94;
      const py = fy + Math.sin(a) * ry * 0.94;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();
}

function drawDoomSpecialFront(ctx, bx, by, headX, headY, p, t, size) {
  const env = thorSpecialEnvelope(p);
  if (env <= 0.01) return;
  ctx.save();

  for (let ring = 0; ring < 2; ring++) {
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate((ring === 0 ? 0.34 : -0.34) + Math.sin(t * 2.5 + ring) * 0.08);
    const rx = (42 + ring * 7) * size;
    const ry = 15 * size;
    ctx.strokeStyle = `rgba(34, 197, 94, ${(0.55 * env).toFixed(3)})`;
    ctx.lineWidth = 4.5 * size;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = `rgba(187, 247, 208, ${(0.95 * env).toFixed(3)})`;
    ctx.lineWidth = 1.8 * size;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();

    for (let k = 0; k < 4; k++) {
      const a = (ring === 0 ? 1 : -1) * t * 3.8 + (k * Math.PI) / 2;
      const nx = Math.cos(a) * rx;
      const ny = Math.sin(a) * ry;
      ctx.fillStyle = '#dcfce7';
      ctx.beginPath(); ctx.arc(nx, ny, 3.2 * size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  for (let i = 0; i < 8; i++) {
    const ph = (t * 1.8 + i * 0.125) % 1;
    const sx = bx + Math.sin(t * 4 + i * 1.7) * 38 * size;
    const sy = by + 28 * size - ph * 76 * size;
    ctx.fillStyle = i % 2 === 0 ? `rgba(74, 222, 128, ${((1 - ph) * env).toFixed(3)})` : `rgba(5, 46, 22, ${((1 - ph) * env).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(sx, sy, (3.4 - ph * 1.6) * size, 0, Math.PI * 2); ctx.fill();
  }

  drawSpecialBanner(ctx, headX, headY - 8 * size, "DOOM'S DECREE!", '#bbf7d0', '#052e16', p, size);
  ctx.restore();
}

// 4. CAPTAIN AMERICA — WORTHY! (Raises Mjolnir w/ lightning -> SLAMS ground while holding Shield!)
function drawCapWorthyBack(ctx, fx, fy, bx, by, p, t, size) {
  const env = thorSpecialEnvelope(p);
  if (env <= 0.01) return;
  ctx.save();
  const ar = (46 + Math.sin(t * 12) * 4) * size;
  const ag = ctx.createRadialGradient(bx, by, 4 * size, bx, by, ar);
  ag.addColorStop(0, `rgba(224, 242, 254, ${(0.5 * env).toFixed(3)})`);
  ag.addColorStop(0.5, `rgba(56, 189, 248, ${(0.3 * env).toFixed(3)})`);
  ag.addColorStop(1, 'rgba(29, 78, 216, 0)');
  ctx.fillStyle = ag;
  ctx.beginPath(); ctx.arc(bx, by, ar, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawCapWorthyFront(ctx, bx, by, fx, fy, mx, my, headX, headY, p, t, size) {
  const env = thorSpecialEnvelope(p);
  const seed = Math.floor(t * 15);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (p < 0.65) {
    drawJaggedBolt(ctx, mx + (hash01(2, seed) - 0.5) * 24 * size, my - 96 * size, mx, my, 7, 9 * size, seed + 51, size, env);
    for (let i = 0; i < 5; i++) {
      const a0 = hash01(i, seed) * Math.PI * 2;
      const a1 = a0 + 1.1;
      drawJaggedBolt(
        ctx,
        bx + Math.cos(a0) * 24 * size, by + Math.sin(a0) * 28 * size,
        bx + Math.cos(a1) * 38 * size, by + Math.sin(a1) * 40 * size,
        4, 5 * size, seed + i * 19, size, env * 0.85
      );
    }
  } else {
    const q = Math.min(1, (p - 0.65) / 0.35);
    const fade = 1 - q;
    const rr = (22 + q * 88) * size;
    ctx.strokeStyle = `rgba(125, 211, 252, ${fade.toFixed(3)})`;
    ctx.lineWidth = (8 - q * 5) * size;
    ctx.beginPath(); ctx.ellipse(fx, fy, rr, rr * 0.4, 0, 0, Math.PI * 2); ctx.stroke();

    ctx.strokeStyle = `rgba(255, 255, 255, ${fade.toFixed(3)})`;
    ctx.lineWidth = (3.5 - q * 2) * size;
    ctx.beginPath(); ctx.ellipse(fx, fy, rr * 0.72, rr * 0.28, 0, 0, Math.PI * 2); ctx.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.15;
      drawJaggedBolt(
        ctx,
        fx + Math.cos(a) * rr * 0.3, fy + Math.sin(a) * rr * 0.12,
        fx + Math.cos(a) * rr, fy + Math.sin(a) * rr * 0.4,
        4, 5 * size, seed + i * 23, size, fade
      );
    }
    if (q < 0.45) {
      drawJaggedBolt(ctx, fx, fy - 110 * size, fx, fy, 7, 8 * size, seed + 91, size, 1 - q / 0.45);
    }
  }

  drawSpecialBanner(ctx, headX, headY - 8 * size, 'WORTHY!', '#e0f2fe', '#1e3a8a', p, size);
  ctx.restore();
}

// 5. DRACONIA MALFOY — SECTUMSEMPRA! (Razor-sharp silver-crimson cursed crescent wand slashes!)
function drawDraconiaSectumsempra(ctx, wx, wy, dx, dy, headX, headY, p, t, size) {
  const env = thorSpecialEnvelope(p);
  if (env <= 0.01) return;
  ctx.save();
  ctx.lineCap = 'round';

  const baseAng = Math.atan2(dy, dx);
  for (let s = 0; s < 3; s++) {
    const startP = 0.12 + s * 0.22;
    if (p < startP) continue;
    const localP = Math.min(1, (p - startP) / 0.38);
    const alpha = localP < 0.2 ? localP / 0.2 : Math.max(0, 1 - (localP - 0.2) / 0.8);
    if (alpha <= 0.02) continue;

    const travel = (26 + localP * 58) * size;
    const cx = wx + dx * travel;
    const cy = wy + dy * travel;
    const tilt = baseAng + (s === 0 ? -0.55 : s === 1 ? 0.55 : 0.05);
    const arcR = (26 + s * 5) * size;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);

    ctx.strokeStyle = `rgba(220, 38, 38, ${(0.55 * alpha).toFixed(3)})`;
    ctx.lineWidth = 12 * size;
    ctx.beginPath(); ctx.arc(0, 0, arcR, -1.05, 1.05); ctx.stroke();

    ctx.strokeStyle = `rgba(254, 226, 226, ${(0.95 * alpha).toFixed(3)})`;
    ctx.lineWidth = 5 * size;
    ctx.beginPath(); ctx.arc(0, 0, arcR, -0.95, 0.95); ctx.stroke();

    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 2.2 * size;
    ctx.beginPath(); ctx.arc(0, 0, arcR, -0.85, 0.85); ctx.stroke();

    for (let k = 0; k < 3; k++) {
      const ka = -0.8 + k * 0.8;
      const sx = Math.cos(ka) * (arcR + 8 * size * localP);
      const sy = Math.sin(ka) * (arcR + 8 * size * localP);
      drawStar(ctx, sx, sy, 4, 5.5 * size * alpha, 2 * size * alpha, '#fee2e2', '#dc2626');
    }
    ctx.restore();
  }

  ctx.fillStyle = `rgba(254, 202, 202, ${(0.9 * env).toFixed(3)})`;
  ctx.beginPath(); ctx.arc(wx, wy, 7 * size, 0, Math.PI * 2); ctx.fill();

  drawSpecialBanner(ctx, headX, headY - 8 * size, 'SECTUMSEMPRA!', '#fee2e2', '#7f1d1d', p, size);
  ctx.restore();
}

function drawRockFireDance(ctx, cx, cy, t, energy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineCap = 'round';

  // Twin blazing orbital fire-poi / fire-dance ribbons swirling fast around the character!
  const rx = (34 + energy * 10) * size;
  const ry = (15 + energy * 5) * size;
  for (let poi = 0; poi < 2; poi++) {
    const baseAng = t * 9.5 + poi * Math.PI;
    // Glowing orange-red flame trail arc
    for (let k = 0; k < 12; k++) {
      const a0 = baseAng - k * 0.16;
      const a1 = a0 - 0.18;
      const fade = 1 - k / 12;
      const x0 = Math.cos(a0) * rx;
      const y0 = Math.sin(a0) * ry + Math.sin(a0 * 2) * 5 * size;
      const x1 = Math.cos(a1) * rx;
      const y1 = Math.sin(a1) * ry + Math.sin(a1 * 2) * 5 * size;

      ctx.strokeStyle = `rgba(239, 68, 68, ${(fade * 0.55).toFixed(3)})`;
      ctx.lineWidth = (11 * fade + 2) * size;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();

      ctx.strokeStyle = `rgba(251, 146, 60, ${(fade * 0.85).toFixed(3)})`;
      ctx.lineWidth = (6 * fade + 1.5) * size;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }

    // White-hot fireball head at the spinning tip!
    const hx = Math.cos(baseAng) * rx;
    const hy = Math.sin(baseAng) * ry + Math.sin(baseAng * 2) * 5 * size;
    const fg = ctx.createRadialGradient(hx, hy, 1 * size, hx, hy, 11 * size);
    fg.addColorStop(0, '#ffffff');
    fg.addColorStop(0.4, '#fde047');
    fg.addColorStop(0.75, '#f97316');
    fg.addColorStop(1, 'rgba(239, 68, 68, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(hx, hy, 11 * size, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rising glowing fire embers around feet!
  for (let i = 0; i < 6; i++) {
    const ph = (t * 2.2 + i * 0.17) % 1;
    const ex = Math.sin(t * 6 + i * 2.1) * rx * 0.85;
    const ey = 16 * size - ph * 46 * size;
    ctx.fillStyle = i % 2 === 0 ? `rgba(253, 224, 71, ${(1 - ph).toFixed(2)})` : `rgba(249, 115, 22, ${(1 - ph).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(ex, ey, (3.2 - ph * 1.8) * size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawDoomEldritchBlast(ctx, x0, y0, x1, y1, alpha, t, size) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  // 1. Spinning Occult Green Eldritch Rune Circle / Hexagram at Dr. Doom's casting palm!
  ctx.save();
  ctx.translate(x0, y0);
  ctx.rotate(t * 4.5);
  const rr = 14 * size;
  const rg = ctx.createRadialGradient(0, 0, 1, 0, 0, rr * 1.4);
  rg.addColorStop(0, 'rgba(6, 20, 10, 0.85)');
  rg.addColorStop(0.55, 'rgba(34, 197, 94, 0.55)');
  rg.addColorStop(1, 'rgba(34, 197, 94, 0)');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(0, 0, rr * 1.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#4ade80';
  ctx.lineWidth = 1.9 * size;
  ctx.beginPath();
  ctx.arc(0, 0, rr, 0, Math.PI * 2);
  ctx.stroke();

  // Occult hexagram (two counter-rotated mystic triangles inside the rune circle)
  for (let tri = 0; tri < 2; tri++) {
    const offset = tri * (Math.PI / 3);
    ctx.beginPath();
    for (let k = 0; k < 3; k++) {
      const a = offset + (k * Math.PI * 2) / 3;
      const px = Math.cos(a) * rr * 0.92;
      const py = Math.sin(a) * rr * 0.92;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();

  // 2. Sinister Black-Void Shadow Core + Twisting Double-Helix Dark-Emerald Lightning Tendrils!
  const segs = 9;
  // Dark void shadow beam underneath
  ctx.strokeStyle = 'rgba(5, 22, 12, 0.72)';
  ctx.lineWidth = 13 * size;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  // Toxic neon-green outer aura
  ctx.strokeStyle = 'rgba(34, 197, 94, 0.55)';
  ctx.lineWidth = 17 * size;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  // Two writhing serpentine eldritch lightning tendrils twisting around the dark beam!
  for (let strand = 0; strand < 2; strand++) {
    const sign = strand === 0 ? 1 : -1;
    ctx.beginPath();
    for (let i = 0; i <= segs; i++) {
      const f = i / segs;
      const env = Math.sin(f * Math.PI);
      const wave = Math.sin(f * Math.PI * 3.5 - t * 24 + strand * Math.PI) * 9.5 * size * env;
      const jag = (i === 0 || i === segs) ? 0 : Math.sin(t * 52 + i * 3.1 + strand) * 2.5 * size;
      const px = x0 + dx * f + nx * (wave * sign + jag);
      const py = y0 + dy * f + ny * (wave * sign + jag);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = strand === 0 ? '#22c55e' : '#86efac';
    ctx.lineWidth = (strand === 0 ? 4.2 : 2.6) * size;
    ctx.stroke();
  }

  // Dark-emerald arcane embers floating along the cursed beam
  for (let i = 0; i < 5; i++) {
    const f = 0.2 + i * 0.16;
    const drift = Math.sin(t * 14 + i * 2.3) * 11 * size;
    const ex = x0 + dx * f + nx * drift;
    const ey = y0 + dy * f + ny * drift;
    ctx.fillStyle = i % 2 === 0 ? '#052e16' : '#4ade80';
    ctx.beginPath();
    ctx.arc(ex, ey, 3.0 * size, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Swirling Black-Emerald Curse Impact Vortex at target tip!
  ctx.save();
  ctx.translate(x1, y1);
  ctx.rotate(-t * 6);
  const vr = 15 * size;
  ctx.fillStyle = 'rgba(4, 24, 12, 0.85)';
  ctx.beginPath();
  ctx.arc(0, 0, vr * 0.72, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#4ade80';
  ctx.lineWidth = 2.6 * size;
  ctx.beginPath();
  ctx.arc(0, 0, vr, 0, Math.PI * 2);
  ctx.stroke();

  // Jagged occult curse spikes radiating out
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * vr * 0.6, Math.sin(a) * vr * 0.6);
    ctx.lineTo(Math.cos(a + 0.18) * vr * 1.45, Math.sin(a + 0.18) * vr * 1.45);
    ctx.stroke();
  }
  drawStar(ctx, 0, 0, 4, 8 * size, 3 * size, '#dcfce7', '#15803d');
  ctx.restore();

  ctx.restore();
}

function drawDoomFlightMist(ctx, x0, y0, backDx, backDy, t, size) {
  ctx.save();
  const ang = Math.atan2(backDy, backDx);

  // Layered translucent misty-green ghostly afterimage plumes trailing behind flying Dr. Doom!
  for (let i = 0; i < 6; i++) {
    const f = i / 5;
    const dist = (10 + f * 58) * size;
    const sway = Math.sin(t * 7 + i * 1.4) * (3 + f * 7) * size;
    const mx = x0 + backDx * dist - backDy * sway;
    const my = y0 + backDy * dist + backDx * sway;
    const rad = (24 + f * 16) * size;
    const aCore = (1 - f * 0.82) * 0.42;

    const mg = ctx.createRadialGradient(mx, my, 2 * size, mx, my, rad);
    mg.addColorStop(0, `rgba(74, 222, 128, ${aCore.toFixed(3)})`);
    mg.addColorStop(0.45, `rgba(22, 163, 74, ${(aCore * 0.62).toFixed(3)})`);
    mg.addColorStop(1, 'rgba(5, 46, 22, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.ellipse(mx, my, rad * 1.25, rad * 0.82, ang, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft ghostly green speed-blur ribbons + floating occult embers!
  for (let i = 0; i < 4; i++) {
    const phase = (t * 2.6 + i * 0.25) % 1;
    const dist = (14 + phase * 56) * size;
    const spread = ((i % 2 === 0 ? -1 : 1) * (8 + i * 2) + Math.sin(t * 9 + i) * 4) * size;
    const sx = x0 + backDx * dist - backDy * spread;
    const sy = y0 + backDy * dist + backDx * spread;
    const alpha = (1 - phase) * 0.72;
    ctx.fillStyle = `rgba(134, 239, 172, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, (3.2 - phase * 1.8) * size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawThorWeaponThrow(ctx, x0, y0, x1, y1, isStormbreaker, p, t, size) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Crackling electric Asgardian lightning arc from hand to flying weapon!
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const pts = [];
  for (let i = 0; i <= 6; i++) {
    const f = i / 6;
    const jit = i === 0 || i === 6 ? 0 : Math.sin(t * 48 + i * 2.7) * 6.5 * size;
    pts.push({ x: x0 + dx * f + nx * jit, y: y0 + dy * f + ny * jit });
  }

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = 10 * size;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();

  ctx.strokeStyle = '#e0f2fe';
  ctx.lineWidth = 3.2 * size;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();

  // Electric impact burst around spinning weapon
  drawStar(ctx, x1, y1, 4, 18 * size, 6 * size, '#e0f2fe', '#0284c7');

  // Draw spinning MJOLNIR (left-click) or STORMBREAKER (right-click)!
  ctx.save();
  ctx.translate(x1, y1);
  ctx.rotate(t * 24 + p * 14);
  ctx.scale(size, size);

  if (isStormbreaker) {
    // ---- STORMBREAKER (Twisted Groot wood handle + curved Uru battle-axe blade + hammer back!) ----
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(0, 18);
    ctx.stroke();

    // Groot wood handle
    ctx.strokeStyle = '#6b4423';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.quadraticCurveTo(3, 0, -1, 18);
    ctx.stroke();

    // Forged Uru curved axe blade on right side
    ctx.fillStyle = '#cbd5e1';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(2, -14);
    ctx.quadraticCurveTo(22, -20, 24, -4);
    ctx.quadraticCurveTo(22, 10, 2, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing cyan energy edge along axe blade
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(19, -14);
    ctx.quadraticCurveTo(24, -4, 19, 6);
    ctx.stroke();

    // Heavy flat Uru hammer poll on left side
    ctx.fillStyle = '#94a3b8';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-15, -13, 15, 16, 3);
    ctx.fill();
    ctx.stroke();
  } else {
    // ---- MJOLNIR (Chunky beveled Uru hammer head + brown leather handle + strap!) ----
    // Handle
    ctx.strokeStyle = '#6b4528';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(0, 19);
    ctx.stroke();

    // Leather wrist loop
    ctx.strokeStyle = '#855835';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 22, 3.5, 0, Math.PI * 2);
    ctx.stroke();

    // White sticker outline + beveled Uru silver hammer block
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(-17, -15, 34, 21, 5);
    ctx.fill();

    const mg = ctx.createLinearGradient(-14, -12, 14, 4);
    mg.addColorStop(0, '#e2e8f0');
    mg.addColorStop(0.5, '#94a3b8');
    mg.addColorStop(1, '#64748b');
    ctx.fillStyle = mg;
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-14, -12, 28, 16, 4);
    ctx.fill();
    ctx.stroke();

    // Subtle lightning rune glint on Mjolnir
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, -7);
    ctx.lineTo(0, -4);
    ctx.lineTo(-2, -1);
    ctx.lineTo(6, -5);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

function drawThorFlightLightning(ctx, x0, y0, backDx, backDy, t, size) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Glowing cyan aura around Mjolnir tip while flying
  ctx.fillStyle = 'rgba(125, 211, 252, 0.55)';
  ctx.beginPath();
  ctx.arc(x0, y0, 10 * size, 0, Math.PI * 2);
  ctx.fill();

  // Crackling electric lightning bolts trailing behind flying Thor!
  for (let b = 0; b < 2; b++) {
    const spreadSign = b === 0 ? -1 : 1;
    const pts = [];
    for (let i = 0; i <= 4; i++) {
      const dist = (8 + i * 14) * size;
      const side = (spreadSign * (6 + i * 2) + Math.sin(t * 36 + i * 3 + b * 2) * 5) * size;
      pts.push({
        x: x0 + backDx * dist - backDy * side,
        y: y0 + backDy * dist + backDx * side,
      });
    }
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
    ctx.lineWidth = 5 * size;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2 * size;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawRepulsorBlast(ctx, x0, y0, x1, y1, alpha, t, size) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.lineCap = 'round';

  // Outer electric cyan plasma halo
  ctx.strokeStyle = 'rgba(14, 165, 233, 0.45)';
  ctx.lineWidth = 14 * size;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  // Mid bright sky-blue repulsor beam
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 7.5 * size;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  // Blazing pure white plasma core
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.2 * size;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  // Glowing palm charge flare
  ctx.fillStyle = '#e0f2fe';
  ctx.beginPath();
  ctx.arc(x0, y0, 8.5 * size, 0, Math.PI * 2);
  ctx.fill();

  // Expanding shockwave ring + energy burst at impact point!
  ctx.strokeStyle = '#7dd3fc';
  ctx.lineWidth = 2.6 * size;
  ctx.beginPath();
  ctx.arc(x1, y1, (11 + Math.sin(t * 25) * 2) * size, 0, Math.PI * 2);
  ctx.stroke();
  drawStar(ctx, x1, y1, 4, 15 * size, 5.5 * size, '#ffffff', '#0284c7');
  ctx.restore();
}

function drawIronManJetTrail(ctx, x0, y0, backDx, backDy, t, size) {
  ctx.save();
  const ang = Math.atan2(backDy, backDx);
  const flick = 0.8 + Math.sin(t * 48) * 0.25;

  // Cyan-blue plasma boot-thruster jet stream + white hot core
  ctx.fillStyle = 'rgba(56, 189, 248, 0.72)';
  ctx.beginPath();
  ctx.ellipse(x0 + backDx * 14 * size, y0 + backDy * 14 * size, 16 * size * flick, 5.5 * size, ang, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(x0 + backDx * 8 * size, y0 + backDy * 8 * size, 9 * size * flick, 2.8 * size, ang, 0, Math.PI * 2);
  ctx.fill();

  // Supersonic plasma sparks trailing behind boots
  for (let i = 0; i < 3; i++) {
    const phase = (t * 3.8 + i * 0.33) % 1;
    const dist = (16 + phase * 38) * size;
    const spread = Math.sin(t * 12 + i * 2.4) * 4 * size;
    const sx = x0 + backDx * dist - backDy * spread;
    const sy = y0 + backDy * dist + backDx * spread;
    ctx.globalAlpha = (1 - phase) * 0.8;
    ctx.fillStyle = i % 2 === 0 ? '#bae6fd' : '#fde047';
    ctx.beginPath();
    ctx.arc(sx, sy, (3.2 - phase * 1.8) * size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCapFlyingShield(ctx, x0, y0, x1, y1, p, t, size) {
  ctx.save();
  ctx.lineCap = 'round';

  // Red-white-blue vibranium speed swoosh trail from throwing hand to spinning shield
  const grad = ctx.createLinearGradient(x0, y0, x1, y1);
  grad.addColorStop(0, 'rgba(37, 99, 235, 0.05)');
  grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.65)');
  grad.addColorStop(1, 'rgba(220, 38, 38, 0.85)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 10 * size;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 3.2 * size;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  // Impact spark burst near apex of throw!
  if (p > 0.35 && p < 0.72) {
    drawStar(ctx, x1 + 6 * size, y1 - 4 * size, 4, 15 * size, 5 * size, '#ffffff', '#3b82f6');
  }

  // Spinning foreshortened Vibranium Shield disc!
  ctx.save();
  ctx.translate(x1, y1);
  ctx.rotate(t * 22 + p * 12);
  ctx.scale(1.0, 0.72);
  const r = 17.5 * size;

  // Crisp white sticker halo
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, r + 2.5 * size, 0, Math.PI * 2);
  ctx.fill();

  const rings = [
    { rad: r, col: '#d62828' },
    { rad: r * 0.78, col: '#f8fafc' },
    { rad: r * 0.58, col: '#d62828' },
    { rad: r * 0.40, col: '#1557a8' },
  ];
  for (const rg of rings) {
    ctx.fillStyle = rg.col;
    ctx.beginPath();
    ctx.arc(0, 0, rg.rad, 0, Math.PI * 2);
    ctx.fill();
  }
  drawStar(ctx, 0, 0, 5, r * 0.34, r * 0.14, '#ffffff', '#0e3c78');
  ctx.restore();
  ctx.restore();
}

function drawMotoExhaustTrail(ctx, x0, y0, backDx, backDy, t, size) {
  ctx.save();
  // Turbo flame flicker right at twin exhaust tip
  const flick = 0.75 + Math.sin(t * 48) * 0.25;
  ctx.fillStyle = 'rgba(251, 146, 60, 0.85)';
  ctx.beginPath();
  ctx.ellipse(x0 + backDx * 8 * size, y0 + backDy * 8 * size, 9 * size * flick, 4.5 * size, Math.atan2(backDy, backDx), 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.ellipse(x0 + backDx * 5 * size, y0 + backDy * 5 * size, 5 * size * flick, 2.5 * size, Math.atan2(backDy, backDx), 0, Math.PI * 2);
  ctx.fill();

  // Rolling exhaust smoke puffs trailing behind motorcycle
  for (let i = 0; i < 4; i++) {
    const phase = (t * 3.4 + i * 0.25) % 1;
    const dist = (14 + phase * 42) * size;
    const spread = Math.sin(t * 10 + i * 2.1) * 5 * size;
    const sx = x0 + backDx * dist - backDy * spread;
    const sy = y0 + backDy * dist + backDx * spread - phase * 6 * size;
    const alpha = (1 - phase) * 0.55;
    ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, (4.5 + phase * 6.5) * size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawMagicSpellBlast(ctx, x0, y0, x1, y1, alpha, t, size) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  const segs = 6;
  const pts = [];
  for (let i = 0; i <= segs; i++) {
    const f = i / segs;
    const jitter = i === 0 || i === segs ? 0 : Math.sin(t * 42 + i * 2.3) * 5.5 * size;
    pts.push({ x: x0 + dx * f + nx * jitter, y: y0 + dy * f + ny * jitter });
  }

  ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
  ctx.lineWidth = 11 * size;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();

  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 5.5 * size;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();

  ctx.strokeStyle = '#ecfdf5';
  ctx.lineWidth = 2.4 * size;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();

  ctx.fillStyle = '#a7f3d0';
  ctx.beginPath();
  ctx.arc(x0, y0, 6.5 * size, 0, Math.PI * 2);
  ctx.fill();

  drawStar(ctx, x1, y1, 4, 14 * size, 5.5 * size, '#ecfdf5', '#10b981');
  for (let i = 0; i < 4; i++) {
    const ang = t * 8 + (i * Math.PI) / 2;
    const sx = x1 + Math.cos(ang) * 16 * size;
    const sy = y1 + Math.sin(ang) * 16 * size;
    drawStar(ctx, sx, sy, 4, 4.5 * size, 1.8 * size, '#6ee7b7', '#065f46');
  }
  ctx.restore();
}

function drawBroomSparkleTrail(ctx, x0, y0, backDx, backDy, t, size) {
  ctx.save();
  for (let i = 0; i < 5; i++) {
    const phase = (t * 2.8 + i * 0.2) % 1;
    const dist = (10 + phase * 48) * size;
    const spread = Math.sin(t * 9 + i * 2.1) * 9 * size;
    const sx = x0 + backDx * dist - backDy * spread;
    const sy = y0 + backDy * dist + backDx * spread;
    const alpha = (1 - phase) * 0.9;
    ctx.globalAlpha = alpha;
    const col = i % 2 === 0 ? '#6ee7b7' : '#fde047';
    drawStar(ctx, sx, sy, 4, (5.5 - phase * 2.5) * size, (2.2 - phase) * size, col, '#ffffff');
  }
  ctx.restore();
}

function drawSpiderWebLine(ctx, x0, y0, x1, y1, alpha, size, withSplat) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.lineCap = 'round';

  // Soft dark outer shadow so white silk web is crystal clear even on bright white pages!
  ctx.strokeStyle = 'rgba(20, 24, 34, 0.45)';
  ctx.lineWidth = 4.6 * size;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  // Crisp bright white silk core strand
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.4 * size;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  // Subtle braided silk cross-threads along the shooting web
  if (withSplat) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 1.4 * size;
    for (let f = 0.25; f <= 0.85; f += 0.2) {
      const mx = x0 + dx * f;
      const my = y0 + dy * f;
      const w = (3.5 + f * 3.5) * size;
      ctx.beginPath();
      ctx.moveTo(mx - nx * w, my - ny * w);
      ctx.lineTo(mx + nx * w, my + ny * w);
      ctx.stroke();
    }

    // Iconic mini spider-web splat burst at the tip!
    const r = 13 * size;
    ctx.save();
    ctx.translate(x1, y1);
    ctx.strokeStyle = 'rgba(20, 24, 34, 0.45)';
    ctx.lineWidth = 3.2 * size;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.stroke();
    }
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6 * size;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function createPopcornBucketTexture() {
  const w = 256;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Crisp classic cinema cream-white & crimson vertical stripes!
  const stripes = 12;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#dc2626' : '#fffbeb';
    ctx.fillRect(i * sw, 0, sw + 1, h);
  }

  // Golden cinema banner band around middle of bucket
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(0, h * 0.34, w, h * 0.28);
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(0, h * 0.34, w, 7);
  ctx.fillRect(0, h * 0.62 - 7, w, 7);

  // Cute bold "POP" cinema label on both front & back faces
  ctx.fillStyle = '#b91c1c';
  ctx.font = '900 32px "Segoe UI Black", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('POP', w * 0.25, h * 0.485);
  ctx.fillText('POP', w * 0.75, h * 0.485);

  // Top rim gold accent
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(0, 0, w, 12);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createMovieChairProp(isBiped, species) {
  const group = new THREE.Group();
  const isWide = !isBiped || species === 'chiikawa-biped';
  const chairW = !isBiped ? 1.28 : species === 'chiikawa-biped' ? 1.22 : 1.02;
  const xOff = isBiped ? 0.0 : -0.14;
  group.position.set(xOff, 0, 0);

  const velvetM = new THREE.MeshStandardMaterial({ color: '#c81e2b', roughness: 0.76, metalness: 0.04 });
  const velvetDarkM = new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.80, metalness: 0.04 });
  const woodM = new THREE.MeshStandardMaterial({ color: '#27232a', roughness: 0.55, metalness: 0.22 });
  const goldM = new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.35, metalness: 0.62 });
  const cupM = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.45, metalness: 0.30 });
  const popLightM = new THREE.MeshStandardMaterial({ color: '#fef9c3', roughness: 0.78, metalness: 0.0 });
  const popButterM = new THREE.MeshStandardMaterial({ color: '#fde047', roughness: 0.72, metalness: 0.0 });
  const popGoldM = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.68, metalness: 0.0 });

  // 1. Sturdy Dark Cinema Pedestal Base & Side Stanchions (resting flush on y = 0!)
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.84 * chairW), woodM);
  basePlate.position.set(-0.06, 0.03, 0);
  group.add(basePlate);

  for (const s of [-1, 1]) {
    const stanchion = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.08), woodM);
    stanchion.position.set(-0.06, 0.25, s * 0.42 * chairW);
    group.add(stanchion);

    // Padded Red Velvet Armrests
    const armPad = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.64, 14), velvetDarkM);
    armPad.rotation.z = Math.PI / 2;
    armPad.position.set(-0.02, 0.52, s * 0.43 * chairW);
    group.add(armPad);

    // Rounded front & back end-caps for armrests
    for (const ex of [-0.34, 0.30]) {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.084, 12, 10), velvetDarkM);
      cap.position.set(ex, 0.52, s * 0.43 * chairW);
      group.add(cap);
    }

    // Gold decorative side medallion trim
    const trim = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 14), goldM);
    trim.rotation.x = Math.PI / 2;
    trim.position.set(0.28, 0.52, s * 0.43 * chairW);
    group.add(trim);
  }

  // Built-in cinema cupholder + mini soda cup with straw on right armrest!
  const cupZ = 0.45 * chairW;
  const cupHolder = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.068, 0.05, 14), cupM);
  cupHolder.position.set(0.24, 0.58, cupZ);
  group.add(cupHolder);
  const sodaCup = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.048, 0.16, 14), new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.42 }));
  sodaCup.position.set(0.24, 0.67, cupZ);
  group.add(sodaCup);
  const sodaLid = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.022, 14), new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.4 }));
  sodaLid.position.set(0.24, 0.76, cupZ);
  group.add(sodaLid);
  const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.14, 8), new THREE.MeshStandardMaterial({ color: '#f43f5e', roughness: 0.4 }));
  straw.position.set(0.24, 0.83, cupZ);
  straw.rotation.z = -0.18;
  group.add(straw);

  // 2. Plush Cushioned Red Velvet Seat
  const seatCushion = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.18, 0.76 * chairW), velvetM);
  seatCushion.position.set(-0.02, 0.27, 0);
  group.add(seatCushion);
  const frontRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.76 * chairW, 14), velvetM);
  frontRoll.rotation.x = Math.PI / 2;
  frontRoll.position.set(0.32, 0.27, 0);
  group.add(frontRoll);

  // 3. Plush Curved Cinema Backrest (reclined comfortably behind character so hair/cape never clips!)
  const backGrp = new THREE.Group();
  backGrp.position.set(-0.40, 0.34, 0);
  backGrp.rotation.z = 0.18;
  group.add(backGrp);

  const backMain = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.86, 0.78 * chairW), velvetM);
  backMain.position.set(0, 0.43, 0);
  backGrp.add(backMain);

  // Soft rounded plush headrest bolster at top of cinema chair
  const topBolster = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.78 * chairW, 16), velvetM);
  topBolster.rotation.x = Math.PI / 2;
  topBolster.position.set(0.01, 0.86, 0);
  backGrp.add(topBolster);

  // Subtle vertical tufted velvet channels on backrest
  for (const bz of [-0.22 * chairW, 0, 0.22 * chairW]) {
    const tuft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.78, 12), velvetDarkM);
    tuft.position.set(0.03, 0.43, bz);
    tuft.scale.set(0.45, 1.0, 1.15);
    backGrp.add(tuft);
  }

  // Gold top crest trim bar on cinema chair
  const goldBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.82 * chairW), goldM);
  goldBar.position.set(-0.08, 0.84, 0);
  backGrp.add(goldBar);

  // 4. ICONIC STRIPED RED-AND-WHITE POPCORN BUCKET ON LAP (overflowing with puffy 3D buttered popcorn!)
  const bucket = new THREE.Group();
  const bucketX = !isBiped ? 0.62 : species === 'chiikawa-biped' ? 0.46 : 0.37;
  const bucketZ = isWide ? -0.15 : -0.12;
  bucket.position.set(bucketX, isBiped ? 0.50 : 0.48, bucketZ);
  bucket.rotation.z = 0.10;
  group.add(bucket);

  const bucketMat = new THREE.MeshStandardMaterial({
    map: createPopcornBucketTexture(),
    roughness: 0.46,
    metalness: 0.04,
  });
  const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.125, 0.30, 18), bucketMat);
  bucket.add(tub);

  // Overflowing mound of puffy 3D golden-butter popcorn clusters!
  const popOffsets = [
    [0.0, 0.17, 0.0, 0.075, popLightM],
    [0.08, 0.15, 0.05, 0.068, popButterM],
    [-0.08, 0.15, 0.06, 0.066, popLightM],
    [0.07, 0.16, -0.07, 0.065, popGoldM],
    [-0.07, 0.16, -0.06, 0.070, popButterM],
    [0.0, 0.21, 0.04, 0.062, popButterM],
    [0.04, 0.22, -0.04, 0.058, popLightM],
    [-0.05, 0.20, -0.01, 0.060, popGoldM],
    [0.12, 0.13, -0.02, 0.055, popLightM],
    [-0.11, 0.13, -0.02, 0.055, popButterM],
    [0.01, 0.14, 0.11, 0.056, popGoldM],
    [-0.01, 0.14, -0.11, 0.056, popLightM],
  ];
  for (const [px, py, pz, pr, pm] of popOffsets) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(pr, 9, 8), pm);
    puff.scale.set(1.15, 0.92, 1.05);
    puff.position.set(px, py, pz);
    bucket.add(puff);
  }

  // 5. Held 3D Fluffy Popcorn Kernel (mounted to right hand bones.fr.paw during scoop & lift!)
  const kernel = new THREE.Group();
  kernel.position.set(0.06, -0.01, -0.02);
  const k1 = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 7), popLightM);
  const k2 = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 7), popButterM);
  k2.position.set(0.032, 0.022, 0.015);
  const k3 = new THREE.Mesh(new THREE.SphereGeometry(0.040, 8, 7), popGoldM);
  k3.position.set(-0.026, 0.024, -0.018);
  kernel.add(k1, k2, k3);
  kernel.visible = false;

  group.visible = false;
  return { group, bucket, kernel };
}

function drawStateFX(ctx, state, t, animProgress, facing, shoutText = 'MEOW!', isDoom = false, isSpidey = false) {
  // Origin (0,0) is already anchored right above the live projected 3D head!
  if (state === 'movie') {
    // Cozy Movie Mode floating popcorn / munch sparkles cleanly above tall spiky hair!
    const mCycle = (t * 0.48) % 1;
    const isMunch = mCycle >= 0.54 && mCycle < 0.88;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Gentle floating cinema popcorn icon
    const ph = (t * 0.42) % 1;
    const px = 22 * facing + Math.sin(t * 2.2) * 4;
    const py = -22 - ph * 20;
    const alpha = Math.sin(ph * Math.PI) * 0.92;
    ctx.globalAlpha = alpha;
    ctx.font = '700 14px "Segoe UI Emoji", "Segoe UI", sans-serif';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.strokeText('🍿', px, py);
    ctx.fillText('🍿', px, py);

    // Cute crunchy "măm~" sparkle during the munching phase!
    if (isMunch) {
      const mp = (mCycle - 0.54) / 0.34;
      const ma = Math.sin(mp * Math.PI);
      ctx.globalAlpha = ma;
      ctx.font = '800 11px "Segoe UI", system-ui, sans-serif';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3.2;
      const mx = -18 * facing;
      const my = -24 - mp * 12;
      ctx.strokeText('măm~', mx, my);
      ctx.fillStyle = '#d97706';
      ctx.fillText('măm~', mx, my);
    }
    ctx.restore();
  } else if (state === 'sleep') {
    ctx.save();
    ctx.font = '700 13px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    for (let i = 0; i < 3; i++) {
      const phase = (t * 0.65 + i * 0.33) % 1;
      const zx = 10 * facing + Math.sin(phase * 5) * 4 + i * 6 * facing;
      const zy = -4 - phase * 28;
      const alpha = Math.sin(phase * Math.PI);
      ctx.fillStyle = `rgba(45, 50, 62, ${alpha * 0.9})`;
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.lineWidth = 3.5;
      const label = i === 0 ? 'z' : 'Z';
      ctx.strokeText(label, zx, zy);
      ctx.fillText(label, zx, zy);
    }
    ctx.restore();
  } else if (state === 'volume') {
    const pop = Math.min(1, animProgress * 5);
    const fade = animProgress > 0.78 ? (1 - animProgress) / 0.22 : 1;
    ctx.save();
    ctx.globalAlpha = Math.max(0, fade);
    ctx.translate(14 * facing, -16);
    ctx.scale(pop, pop);

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1e1e24';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(-30, -16, 60, 26, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1e1e24';
    ctx.font = '800 12px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(shoutText, 0, -2.5);
    ctx.restore();
  } else if (state === 'dizzy') {
    ctx.save();
    for (let i = 0; i < 3; i++) {
      const ang = t * 6 + (i * Math.PI * 2) / 3;
      const sx = Math.cos(ang) * 24;
      const sy = -6 + Math.sin(ang) * 8;
      drawStar(ctx, sx, sy, 5, 5.5, 2.5, '#facc15', '#ffffff');
    }
    ctx.restore();
  } else if (state === 'dance-sad') {
    // Soft pastel blue/indigo melancholic music notes + gentle falling raindrops!
    const notes = ['♪', '♫', '💧'];
    const colors = ['#60a5fa', '#818cf8', '#93c5fd'];
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 3; i++) {
      const phase = (t * 0.45 + i * 0.33) % 1;
      const nx = (i - 1) * 18 + Math.sin(phase * Math.PI * 2 + i) * 4;
      const ny = i === 2 ? -22 + phase * 34 : -6 - phase * 22;
      const alpha = Math.sin(phase * Math.PI) * 0.85;
      ctx.save();
      ctx.translate(nx, ny);
      ctx.globalAlpha = alpha;
      ctx.font = i === 2 ? '700 12px "Segoe UI Emoji", sans-serif' : '700 15px "Segoe UI Symbol", "Segoe UI", sans-serif';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.strokeText(notes[i], 0, 0);
      ctx.fillStyle = colors[i];
      ctx.fillText(notes[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();
  } else if (state === 'dance-rock') {
    // Fiery Rock / Múa Lửa floating notes + flames!
    const energy = Math.max(0.5, Math.min(1.0, animProgress || 0.85));
    const notes = ['🔥', '🎸', '♫'];
    const colors = ['#f97316', '#ef4444', '#facc15'];
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 3; i++) {
      const phase = (t * 1.4 + i * 0.33) % 1;
      const nx = (i - 1) * 20 + Math.sin(phase * Math.PI * 3 + i) * 8;
      const ny = -10 - phase * 36;
      const alpha = Math.sin(phase * Math.PI);
      const sc = 0.95 + energy * 0.45 + Math.sin(t * 18 + i) * 0.12;
      ctx.save();
      ctx.translate(nx, ny);
      ctx.scale(sc, sc);
      ctx.globalAlpha = alpha;
      ctx.font = '800 16px "Segoe UI Emoji", "Segoe UI Symbol", sans-serif';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3.5;
      ctx.strokeText(notes[i], 0, 0);
      ctx.fillStyle = colors[i];
      ctx.fillText(notes[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();
  } else if (state === 'dance') {
    // Floating colorful music notes (♪, ♫, ♬) pulsing gently to the live audio beat!
    const energy = Math.max(0.35, Math.min(1.0, animProgress || 0.65));
    const notes = ['♪', '♫', '♬'];
    const colors = ['#ec4899', '#3b82f6', '#f59e0b'];
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 3; i++) {
      const phase = (t * 0.95 + i * 0.33) % 1;
      const nx = (i - 1) * 18 + Math.sin(phase * Math.PI * 2 + i) * 7;
      const ny = -8 - phase * 32;
      const alpha = Math.sin(phase * Math.PI);
      const sc = 0.85 + energy * 0.45 + Math.sin(t * 12 + i) * 0.08;
      ctx.save();
      ctx.translate(nx, ny);
      ctx.scale(sc, sc);
      ctx.globalAlpha = alpha;
      ctx.font = '800 16px "Segoe UI Symbol", "Segoe UI", sans-serif';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3.5;
      ctx.strokeText(notes[i], 0, 0);
      ctx.fillStyle = colors[i];
      ctx.fillText(notes[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();
  } else if (state === 'purr') {
    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(side * 32, 10, 6, side === -1 ? 2.4 : -0.7, side === -1 ? 3.8 : 0.7);
      ctx.stroke();
    }
    ctx.restore();
  } else if ((state === 'left-click' || state === 'right-click' || state === 'middle-click') && !isSpidey) {
    const p = Math.min(1, animProgress);
    const alpha = 1 - p;
    ctx.save();
    ctx.translate(28 * facing, 14);
    ctx.strokeStyle = isDoom ? `rgba(34, 197, 94, ${alpha})` : `rgba(250, 204, 21, ${alpha})`;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const ang = -1.1 + i * 0.55;
      const r1 = 5 + p * 6;
      const r2 = 11 + p * 12;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
      ctx.lineTo(Math.cos(ang) * r2, Math.sin(ang) * r2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawStar(ctx, cx, cy, spikes, outerR, innerR, fill, stroke) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function drawPointerIndicator(ctx, x, y, style, clickPulse) {
  if (style === 'none') return;
  ctx.save();
  ctx.translate(x, y);
  const scale = 1 + clickPulse * 0.35;
  ctx.scale(scale, scale);

  if (style === 'dot') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#18181b';
    ctx.beginPath();
    ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (style === 'paw') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 2, 6.2, 0, Math.PI * 2);
    ctx.arc(-5, -3.5, 3.2, 0, Math.PI * 2);
    ctx.arc(0, -5.5, 3.2, 0, Math.PI * 2);
    ctx.arc(5, -3.5, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f472b6';
    ctx.beginPath();
    ctx.arc(0, 2, 3.8, 0, Math.PI * 2);
    ctx.arc(-4.8, -3.5, 1.8, 0, Math.PI * 2);
    ctx.arc(0, -5.3, 1.8, 0, Math.PI * 2);
    ctx.arc(4.8, -3.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
