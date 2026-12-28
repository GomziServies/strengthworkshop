import { useEffect, useRef } from 'react';
import { SITE, WORKSHOP } from './data.js';
import { Logo, waLink } from './shared.jsx';

export default function MaintenanceWindow({ error, onRetry, retrying = false }) {
  const retryRef = useRef(null);

  useEffect(() => {
    if (!error) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      retryRef.current?.focus({ preventScroll: true });
    }, 60);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [error]);

  if (!error) return null;

  const waMessage = `Hi FGIIT, the ${WORKSHOP.name} website shows an error: ${error}`;

  return (
    <div
      className="mw-screen"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="mw-title"
      aria-describedby="mw-desc"
    >
      <div className="mw-shell">
        <div className="mw-brand">
          <Logo size={28} />
          <span>{SITE.brand}</span>
        </div>

        <div className="mw-main">
          <h2 id="mw-title" className="mw-title">
            Website under maintenance
          </h2>
          <p id="mw-desc" className="mw-copy">
            The booking server is offline right now. Try again in a moment, or message us on WhatsApp to reserve a seat for {WORKSHOP.short}.
          </p>

          <p className="mw-error" role="status" aria-live="polite">
            <span className="mw-dot" aria-hidden="true" />
            <span>Error: {error}</span>
          </p>

          <div className="mw-actions">
            <button
              ref={retryRef}
              type="button"
              className="mw-retry"
              onClick={onRetry}
              disabled={retrying}
            >
              {retrying && (
                <svg
                  className="mw-spin"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                </svg>
              )}
              <span>{retrying ? 'Checking server…' : 'Try again'}</span>
            </button>
            <a
              className="mw-wa"
              href={waLink(waMessage)}
              target="_blank"
              rel="noreferrer"
            >
              Message us on WhatsApp
            </a>
          </div>
        </div>

        <div className="mw-foot">
          We check the server automatically while this page stays open.
        </div>
      </div>
    </div>
  );
}
