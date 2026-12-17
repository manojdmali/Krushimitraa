import * as THREE from 'three';
import { Product } from '../types';

export interface BuiltProductModel {
  group: THREE.Group;
  explodableParts: Array<{ object: THREE.Object3D; baseY: number; offsetY: number }>;
  particleMesh: THREE.InstancedMesh;
  particleData: Array<{ angle: number; radius: number; yBase: number; speed: number; scale: number }>;
  dispose: () => void;
}

function createLabelTexture(product: Product, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  // Warm handmade cotton paper base
  ctx.fillStyle = '#F7F2E7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle organic paper grain
  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const alpha = Math.random() * 0.045;
    ctx.fillStyle = i % 2 === 0 ? `rgba(120, 96, 68, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Outer fine heritage border
  ctx.strokeStyle = product.vessel3D.labelAccent;
  ctx.lineWidth = 6;
  ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

  ctx.strokeStyle = 'rgba(27, 59, 43, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);

  // Brand top mark
  ctx.fillStyle = '#1B3B2B';
  ctx.font = '600 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('KRUSHIMITRAA', canvas.width / 2, 108);

  // Thin ornamental divider
  ctx.strokeStyle = '#C88A2E';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(310, 128);
  ctx.lineTo(714, 128);
  ctx.stroke();

  // Micro header
  ctx.fillStyle = '#8C5E1A';
  ctx.font = '600 22px sans-serif';
  ctx.fillText(`${product.microHeader}  ·  ${product.originTag}`, canvas.width / 2, 174);

  // Product name (wrapped neatly up to 2 lines)
  ctx.fillStyle = '#1E293B';
  ctx.font = '700 54px Georgia, serif';
  const words = product.name.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > 820 && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  const startY = lines.length > 1 ? 265 : 295;
  lines.slice(0, 2).forEach((line, idx) => {
    ctx.fillText(line, canvas.width / 2, startY + idx * 66);
  });

  // Origin region
  ctx.fillStyle = '#475569';
  ctx.font = '500 24px sans-serif';
  ctx.fillText(product.originRegion, canvas.width / 2, 428);

  // Batch / Pack verification band
  ctx.fillStyle = '#1B3B2B';
  ctx.fillRect(190, 466, 644, 54);
  ctx.fillStyle = '#FAF8F5';
  ctx.font = '600 21px monospace';
  const bandText = product.labReport
    ? `BATCH · ${product.labReport.batchCode} · ${product.weight.toUpperCase()}`
    : `${product.originTag} · ${product.weight.toUpperCase()}`;
  ctx.fillText(bandText, canvas.width / 2, 501);

  // Bottom assurance line
  ctx.fillStyle = '#64748B';
  ctx.font = '500 20px sans-serif';
  ctx.fillText('KRUSHIMITRAA.COM · DIRECT FARM HARVEST', canvas.width / 2, 566);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createLinenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#E5DAC8';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(130, 112, 86, 0.14)' : 'rgba(255, 255, 255, 0.12)';
    ctx.fillRect(0, y, 256, 2);
  }
  for (let x = 0; x < 256; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? 'rgba(120, 102, 76, 0.12)' : 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(x, 0, 2, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createCorkTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#B88D5E';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 950; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const w = 2 + Math.random() * 6;
    const h = 1.5 + Math.random() * 3.5;
    ctx.fillStyle =
      i % 3 === 0
        ? 'rgba(84, 54, 28, 0.34)'
        : i % 3 === 1
          ? 'rgba(220, 185, 138, 0.25)'
          : 'rgba(145, 98, 52, 0.28)';
    ctx.fillRect(x, y, w, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createTravertineTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#E8DFD1';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 80; i++) {
    const y = Math.random() * 512;
    const h = 2 + Math.random() * 8;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(182, 164, 139, 0.16)' : 'rgba(255, 252, 245, 0.22)';
    ctx.fillRect(0, y, 512, h);
  }
  for (let i = 0; i < 600; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = 'rgba(138, 120, 96, 0.16)';
    ctx.fillRect(x, y, 3 + Math.random() * 8, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 122);
  grad.addColorStop(0, 'rgba(30, 22, 14, 0.44)');
  grad.addColorStop(0.55, 'rgba(30, 22, 14, 0.16)');
  grad.addColorStop(1, 'rgba(30, 22, 14, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createSpiceGranuleTexture(primaryHex: string, secondaryHex: string, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = primaryHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.fillStyle = i % 2 === 0 ? secondaryHex : 'rgba(255, 240, 200, 0.2)';
    ctx.fillRect(x, y, 2.5, 2.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function buildProduct3DModel(
  product: Product,
  isSoftwareGl: boolean,
  maxAnisotropy: number
): BuiltProductModel {
  const group = new THREE.Group();
  const explodableParts: Array<{ object: THREE.Object3D; baseY: number; offsetY: number }> = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  const registerExplode = (object: THREE.Object3D, offsetY: number) => {
    explodableParts.push({ object, baseY: object.position.y, offsetY });
  };

  const labelTex = trackTex(createLabelTexture(product, maxAnisotropy));
  const travertineTex = trackTex(createTravertineTexture(maxAnisotropy));
  const shadowTex = trackTex(createContactShadowTexture());

  // 1. Honed Travertine Turntable Plinth (bottom-center grounded at y = 0)
  const plinthHeight = 0.22;
  const plinthPoints = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(1.42, 0),
    new THREE.Vector2(1.46, 0.04),
    new THREE.Vector2(1.46, plinthHeight - 0.03),
    new THREE.Vector2(1.41, plinthHeight),
    new THREE.Vector2(0, plinthHeight),
  ];
  const plinthGeo = trackGeo(new THREE.LatheGeometry(plinthPoints, 48));
  const plinthMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: travertineTex,
      roughness: 0.78,
      metalness: 0.04,
    })
  );
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  group.add(plinth);

  // Subtle brushed brass inlay ring on the travertine plinth
  const inlayGeo = trackGeo(new THREE.TorusGeometry(1.36, 0.016, 12, 64));
  const brassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#C9A050'),
      metalness: 0.92,
      roughness: 0.22,
      anisotropy: 0.8,
      clearcoat: 0.25,
    })
  );
  const inlayRing = new THREE.Mesh(inlayGeo, brassMat);
  inlayRing.rotation.x = Math.PI / 2;
  inlayRing.position.y = plinthHeight + 0.004;
  group.add(inlayRing);

  // Contact shadow disc under vessel (offset +0.02 above plinth to avoid z-fighting)
  const shadowPlaneGeo = trackGeo(new THREE.PlaneGeometry(1.85, 1.85));
  const shadowPlaneMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.6,
    })
  );
  const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = plinthHeight + 0.008;
  group.add(shadowPlane);

  const vesselBaseY = plinthHeight + 0.012;
  const spec = product.vessel3D;

  // Shared label material
  const labelMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: labelTex,
      roughness: 0.72,
      metalness: 0.02,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );

  // Shared optical glass factory
  const makeGlassMat = (tintHex: string, darkAmber = false) =>
    trackMat(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(tintHex),
        metalness: 0.02,
        roughness: darkAmber ? 0.09 : 0.06,
        transmission: isSoftwareGl ? 0 : darkAmber ? 0.62 : 0.9,
        transparent: true,
        opacity: isSoftwareGl ? (darkAmber ? 0.68 : 0.34) : 1,
        ior: 1.52,
        thickness: darkAmber ? 0.9 : 0.55,
        attenuationColor: new THREE.Color(tintHex),
        attenuationDistance: darkAmber ? 1.1 : 2.8,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        depthWrite: false,
      })
    );

  if (spec.vesselType === 'honey_jar') {
    // --- COMPOSITE HEXAGONAL WILD FOREST HONEY JAR (9 PARTS) ---
    const jarGroup = new THREE.Group();
    jarGroup.position.y = vesselBaseY;
    group.add(jarGroup);

    // 1. Thick glass base foot
    const footGeo = trackGeo(new THREE.CylinderGeometry(0.62, 0.58, 0.14, 6));
    const glassMat = makeGlassMat(spec.glassTint, false);
    const foot = new THREE.Mesh(footGeo, glassMat);
    foot.position.y = 0.07;
    foot.renderOrder = 3;
    jarGroup.add(foot);

    // 2. Luminous golden-amber honey liquid core
    const honeyMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(spec.contentColor),
        emissive: new THREE.Color(spec.secondaryColor),
        emissiveIntensity: 0.22,
        roughness: 0.14,
        metalness: 0.04,
        clearcoat: 0.95,
        clearcoatRoughness: 0.08,
      })
    );
    const honeyCoreGeo = trackGeo(new THREE.CylinderGeometry(0.565, 0.55, 1.24, 6));
    const honeyCore = new THREE.Mesh(honeyCoreGeo, honeyMat);
    honeyCore.position.y = 0.76;
    honeyCore.castShadow = true;
    jarGroup.add(honeyCore);
    registerExplode(honeyCore, 0.28);

    // 3. Meniscus surface ring
    const meniscusGeo = trackGeo(new THREE.CylinderGeometry(0.54, 0.56, 0.06, 24));
    const meniscus = new THREE.Mesh(meniscusGeo, honeyMat);
    meniscus.position.y = 1.39;
    jarGroup.add(meniscus);
    registerExplode(meniscus, 0.34);

    // 4. Outer faceted hexagonal glass body
    const bodyGeo = trackGeo(new THREE.CylinderGeometry(0.64, 0.62, 1.48, 6));
    const body = new THREE.Mesh(bodyGeo, glassMat);
    body.position.y = 0.86;
    body.renderOrder = 3;
    jarGroup.add(body);

    // 5. Glass neck collar
    const neckGeo = trackGeo(new THREE.CylinderGeometry(0.51, 0.56, 0.22, 24));
    const neck = new THREE.Mesh(neckGeo, glassMat);
    neck.position.y = 1.66;
    neck.renderOrder = 3;
    jarGroup.add(neck);

    // 6. Front artisanal apothecary label panel (angled cleanly on front hex face)
    const labelGeo = trackGeo(new THREE.PlaneGeometry(0.62, 0.44));
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.set(0, 0.84, 0.562);
    labelMesh.renderOrder = 4;
    jarGroup.add(labelMesh);

    // 7. Lid assembly (either unbleached linen + jute twine + beeswax seal OR brushed brass for A2 Ghee)
    const lidGroup = new THREE.Group();
    lidGroup.position.y = 1.76;
    jarGroup.add(lidGroup);
    registerExplode(lidGroup, 0.72);

    if (spec.capStyle === 'linen_wax') {
      const linenTex = trackTex(createLinenTexture(maxAnisotropy));
      const linenMat = trackMat(
        new THREE.MeshStandardMaterial({
          map: linenTex,
          roughness: 0.92,
          metalness: 0.0,
        })
      );
      const linenPoints = [
        new THREE.Vector2(0, 0.24),
        new THREE.Vector2(0.53, 0.23),
        new THREE.Vector2(0.58, 0.14),
        new THREE.Vector2(0.63, -0.02),
        new THREE.Vector2(0.71, -0.14),
        new THREE.Vector2(0.65, -0.16),
      ];
      const linenCap = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(linenPoints, 32)), linenMat);
      linenCap.castShadow = true;
      lidGroup.add(linenCap);

      // Braided jute twine loops
      const twineMat = trackMat(
        new THREE.MeshStandardMaterial({ color: '#9E7D54', roughness: 0.95, metalness: 0 })
      );
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.56, 0.022, 10, 36)), twineMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.02 - i * 0.036;
        lidGroup.add(ring);
      }

      // Embossed beeswax seal medallion
      const waxMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color('#C88A2E'),
          roughness: 0.34,
          metalness: 0.08,
          clearcoat: 0.55,
        })
      );
      const seal = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.145, 0.155, 0.045, 20)), waxMat);
      seal.rotation.x = Math.PI / 2;
      seal.position.set(0, -0.09, 0.59);
      lidGroup.add(seal);

      const sealRim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.11, 0.018, 10, 24)), waxMat);
      sealRim.position.set(0, -0.09, 0.614);
      lidGroup.add(sealRim);
    } else {
      const capMain = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.54, 0.54, 0.22, 36)), brassMat);
      capMain.position.y = 0.08;
      capMain.castShadow = true;
      lidGroup.add(capMain);

      const capBevel = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.52, 0.025, 12, 36)), brassMat);
      capBevel.rotation.x = Math.PI / 2;
      capBevel.position.y = 0.19;
      lidGroup.add(capBevel);
    }

    // 8. Carved teakwood honey dipper resting alongside jar on plinth
    const woodMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#8B5A2B',
        roughness: 0.68,
        metalness: 0.02,
      })
    );
    const dipperGroup = new THREE.Group();
    const dipperPoints = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.045, 0.02),
      new THREE.Vector2(0.038, 0.58),
      new THREE.Vector2(0.07, 0.64),
      new THREE.Vector2(0.115, 0.68),
      new THREE.Vector2(0.075, 0.72),
      new THREE.Vector2(0.125, 0.76),
      new THREE.Vector2(0.08, 0.8),
      new THREE.Vector2(0.12, 0.84),
      new THREE.Vector2(0.075, 0.88),
      new THREE.Vector2(0.1, 0.92),
      new THREE.Vector2(0, 0.95),
    ];
    const dipperMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(dipperPoints, 24)), woodMat);
    dipperMesh.castShadow = true;
    dipperGroup.add(dipperMesh);
    dipperGroup.rotation.z = -Math.PI / 2 + 0.08;
    dipperGroup.rotation.y = 0.55;
    dipperGroup.position.set(0.32, 0.1, 0.76);
    jarGroup.add(dipperGroup);
  } else if (spec.vesselType === 'oil_bottle') {
    // --- COMPOSITE DARK AMBER APOTHECARY OIL BOTTLE (8 PARTS) ---
    const bottleGroup = new THREE.Group();
    bottleGroup.position.y = vesselBaseY;
    group.add(bottleGroup);

    const amberGlassMat = makeGlassMat(spec.glassTint, true);

    // 1. Sleek curved-shoulder LatheGeometry apothecary bottle
    const bottlePoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.5, 0.0),
      new THREE.Vector2(0.55, 0.06),
      new THREE.Vector2(0.55, 1.38),
      new THREE.Vector2(0.52, 1.56),
      new THREE.Vector2(0.38, 1.74),
      new THREE.Vector2(0.22, 1.88),
      new THREE.Vector2(0.21, 2.18),
      new THREE.Vector2(0.24, 2.21),
      new THREE.Vector2(0.2, 2.25),
      new THREE.Vector2(0.16, 2.25),
    ];
    const bottleMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(bottlePoints, 44)), amberGlassMat);
    bottleMesh.castShadow = true;
    bottleMesh.renderOrder = 3;
    bottleGroup.add(bottleMesh);

    // 2. Inner golden virgin oil volume
    const oilMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(spec.contentColor),
        emissive: new THREE.Color(spec.secondaryColor),
        emissiveIntensity: 0.18,
        roughness: 0.08,
        metalness: 0.02,
        clearcoat: 1.0,
      })
    );
    const oilPoints = [
      new THREE.Vector2(0, 0.06),
      new THREE.Vector2(0.49, 0.06),
      new THREE.Vector2(0.49, 1.36),
      new THREE.Vector2(0.42, 1.54),
      new THREE.Vector2(0.22, 1.72),
      new THREE.Vector2(0, 1.72),
    ];
    const oilCore = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(oilPoints, 32)), oilMat);
    bottleGroup.add(oilCore);
    registerExplode(oilCore, 0.24);

    // 3. Wrap-around textured cotton label cylinder
    const wrapGeo = trackGeo(new THREE.CylinderGeometry(0.556, 0.556, 0.88, 44, 1, true, -Math.PI * 0.42, Math.PI * 0.84));
    const wrapLabel = new THREE.Mesh(wrapGeo, labelMat);
    wrapLabel.position.y = 0.74;
    wrapLabel.renderOrder = 4;
    bottleGroup.add(wrapLabel);

    // 4. Inner natural cork seal (revealed on explode!)
    const corkTex = trackTex(createCorkTexture(maxAnisotropy));
    const corkMat = trackMat(new THREE.MeshStandardMaterial({ map: corkTex, roughness: 0.9, metalness: 0 }));
    const innerCork = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.165, 0.145, 0.28, 24)), corkMat);
    innerCork.position.y = 2.18;
    bottleGroup.add(innerCork);
    registerExplode(innerCork, 0.46);

    // 5. Brushed antique brass screw cap + knurled neck band
    const capGroup = new THREE.Group();
    capGroup.position.y = 2.26;
    bottleGroup.add(capGroup);
    registerExplode(capGroup, 0.82);

    const capCyl = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.245, 0.245, 0.26, 36)), brassMat);
    capCyl.position.y = 0.06;
    capCyl.castShadow = true;
    capGroup.add(capCyl);

    for (let r = 0; r < 3; r++) {
      const rib = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.246, 0.012, 8, 36)), brassMat);
      rib.rotation.x = Math.PI / 2;
      rib.position.y = -0.02 + r * 0.055;
      capGroup.add(rib);
    }

    // 6. Small glass tasting bowl filled with golden oil beside bottle
    const bowlGroup = new THREE.Group();
    bowlGroup.position.set(0.84, 0, 0.34);
    bottleGroup.add(bowlGroup);

    const bowlPoints = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.22, 0),
      new THREE.Vector2(0.32, 0.09),
      new THREE.Vector2(0.35, 0.24),
      new THREE.Vector2(0.32, 0.24),
      new THREE.Vector2(0.28, 0.08),
      new THREE.Vector2(0, 0.05),
    ];
    const clearGlass = makeGlassMat('#FFFFFF', false);
    const bowlMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(bowlPoints, 32)), clearGlass);
    bowlMesh.renderOrder = 3;
    bowlGroup.add(bowlMesh);

    const poolMesh = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.29, 0.24, 0.11, 28)), oilMat);
    poolMesh.position.y = 0.12;
    bowlGroup.add(poolMesh);
  } else if (spec.vesselType === 'spice_jar') {
    // --- COMPOSITE APOTHECARY WHOLE SPICE JAR + INSTANCED SPICES (8 PARTS) ---
    const spiceGroup = new THREE.Group();
    spiceGroup.position.y = vesselBaseY;
    group.add(spiceGroup);

    const glassMat = makeGlassMat(spec.glassTint, false);

    // 1. Wide-mouth glass apothecary jar (LatheGeometry)
    const jarPoints = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.58, 0),
      new THREE.Vector2(0.64, 0.08),
      new THREE.Vector2(0.64, 1.32),
      new THREE.Vector2(0.6, 1.48),
      new THREE.Vector2(0.49, 1.58),
      new THREE.Vector2(0.49, 1.74),
      new THREE.Vector2(0.52, 1.78),
      new THREE.Vector2(0.47, 1.8),
    ];
    const jarMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(jarPoints, 44)), glassMat);
    jarMesh.renderOrder = 3;
    jarMesh.castShadow = true;
    spiceGroup.add(jarMesh);

    // 2. Inner spice core fill + 135 instanced 3D peppercorns / cardamom pods
    const spiceCoreMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(spec.secondaryColor),
        roughness: 0.88,
        metalness: 0.02,
      })
    );
    const innerCore = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.51, 0.51, 1.18, 24)), spiceCoreMat);
    innerCore.position.y = 0.68;
    spiceGroup.add(innerCore);
    registerExplode(innerCore, 0.24);

    const isPod = product.slug.includes('cardamom') || product.slug.includes('cinnamon');
    const kernelGeo = trackGeo(
      isPod
        ? new THREE.CapsuleGeometry(0.055, 0.11, 5, 8)
        : new THREE.DodecahedronGeometry(0.068, 1)
    );
    const kernelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        roughness: 0.78,
        metalness: 0.04,
      })
    );
    const kernelCount = 136;
    const kernelInst = new THREE.InstancedMesh(kernelGeo, kernelMat, kernelCount);
    const dummy = new THREE.Object3D();
    const baseCol = new THREE.Color(spec.contentColor);
    const altCol = new THREE.Color(spec.secondaryColor);
    const tmpCol = new THREE.Color();

    for (let i = 0; i < kernelCount; i++) {
      const layer = Math.floor(i / 17);
      const angle = (i % 17) * ((Math.PI * 2) / 17) + layer * 0.35;
      const rad = 0.44 + ((i * 19) % 10) * 0.011;
      const y = 0.15 + layer * 0.15 + ((i * 7) % 10) * 0.008;
      dummy.position.set(Math.cos(angle) * rad, y, Math.sin(angle) * rad);
      dummy.rotation.set(i * 0.7, i * 1.1, i * 0.4);
      const s = 0.85 + ((i * 13) % 30) * 0.01;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      kernelInst.setMatrixAt(i, dummy.matrix);
      tmpCol.copy(baseCol).lerp(altCol, ((i * 29) % 100) / 100);
      kernelInst.setColorAt(i, tmpCol);
    }
    kernelInst.instanceMatrix.needsUpdate = true;
    if (kernelInst.instanceColor) kernelInst.instanceColor.needsUpdate = true;
    kernelInst.computeBoundingSphere();
    spiceGroup.add(kernelInst);
    registerExplode(kernelInst, 0.32);

    // 3. Curved parchment label
    const curvedLabelGeo = trackGeo(
      new THREE.CylinderGeometry(0.646, 0.646, 0.68, 36, 1, true, -Math.PI * 0.32, Math.PI * 0.64)
    );
    const curvedLabel = new THREE.Mesh(curvedLabelGeo, labelMat);
    curvedLabel.position.y = 0.76;
    curvedLabel.renderOrder = 4;
    spiceGroup.add(curvedLabel);

    // 4. Brushed solid brass lid + cork gasket
    const lidGroup = new THREE.Group();
    lidGroup.position.y = 1.78;
    spiceGroup.add(lidGroup);
    registerExplode(lidGroup, 0.74);

    const lidCap = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.545, 0.545, 0.25, 40)), brassMat);
    lidCap.position.y = 0.09;
    lidCap.castShadow = true;
    lidGroup.add(lidCap);

    const lidTopRim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.53, 0.018, 12, 40)), brassMat);
    lidTopRim.rotation.x = Math.PI / 2;
    lidTopRim.position.y = 0.21;
    lidGroup.add(lidTopRim);

    const corkTex = trackTex(createCorkTexture(maxAnisotropy));
    const gasketMat = trackMat(new THREE.MeshStandardMaterial({ map: corkTex, roughness: 0.9 }));
    const gasket = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.45, 0.45, 0.07, 32)), gasketMat);
    gasket.position.y = -0.05;
    lidGroup.add(gasket);

    // 5. Handmade hammered brass spice scoop beside jar
    const scoopGroup = new THREE.Group();
    scoopGroup.position.set(-0.78, 0.06, 0.44);
    scoopGroup.rotation.y = 0.7;
    spiceGroup.add(scoopGroup);

    const scoopBowl = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.18, 20, 12, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48)),
      brassMat
    );
    scoopBowl.position.y = 0.14;
    scoopGroup.add(scoopBowl);

    const scoopHandle = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.022, 0.032, 0.52, 12)), brassMat);
    scoopHandle.rotation.z = Math.PI / 2 - 0.18;
    scoopHandle.position.set(0.38, 0.14, 0);
    scoopGroup.add(scoopHandle);
  } else {
    // --- COMPOSITE STONEWARE CROCK FOR STONE-GROUND SPICES (8 PARTS) ---
    const crockGroup = new THREE.Group();
    crockGroup.position.y = vesselBaseY;
    group.add(crockGroup);

    const ceramicMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(spec.glassTint),
        roughness: 0.82,
        metalness: 0.04,
      })
    );

    // 1. Hand-thrown ceramic stoneware body (LatheGeometry with shoulder & rolled lip)
    const crockPoints = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.56, 0),
      new THREE.Vector2(0.65, 0.14),
      new THREE.Vector2(0.68, 0.62),
      new THREE.Vector2(0.66, 1.15),
      new THREE.Vector2(0.54, 1.38),
      new THREE.Vector2(0.58, 1.48),
      new THREE.Vector2(0.54, 1.54),
      new THREE.Vector2(0.46, 1.54),
      new THREE.Vector2(0.46, 1.2),
    ];
    const crockMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(crockPoints, 44)), ceramicMat);
    crockMesh.castShadow = true;
    crockMesh.receiveShadow = true;
    crockGroup.add(crockMesh);

    // 2. Tactile aromatic stone-ground spice mound inside crock
    const spiceTex = trackTex(
      createSpiceGranuleTexture(spec.contentColor, spec.secondaryColor, maxAnisotropy)
    );
    const powderMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: spiceTex,
        roughness: 0.96,
        metalness: 0.0,
      })
    );
    const moundPoints = [
      new THREE.Vector2(0.47, 1.05),
      new THREE.Vector2(0.47, 1.38),
      new THREE.Vector2(0.32, 1.52),
      new THREE.Vector2(0.14, 1.62),
      new THREE.Vector2(0, 1.65),
    ];
    const powderMound = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(moundPoints, 32)), powderMat);
    crockGroup.add(powderMound);
    registerExplode(powderMound, 0.38);

    // 3. Wrap-around label
    const crockLabelGeo = trackGeo(
      new THREE.CylinderGeometry(0.684, 0.674, 0.62, 40, 1, true, -Math.PI * 0.34, Math.PI * 0.68)
    );
    const crockLabel = new THREE.Mesh(crockLabelGeo, labelMat);
    crockLabel.position.y = 0.72;
    crockGroup.add(crockLabel);

    // 4. Tapered natural Portuguese cork stopper
    const corkTex = trackTex(createCorkTexture(maxAnisotropy));
    const corkMat = trackMat(new THREE.MeshStandardMaterial({ map: corkTex, roughness: 0.92, metalness: 0 }));
    const corkGroup = new THREE.Group();
    corkGroup.position.y = 1.48;
    crockGroup.add(corkGroup);
    registerExplode(corkGroup, 0.85);

    const corkPoints = [
      new THREE.Vector2(0, -0.18),
      new THREE.Vector2(0.44, -0.18),
      new THREE.Vector2(0.49, 0.14),
      new THREE.Vector2(0.51, 0.24),
      new THREE.Vector2(0.47, 0.29),
      new THREE.Vector2(0, 0.29),
    ];
    const corkStopper = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(corkPoints, 36)), corkMat);
    corkStopper.castShadow = true;
    corkGroup.add(corkStopper);

    // Brass freshness medallion pinned into cork top
    const corkPin = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.025, 24)), brassMat);
    corkPin.position.y = 0.295;
    corkGroup.add(corkPin);

    // 5. Mini carved dark granite mortar & pestle prop resting beside crock
    const graniteMat = trackMat(
      new THREE.MeshStandardMaterial({ color: '#383B3D', roughness: 0.86, metalness: 0.06 })
    );
    const pestle = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.085, 0.56, 8, 16)), graniteMat);
    pestle.rotation.z = Math.PI / 2 - 0.12;
    pestle.rotation.y = 0.42;
    pestle.position.set(0.84, 0.11, 0.42);
    pestle.castShadow = true;
    crockGroup.add(pestle);
  }

  // --- FLOATING BOTANICAL AROMA SHIMMER MOTES (InstancedMesh) ---
  const particleCount = 26;
  const particleGeo = trackGeo(new THREE.OctahedronGeometry(0.026, 0));
  const particleMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(spec.particleColor),
      emissive: new THREE.Color(spec.particleColor),
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.4,
      transparent: true,
      opacity: 0.85,
    })
  );
  const particleMesh = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
  particleMesh.frustumCulled = false;

  const particleData: Array<{ angle: number; radius: number; yBase: number; speed: number; scale: number }> = [];
  const pDummy = new THREE.Object3D();
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2;
    const radius = 0.92 + (i % 5) * 0.14;
    const yBase = 0.45 + (i % 7) * 0.26;
    const speed = 0.22 + (i % 4) * 0.08;
    const scale = 0.55 + (i % 4) * 0.22;
    particleData.push({ angle, radius, yBase, speed, scale });

    pDummy.position.set(Math.cos(angle) * radius, yBase, Math.sin(angle) * radius);
    pDummy.scale.setScalar(scale);
    pDummy.updateMatrix();
    particleMesh.setMatrixAt(i, pDummy.matrix);
  }
  particleMesh.instanceMatrix.needsUpdate = true;
  group.add(particleMesh);

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return {
    group,
    explodableParts,
    particleMesh,
    particleData,
    dispose,
  };
}
