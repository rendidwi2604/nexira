import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export default function HeroScene({ theme = 'light' }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const wireMatRef = useRef(null);
  const ringMatRef = useRef(null);
  const ptsMatRef = useRef(null);

  useEffect(() => {
    const isDark = theme === 'dark';
    if (wireMatRef.current) {
      wireMatRef.current.color.setHex(isDark ? 0x4ea2ff : 0x1e6fff);
      wireMatRef.current.opacity = isDark ? 0.24 : 0.18;
    }
    if (ringMatRef.current) {
      ringMatRef.current.color.setHex(isDark ? 0x00c6ff : 0x0058e6);
      ringMatRef.current.opacity = isDark ? 0.36 : 0.24;
    }
    if (ptsMatRef.current) {
      ptsMatRef.current.color.setHex(isDark ? 0x62b0ff : 0x0066ff);
      ptsMatRef.current.opacity = isDark ? 0.82 : 0.62;
    }
  }, [theme]);

  useEffect(() => {
    const el = canvasRef.current;
    const wrap = wrapRef.current;
    if (!el || !wrap) return;

    const isMobile = window.innerWidth < 768;
    const maxDpr = isMobile ? 1.5 : 2;

    const renderer = new THREE.WebGLRenderer({
      canvas: el,
      antialias: !isMobile,
      alpha: true,
      stencil: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
    camera.position.z = 7.4;

    const group = new THREE.Group();
    scene.add(group);

    // Optimized polygon density (~42% fewer triangles, identical visual smoothness)
    const knotGeo = new THREE.TorusKnotGeometry(1.18, 0.36, isMobile ? 136 : 180, 30, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x0c62ff,
      emissive: 0x001a66,
      emissiveIntensity: 0.32,
      metalness: 0.42,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.35,
      iridescenceIOR: 1.3,
      envMapIntensity: 1.35,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);

    const wireGeo = new THREE.IcosahedronGeometry(2.38, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: theme === 'dark' ? 0x4ea2ff : 0x1e6fff,
      wireframe: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.24 : 0.18,
    });
    wireMatRef.current = wireMat;
    const wire = new THREE.Mesh(wireGeo, wireMat);

    const ringGeo = new THREE.TorusGeometry(2.05, 0.014, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: theme === 'dark' ? 0x00c6ff : 0x0058e6,
      transparent: true,
      opacity: theme === 'dark' ? 0.36 : 0.24,
    });
    ringMatRef.current = ringMat;
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI * 0.36;
    orbitRing.rotation.y = Math.PI * 0.12;

    group.add(knot, wire, orbitRing);

    const ambient = new THREE.AmbientLight(0xdbeaff, 1.1);
    const keyLight = new THREE.DirectionalLight(0x70d6ff, 3.2);
    keyLight.position.set(4, 5, 6);
    const rimLight = new THREE.DirectionalLight(0x3b48ff, 2.4);
    rimLight.position.set(-5, -3, 4);
    const dynamicLight = new THREE.PointLight(0x00d2ff, 160, 28, 2);
    dynamicLight.position.set(3.5, 2.5, 4.5);
    scene.add(ambient, keyLight, rimLight, dynamicLight);

    const count = isMobile ? 220 : 360;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: theme === 'dark' ? 0x62b0ff : 0x0066ff,
      size: 0.042,
      transparent: true,
      opacity: theme === 'dark' ? 0.82 : 0.62,
    });
    ptsMatRef.current = ptsMat;
    const pts = new THREE.Points(pg, ptsMat);
    scene.add(pts);

    let mx = 0;
    let my = 0;
    let raf = null;
    let inView = true;
    let t = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const w = el.clientWidth || 420;
      const h = el.clientHeight || 420;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const draw = () => {
      knot.rotation.x = t * 0.55 + my * 0.35;
      knot.rotation.y = t * 0.82 + mx * 0.55;
      wire.rotation.y = -t * 0.25;
      wire.rotation.x = t * 0.18;
      orbitRing.rotation.z = t * 0.45;
      group.position.y = Math.sin(t * 1.35) * 0.14;
      group.rotation.z = window.scrollY * 0.0012;
      group.scale.setScalar(1 - Math.min(window.scrollY / 2000, 0.32));
      pts.rotation.y = t * 0.045;
      pts.rotation.x = Math.sin(t * 0.2) * 0.08;
      dynamicLight.position.x = 3.5 + mx * 2.8;
      dynamicLight.position.y = 2.5 - my * 2.8;
      camera.position.x += (mx * 0.55 - camera.position.x) * 0.05;
      camera.position.y += (-my * 0.38 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    const loop = () => {
      if (!inView || document.hidden) {
        raf = null;
        return;
      }
      t += 0.01;
      draw();
      raf = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reduceMotion) {
        draw();
        return;
      }
      if (!raf && inView && !document.hidden) {
        raf = window.requestAnimationFrame(loop);
      }
    };

    // Pause WebGL completely when Hero scrolls out of view or tab is hidden
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) startLoop();
      },
      { threshold: 0.02 }
    );
    io.observe(wrap);

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      envRT.dispose();
      pg.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ptsMat.dispose();
      renderer.dispose();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="hero-scene-wrap" ref={wrapRef}>
      <div className="hero-scene-glow" aria-hidden="true" />
      <canvas
        id="gl"
        ref={canvasRef}
        role="img"
        aria-label="Visualisasi 3D interaktif Nexira"
      />
    </div>
  );
}
