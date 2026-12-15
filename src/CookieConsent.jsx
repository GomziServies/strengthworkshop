import { useEffect, useState } from 'react';

const STORAGE_KEY = 'fgiit_cookie_consent_v1';
const PIXEL_SCRIPT_ID = 'fgiit-meta-pixel-script';
function readChoice() { try { return window.localStorage.getItem(STORAGE_KEY); } catch { return null; } }
function saveChoice(choice) { try { window.localStorage.setItem(STORAGE_KEY, choice); } catch {} }
function enableMetaPixel(pixelId) {
  if (!pixelId || window.__fgiitMetaPixelLoaded === pixelId) return;
  const f = window;
  if (!f.fbq) {
    const n = function (...args) { if (n.callMethod) n.callMethod.apply(n, args); else n.queue.push(args); };
    f.fbq = n;
    if (!f._fbq) f._fbq = n;
    n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
  }
  f.fbq('init', pixelId); f.fbq('track', 'PageView');
  if (!document.getElementById(PIXEL_SCRIPT_ID)) { const script = document.createElement('script'); script.id = PIXEL_SCRIPT_ID; script.async = true; script.src = 'https://connect.facebook.net/en_US/fbevents.js'; document.head.appendChild(script); }
  window.__fgiitMetaPixelLoaded = pixelId;
}
export default function CookieConsent({ pixelId }) {
  const [choice, setChoice] = useState(readChoice);
  useEffect(() => { if (choice === 'accepted') enableMetaPixel(pixelId); }, [choice, pixelId]);
  const choose = (nextChoice) => { saveChoice(nextChoice); setChoice(nextChoice); };
  if (choice) return null;
  return (
    <aside className="cookie-consent" aria-label="Cookie consent">
      <div className="cookie-consent__copy"><strong>Cookies on this site</strong><p>We use necessary cookies to keep this site working. With your permission, we also use analytics cookies to understand visits and improve our workshops.</p></div>
      <div className="cookie-consent__actions"><button type="button" className="cookie-consent__reject" onClick={() => choose('rejected')}>Reject optional</button><button type="button" className="cookie-consent__accept" onClick={() => choose('accepted')}>Accept cookies</button></div>
    </aside>
  );
}
