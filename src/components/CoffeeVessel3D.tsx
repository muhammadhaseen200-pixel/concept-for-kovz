import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface CoffeeVessel3DProps {
  activeStageIndex: number;
  accentColorHex: number;
}

const _targetRot = new THREE.Vector2();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function CoffeeVessel3D({
  activeStageIndex,
  accentColorHex,
}: CoffeeVessel3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef(activeStageIndex);
  const accentRef = useRef(accentColorHex);
  const ringMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useEffect(() => {
    stageRef.current = activeStageIndex;
    accentRef.current = accentColorHex;
    if (ringMatRef.current) {
      ringMatRef.current.color.setHex(accentColorHex);
    }
  }, [activeStageIndex, accentColorHex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x160f0b);
    scene.fog = new THREE.FogExp2(0x160f0b, 0.08);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 2.2, 5.4);
    camera.lookAt(0, 0.45, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // 3-Point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xd9d0c3, 0x1a110c, 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(3.5, 5.2, 3.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -3;
      keyLight.shadow.camera.right = 3;
      keyLight.shadow.camera.top = 3;
      keyLight.shadow.camera.bottom = -3;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc5a77d, 1.4);
    rimLight.position.set(-4, 2.8, -3);
    scene.add(rimLight);

    // Procedural Contact Grounding Shadow
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(128, 128, 18, 128, 128, 124);
      grad.addColorStop(0, 'rgba(0,0,0,0.62)');
      grad.addColorStop(0.55, 'rgba(0,0,0,0.22)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 256, 256);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const contactPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 4.2),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.75,
      })
    );
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = -0.02;
    scene.add(contactPlane);

    // Composite Architectural Espresso Vessel Group
    const vesselGroup = new THREE.Group();
    scene.add(vesselGroup);

    const disposables: { dispose: () => void }[] = [shadowTex];

    // 1. Honed Stoneware Saucer
    const saucerProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.68, 0.0),
      new THREE.Vector2(1.18, 0.08),
      new THREE.Vector2(1.24, 0.14),
      new THREE.Vector2(1.18, 0.17),
      new THREE.Vector2(0.65, 0.09),
      new THREE.Vector2(0.0, 0.08),
    ];
    const saucerGeo = new THREE.LatheGeometry(saucerProfile, 56);
    const stonewareMat = new THREE.MeshStandardMaterial({
      color: 0x2f2119,
      roughness: 0.78,
      metalness: 0.06,
    });
    const saucerMesh = new THREE.Mesh(saucerGeo, stonewareMat);
    saucerMesh.receiveShadow = !isSoftwareGl;
    saucerMesh.castShadow = !isSoftwareGl;
    vesselGroup.add(saucerMesh);
    disposables.push(saucerGeo, stonewareMat);

    // 2. Brushed Champagne Brass Inlay Ring on Saucer
    const inlayGeo = new THREE.TorusGeometry(0.92, 0.014, 16, 64);
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: 0xc5a77d,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 0.3,
    });
    const inlayMesh = new THREE.Mesh(inlayGeo, brassMat);
    inlayMesh.rotation.x = Math.PI / 2;
    inlayMesh.position.y = 0.115;
    vesselGroup.add(inlayMesh);
    disposables.push(inlayGeo, brassMat);

    // 3. Fluted Outer Espresso Cup Body
    const cupOuterProfile = [
      new THREE.Vector2(0.0, 0.09),
      new THREE.Vector2(0.42, 0.09),
      new THREE.Vector2(0.46, 0.14),
      new THREE.Vector2(0.58, 0.56),
      new THREE.Vector2(0.65, 1.02),
      new THREE.Vector2(0.66, 1.12),
      new THREE.Vector2(0.60, 1.12),
      new THREE.Vector2(0.53, 0.60),
      new THREE.Vector2(0.40, 0.22),
      new THREE.Vector2(0.0, 0.20),
    ];
    const cupOuterGeo = new THREE.LatheGeometry(cupOuterProfile, 48);
    const cupMat = new THREE.MeshStandardMaterial({
      color: 0x1e1410,
      roughness: 0.65,
      metalness: 0.08,
    });
    const cupMesh = new THREE.Mesh(cupOuterGeo, cupMat);
    cupMesh.castShadow = !isSoftwareGl;
    cupMesh.receiveShadow = !isSoftwareGl;
    vesselGroup.add(cupMesh);
    disposables.push(cupOuterGeo, cupMat);

    // 4. Sculpted Handle
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.60, 0.92, 0),
      new THREE.Vector3(0.92, 0.90, 0),
      new THREE.Vector3(0.94, 0.55, 0),
      new THREE.Vector3(0.54, 0.42, 0),
    ]);
    const handleGeo = new THREE.TubeGeometry(handleCurve, 28, 0.045, 14, false);
    const handleMesh = new THREE.Mesh(handleGeo, brassMat);
    handleMesh.castShadow = !isSoftwareGl;
    vesselGroup.add(handleMesh);
    disposables.push(handleGeo);

    // 5. Velvet Espresso Crema Surface
    const cremaGeo = new THREE.CylinderGeometry(0.575, 0.54, 0.05, 48);
    const cremaMat = new THREE.MeshPhysicalMaterial({
      color: 0x9b6434,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 0.65,
      clearcoatRoughness: 0.25,
    });
    const cremaMesh = new THREE.Mesh(cremaGeo, cremaMat);
    cremaMesh.position.y = 0.97;
    vesselGroup.add(cremaMesh);
    disposables.push(cremaGeo, cremaMat);

    // 6. Orbital Precision Rings (Reacting to active craft stage)
    const orbitalGroup = new THREE.Group();
    orbitalGroup.position.y = 0.68;
    vesselGroup.add(orbitalGroup);

    const ringMat = new THREE.MeshStandardMaterial({
      color: accentRef.current,
      metalness: 0.92,
      roughness: 0.2,
    });
    ringMatRef.current = ringMat;

    const ring1Geo = new THREE.TorusGeometry(1.42, 0.011, 14, 96);
    const ring1 = new THREE.Mesh(ring1Geo, ringMat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    orbitalGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.62, 0.008, 12, 96);
    const ring2 = new THREE.Mesh(ring2Geo, brassMat);
    ring2.rotation.x = -Math.PI * 0.32;
    ring2.rotation.z = Math.PI * 0.2;
    orbitalGroup.add(ring2);
    disposables.push(ring1Geo, ring2Geo, ringMat);

    // 7. Three Sculpted Roasted Coffee Beans on Orbit
    const beanGeo = new THREE.SphereGeometry(0.09, 20, 16);
    beanGeo.scale(0.82, 1.28, 0.62);
    const beanMat = new THREE.MeshStandardMaterial({
      color: 0x3a2315,
      roughness: 0.42,
      metalness: 0.08,
    });
    disposables.push(beanGeo, beanMat);

    const beans: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const bean = new THREE.Mesh(beanGeo, beanMat);
      const angle = (i * Math.PI * 2) / 3;
      bean.position.set(Math.cos(angle) * 1.45, Math.sin(angle * 2) * 0.25, Math.sin(angle) * 1.45);
      bean.rotation.set(i * 0.8, angle, 0.4);
      orbitalGroup.add(bean);
      beans.push(bean);
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer Interaction (Gentle Tilt)
    let isPointerInside = false;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      _targetRot.set(ny * 0.24, nx * 0.45);
      isPointerInside = true;
    };
    const handlePointerLeave = () => {
      isPointerInside = false;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReduced) {
        const targetY = isPointerInside
          ? _targetRot.y + stageRef.current * 0.55
          : elapsed * 0.28 + stageRef.current * 0.65;
        const targetX = isPointerInside ? _targetRot.x : Math.sin(elapsed * 0.5) * 0.06;

        vesselGroup.rotation.y = THREE.MathUtils.damp(
          vesselGroup.rotation.y,
          targetY,
          3.2,
          delta
        );
        vesselGroup.rotation.x = THREE.MathUtils.damp(
          vesselGroup.rotation.x,
          targetX,
          3.5,
          delta
        );

        ring1.rotation.z += delta * (0.28 + stageRef.current * 0.1);
        ring2.rotation.y -= delta * 0.22;
        orbitalGroup.position.y = 0.68 + Math.sin(elapsed * 1.1) * 0.035;

        beans.forEach((b, idx) => {
          b.rotation.x += delta * (0.35 + idx * 0.08);
          b.rotation.y += delta * 0.25;
        });
      }

      renderer.render(scene, camera);

      if (prefersReduced) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);

      disposables.forEach((d) => d.dispose());
      contactPlane.geometry.dispose();
      (contactPlane.material as THREE.Material).dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D ceramic espresso vessel and roast study"
      className="w-full h-[360px] sm:h-[420px] lg:h-[460px] relative cursor-grab active:cursor-grabbing"
    />
  );
}
