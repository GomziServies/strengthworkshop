import { useEffect, useRef, useState } from 'react';
import { SITE, WORKSHOP } from './data.js';
import { formatDate, formatINR, Icon, Logo, seatLine } from './shared.jsx';

const SHOW_DELAY_MS = 2500;

export default function BookSlotPopup({
  offer,
  onBook,
  paused = false,
  image,
  imageAlt,
  imagePosition = '50% 50%',
  delayMs = SHOW_DELAY_MS,
}) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const dialogRef = useRef(null);
  const prevFocusRef = useRef(null);
  const redirectingRef = useRef(false);

  // If the visitor opens the booking form before the timer fires, suppress the popup for this page view.
  useEffect(() => {
    if (!paused) return;
    setDismissed(true);
    setVisible(false);
  }, [paused]);

  useEffect(() => {
    if (dismissed || paused || visible) return;
    const timer = window.setTimeout(() => setVisible(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [dismissed, paused, visible, delayMs]);

  useEffect(() => {
    if (!visible) return;
    prevFocusRef.current = document.activeElement;
    redirectingRef.current = false;
    document.body.style.overflow = 'hidden';

    // Focus the dialog container so keyboard navigation starts inside the modal
    // without painting an intrusive focus ring over the CTA on initial reveal.
    const focusTimer = window.setTimeout(() => {
      dialogRef.current?.focus({ preventScroll: true });
    }, 60);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setDismissed(true);
        setVisible(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      // Do not clear body overflow if the booking form modal is taking over the screen.
      if (!redirectingRef.current && !document.querySelector('.rf-backdrop')) {
        document.body.style.overflow = '';
        prevFocusRef.current?.focus?.();
      }
    };
  }, [visible]);

  const handleClose = () => {
    setDismissed(true);
    setVisible(false);
  };

  const handleBook = () => {
    redirectingRef.current = true;
    setDismissed(true);
    setVisible(false);
    onBook?.('single');
  };

  if (!visible) return null;

  const dateText = offer.batch?.date
    ? formatDate(offer.batch.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
    : offer.dateLabel || 'New dates coming soon';
  const venueText = SITE.shortAddress || SITE.address;
  const hasEarlyBird = Boolean(offer.early && offer.save > 0);
  const badgeText = hasEarlyBird
    ? 'Early bird offer'
    : offer.soldOut && !offer.noBatches
      ? 'Waitlist open'
      : 'Limited seats';

  return (
    <div
      className="bsp-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={dialogRef}
        className="bsp-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bsp-title"
        aria-describedby="bsp-desc"
        tabIndex={-1}
      >
        <button
          type="button"
          className="bsp-close"
          onClick={handleClose}
          aria-label="Close popup"
        >
          <Icon name="x" size={18} />
        </button>

        {image && (
          <div className="bsp-media">
            <img
              className="bsp-photo-blur"
              src={image}
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
            />
            <img
              className="bsp-photo"
              src={image}
              alt={imageAlt || WORKSHOP.name}
              style={{ objectPosition: imagePosition }}
              loading="eager"
              decoding="async"
            />
            <div className="bsp-media-scrim" aria-hidden="true" />
            <div className="bsp-brand">
              <Logo size={22} />
              <span>FGIIT Academy</span>
            </div>
            <div className="bsp-media-foot">
              <span className="bsp-format">{WORKSHOP.format}</span>
              {WORKSHOP.hours ? <span className="bsp-duration">{WORKSHOP.hours} hrs · Live</span> : null}
            </div>
          </div>
        )}

        <div className="bsp-body">
          <p className="bsp-badge">
            <i aria-hidden="true" />
            {badgeText}
          </p>

          <h2 id="bsp-title" className="bsp-title">Book Your Slot</h2>
          <p id="bsp-desc" className="bsp-subtitle">{WORKSHOP.name}</p>

          <ul className="bsp-meta">
            <li>
              <span className="bsp-ico" aria-hidden="true">
                <Icon name="calendar" size={15} />
              </span>
              <span>{dateText}</span>
            </li>
            <li>
              <span className="bsp-ico" aria-hidden="true">
                <Icon name="pin" size={15} />
              </span>
              <span>{venueText}</span>
            </li>
            <li>
              <span className="bsp-ico" aria-hidden="true">
                <Icon name="users" size={15} />
              </span>
              <span>{seatLine(offer)}</span>
            </li>
          </ul>

          <div className="bsp-price-row">
            <div className="bsp-price">
              <b>{formatINR(offer.price)}</b>
              {hasEarlyBird && <s>{formatINR(offer.full)}</s>}
              <small>per seat</small>
            </div>
            {hasEarlyBird && (
              <span className="bsp-save">Save {formatINR(offer.save)}</span>
            )}
          </div>

          <button
            type="button"
            className="bsp-cta"
            onClick={handleBook}
          >
            <span>Book Your Slot</span>
            <Icon name="arrow" size={18} />
          </button>

          <button
            type="button"
            className="bsp-dismiss"
            onClick={handleClose}
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
