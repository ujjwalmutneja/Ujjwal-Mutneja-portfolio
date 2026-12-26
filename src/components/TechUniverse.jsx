import { useCallback, useRef, useState } from 'react';
import * as THREE from 'three';
import { CATEGORY_DETAILS } from '../data/portfolioData';
import { useThreeCanvas } from '../hooks/useThreeCanvas';
import { useTiltHandlers } from '../hooks/useTiltCard';

const TABS = [
  { id: 'all', label: 'All Systems', idleClass: 'border-outline-variant text-on-surface-variant hover:text-primary' },
  { id: 'backend', label: 'Backend', idleClass: 'border-primary/35 text-primary hover:bg-primary/15' },
  { id: 'frontend', label: 'Frontend', idleClass: 'border-tertiary/35 text-tertiary hover:bg-tertiary/15' },
  { id: 'database', label: 'Databases', idleClass: 'border-secondary/35 text-secondary hover:bg-secondary/15' },
  { id: 'tools', label: 'Tools & Methodology', idleClass: 'border-outline-variant text-on-surface hover:border-primary' },
  { id: 'other', label: 'Protocols, CS & AI', idleClass: 'border-outline-variant text-on-surface hover:border-tertiary' },
];

export default function TechUniverse() {
  const [activeCat, setActiveCat] = useState('all');
  const [activeNode, setActiveNode] = useState(null);
  const canvasRef = useRef(null);
  const tilt = useTiltHandlers();

  const setupSkillsScene = useCallback((canvas) => {
    const sScene = new THREE.Scene();
    const width = canvas.clientWidth || 1280;
    const height = canvas.clientHeight || 720;
    const sCam = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    sCam.position.z = 5.8;

    const sRen = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    sRen.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    sRen.setSize(width, height, false);

    const orbit1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.8, 0.012, 10, 100),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22 })
    );
    orbit1.rotation.x = Math.PI / 2.6;
    sScene.add(orbit1);

    const orbit2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.8, 0.01, 10, 100),
      new THREE.MeshBasicMaterial({ color: 0xd0bcff, transparent: true, opacity: 0.18 })
    );
    orbit2.rotation.x = -Math.PI / 3.1;
    sScene.add(orbit2);

    const sGeos = [
      new THREE.OctahedronGeometry(0.22, 0),
      new THREE.CylinderGeometry(0.18, 0.18, 0.2, 6),
      new THREE.TetrahedronGeometry(0.22, 0),
    ];
    const sColors = [0x38bdf8, 0x3ce0fb, 0xd0bcff];
    const skillPolyhedra = [];

    for (let sp = 0; sp < 8; sp += 1) {
      const sMesh = new THREE.Mesh(
        sGeos[sp % sGeos.length],
        new THREE.MeshBasicMaterial({
          color: sColors[sp % sColors.length],
          wireframe: true,
          transparent: true,
          opacity: 0.35,
        })
      );
      sMesh.position.set(
        (Math.random() - 0.5) * 8.5,
        (Math.random() - 0.5) * 4.5,
        (Math.random() - 0.5) * 2.5
      );
      skillPolyhedra.push({ mesh: sMesh, speed: 0.003 + Math.random() * 0.004 });
      sScene.add(sMesh);
    }

    const onResize = () => {
      const w = canvas.clientWidth || 1280;
      const h = canvas.clientHeight || 720;
      sCam.aspect = w / h;
      sCam.updateProjectionMatrix();
      sRen.setSize(w, h, false);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return {
      tick: (reducedMotion) => {
        if (!reducedMotion) {
          orbit1.rotation.z += 0.0015;
          orbit2.rotation.z -= 0.0012;
          skillPolyhedra.forEach((item) => {
            item.mesh.rotation.x += item.speed;
            item.mesh.rotation.y += item.speed;
          });
        }
        sRen.render(sScene, sCam);
      },
      cleanup: () => {
        window.removeEventListener('resize', onResize);
        sGeos.forEach((g) => g.dispose());
        sRen.dispose();
      },
    };
  }, []);

  useThreeCanvas(canvasRef, setupSkillsScene);

  const handleSelectCategory = (catId) => {
    setActiveCat(catId);
    setActiveNode(null);
  };

  const handleActivateNode = (name, cat, desc) => {
    setActiveNode({ name, cat, desc });
  };

  const planeClass = (planeCat) => {
    if (activeCat === 'all') return '';
    return activeCat === planeCat ? 'is-highlighted' : 'is-dimmed';
  };

  const catInfo = CATEGORY_DETAILS[activeCat] || CATEGORY_DETAILS.all;
  const readoutText = activeNode ? activeNode.name.toUpperCase() : catInfo.readout;
  const detailLabel = activeNode
    ? `${activeNode.name} · ${activeNode.cat.charAt(0).toUpperCase() + activeNode.cat.slice(1)}`
    : catInfo.label;
  const detailDesc = activeNode ? activeNode.desc : catInfo.desc;

  return (
    <section id="skills" className="py-section bg-surface border-t border-primary/20 relative overflow-hidden">
      <canvas
        ref={canvasRef}
        id="skills-3d-canvas"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Architecture &amp; Tech Stack
            </h2>
          </div>

          <div role="tablist" aria-label="Technology Ecosystem Categories" className="flex flex-wrap items-center gap-gutter-xs">
            {TABS.map((tab) => {
              const selected = activeCat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`universe-tab px-3.5 py-2 rounded-sm font-label text-label-md transition-colors duration-state-change ${
                    selected
                      ? 'bg-primary-container text-on-primary-container border border-primary'
                      : `bg-surface-container-low/85 backdrop-blur-md border ${tab.idleClass}`
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Spatial Ecosystem Matrix */}
        <div className="scene-3d holo-grid-floor relative rounded-xl bg-surface-container-lowest/75 backdrop-blur-2xl border border-primary/25 p-gutter-lg lg:p-gutter-xl overflow-hidden">
          <svg
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none opacity-35"
            viewBox="0 0 1200 640"
            fill="none"
            aria-hidden="true"
          >
            <line x1="260" y1="170" x2="600" y2="170" stroke="url(#holoBeamCyan)" strokeWidth="1" strokeDasharray="5 6" />
            <line x1="940" y1="170" x2="600" y2="170" stroke="url(#holoBeamCyan)" strokeWidth="1" strokeDasharray="5 6" />
            <line x1="600" y1="170" x2="210" y2="460" stroke="url(#holoBeamViolet)" strokeWidth="1" strokeDasharray="5 6" />
            <line x1="600" y1="170" x2="600" y2="460" stroke="url(#holoBeamCyan)" strokeWidth="1" strokeDasharray="5 6" />
            <line x1="600" y1="170" x2="990" y2="460" stroke="url(#holoBeamViolet)" strokeWidth="1" strokeDasharray="5 6" />
            <defs>
              <linearGradient id="holoBeamCyan" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#3CE0FB" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="holoBeamViolet" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3CE0FB" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#D0BCFF" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative z-10 flex flex-col gap-gutter-lg">
            {/* Top Spatial Tier */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
              {/* Plane 01: Backend */}
              <div
                {...tilt}
                className={`holo-plane tilt-card lg:col-span-5 rounded-lg border border-primary/40 p-gutter-md flex flex-col gap-gutter-md ${planeClass('backend')}`}
              >
                <div className="flex items-center justify-between border-b border-primary/25 pb-2">
                  <span className="font-label text-label-sm text-primary">BACKEND ENGINEERING</span>
                  <span className="font-label text-label-sm text-outline">6 MODULES</span>
                </div>
                <div className="grid grid-cols-2 gap-gutter-sm">
                  <TechNodeButton
                    name="PHP"
                    cat="backend"
                    desc="Server-side scripting, OOP backend logic, and high-throughput web application services."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-primary/35 hover:border-primary p-2.5 sm:p-3 flex items-center gap-2 sm:gap-3 text-left min-w-0"
                    iconWrap="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-primary/10 border border-primary/40 text-primary"
                    labelClass="text-label-sm sm:text-label-md"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <ellipse cx="12" cy="12" rx="10" ry="6" />
                      <path d="M7 14V10h2a1.5 1.5 0 0 1 0 3H7m5 1v-4m0 2h2v2m3 0v-4h1.5a1.5 1.5 0 0 1 0 3H17" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="Laravel"
                    cat="backend"
                    desc="MVC architecture, Eloquent ORM, queue workers, and clean RESTful backend ecosystems."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-primary/35 hover:border-primary p-2.5 sm:p-3 flex items-center gap-2 sm:gap-3 text-left min-w-0"
                    iconWrap="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-primary/10 border border-primary/40 text-primary"
                    labelClass="text-label-sm sm:text-label-md"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M4 7l4-2.5L12 7v5l4-2.5L20 12v5l-4 2.5-4-2.5-4 2.5L4 17V7z" />
                      <path d="M4 7l4 2.5M12 7l-4 2.5M12 12l4 2.5M20 12l-4 2.5M8 9.5V17" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="Node.js"
                    cat="backend"
                    desc="Event-driven asynchronous runtime powering real-time APIs, TravelX, and ChatApp."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-primary/35 hover:border-primary p-2.5 sm:p-3 flex items-center gap-2 sm:gap-3 text-left min-w-0"
                    iconWrap="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-primary/10 border border-primary/40 text-primary"
                    labelClass="text-label-sm sm:text-label-md"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z" />
                      <path d="M9.5 14.5v-5l5 5v-5" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="Express.js"
                    cat="backend"
                    desc="Minimalist middleware routing, JWT guards, and structured API controller pipelines."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-primary/35 hover:border-primary p-2.5 sm:p-3 flex items-center gap-2 sm:gap-3 text-left min-w-0"
                    iconWrap="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-primary/10 border border-primary/40 text-primary"
                    labelClass="text-label-sm sm:text-label-md"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M4 8h7M4 12h5M4 16h7M14 9l6 6M20 9l-6 6" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="Java"
                    cat="backend"
                    desc="Object-oriented backend engineering, strong typing, collections, and enterprise services."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-primary/35 hover:border-primary p-2.5 sm:p-3 flex items-center gap-2 sm:gap-3 text-left min-w-0"
                    iconWrap="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-primary/10 border border-primary/40 text-primary"
                    labelClass="text-label-sm sm:text-label-md"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M7 11h9v4a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4v-4z" />
                      <path d="M16 12h1.5a2 2 0 0 1 0 4H16" />
                      <path d="M9.5 4.5c1 1.2-1 2.3 0 3.5M13 4.5c1 1.2-1 2.3 0 3.5" strokeLinecap="round" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="Microservices"
                    cat="backend"
                    desc="Microservice Architecture: decoupled service boundaries, inter-service APIs, and independent scaling."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-primary/35 hover:border-primary p-2.5 sm:p-3 flex items-center gap-2 sm:gap-3 text-left min-w-0"
                    iconWrap="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-primary/10 border border-primary/40 text-primary"
                    labelClass="text-label-sm sm:text-label-md"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <rect x="3" y="4" width="6" height="6" rx="1" />
                      <rect x="15" y="4" width="6" height="6" rx="1" />
                      <rect x="9" y="14" width="6" height="6" rx="1" />
                      <path d="M9 7h6M6 10v3l3 3M18 10v3l-3 3" />
                    </svg>
                  </TechNodeButton>
                </div>
              </div>

              {/* Central 3D Isometric Prism Core */}
              <div className="lg:col-span-2 flex flex-col items-center justify-center py-gutter-sm">
                <div
                  {...tilt}
                  className="holo-core-prism tilt-card w-full max-w-[180px] aspect-square rounded-xl border border-tertiary/55 flex flex-col items-center justify-center text-center p-4 relative animate-float-3d"
                >
                  <svg
                    className="w-10 h-10 text-tertiary mb-1.5"
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <polygon points="16,3 28,9.5 28,22.5 16,29 4,22.5 4,9.5" />
                    <polyline points="4,9.5 16,16 28,9.5" />
                    <line x1="16" y1="16" x2="16" y2="29" />
                    <circle cx="16" cy="16" r="2.2" fill="currentColor" />
                  </svg>
                  <span className="font-label text-label-sm text-on-surface">SYSTEM CORE</span>
                  <span id="core-category-readout" className="font-label text-label-sm text-tertiary mt-0.5">
                    {readoutText}
                  </span>
                </div>
              </div>

              {/* Plane 02: Frontend */}
              <div
                {...tilt}
                className={`holo-plane tilt-card lg:col-span-5 rounded-lg border border-tertiary/40 p-gutter-md flex flex-col gap-gutter-md ${planeClass('frontend')}`}
              >
                <div className="flex items-center justify-between border-b border-tertiary/25 pb-2">
                  <span className="font-label text-label-sm text-tertiary">FRONTEND INTERFACES</span>
                  <span className="font-label text-label-sm text-outline">3 MODULES</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm flex-1 items-center">
                  <TechNodeButton
                    name="React.js"
                    cat="frontend"
                    desc="Component-driven SPAs, real-time state hooks, and responsive client portals."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-tertiary/35 hover:border-tertiary p-3.5 flex sm:flex-col items-center gap-2.5 text-left sm:text-center"
                    iconWrap="w-9 h-9 rounded-sm bg-tertiary/10 border border-tertiary/40 text-tertiary"
                    labelClass="text-label-md"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <circle cx="12" cy="12" r="2" fill="currentColor" />
                      <ellipse cx="12" cy="12" rx="10" ry="4" />
                      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
                      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="Angular"
                    cat="frontend"
                    desc="Structured enterprise TypeScript modules, reactive forms, and scalable dashboards."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-tertiary/35 hover:border-tertiary p-3.5 flex sm:flex-col items-center gap-2.5 text-left sm:text-center"
                    iconWrap="w-9 h-9 rounded-sm bg-tertiary/10 border border-tertiary/40 text-tertiary"
                    labelClass="text-label-md"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M12 2.5L3.5 6l1.5 11L12 21.5 19 17l1.5-11L12 2.5z" />
                      <path d="M8.5 16L12 7.5 15.5 16M9.8 13.5h4.4" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="JavaScript"
                    cat="frontend"
                    desc="Modern ES6+, WebGL/Three.js scenes, async streams, and interactive DOM engineering."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-tertiary/35 hover:border-tertiary p-3.5 flex sm:flex-col items-center gap-2.5 text-left sm:text-center"
                    iconWrap="w-9 h-9 rounded-sm bg-tertiary/10 border border-tertiary/40 text-tertiary"
                    labelClass="text-label-md"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M10 10v5a2 2 0 0 1-2 2M14 14.5c0 1.2 1 2 2.2 2s2.1-.7 2.1-1.8c0-1.1-.8-1.5-2.1-2-1.2-.4-2-.8-2-1.8 0-1 .9-1.7 2-1.7 1.1 0 1.9.6 2 1.5" />
                    </svg>
                  </TechNodeButton>
                </div>
              </div>
            </div>

            {/* Bottom Spatial Tier */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
              {/* Plane 03: Databases */}
              <div
                {...tilt}
                className={`holo-plane tilt-card lg:col-span-4 rounded-lg border border-secondary/40 p-gutter-md flex flex-col gap-gutter-md ${planeClass('database')}`}
              >
                <div className="flex items-center justify-between border-b border-secondary/25 pb-2">
                  <span className="font-label text-label-sm text-secondary">DATABASES</span>
                  <span className="font-label text-label-sm text-outline">3 MODULES</span>
                </div>
                <div className="grid grid-cols-3 gap-gutter-sm">
                  <TechNodeButton
                    name="MySQL"
                    cat="database"
                    desc="Relational schema architecture, indexing, and SQL query optimization."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-secondary/35 hover:border-secondary p-3 flex flex-col items-center gap-2 text-center"
                    iconWrap="w-8 h-8 rounded-sm bg-secondary/10 border border-secondary/40 text-secondary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
                      <path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
                      <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="MongoDB"
                    cat="database"
                    desc="Flexible document modeling, geospatial queries, and aggregation pipelines."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-secondary/35 hover:border-secondary p-3 flex flex-col items-center gap-2 text-center"
                    iconWrap="w-8 h-8 rounded-sm bg-secondary/10 border border-secondary/40 text-secondary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M12 3c3.5 3.8 5 7.4 5 10.6a5 5 0 0 1-10 0C7 10.4 8.5 6.8 12 3z" />
                      <line x1="12" y1="9" x2="12" y2="21" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="Redis"
                    cat="database"
                    desc="In-memory caching, pub/sub channels, and sub-millisecond session lookups."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-secondary/35 hover:border-secondary p-3 flex flex-col items-center gap-2 text-center"
                    iconWrap="w-8 h-8 rounded-sm bg-secondary/10 border border-secondary/40 text-secondary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <polygon points="12,3 21,7.5 12,12 3,7.5" />
                      <polyline points="3,12 12,16.5 21,12" />
                      <polyline points="3,16.5 12,21 21,16.5" />
                    </svg>
                  </TechNodeButton>
                </div>
              </div>

              {/* Plane 04: Tools & Infrastructure */}
              <div
                {...tilt}
                className={`holo-plane tilt-card lg:col-span-4 rounded-lg border border-primary/35 p-gutter-md flex flex-col gap-gutter-md ${planeClass('tools')}`}
              >
                <div className="flex items-center justify-between border-b border-primary/20 pb-2">
                  <span className="font-label text-label-sm text-primary">TOOLS &amp; METHODOLOGY</span>
                  <span className="font-label text-label-sm text-outline">6 MODULES</span>
                </div>
                <div className="grid grid-cols-2 gap-gutter-sm">
                  <TechNodeButton
                    name="Git"
                    cat="tools"
                    desc="Branching workflows, code review, and collaborative release management."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-outline-variant hover:border-primary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-primary/10 border border-primary/35 text-primary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <circle cx="6" cy="6" r="2.5" />
                      <circle cx="6" cy="18" r="2.5" />
                      <circle cx="18" cy="10" r="2.5" />
                      <path d="M6 8.5v7M6 8.5c0 4 12 1 12-1" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="Docker"
                    cat="tools"
                    desc="Containerized microservices, reproducible environments, and compose stacks."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-outline-variant hover:border-primary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-primary/10 border border-primary/35 text-primary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M3 13h17c-.5 4-3.5 6.5-8.5 6.5S4 17 3 13z" />
                      <rect x="6" y="9" width="3" height="3" />
                      <rect x="10" y="9" width="3" height="3" />
                      <rect x="14" y="9" width="3" height="3" />
                      <rect x="10" y="5" width="3" height="3" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="AWS"
                    cat="tools"
                    desc="Cloud compute, S3 storage, and production deployment infrastructure."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-outline-variant hover:border-primary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-primary/10 border border-primary/35 text-primary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M6.5 16h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.5 6.8 4.2 4.2 0 0 0 6.5 16z" />
                      <path d="M5 19.5c4.5 2 9.5 2 14 0" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="Postman"
                    cat="tools"
                    desc="Automated API collections, endpoint contracts, and integration testing."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-outline-variant hover:border-primary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-primary/10 border border-primary/35 text-primary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <circle cx="12" cy="12" r="8.5" />
                      <path d="M8.5 15.5L16 8m0 0h-4m4 0v4" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="SDLC"
                    cat="tools"
                    desc="End-to-end Software Development Life Cycle: requirements, architecture, testing, and release."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-outline-variant hover:border-primary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-primary/10 border border-primary/35 text-primary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M21 12a9 9 0 1 1-3-6.7" />
                      <polyline points="21 3 21 9 15 9" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="Agile"
                    cat="tools"
                    desc="Iterative sprint planning, standups, backlog prioritization, and continuous delivery."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-outline-variant hover:border-primary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-primary/10 border border-primary/35 text-primary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M4 12a6 6 0 0 1 10.5-4L17 10.5" />
                      <path d="M20 12a6 6 0 0 1-10.5 4L7 13.5" />
                      <polyline points="17 6 17 10.5 12.5 10.5" />
                    </svg>
                  </TechNodeButton>
                </div>
              </div>

              {/* Plane 05: Protocols & AI */}
              <div
                {...tilt}
                className={`holo-plane tilt-card lg:col-span-4 rounded-lg border border-tertiary/35 p-gutter-md flex flex-col gap-gutter-md ${planeClass('other')}`}
              >
                <div className="flex items-center justify-between border-b border-tertiary/20 pb-2">
                  <span className="font-label text-label-sm text-tertiary">PROTOCOLS, CS &amp; AI</span>
                  <span className="font-label text-label-sm text-outline">7 MODULES</span>
                </div>
                <div className="grid grid-cols-2 gap-gutter-sm">
                  <TechNodeButton
                    name="REST APIs"
                    cat="other"
                    desc="Resource-oriented endpoints, versioning, rate limiting, and clean JSON contracts."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-tertiary/35 hover:border-tertiary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-tertiary/10 border border-tertiary/40 text-tertiary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <circle cx="6" cy="12" r="2.5" />
                      <circle cx="18" cy="6" r="2.5" />
                      <circle cx="18" cy="18" r="2.5" />
                      <path d="M8.3 10.8L15.7 7.2M8.3 13.2L15.7 16.8" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="WebSockets"
                    cat="other"
                    desc="Full-duplex persistent TCP connections for real-time telemetry, chat, and live tracking."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-tertiary/35 hover:border-tertiary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-tertiary/10 border border-tertiary/40 text-tertiary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M4 9h16M16 5l4 4-4 4M20 15H4M8 11l-4 4 4 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="Socket.IO"
                    cat="other"
                    desc="Low-latency bidirectional event streams for live ride matching and real-time chat."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-tertiary/35 hover:border-tertiary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-tertiary/10 border border-tertiary/40 text-tertiary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M13 6.5L8.5 13h4l-1.5 4.5L15.5 11h-4l1.5-4.5z" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="JWT"
                    cat="other"
                    desc="Stateless token authentication, role-based access control, and secure sessions."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-tertiary/35 hover:border-tertiary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-tertiary/10 border border-tertiary/40 text-tertiary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <rect x="5" y="11" width="14" height="9" rx="2" />
                      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="OOPs"
                    cat="other"
                    desc="Object-Oriented Programming: encapsulation, inheritance, polymorphism, and clean class design."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-tertiary/35 hover:border-tertiary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-tertiary/10 border border-tertiary/40 text-tertiary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" />
                      <circle cx="12" cy="12" r="2.5" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="Data Structures & Algorithms"
                    label="DSA"
                    cat="other"
                    desc="Data Structures & Algorithms: trees, graphs, hashing, dynamic programming, and complexity optimization."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="border-tertiary/35 hover:border-tertiary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-tertiary/10 border border-tertiary/40 text-tertiary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <circle cx="12" cy="5" r="2.2" />
                      <circle cx="6" cy="17" r="2.2" />
                      <circle cx="18" cy="17" r="2.2" />
                      <path d="M10.8 7l-3.6 8M13.2 7l3.6 8" />
                    </svg>
                  </TechNodeButton>

                  <TechNodeButton
                    name="AI Development"
                    label="AI Dev"
                    cat="other"
                    desc="AI-assisted engineering workflows, intelligent automation, and rapid product iteration."
                    activeNode={activeNode}
                    onActivate={handleActivateNode}
                    className="col-span-2 border-secondary/40 hover:border-secondary p-2.5 flex items-center gap-2.5 text-left"
                    iconWrap="w-7 h-7 rounded-sm bg-secondary/10 border border-secondary/45 text-secondary"
                    labelClass="text-label-sm"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.7L12 3z" />
                      <path d="M18.5 15l.9 2.4 2.4.9-2.4.9-.9 2.3-.9-2.3-2.4-.9 2.4-.9.9-2.4z" />
                    </svg>
                  </TechNodeButton>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Ecosystem Telemetry Bar */}
          <div
            id="universe-detail-panel"
            className="relative z-10 mt-gutter-lg pt-gutter-md border-t border-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm"
          >
            <div className="flex flex-col gap-1">
              <span id="detail-cat-label" className="font-label text-label-md text-primary">
                {detailLabel}
              </span>
              <p id="detail-cat-desc" className="font-body text-body-md text-on-surface-variant">
                {detailDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TechNodeButton({ name, label, cat, desc, activeNode, onActivate, className, iconWrap, labelClass, children }) {
  const isActive = activeNode && activeNode.name === name;
  return (
    <button
      type="button"
      onClick={() => onActivate(name, cat, desc)}
      onMouseEnter={() => onActivate(name, cat, desc)}
      className={`holo-tech-node rounded-md bg-surface-container-low/80 border min-w-0 overflow-hidden ${className} ${
        isActive ? 'is-active-node' : ''
      }`}
    >
      <span className={`${iconWrap} flex items-center justify-center shrink-0`} aria-hidden="true">
        {children}
      </span>
      <span className={`font-label ${labelClass} text-on-surface truncate`}>{label || name}</span>
    </button>
  );
}
