export default function Navbar({ onOpenMenu }) {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface-container-lowest/75 backdrop-blur-2xl border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#hero"
          className="flex items-center gap-2.5 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
        >
          <span className="w-8 h-8 rounded-md bg-surface-container/90 border border-tertiary/55 flex items-center justify-center text-tertiary shadow-lg group-hover:border-primary group-hover:text-primary transition-colors duration-state-change">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <polygon
                points="12,2 21,7 21,17 12,22 3,17 3,7"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeOpacity="0.7"
              />
              <path
                d="M6.5 9.2v4.3a2 2 0 0 0 4 0V9.2"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12.8 15.5V9.2l2.4 3.4 2.3-3.4v6.3"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="font-label text-label-lg text-on-surface tracking-wider group-hover:text-primary transition-colors duration-state-change">
              UJJWAL
            </span>
            <span className="font-label text-label-lg text-tertiary tracking-wider group-hover:text-primary transition-colors duration-state-change">
              MUTNEJA
            </span>
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-lg">
          <a
            href="#about"
            className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change"
          >
            Identity
          </a>
          <a
            href="#skills"
            className="font-label text-label-md text-on-surface-variant hover:text-tertiary transition-colors duration-state-change"
          >
            Tech Matrix
          </a>
          <a
            href="#projects"
            className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change"
          >
            Builds
          </a>
          <a
            href="#experience"
            className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change"
          >
            Milestones
          </a>
          <a
            href="#contact"
            className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change"
          >
            Connect
          </a>
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a
            href="#urbanink"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded bg-surface-container/70 backdrop-blur-md border border-secondary/60 text-secondary font-label transition-colors duration-state-change ease-state-change hover:border-secondary hover:bg-secondary/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              auto_awesome
            </span>
            <span className="font-label text-label-md">UrbanInk Studios</span>
          </a>

          <button
            id="mobile-menu-open"
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
