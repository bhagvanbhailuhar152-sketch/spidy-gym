import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js WebGL 3D scene rendering floating dark cast-iron gym weights
 * (kettlebell, Olympic bumper plate, knurled dumbbell, glowing ember particles)
 * that respond smoothly to cursor parallax in the Hero and rotate on scroll in Story.
 */
export default function Pulse3DCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 11;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Studio Lighting: Cool rim + Signature Warm Orange-Red Gym Rim Light
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff1e6, 2.2);
    keyLight.position.set(5, 7, 8);
    scene.add(keyLight);

    const orangeRim = new THREE.PointLight(0xf0421c, 22, 24);
    orangeRim.position.set(-4.5, 1.5, 5);
    scene.add(orangeRim);

    const warmRightRim = new THREE.PointLight(0xff7b42, 16, 22);
    warmRightRim.position.set(5.5, -2.2, 4.5);
    scene.add(warmRightRim);

    // Shared PBR Materials
    const castIronMat = new THREE.MeshStandardMaterial({
      color: 0x1a1715,
      metalness: 0.78,
      roughness: 0.36,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xb8b2ac,
      metalness: 0.92,
      roughness: 0.22,
    });
    const rubberMat = new THREE.MeshStandardMaterial({
      color: 0x12100f,
      metalness: 0.35,
      roughness: 0.58,
    });
    const accentOrangeMat = new THREE.MeshStandardMaterial({
      color: 0xf0421c,
      emissive: 0x701504,
      metalness: 0.5,
      roughness: 0.35,
    });

    // 1. 3D Kettlebell Group (Right side hero -> sweeps into Story)
    const kettlebell = new THREE.Group();
    const kbBody = new THREE.Mesh(new THREE.SphereGeometry(0.92, 32, 32), castIronMat);
    kbBody.scale.set(1, 0.95, 0.96);
    kettlebell.add(kbBody);

    // Flat machined base
    const kbBase = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.22, 32), castIronMat);
    kbBase.position.y = -0.82;
    kettlebell.add(kbBase);

    // Anodized pulse stripe collar
    const kbStripe = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.045, 16, 48), accentOrangeMat);
    kbStripe.rotation.x = Math.PI / 2;
    kbStripe.position.y = 0.56;
    kettlebell.add(kbStripe);

    // Kettlebell handle arch
    const kbHandle = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.145, 20, 48, Math.PI * 1.15), steelMat);
    kbHandle.position.y = 0.88;
    kbHandle.rotation.z = -Math.PI * 0.075;
    kettlebell.add(kbHandle);

    scene.add(kettlebell);

    // 2. 3D Olympic Weight Plate (Left side hero -> glides across Story)
    const weightPlate = new THREE.Group();
    const plateOuter = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.24, 48), rubberMat);
    plateOuter.rotation.x = Math.PI / 2;
    weightPlate.add(plateOuter);

    const plateRim = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.09, 16, 48), castIronMat);
    weightPlate.add(plateRim);

    const plateInnerRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 14, 40), accentOrangeMat);
    plateInnerRing.position.z = 0.11;
    weightPlate.add(plateInnerRing);

    const plateInnerRingBack = plateInnerRing.clone();
    plateInnerRingBack.position.z = -0.11;
    weightPlate.add(plateInnerRingBack);

    const plateSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.28, 32), steelMat);
    plateSleeve.rotation.x = Math.PI / 2;
    weightPlate.add(plateSleeve);

    scene.add(weightPlate);

    // 3. 3D Knurled Dumbbell (Story left-bottom counterweight)
    const dumbbell = new THREE.Group();
    const dbShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.35, 24), steelMat);
    dbShaft.rotation.z = Math.PI / 2;
    dumbbell.add(dbShaft);

    [-0.65, 0.65].forEach((xPos) => {
      const head = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.36, 6), castIronMat);
      head.rotation.z = Math.PI / 2;
      head.position.x = xPos;
      dumbbell.add(head);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.39, 16), accentOrangeMat);
      cap.rotation.z = Math.PI / 2;
      cap.position.x = xPos;
      dumbbell.add(cap);
    });

    scene.add(dumbbell);

    // 4. Floating Subtle Ember / Chalk Dust Particles
    const particleCount = 75;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 18;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xff6b3d,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Pointer + Scroll state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth pointer lerp
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      // Normalized scroll depth through Hero (0) -> Story (1) -> Rooms (2+)
      const vh = window.innerHeight || 800;
      const scrollRatio = window.scrollY / vh;

      // Fade canvas cleanly once scrolled into Rooms (around 1.85vh) so it stays crisp behind Hero & Story
      const visibility = Math.max(0, Math.min(1, 1 - Math.max(0, scrollRatio - 1.45) * 1.9));
      container.style.opacity = visibility.toFixed(3);
      if (visibility <= 0.01) {
        return;
      }

      const isMobile = window.innerWidth < 768;
      const scaleMult = isMobile ? 0.56 : 1;

      // Kettlebell trajectory: right lower-mid in Hero -> sweeps in & rotates prominently in Story
      const kbX = (isMobile ? 2.1 : 4.2) - Math.sin(Math.min(scrollRatio, 1.5) * 1.2) * (isMobile ? 0.5 : 0.85) + pointer.x * 0.35;
      const kbY = -1.35 + Math.sin(t * 1.1) * 0.14 + scrollRatio * 1.65 + pointer.y * 0.25;
      kettlebell.position.set(kbX, kbY, 0.5);
      kettlebell.scale.setScalar(scaleMult * (0.95 + Math.min(scrollRatio, 1) * 0.18));
      kettlebell.rotation.x = 0.2 + scrollRatio * 1.8 + pointer.y * 0.28;
      kettlebell.rotation.y = -0.5 + t * 0.32 + scrollRatio * 2.9 + pointer.x * 0.45;
      kettlebell.rotation.z = Math.sin(t * 0.7) * 0.12;

      // Weight Plate trajectory: left flank in Hero -> rotates across left side in Story
      const wpX = (isMobile ? -2.0 : -4.4) + scrollRatio * 0.65 + pointer.x * 0.28;
      const wpY = -0.45 + Math.cos(t * 0.9) * 0.14 + scrollRatio * 1.2 + pointer.y * 0.22;
      weightPlate.position.set(wpX, wpY, -0.4);
      weightPlate.scale.setScalar(scaleMult * 0.88);
      weightPlate.rotation.x = 0.45 + scrollRatio * 2.4 + pointer.y * 0.35;
      weightPlate.rotation.y = 0.55 + t * 0.22 + scrollRatio * 1.9 + pointer.x * 0.4;

      // Dumbbell emerges right as user enters Story section
      const dbAppear = Math.max(0, Math.min(1, (scrollRatio - 0.35) * 2.2));
      dumbbell.visible = dbAppear > 0.02;
      dumbbell.position.set(
        (isMobile ? -1.4 : -3.3) + pointer.x * 0.2,
        -2.2 + scrollRatio * 1.85 + Math.sin(t * 1.3) * 0.12,
        0.2
      );
      dumbbell.scale.setScalar(scaleMult * 0.85 * dbAppear);
      dumbbell.rotation.x = t * 0.25 + scrollRatio * 2.2;
      dumbbell.rotation.y = 0.8 + scrollRatio * 2.6 + pointer.x * 0.3;
      dumbbell.rotation.z = 0.35 + scrollRatio * 0.8;

      particles.rotation.y = t * 0.03 + pointer.x * 0.04;
      particles.position.y = Math.sin(t * 0.3) * 0.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-[18] pointer-events-none transition-opacity duration-200"
      aria-hidden="true"
    />
  );
}
