import { useEffect, useRef, useState } from 'react';
import { EXPERIENCE_MILESTONES } from '../data/portfolioData';
import { useTiltHandlers } from '../hooks/useTiltCard';

export default function ExperienceTimeline() {
  const [activeNum, setActiveNum] = useState(null);
  const [inViewMap, setInViewMap] = useState({});
  const [beamHeight, setBeamHeight] = useState('100%');
  const stageRef = useRef(null);
  const itemRefs = useRef([]);
  const tilt = useTiltHandlers();

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if ('IntersectionObserver' in window && itemRefs.current.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          let batchIdx = 0;
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const num = entry.target.getAttribute('data-milestone-num');
              if (!reducedMotion && batchIdx > 0) {
                entry.target.style.transitionDelay = `${batchIdx * 80}ms`;
              }
              if (num) {
                setInViewMap((prev) => ({ ...prev, [num]: true }));
              }
              observer.unobserve(entry.target);
              batchIdx += 1;
            }
          });
        },
        { threshold: 0.2 }
      );

      itemRefs.current.forEach((el) => {
        if (el) observer.observe(el);
      });

      return () => observer.disconnect();
    }

    const all = {};
    EXPERIENCE_MILESTONES.forEach((m) => {
      all[m.num] = true;
    });
    setInViewMap(all);
    return undefined;
  }, []);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateTimelineBeam = () => {
      if (reducedMotion) {
        setBeamHeight('100%');
        return;
      }
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const triggerY = vh * 0.78;
      const progress = Math.max(0.08, Math.min(1, (triggerY - rect.top) / Math.max(1, rect.height)));
      setBeamHeight(`${(progress * 100).toFixed(1)}%`);
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          updateTimelineBeam();
          ticking = false;
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateTimelineBeam, { passive: true });
    updateTimelineBeam();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateTimelineBeam);
    };
  }, []);

  const toggleMilestone = (num) => {
    setActiveNum((prev) => (prev === num ? null : num));
  };

  return (
    <section id="experience" className="py-section bg-surface border-t border-tertiary/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl relative z-10 flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Experience &amp; Milestones
          </h2>
        </div>

        {/* 3D Vertical Glowing Timeline */}
        <div ref={stageRef} id="exp-timeline-stage" className="scene-3d relative py-gutter-lg">
          <div
            className="exp-timeline-track absolute top-0 bottom-0 left-5 lg:left-1/2 lg:-translate-x-1/2 w-0.5 pointer-events-none"
            aria-hidden="true"
          />
          <div
            id="exp-timeline-fill"
            style={{ height: beamHeight }}
            className="exp-timeline-beam absolute top-0 left-5 lg:left-1/2 lg:-translate-x-1/2 w-0.5 pointer-events-none"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-gutter-xl">
            {EXPERIENCE_MILESTONES.map((item, idx) => {
              const isLeft = item.side === 'left';
              const isActive = activeNum === item.num;
              const isInView = Boolean(inViewMap[item.num]);

              const panelEl = (
                <div
                  className={`pl-14 lg:pl-0 lg:col-span-5 ${
                    isLeft ? 'lg:text-right exp-slide-left' : 'exp-slide-right'
                  }`}
                >
                  <article
                    {...tilt}
                    className={`exp-timeline-panel tilt-card rounded-xl border ${item.panelBorder} p-gutter-lg flex flex-col gap-gutter-xs`}
                  >
                    <div
                      className={`flex items-center justify-between ${
                        isLeft ? 'lg:flex-row-reverse' : ''
                      } gap-gutter-sm`}
                    >
                      <span className={`font-label text-label-sm ${item.categoryColor}`}>{item.category}</span>
                      <span
                        className={`font-label text-label-sm ${item.badgeColor} ${
                          item.badgeTabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-on-surface">{item.title}</h3>
                    <p className="font-body text-body-md text-on-surface-variant">{item.desc}</p>
                  </article>
                </div>
              );

              const nodeEl = (
                <div className="absolute left-5 lg:static lg:col-span-2 flex items-center justify-center -translate-x-1/2 lg:translate-x-0 z-10">
                  <span
                    className={`exp-timeline-node w-10 h-10 rounded-lg rotate-45 bg-surface-container-lowest border ${item.nodeBorder} flex items-center justify-center`}
                  >
                    <span className={`-rotate-45 font-label text-label-sm ${item.nodeText} tabular-nums`}>
                      {item.num}
                    </span>
                  </span>
                </div>
              );

              const spacerEl = <div className="hidden lg:block lg:col-span-5" />;

              return (
                <div
                  key={item.num}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  data-milestone-num={item.num}
                  tabIndex={0}
                  onClick={() => toggleMilestone(item.num)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleMilestone(item.num);
                    }
                  }}
                  className={`exp-timeline-item relative grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-md cursor-pointer focus-visible:outline-none ${
                    isInView ? 'is-inview' : ''
                  } ${isActive ? 'is-active-milestone' : ''}`}
                >
                  {isLeft ? (
                    <>
                      {panelEl}
                      {nodeEl}
                      {spacerEl}
                    </>
                  ) : (
                    <>
                      {spacerEl}
                      {nodeEl}
                      {panelEl}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
