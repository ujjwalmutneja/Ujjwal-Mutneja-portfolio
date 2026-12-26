import { useEffect, useRef } from 'react';
import { PROJECT_DATA } from '../data/portfolioData';

export default function CaseStudyModal({ projectKey, onClose }) {
  const dialogRef = useRef(null);
  const item = projectKey ? PROJECT_DATA[projectKey] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (item && !dialog.open) {
      dialog.showModal();
    } else if (!item && dialog.open) {
      dialog.close();
    }
  }, [item]);

  return (
    <dialog
      ref={dialogRef}
      id="case-study-modal"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="modal-project-title"
      aria-describedby="modal-project-subtitle modal-project-body"
      className="rounded-xl bg-surface-container-low/95 backdrop-blur-2xl border border-outline-variant text-on-surface p-gutter-lg lg:p-gutter-xl max-w-2xl w-full shadow-2xl backdrop:bg-surface-container-lowest/80 backdrop:backdrop-blur-sm"
    >
      <header className="flex items-start justify-between gap-gutter-md mb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h2 id="modal-project-title" className="font-headline text-headline-md text-on-surface">
            {item ? item.title : 'Project Case Study'}
          </h2>
          <p id="modal-project-subtitle" className="font-body text-body-sm text-primary">
            {item ? item.subtitle : 'Architecture & Key Deliverables'}
          </p>
        </div>
        <button
          id="modal-close-btn"
          type="button"
          onClick={onClose}
          aria-label="Close case study dialog"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary hover:text-primary"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <div id="modal-project-body" className="flex flex-col gap-gutter-md mb-gutter-lg">
        <p id="modal-project-desc" className="font-body text-body-md text-on-surface-variant">
          {item?.desc}
        </p>
        <div>
          <h3 className="font-label text-label-md text-tertiary mb-gutter-xs">KEY CAPABILITIES</h3>
          <ul
            id="modal-project-features"
            className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs font-body text-body-sm text-on-surface"
          >
            {item?.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span className="material-symbols-outlined text-base text-primary shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-label text-label-md text-secondary mb-gutter-xs">TECH STACK</h3>
          <div id="modal-project-tech" className="flex flex-wrap gap-gutter-xs">
            {item?.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant/60 font-label text-label-sm text-on-surface"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-md border-t border-outline-variant/40">
        <button
          id="modal-close-footer"
          type="button"
          onClick={onClose}
          className="px-gutter-md py-2 rounded border border-outline-variant text-on-surface hover:border-primary"
        >
          <span className="font-label text-label-lg">Close</span>
        </button>
        {item?.backupUrl ? (
          <a
            href={item.backupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-gutter-md py-2 rounded border border-outline-variant text-on-surface hover:border-tertiary hover:text-tertiary"
          >
            <span className="font-label text-label-lg">Backup Link</span>
          </a>
        ) : null}
        {item?.liveUrl ? (
          <a
            id="modal-live-link"
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-gutter-md py-2 rounded bg-primary-container text-on-primary-container hover:bg-primary"
          >
            <span className="font-label text-label-lg">Open Live Demo</span>
          </a>
        ) : null}
      </footer>
    </dialog>
  );
}
