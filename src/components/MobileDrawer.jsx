import { useEffect, useRef } from 'react';

export default function MobileDrawer({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      id="mobile-nav-drawer"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="mobile-drawer-title"
      className="m-0 ml-auto h-full max-w-xs w-full bg-surface-container-low/95 backdrop-blur-2xl border-l border-outline-variant text-on-surface p-gutter-lg backdrop:bg-surface-container-lowest/80"
    >
      <header className="flex items-center justify-between mb-gutter-lg">
        <h2 id="mobile-drawer-title" className="font-headline text-title-lg text-on-surface">
          Navigation
        </h2>
        <button
          id="mobile-menu-close"
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            close
          </span>
        </button>
      </header>
      <nav className="flex flex-col gap-gutter-md">
        <a
          href="#about"
          onClick={onClose}
          className="mobile-nav-link font-label text-label-lg text-on-surface hover:text-primary py-2 border-b border-outline-variant/30"
        >
          Identity
        </a>
        <a
          href="#skills"
          onClick={onClose}
          className="mobile-nav-link font-label text-label-lg text-tertiary hover:text-primary py-2 border-b border-outline-variant/30"
        >
          Tech Matrix
        </a>
        <a
          href="#projects"
          onClick={onClose}
          className="mobile-nav-link font-label text-label-lg text-on-surface hover:text-primary py-2 border-b border-outline-variant/30"
        >
          Builds
        </a>
        <a
          href="#urbanink"
          onClick={onClose}
          className="mobile-nav-link font-label text-label-lg text-secondary hover:text-primary py-2 border-b border-outline-variant/30"
        >
          UrbanInk Studios
        </a>
        <a
          href="#experience"
          onClick={onClose}
          className="mobile-nav-link font-label text-label-lg text-on-surface hover:text-primary py-2 border-b border-outline-variant/30"
        >
          Milestones
        </a>
        <a
          href="#contact"
          onClick={onClose}
          className="mobile-nav-link font-label text-label-lg text-on-surface hover:text-primary py-2"
        >
          Connect
        </a>
      </nav>
    </dialog>
  );
}
