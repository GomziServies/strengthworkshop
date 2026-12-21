import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './shared.css';
import './styles.css';
import './popup-style.css';
import './luxe.css';
import './site-footer.css';
import './cookie-consent.css';
import './book-slot-popup.css';
import App from './App.jsx';
import CookieConsent from './CookieConsent.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <CookieConsent pixelId="1847867473146761" />
  </StrictMode>
);
