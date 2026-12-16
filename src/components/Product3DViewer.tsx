import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  ChevronDown,
  ChevronUp,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { Product } from '../types';
import { buildProduct3DModel, BuiltProductModel } from '../three/productModels';

type LightingPreset = 'morning' | 'studio' | 'gallery';

interface Product3DViewerProps {
  product: Product;
  className?: string;
  compact?: boolean;
}

const _dummy = new THREE.Object3D();
const _targetCamPos = new THREE.Vector3(0, 1.75, 4.15);
const _targetLookAt = new THREE.Vector3(0, 1.05, 0);

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const Product3DViewer: React.FC<Product3DViewerProps> = ({
  product,
  className = '',
  compact = false,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [explodeAmount, setExplodeAmount] = useState(0);
  const [autoSpin, setAutoSpin] = useState(true);
  const [lighting, setLighting] = useState<LightingPreset>('morning');
  const [dockCollapsed, setDockCollapsed] = useState(false);

  // Mutable refs so React UI updates never tear down the WebGL renderer
  const explodeTargetRef = useRef(0);
  const autoSpinRef = useRef(true);
  const lightingRef = useRef<LightingPreset>('morning');
  const resetCameraFlagRef = useRef(false);
  const productRef = useRef(product);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const modelRef = useRef<BuiltProductModel | null>(null);
  const lightsRef = useRef<{
    key: THREE.DirectionalLight;
    hemi: THREE.HemisphereLight;
    rim: THREE.DirectionalLight;
  } | null>(null);
  const isSoftwareGlRef = useRef(false);

  useEffect(() => {
    explodeTargetRef.current = explodeAmount;
  }, [explodeAmount]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    lightingRef.current = lighting;
    const scene = sceneRef.current;
    const lights = lightsRef.current;
    if (!scene || !lights) return;

    if (lighting === 'morning') {
      scene.background = new THREE.Color('#F5F0E6');
      scene.fog = new THREE.Fog('#F5F0E6', 7, 16);
      lights.key.color.set('#FFF1D6');
      lights.key.intensity = 2.45;
      lights.hemi.color.set('#EBF2FF');
      lights.hemi.groundColor.set('#8A6F52');
      lights.hemi.intensity = 0.85;
      lights.rim.color.set('#F5B969');
      lights.rim.intensity = 1.1;
    } else if (lighting === 'studio') {
      scene.background = new THREE.Color('#FAF8F5');
      scene.fog = new THREE.Fog('#FAF8F5', 7, 16);
      lights.key.color.set('#FFFFFF');
      lights.key.intensity = 2.3;
      lights.hemi.color.set('#F8FAFC');
      lights.hemi.groundColor.set('#9E9589');
      lights.hemi.intensity = 0.95;
      lights.rim.color.set('#E2E8F0');
      lights.rim.intensity = 0.95;
    } else {
      scene.background = new THREE.Color('#192820');
      scene.fog = new THREE.Fog('#192820', 7, 16);
      lights.key.color.set('#FFE4B8');
      lights.key.intensity = 2.8;
      lights.hemi.color.set('#476B59');
      lights.hemi.groundColor.set('#121C16');
      lights.hemi.intensity = 0.72;
      lights.rim.color.set('#D99B38');
      lights.rim.intensity = 1.65;
    }
  }, [lighting]);

  // Swap 3D vessel cleanly when product changes without recreating WebGLRenderer
  useEffect(() => {
    productRef.current = product;
    const scene = sceneRef.current;
    const renderer = rendererRef.current;
    if (!scene || !renderer) return;

    if (modelRef.current) {
      scene.remove(modelRef.current.group);
      modelRef.current.dispose();
    }

    const built = buildProduct3DModel(
      product,
      isSoftwareGlRef.current,
      renderer.capabilities.getMaxAnisotropy()
    );
    modelRef.current = built;
    scene.add(built.group);
    setExplodeAmount(0);
    explodeTargetRef.current = 0;
  }, [product]);

  // Initialize Three.js WebGL context once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    isSoftwareGlRef.current = isSoftwareGl;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F5F0E6');
    scene.fog = new THREE.Fog('#F5F0E6', 7, 16);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.copy(_targetCamPos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Procedural RoomEnvironment studio reflection map on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Balanced 3-point warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight('#EBF2FF', '#8A6F52', 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF1D6', 2.45);
    keyLight.position.set(3.6, 5.2, 4.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -3.2;
    keyLight.shadow.camera.right = 3.2;
    keyLight.shadow.camera.top = 3.2;
    keyLight.shadow.camera.bottom = -3.2;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#F5B969', 1.1);
    rimLight.position.set(-3.8, 3.0, -3.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight('#FFF6E5', 2.6, 3.2, 2.2);
      softbox.position.set(-2.6, 2.8, 2.4);
      softbox.lookAt(0, 1.0, 0);
      scene.add(softbox);
    }

    lightsRef.current = { key: keyLight, hemi: hemiLight, rim: rimLight };

    // Ground surface shadow catcher
    const floorGeo = new THREE.CircleGeometry(7, 48);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.16 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.002;
    floor.receiveShadow = true;
    scene.add(floor);

    // OrbitControls tuned for mobile-first touch drag & pinch zoom
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(_targetLookAt);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.4;
    controls.maxDistance = 6.2;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.rotateSpeed = 0.75;
    controls.zoomSpeed = 0.8;

    const onControlStart = () => {
      resetCameraFlagRef.current = false;
    };
    controls.addEventListener('start', onControlStart);

    // Build initial product 3D vessel
    const initialModel = buildProduct3DModel(
      productRef.current,
      isSoftwareGl,
      renderer.capabilities.getMaxAnisotropy()
    );
    modelRef.current = initialModel;
    scene.add(initialModel.group);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(100, Math.floor(entry.contentRect.width));
        const h = Math.max(100, Math.floor(entry.contentRect.height));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    let currentExplode = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min(0.08, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += delta;

      const activeModel = modelRef.current;
      if (activeModel) {
        // Gentle turntable showcase rotation & subtle levitation breathing
        if (autoSpinRef.current) {
          activeModel.group.rotation.y += delta * 0.42;
        }

        // Smooth damped exploded-view layer separation
        currentExplode = THREE.MathUtils.damp(
          currentExplode,
          explodeTargetRef.current,
          6.5,
          delta
        );
        for (let i = 0; i < activeModel.explodableParts.length; i++) {
          const part = activeModel.explodableParts[i];
          part.object.position.y = part.baseY + part.offsetY * currentExplode;
        }

        // Drifting golden botanical aroma motes
        const pData = activeModel.particleData;
        for (let i = 0; i < pData.length; i++) {
          const p = pData[i];
          const a = p.angle + elapsed * p.speed;
          const bob = Math.sin(elapsed * 1.4 + i) * 0.08;
          _dummy.position.set(
            Math.cos(a) * p.radius,
            p.yBase + bob + currentExplode * 0.22,
            Math.sin(a) * p.radius
          );
          _dummy.rotation.set(elapsed * 0.6 + i, elapsed * 0.9, 0);
          _dummy.scale.setScalar(p.scale * (0.85 + Math.sin(elapsed * 2 + i) * 0.15));
          _dummy.updateMatrix();
          activeModel.particleMesh.setMatrixAt(i, _dummy.matrix);
        }
        activeModel.particleMesh.instanceMatrix.needsUpdate = true;
      }

      if (resetCameraFlagRef.current) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 6, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 6, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 6, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLookAt.x, 6, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLookAt.y, 6, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLookAt.z, 6, delta);
        if (camera.position.distanceTo(_targetCamPos) < 0.02) {
          resetCameraFlagRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      if (modelRef.current) {
        scene.remove(modelRef.current.group);
        modelRef.current.dispose();
        modelRef.current = null;
      }
      floorGeo.dispose();
      floorMat.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRef.current = null;
      rendererRef.current = null;
      lightsRef.current = null;
    };
  }, []);

  const isDarkStage = lighting === 'gallery';

  const handleResetView = () => {
    setExplodeAmount(0);
    resetCameraFlagRef.current = true;
    if (modelRef.current) {
      modelRef.current.group.rotation.y = 0;
    }
  };

  return (
    <div
      className={`relative overflow-hidden select-none ${
        isDarkStage ? 'bg-[#192820]' : 'bg-[#F5F0E6]'
      } ${className}`}
    >
      {/* Dedicated empty WebGL mount container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D view of ${product.name}`}
      />

      {/* Minimal unobtrusive top-left interactive hint */}
      <div
        className={`pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-medium tracking-wide ${
          isDarkStage
            ? 'bg-[#121E18]/85 text-[#FAF8F5]'
            : 'bg-white/90 text-[#1E293B]'
        }`}
      >
        Drag to spin · Pinch to zoom
      </div>

      {/* Collapsible Bottom Control Dock (Zero Center Occlusion, No backdrop-filter over WebGL) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-20px)] max-w-[560px] flex flex-col items-center z-10">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className={`mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
            isDarkStage
              ? 'bg-[#121E18] text-[#FAF8F5] border border-white/15 hover:bg-[#1B3B2B]'
              : 'bg-white text-[#1E293B] border border-[#E2D9C8] hover:bg-[#FAF8F5]'
          }`}
          aria-expanded={!dockCollapsed}
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>3D Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div
            className={`w-full rounded-xl border px-3 py-2.5 shadow-sm transition-colors ${
              isDarkStage
                ? 'bg-[#121E18] border-white/15 text-[#FAF8F5]'
                : 'bg-white border-[#E5DEC9] text-[#1E293B]'
            }`}
          >
            <div className={`flex flex-wrap items-center justify-between gap-2.5 ${compact ? 'text-xs' : 'text-xs'}`}>
              {/* Exploded-View Layer Slider */}
              <label className="flex items-center gap-2 flex-1 min-w-[140px]">
                <Layers className="w-3.5 h-3.5 text-[#C88A2E] shrink-0" />
                <span className="whitespace-nowrap font-medium">Layers</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={explodeAmount}
                  onChange={(e) => setExplodeAmount(parseFloat(e.target.value))}
                  aria-label="Inspect packaging layers"
                  className="w-full accent-[#1B3B2B] h-1.5 cursor-pointer"
                />
              </label>

              {/* Compact Action Controls */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setAutoSpin((s) => !s)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    autoSpin
                      ? 'bg-[#1B3B2B] text-white'
                      : isDarkStage
                        ? 'bg-white/10 text-[#FAF8F5] hover:bg-white/20'
                        : 'bg-[#F3EFE8] text-[#1E293B] hover:bg-[#E7E0D3]'
                  }`}
                  title={autoSpin ? 'Pause rotation' : 'Resume rotation'}
                >
                  {autoSpin ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>Spin</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLighting((prev) =>
                      prev === 'morning' ? 'studio' : prev === 'studio' ? 'gallery' : 'morning'
                    )
                  }
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isDarkStage
                      ? 'bg-white/10 text-[#FAF8F5] hover:bg-white/20'
                      : 'bg-[#F3EFE8] text-[#1E293B] hover:bg-[#E7E0D3]'
                  }`}
                  title="Switch studio lighting"
                >
                  <Sun className="w-3.5 h-3.5 text-[#C88A2E]" />
                  <span className="capitalize">{lighting}</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetView}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    isDarkStage
                      ? 'bg-white/10 text-[#FAF8F5] hover:bg-white/20'
                      : 'bg-[#F3EFE8] text-[#1E293B] hover:bg-[#E7E0D3]'
                  }`}
                  aria-label="Reset 3D camera"
                  title="Reset view"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
