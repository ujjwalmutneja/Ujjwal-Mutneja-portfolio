export default function Projects({ onOpenCaseStudy }) {
  return (
    <section id="projects" className="py-section bg-surface border-t border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Featured Projects
          </h2>
        </div>

        {/* TravelX Flagship Showcase */}
        <article className="mockup-3d-stage rounded-xl bg-surface-container-low/75 backdrop-blur-2xl border border-primary/40 p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="mockup-3d-laptop rounded-xl bg-surface-container-lowest border border-primary/50 overflow-hidden">
              <div className="h-7 bg-surface-container-high border-b border-outline-variant/50 px-3 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-error" />
                <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />
                <span className="font-label text-label-sm text-outline ml-2">travelx.app</span>
              </div>
              <img
                src="/images/project_travelx.jpg"
                alt="TravelX full-stack ride booking platform interface mockup"
                className="w-full h-auto sm:h-72 object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md px-3 py-1 rounded-full bg-primary-container/20 border border-primary/50 text-primary">
                FLAGSHIP PROJECT
              </span>
              <span className="font-label text-label-sm text-tertiary">RIDER · CAPTAIN · ADMIN</span>
            </div>

            <h3 className="font-headline text-headline-md text-on-surface">
              TravelX – Full-Stack Ride Booking Platform
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              A complete ride-booking ecosystem connecting riders and captains with real-time ride matching, live TomTom
              tracking, captain availability, wallet &amp; Stripe payment workflows, fare calculation, and admin
              management.
            </p>

            <div className="flex flex-wrap gap-gutter-xs">
              {['React', 'Node.js', 'Express', 'MongoDB'].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant/60 font-label text-label-sm text-on-surface"
                >
                  {t}
                </span>
              ))}
              <span className="px-2.5 py-1 rounded-full bg-surface-container-high border border-tertiary/50 font-label text-label-sm text-tertiary">
                Socket.IO
              </span>
              {['JWT', 'TomTom', 'Stripe'].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant/60 font-label text-label-sm text-on-surface"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant/40">
              <a
                href="https://www.travelx.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-primary-container text-on-primary-container font-label font-medium hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  open_in_new
                </span>
                <span className="font-label text-label-md">Live Demo</span>
              </a>
              <a
                href="https://travelx-five.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-surface-container-high border border-outline-variant text-on-surface font-label hover:border-tertiary hover:text-tertiary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  link
                </span>
                <span className="font-label text-label-md">Backup Link</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenCaseStudy('travelx')}
                className="open-case-study inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-outline-variant text-on-surface font-label hover:border-primary hover:text-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  architecture
                </span>
                <span className="font-label text-label-md">Case Study</span>
              </button>
            </div>
          </div>
        </article>

        {/* 4 Floating 3D Browser Showcases */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {/* Naresh Book Depot */}
          <article className="mockup-3d-stage h-full rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-tertiary/35 p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <div className="mockup-3d-browser rounded-lg bg-surface-container-lowest border border-outline-variant/70 overflow-hidden relative">
                <div className="h-6 bg-surface-container-high border-b border-outline-variant/50 px-3 flex items-center justify-between">
                  <span className="font-label text-label-sm text-outline">naresh-book-depot.vercel.app</span>
                  <span className="font-label text-label-sm text-tertiary">CLIENT</span>
                </div>
                <img
                  src="/images/project_naresh_books.jpg"
                  alt="Naresh Book Depot business website mockup"
                  className="w-full h-52 object-cover"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface">Naresh Book Depot – Business Website</h3>
                <p className="font-body text-body-md text-on-surface-variant text-balance">
                  Real client storefront showcasing best-selling products, book info, an age-wise Gifts &amp; Kids
                  section, and store announcements—paired with WhatsApp ordering and Maps navigation.
                </p>
              </div>
            </div>

            <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant/40">
              <a
                href="https://naresh-book-depot.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-primary-container text-on-primary-container hover:bg-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  open_in_new
                </span>
                <span className="font-label text-label-md">Live Demo</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenCaseStudy('naresh')}
                className="open-case-study inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change"
              >
                <span className="font-label text-label-md">Case Study</span>
              </button>
            </footer>
          </article>

          {/* Mithai Mahal */}
          <article className="mockup-3d-stage h-full rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-primary/30 p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <div className="mockup-3d-browser rounded-lg bg-surface-container-lowest border border-outline-variant/70 overflow-hidden">
                <div className="h-6 bg-surface-container-high border-b border-outline-variant/50 px-3 flex items-center justify-between">
                  <span className="font-label text-label-sm text-outline">mithai-mahal.vercel.app</span>
                  <span className="font-label text-label-sm text-primary">CONCEPT</span>
                </div>
                <img
                  src="/images/project_mithai_mahal.jpg"
                  alt="Mithai Mahal sweet shop website mockup"
                  className="w-full h-52 object-cover"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface">Mithai Mahal – Sweet Shop Website</h3>
                <p className="font-body text-body-md text-on-surface-variant text-balance">
                  Commission-free ordering solution eliminating Zomato/Swiggy fees—customers add sweets to their cart and
                  send orders directly on WhatsApp for local rider delivery.
                </p>
              </div>
            </div>

            <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant/40">
              <a
                href="https://mithai-mahal.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-primary-container text-on-primary-container hover:bg-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  open_in_new
                </span>
                <span className="font-label text-label-md">Live Demo</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenCaseStudy('mithai')}
                className="open-case-study inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change"
              >
                <span className="font-label text-label-md">Case Study</span>
              </button>
            </footer>
          </article>

          {/* ChatApp */}
          <article className="mockup-3d-stage h-full rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-primary/30 p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <div className="mockup-3d-browser rounded-lg bg-surface-container-lowest border border-outline-variant/70 overflow-hidden">
                <div className="h-6 bg-surface-container-high border-b border-outline-variant/50 px-3 flex items-center justify-between">
                  <span className="font-label text-label-sm text-outline">chatapp.live</span>
                  <span className="font-label text-label-sm text-tertiary">REAL-TIME</span>
                </div>
                <img
                  src="/images/project_chatapp.jpg"
                  alt="ChatApp real-time messaging application mockup"
                  className="w-full h-52 object-cover"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface">
                  ChatApp – Real-Time Messaging Application
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-balance">
                  Full-stack messaging platform with instant Socket.IO communication, presence indicators, and a modern
                  dark chat UI.
                </p>
              </div>
            </div>

            <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant/40">
              <a
                href="https://chatapp2-8nrb.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-primary-container text-on-primary-container hover:bg-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  open_in_new
                </span>
                <span className="font-label text-label-md">Live Demo</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenCaseStudy('chatapp')}
                className="open-case-study inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change"
              >
                <span className="font-label text-label-md">Case Study</span>
              </button>
            </footer>
          </article>

          {/* UrbanInk Mother's Day Special */}
          <article className="mockup-3d-stage h-full rounded-xl bg-surface-container-low/75 backdrop-blur-xl border border-secondary/45 p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <div className="mockup-3d-browser rounded-lg bg-surface-container-lowest border border-secondary/50 overflow-hidden">
                <div className="h-6 bg-surface-container-high border-b border-outline-variant/50 px-3 flex items-center justify-between">
                  <span className="font-label text-label-sm text-outline">urbanink.studio/mothers-day</span>
                  <span className="font-label text-label-sm text-secondary">STORYTELLING</span>
                </div>
                <img
                  src="/images/project_mothers_day.jpg"
                  alt="UrbanInk Mothers Day special interactive website mockup"
                  className="w-full h-52 object-cover"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface">
                  UrbanInk – Mother&apos;s Day Special Website
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-balance">
                  Creative, emotional, and interactive Mother&apos;s Day web experience highlighting storytelling,
                  animations, and frontend craft.
                </p>
              </div>
            </div>

            <footer className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant/40">
              <a
                href="https://urbanink-mothersday.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-secondary-container text-on-secondary-container hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  open_in_new
                </span>
                <span className="font-label text-label-md">Live Demo</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenCaseStudy('mothersday')}
                className="open-case-study inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded border border-outline-variant text-on-surface hover:border-secondary hover:text-secondary transition-colors duration-state-change"
              >
                <span className="font-label text-label-md">Case Study</span>
              </button>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}
