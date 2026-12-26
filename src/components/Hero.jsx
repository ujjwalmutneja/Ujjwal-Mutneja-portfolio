import { useCallback, useRef } from 'react';
import * as THREE from 'three';
import { useThreeCanvas } from '../hooks/useThreeCanvas';
import { useTiltHandlers } from '../hooks/useTiltCard';

export default function Hero() {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const bgLayerRef = useRef(null);
  const hud1Ref = useRef(null);
  const hud2Ref = useRef(null);
  const hud3Ref = useRef(null);
  const tilt = useTiltHandlers();

  const setupHeroScene = useCallback((canvas) => {
    const hScene = new THREE.Scene();
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    const hCam = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
    hCam.position.set(0, 0.2, 6.4);

    const hRen = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    hRen.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    hRen.setSize(width, height, false);

    const heroGroup = new THREE.Group();
    heroGroup.position.set(1.6, 0, 0);
    hScene.add(heroGroup);

    const objGeos = [
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.CylinderGeometry(0.24, 0.24, 0.24, 6),
      new THREE.TetrahedronGeometry(0.28, 0),
      new THREE.IcosahedronGeometry(0.26, 0),
    ];
    const objColors = [0x38bdf8, 0x3ce0fb, 0xd0bcff];
    const floatingObjects = [];
    const nodePositions = [];

    for (let k = 0; k < 12; k += 1) {
      const mesh = new THREE.Mesh(
        objGeos[k % objGeos.length],
        new THREE.MeshBasicMaterial({
          color: objColors[k % objColors.length],
          wireframe: true,
          transparent: true,
          opacity: 0.45,
        })
      );
      const px = (Math.random() - 0.35) * 8.5;
      const py = (Math.random() - 0.5) * 5.2;
      const pz = (Math.random() - 0.5) * 3.6;
      mesh.position.set(px, py, pz);
      nodePositions.push(new THREE.Vector3(px, py, pz));
      floatingObjects.push({ mesh, speed: 0.003 + Math.random() * 0.005 });
      heroGroup.add(mesh);
    }

    const linePoints = [];
    for (let a = 0; a < nodePositions.length - 1; a += 1) {
      linePoints.push(nodePositions[a], nodePositions[a + 1]);
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const lineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16 });
    heroGroup.add(new THREE.LineSegments(lineGeo, lineMat));

    const pCount = 260;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount * 3; i += 1) {
      pPos[i] = (Math.random() - 0.5) * 16;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pCloud = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0x3ce0fb, size: 0.038, transparent: true, opacity: 0.6 })
    );
    hScene.add(pCloud);

    let mx = 0;
    let my = 0;
    const onWindowMouseMove = (ev) => {
      mx = (ev.clientX / window.innerWidth - 0.5) * 0.45;
      my = (ev.clientY / window.innerHeight - 0.5) * 0.45;
    };
    const onResize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      hCam.aspect = w / h;
      hCam.updateProjectionMatrix();
      hRen.setSize(w, h, false);
    };

    window.addEventListener('mousemove', onWindowMouseMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return {
      tick: (reducedMotion) => {
        if (!reducedMotion) {
          pCloud.rotation.y += 0.0005;
          floatingObjects.forEach((item) => {
            item.mesh.rotation.x += item.speed;
            item.mesh.rotation.y += item.speed;
          });
          heroGroup.rotation.y += (mx - heroGroup.rotation.y) * 0.04;
          heroGroup.rotation.x += (my - heroGroup.rotation.x) * 0.04;
        }
        hRen.render(hScene, hCam);
      },
      cleanup: () => {
        window.removeEventListener('mousemove', onWindowMouseMove);
        window.removeEventListener('resize', onResize);
        objGeos.forEach((g) => g.dispose());
        lineGeo.dispose();
        pGeo.dispose();
        hRen.dispose();
      },
    };
  }, []);

  useThreeCanvas(canvasRef, setupHeroScene);

  const handleHeroMouseMove = (e) => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    [
      { ref: bgLayerRef, depth: 0.35 },
      { ref: hud1Ref, depth: 0.75 },
      { ref: hud2Ref, depth: 1.1 },
      { ref: hud3Ref, depth: 1.45 },
    ].forEach(({ ref, depth }) => {
      if (!ref.current) return;
      const tx = (nx * 20 * depth).toFixed(2);
      const ty = (ny * 14 * depth).toFixed(2);
      ref.current.style.transform = `translate3d(${tx}px, ${ty}px, ${(depth * 14).toFixed(0)}px)`;
    });
  };

  const handleHeroMouseLeave = () => {
    [bgLayerRef, hud1Ref, hud2Ref, hud3Ref].forEach((ref) => {
      if (ref.current) ref.current.style.transform = '';
    });
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative min-h-screen flex items-center pt-14 pb-16 lg:py-section overflow-hidden bg-surface-container-lowest"
    >
      {/* Mobile Atmospheric Workstation Backdrop (seamless, no boxy card) */}
      <div className="lg:hidden absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <img
          src="/images/hero_dev_workstation_3d.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-35 brightness-110 contrast-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-surface-container-lowest/40 via-surface-container-lowest/75 to-surface-container-lowest"
          aria-hidden="true"
        />
      </div>

      {/* Enlarged Full-Bleed Right-Side 3D Developer Workstation Environment */}
      <div
        ref={bgLayerRef}
        id="immersive-bg-layer"
        data-parallax-depth="0.35"
        className="hero-parallax-layer hidden lg:block absolute inset-y-0 right-0 w-[64%] pointer-events-none z-0 overflow-hidden"
      >
        <div className="relative w-full h-full hero-immersive-blend">
          <img
            src="/images/hero_dev_workstation_3d.jpg"
            alt="Enlarged 3D futuristic developer sitting at a glowing holographic workstation with floating code monitors and illuminated geometric polyhedra"
            className="w-full h-full object-cover object-right brightness-110 contrast-105 saturate-110"
          />
          <div className="absolute inset-0 hero-immersive-glow pointer-events-none" aria-hidden="true" />
        </div>
      </div>

      {/* Full-Bleed WebGL Three.js Floating Polyhedra, Connected Neon Nodes & Depth Particles */}
      <canvas
        ref={canvasRef}
        id="hero-3d-canvas"
        className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
        aria-hidden="true"
      />

      {/* Layered Gradient Blending Left Copy Naturally Into Graphite-Black */}
      <div
        className="absolute inset-0 bg-surface-container-lowest/75 lg:bg-transparent lg:w-[52%] lg:inset-y-0 lg:left-0 lg:right-auto lg:bg-gradient-to-r lg:from-surface-container-lowest lg:via-surface-container-lowest/90 lg:to-transparent pointer-events-none z-[2]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-surface-container-lowest to-transparent pointer-events-none z-[2]"
        aria-hidden="true"
      />

      <div
        id="hero-parallax-stage"
        className="relative z-10 max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
      >
        {/* Foreground Hero Copy (LEFT) */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-surface-container/80 backdrop-blur-xl border border-tertiary/50 text-tertiary shadow-lg">
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                view_in_ar
              </span>
              <span className="font-label text-label-md">Software Engineer · Full-Stack · Founder</span>
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <p className="font-label text-label-lg text-primary">Hi, I&apos;m Ujjwal Mutneja</p>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              I Build Digital Experiences &amp; Powerful Software.
            </h1>
          </div>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Software Engineer by profession, creative developer by passion. I build scalable backend systems, full-stack
            applications and modern websites that solve real-world problems.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-primary-container text-on-primary-container font-label font-medium transition-transform duration-state-change ease-state-change hover:scale-[1.03] hover:bg-primary hover:text-on-primary shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="font-label text-label-lg">Explore My Work</span>
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-surface-container/75 backdrop-blur-xl border border-secondary/50 text-on-surface font-label font-medium transition-colors duration-state-change ease-state-change hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              <span className="font-label text-label-lg">Let&apos;s Connect</span>
            </a>
          </div>

          <div className="hidden lg:flex flex-wrap items-center gap-gutter-md pt-gutter-md border-t border-outline-variant/40">
            <a
              href="https://github.com/ujjwalmutneja"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/urb.aninkstudio?evlk=c2djNnlmeXh2ejBt"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-md text-on-surface-variant hover:text-secondary transition-colors duration-state-change"
            >
              UrbanInk Instagram
            </a>
          </div>
        </div>

        {/* RIGHT: Floating Spatial Holographic Interfaces */}
        <div className="lg:col-span-6 scene-3d relative flex flex-col items-center justify-center lg:min-h-[500px]">

          {/* Background Depth Holographic Screen: Telemetry */}
          <div
            ref={hud1Ref}
            {...tilt}
            data-parallax-depth="0.75"
            className="hero-parallax-layer tilt-card holo-hud-panel hidden sm:flex flex-col gap-1.5 rounded-lg backdrop-blur-xl border border-secondary/50 px-3.5 py-2.5 lg:absolute lg:top-2 lg:right-0 z-10"
          >
            <span className="font-label text-label-sm text-secondary">NOVOINVENT SOFTWARE PVT. LTD.</span>
            <div className="flex items-center gap-3">
              <span className="font-label text-label-sm text-on-surface">Software Engineer</span>
              <span className="text-outline-variant">|</span>
              <span className="font-label text-label-sm text-primary">UrbanInk</span>
            </div>
          </div>

          {/* Midground Depth Holographic Screen: System Architecture */}
          <div
            ref={hud2Ref}
            {...tilt}
            data-parallax-depth="1.1"
            className="hero-parallax-layer tilt-card holo-hud-panel hidden sm:flex flex-col gap-2 w-64 rounded-lg backdrop-blur-xl border border-tertiary/55 p-3.5 lg:absolute lg:top-24 lg:left-0 z-20 animate-float-3d"
          >
            <div className="flex items-center justify-between border-b border-tertiary/25 pb-1.5">
              <span className="font-label text-label-sm text-tertiary">SYSTEM ARCHITECTURE</span>
              <span className="w-2 h-2 rounded-full bg-tertiary" />
            </div>
            <div className="flex items-center justify-between gap-1 pt-0.5">
              <span className="font-label text-label-sm text-on-surface px-1.5 py-0.5 rounded bg-surface-container-high/80 border border-primary/35">
                API
              </span>
              <span className="h-px flex-1 bg-primary/50" />
              <span className="font-label text-label-sm text-primary px-1.5 py-0.5 rounded bg-surface-container-high/80 border border-tertiary/40">
                Socket.IO
              </span>
              <span className="h-px flex-1 bg-secondary/50" />
              <span className="font-label text-label-sm text-secondary px-1.5 py-0.5 rounded bg-surface-container-high/80 border border-secondary/40">
                DB
              </span>
            </div>
          </div>

          {/* Foreground Depth Holographic Screen: Workstation Code Panel */}
          <div
            ref={hud3Ref}
            {...tilt}
            data-parallax-depth="1.45"
            className="hero-parallax-layer tilt-card holo-hud-panel w-full sm:w-80 rounded-lg backdrop-blur-2xl border border-primary/55 p-3.5 lg:absolute lg:bottom-4 lg:right-0 z-30"
          >
            <div className="flex items-center justify-between border-b border-primary/25 pb-1.5 mb-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="w-2 h-2 rounded-full bg-tertiary" />
                <span className="w-2 h-2 rounded-full bg-secondary" />
              </div>
              <span className="font-label text-label-sm text-primary">workstation.ts</span>
            </div>
            <div className="font-label text-label-sm flex flex-col gap-0.5">
              <p className="text-outline">const engineer = &#123;</p>
              <p className="pl-3 text-on-surface">
                name: <span className="text-primary">&quot;Ujjwal Mutneja&quot;</span>,
              </p>
              <p className="pl-3 text-on-surface">
                stack: [<span className="text-tertiary">&quot;Laravel&quot;</span>,{' '}
                <span className="text-tertiary">&quot;Node&quot;</span>,{' '}
                <span className="text-tertiary">&quot;React&quot;</span>],
              </p>
              <p className="pl-3 text-on-surface">
                studio: <span className="text-secondary">&quot;UrbanInk Studios&quot;</span>
              </p>
              <p className="text-outline">&#125;;</p>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors duration-state-change"
      >
        <span className="font-label text-label-sm">SCROLL</span>
        <span className="material-symbols-outlined text-xl animate-bounce" aria-hidden="true">
          keyboard_arrow_down
        </span>
      </a>
    </section>
  );
}
