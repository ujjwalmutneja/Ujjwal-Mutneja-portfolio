import { useTiltHandlers } from '../hooks/useTiltCard';

export default function About() {
  const tilt = useTiltHandlers();

  return (
    <section id="about" className="py-section bg-surface-container-lowest border-t border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Holographic 3D Identity Card */}
        <div className="lg:col-span-5 scene-3d">
          <div
            {...tilt}
            className="tilt-card holo-card rounded-xl bg-surface-container-low/80 backdrop-blur-2xl border border-secondary/50 p-gutter-xl flex flex-col gap-gutter-lg relative overflow-hidden"
          >
            <div className="tilt-layer-mid flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-lg bg-secondary-container/40 border border-secondary/60 flex items-center justify-center text-secondary shadow-lg">
                  <span className="material-symbols-outlined text-3xl" aria-hidden="true">
                    badge
                  </span>
                </div>
              </div>

              <div className="tilt-layer-top flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-md text-on-surface">Ujjwal Mutneja</h3>
                <p className="font-body text-body-md text-primary">Software Engineer at NovoInvent Software Pvt. Ltd.</p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Founder of UrbanInk Studios · Independent Freelancer
                </p>
              </div>

              <div className="grid grid-cols-1 gap-gutter-sm pt-gutter-md border-t border-outline-variant/40">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-lg text-primary" aria-hidden="true">
                    school
                  </span>
                  <span className="font-body text-body-sm text-on-surface">
                    B.Tech Computer Science, Chitkara University
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-lg text-tertiary" aria-hidden="true">
                    storefront
                  </span>
                  <span className="font-body text-body-sm text-on-surface">
                    Clients: Naresh Book Depot &amp; Avni Organics
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-lg text-secondary" aria-hidden="true">
                    auto_awesome
                  </span>
                  <span className="font-body text-body-sm text-on-surface">
                    AI, Automation &amp; Product Engineering
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Narrative */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Engineering precision meets creative studio delivery.
            </h2>
          </div>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            I work as a Software Engineer and Corticon Developer at NovoInvent Software Pvt. Ltd., specializing in
            backend engineering, API development, database optimization, full-stack applications, and building
            rule-driven decision logic with Progress Corticon. Beyond my engineering role, I founded UrbanInk Studios
            to build modern websites and digital solutions for real businesses including Naresh Book Depot and Avni
            Organics.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <article
              {...tilt}
              className="tilt-card rounded-lg bg-surface-container-low/80 border border-primary/35 p-gutter-lg flex flex-col gap-gutter-xs"
            >
              <header className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  dns
                </span>
                <h3 className="font-title text-title-md text-on-surface">Backend &amp; Optimization</h3>
              </header>
              <p className="font-body text-body-sm text-on-surface-variant">
                Scalable REST APIs, SQL query tuning, and real-time WebSocket architectures.
              </p>
            </article>

            <article
              {...tilt}
              className="tilt-card rounded-lg bg-surface-container-low/80 border border-secondary/35 p-gutter-lg flex flex-col gap-gutter-xs"
            >
              <header className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                  brush
                </span>
                <h3 className="font-title text-title-md text-on-surface">UrbanInk Studios</h3>
              </header>
              <p className="font-body text-body-sm text-on-surface-variant">
                Creative digital solutions, business websites, and automation for growing brands.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
