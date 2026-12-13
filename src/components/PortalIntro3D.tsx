import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { STUDIO_MEDIA } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface PortalIntro3DProps {
  mode: 'fullscreen' | 'embedded';
  onComplete?: () => void;
  onSkip?: () => void;
}

const SEQUENCE_DURATION = 5.6;

function detectSoftwareWebGL(renderer: THREE.WebGLRenderer): boolean {
  try {
    const gl = renderer.getContext();
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (!debugInfo) return false;
    const rendererStr = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return false;
  }
}

function createArchitecturalGate(
  width: number,
  height: number,
  thickness: number,
  depth: number,
  frameMaterial: THREE.Material,
  trimMaterial: THREE.Material
): THREE.Group {
  const gate = new THREE.Group();

  const verticalGeo = new THREE.BoxGeometry(thickness, height, depth);
  const horizontalGeo = new THREE.BoxGeometry(width + thickness * 2, thickness, depth);
  const trimGeo = new THREE.BoxGeometry(width - 0.04, 0.015, depth * 0.65);

  const leftPillar = new THREE.Mesh(verticalGeo, frameMaterial);
  leftPillar.position.x = -(width / 2 + thickness / 2);

  const rightPillar = new THREE.Mesh(verticalGeo, frameMaterial);
  rightPillar.position.x = width / 2 + thickness / 2;

  const topBeam = new THREE.Mesh(horizontalGeo, frameMaterial);
  topBeam.position.y = height / 2 + thickness / 2;

  const bottomBeam = new THREE.Mesh(horizontalGeo, frameMaterial);
  bottomBeam.position.y = -(height / 2 + thickness / 2);

  const topTrim = new THREE.Mesh(trimGeo, trimMaterial);
  topTrim.position.y = height / 2 - 0.01;

  const bottomTrim = new THREE.Mesh(trimGeo, trimMaterial);
  bottomTrim.position.y = -(height / 2 - 0.01);

  gate.add(leftPillar, rightPillar, topBeam, bottomBeam, topTrim, bottomTrim);
  return gate;
}

export default function PortalIntro3D({ mode, onComplete, onSkip }: PortalIntro3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showWordmark, setShowWordmark] = useState(mode === 'embedded');
  const [isDissolving, setIsDissolving] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced && mode === 'fullscreen') {
      setPhaseIndex(4);
      setProgress(100);
      setShowWordmark(true);
      const timer = window.setTimeout(() => {
        setIsDissolving(true);
        window.setTimeout(() => onCompleteRef.current?.(), 450);
      }, 900);
      return () => window.clearTimeout(timer);
    }

    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL(renderer);
    if (isSoftwareGl) {
      renderer.dispose();
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: false,
          alpha: false,
          powerPreference: 'default',
        });
      } catch {
        setWebglUnavailable(true);
        return;
      }
    }

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x08090b, 1);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x08090b);
    scene.fog = new THREE.FogExp2(0x08090b, mode === 'fullscreen' ? 0.045 : 0.055);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 80);
    camera.position.set(0, 0, mode === 'fullscreen' ? 7.8 : 6.4);

    // Environment reflections using RoomEnvironment + PMREMGenerator
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    // Calibrated studio lighting matching strict NEXORA palette
    const ambientLight = new THREE.AmbientLight(0x1c292a, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xe2efeb, 2.2);
    keyLight.position.set(4.5, 5.5, 6);
    scene.add(keyLight);

    const tealRimLight = new THREE.PointLight(0x438a86, 6.5, 22, 1.5);
    tealRimLight.position.set(-4.5, 1.2, -3.5);
    scene.add(tealRimLight);

    const silverRimLight = new THREE.PointLight(0xaeb8c2, 4.5, 20, 1.4);
    silverRimLight.position.set(4.0, -2.5, -2.0);
    scene.add(silverRimLight);

    // 1. Sculptural Liquid Chrome Core (custom GLSL vertex displacement on high-res icosahedron)
    const liquidGroup = new THREE.Group();
    scene.add(liquidGroup);

    const coreGeo = new THREE.IcosahedronGeometry(1.22, isSoftwareGl ? 3 : 5);
    const liquidUniforms = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
    };

    const liquidMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xd6e0e6),
      metalness: 1.0,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.7,
      iridescence: 0.14,
      iridescenceIOR: 1.32,
    });

    liquidMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = liquidUniforms.uTime;
      shader.uniforms.uMorph = liquidUniforms.uMorph;
      shader.vertexShader =
        'uniform float uTime;\nuniform float uMorph;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <beginnormal_vertex>',
        `
        #include <beginnormal_vertex>
        float nFreq = 2.4;
        float nWave = sin(position.x * nFreq + uTime * 1.45) * cos(position.y * nFreq - uTime * 1.15) * sin(position.z * nFreq + uTime * 0.95);
        objectNormal = normalize(objectNormal + position * (0.28 * nWave));
        `
      );
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        float flowA = sin(position.x * 2.8 + uTime * 1.5) * cos(position.y * 2.5 - uTime * 1.2);
        float flowB = cos(position.z * 3.1 + uTime * 1.1) * sin(position.x * 1.9 - uTime * 0.85);
        float disp = (flowA * 0.24 + flowB * 0.16) * (1.0 - uMorph * 0.35);
        transformed += normal * disp;
        transformed.xy *= (1.0 + uMorph * 0.55);
        transformed.z *= (1.0 - uMorph * 0.42);
        `
      );
    };

    const coreMesh = new THREE.Mesh(coreGeo, liquidMaterial);
    liquidGroup.add(coreMesh);

    // 2. Flowing Intertwined Liquid Chrome Ribbons (TubeGeometry along 3D Lissajous curves)
    const ribbonMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xaeb8c2),
      metalness: 0.98,
      roughness: 0.08,
      clearcoat: 0.9,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.6,
    });

    const ribbonMeshes: THREE.Mesh[] = [];
    for (let r = 0; r < 2; r++) {
      const pts: THREE.Vector3[] = [];
      const phaseOffset = r * Math.PI * 0.5;
      const segments = 72;
      for (let i = 0; i <= segments; i++) {
        const t = (i / segments) * Math.PI * 2;
        const x = Math.sin(t * 2 + phaseOffset) * 1.85;
        const y = Math.cos(t * 3 - phaseOffset) * 1.25;
        const z = Math.sin(t + phaseOffset) * 1.15;
        pts.push(new THREE.Vector3(x, y, z));
      }
      const curve = new THREE.CatmullRomCurve3(pts, true);
      const tubeGeo = new THREE.TubeGeometry(curve, isSoftwareGl ? 64 : 112, 0.065, 12, true);
      const ribbon = new THREE.Mesh(tubeGeo, ribbonMaterial);
      liquidGroup.add(ribbon);
      ribbonMeshes.push(ribbon);
    }

    // 3. Dimensional Architectural Infinite Portal Corridor
    const portalGroup = new THREE.Group();
    scene.add(portalGroup);

    const gateFrameMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x555d66),
      metalness: 0.95,
      roughness: 0.18,
      clearcoat: 0.55,
      envMapIntensity: 1.35,
    });

    const gateTrimMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x438a86),
      emissive: new THREE.Color(0x1c292a),
      emissiveIntensity: 0.9,
      metalness: 0.7,
      roughness: 0.25,
    });

    const gates: THREE.Group[] = [];
    const gateCount = mode === 'fullscreen' ? 11 : 8;
    for (let i = 0; i < gateCount; i++) {
      const w = 3.2 + i * 0.18;
      const h = 4.2 + i * 0.24;
      const gate = createArchitecturalGate(
        w,
        h,
        0.11,
        0.22,
        gateFrameMaterial,
        gateTrimMaterial
      );
      gate.position.z = -i * 2.1 - 1.5;
      gate.rotation.z = i * 0.035;
      portalGroup.add(gate);
      gates.push(gate);
    }

    // Pointer tracking for subtle parallax
    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      pointerY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      if (!container || !renderer) return;
      const w = Math.max(container.clientWidth, 300);
      const h = Math.max(container.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Context Loss handling
    let contextLost = false;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      contextLost = false;
      setWebglUnavailable(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    // Pre-allocated animation state & timers
    const clock = new THREE.Clock();
    let rafId = 0;
    let timeoutId = 0;
    let disposed = false;
    let completed = false;
    let lastUiUpdate = 0;

    const tick = () => {
      if (disposed || !renderer) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!contextLost) {
        liquidUniforms.uTime.value = elapsed;

        if (mode === 'fullscreen') {
          // Sequence timeline (0 -> 5.6s)
          const tNorm = Math.min(elapsed / SEQUENCE_DURATION, 1);

          // Stage 1: 0-0.65s dark opening -> ramp light exposure
          const darkFade = THREE.MathUtils.smoothstep(elapsed, 0.05, 0.85);
          keyLight.intensity = 2.2 * darkFade;
          tealRimLight.intensity = 6.5 * darkFade;
          silverRimLight.intensity = 4.5 * darkFade;

          // Stage 2 -> 3: 0.7s-3.3s liquid metal transforms & parts into portal
          const morphT = THREE.MathUtils.smoothstep(elapsed, 1.9, 3.4);
          liquidUniforms.uMorph.value = morphT;

          // Scale & spread liquid ribbons outward to frame the portal
          const coreScale = THREE.MathUtils.lerp(1.0, 2.2, morphT);
          coreMesh.scale.setScalar(coreScale);
          coreMesh.rotation.y = elapsed * 0.45;
          coreMesh.rotation.x = Math.sin(elapsed * 0.4) * 0.25;

          ribbonMeshes.forEach((ribbon, idx) => {
            const spread = 1 + morphT * 1.1;
            ribbon.scale.set(spread, spread, 1 - morphT * 0.4);
            ribbon.rotation.z = elapsed * (idx === 0 ? 0.35 : -0.28);
            ribbon.rotation.y = elapsed * (idx === 0 ? 0.2 : -0.32);
          });

          // Gates converge & brighten as portal forms
          gates.forEach((gate, i) => {
            const targetScale = THREE.MathUtils.lerp(0.25, 1.0, morphT);
            gate.scale.setScalar(targetScale);
            gate.rotation.z = i * 0.035 + Math.sin(elapsed * 0.5 + i * 0.2) * 0.04;
          });

          // Stage 4: 3.1s-4.8s camera glides through the portal
          const glideT = THREE.MathUtils.smoothstep(elapsed, 2.9, 4.9);
          const targetCamZ = THREE.MathUtils.lerp(7.8, -11.5, glideT);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 4.0, delta);
          camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerX * 0.45, 3.5, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, pointerY * 0.3, 3.5, delta);
          camera.lookAt(pointerX * 0.15, pointerY * 0.1, camera.position.z - 6);

          // Stage 5 & 6 UI state sync throttled to ~15fps for React smoothness
          if (elapsed - lastUiUpdate > 0.06 || tNorm >= 1) {
            lastUiUpdate = elapsed;
            setProgress(Math.round(tNorm * 100));

            if (elapsed < 0.7) setPhaseIndex(0);
            else if (elapsed < 2.0) setPhaseIndex(1);
            else if (elapsed < 3.1) setPhaseIndex(2);
            else if (elapsed < 4.2) setPhaseIndex(3);
            else setPhaseIndex(4);

            if (elapsed >= 3.85) setShowWordmark(true);
            if (elapsed >= 5.15) setIsDissolving(true);
          }

          if (elapsed >= SEQUENCE_DURATION && !completed) {
            completed = true;
            onCompleteRef.current?.();
            return;
          }
        } else {
          // Embedded interactive infinite portal loop inside section #opening
          liquidUniforms.uMorph.value = 0.45 + Math.sin(elapsed * 0.55) * 0.15;
          coreMesh.rotation.y = elapsed * 0.25;
          coreMesh.rotation.x = Math.sin(elapsed * 0.35) * 0.18;

          ribbonMeshes.forEach((ribbon, idx) => {
            ribbon.rotation.z = elapsed * (idx === 0 ? 0.22 : -0.18);
            ribbon.rotation.x = elapsed * (idx === 0 ? 0.14 : -0.12);
          });

          gates.forEach((gate, i) => {
            gate.position.z = ((gate.position.z + delta * 1.4 + 1.5) % (gateCount * 2.1)) - (gateCount * 2.1 - 1.5);
            if (gate.position.z > 1.2) {
              gate.position.z -= gateCount * 2.1;
            }
            gate.rotation.z = i * 0.04 + elapsed * 0.06 * (i % 2 === 0 ? 1 : -1);
          });

          camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerX * 0.55, 3.2, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, pointerY * 0.4, 3.2, delta);
          camera.lookAt(0, 0, -4);
        }

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        timeoutId = window.setTimeout(tick, 80);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      timeoutId = window.setTimeout(tick, 40);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      // Thorough GPU resource disposal
      coreGeo.dispose();
      liquidMaterial.dispose();
      ribbonMeshes.forEach((mesh) => mesh.geometry.dispose());
      ribbonMaterial.dispose();
      gates.forEach((gate) => {
        gate.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
          }
        });
      });
      gateFrameMaterial.dispose();
      gateTrimMaterial.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer?.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [mode]);

  const phaseLabels = [
    '01 · ABSOLUTE DARK OPENING',
    '02 · FLOWING LIQUID CHROME',
    '03 · ARCHITECTURAL PORTAL',
    '04 · PORTAL TRANSIT',
    '05 · NEXORA STUDIO',
  ];

  const handleSkipClick = () => {
    if (isDissolving) return;
    setIsDissolving(true);
    window.setTimeout(() => {
      onSkip?.();
    }, 280);
  };

  if (mode === 'embedded') {
    return (
      <div className="relative w-full h-full bg-midnight-black overflow-hidden">
        {webglUnavailable ? (
          <ResilientImage
            src={STUDIO_MEDIA.portalPoster}
            alt="Reflective liquid chrome architectural portal receding into infinite dark spatial depth"
            className="w-full h-full object-cover portal-breath select-none opacity-85"
            label="LIQUID CHROME PORTAL"
            loading="eager"
          />
        ) : (
          <div ref={containerRef} className="w-full h-full" aria-hidden="true" />
        )}

        <div className="absolute inset-0 bg-midnight-black/35 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
          <span className="font-display text-4xl md:text-6xl lg:text-[72px] leading-none text-ice-white tracking-[0.22em] uppercase">
            NEXORA
          </span>
          <span className="font-label text-xs md:text-sm text-ice-silver tracking-[0.36em] uppercase mt-2">
            STUDIO
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="NEXORA STUDIO 3D Portal Introduction"
      aria-modal="true"
      className={`fixed inset-0 z-50 bg-midnight-black flex flex-col justify-between transition-opacity duration-700 ${
        isDissolving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* 3D Canvas or Fallback Layer */}
      <div className="absolute inset-0">
        {webglUnavailable ? (
          <ResilientImage
            src={STUDIO_MEDIA.portalPoster}
            alt="Liquid chrome architectural portal"
            className="w-full h-full object-cover portal-breath opacity-80"
            label="LIQUID CHROME PORTAL"
            loading="eager"
          />
        ) : (
          <div ref={containerRef} className="w-full h-full" />
        )}
      </div>

      {/* Top Architectural Chrome Controls */}
      <div className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6 border-b border-outline-variant/60">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
          <span className="font-label text-[11px] md:text-xs tracking-[1.6px] text-ice-silver uppercase">
            LIQUID CHROME × INFINITE PORTAL
          </span>
        </div>

        <button
          type="button"
          onClick={handleSkipClick}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-midnight-black/80 text-ice-white border border-titanium hover:border-primary hover:text-primary transition-colors duration-200 font-label text-xs tracking-[1.6px] uppercase cursor-pointer"
        >
          SKIP INTRO
        </button>
      </div>

      {/* Center Stage Typography (Stage 5) */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
        <div
          className={`transition-all duration-700 ease-out transform ${
            showWordmark ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'
          }`}
        >
          <p className="font-display text-5xl sm:text-6xl md:text-[84px] leading-none text-ice-white tracking-[0.22em] uppercase">
            NEXORA
          </p>
          <p className="font-label text-xs sm:text-sm md:text-base text-ice-silver tracking-[0.42em] uppercase mt-3">
            STUDIO
          </p>
        </div>
      </div>

      {/* Bottom Sequence Telemetry */}
      <div className="relative z-10 px-6 md:px-12 py-6 border-t border-outline-variant/60">
        <div className="flex items-center justify-between text-[11px] font-label tracking-[1.6px] text-ice-silver uppercase mb-3">
          <span>{phaseLabels[phaseIndex]}</span>
          <span>{String(progress).padStart(2, '0')}%</span>
        </div>
        <div className="w-full h-[2px] bg-outline-variant overflow-hidden">
          <div
            className="h-full bg-primary transition-[width] duration-150 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
