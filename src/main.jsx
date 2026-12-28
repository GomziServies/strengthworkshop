import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './shared.css';
import './styles.css';
import './popup-style.css';
import './luxe.css';
import './site-footer.css';
import './book-slot-popup.css';
import './maintenance.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
