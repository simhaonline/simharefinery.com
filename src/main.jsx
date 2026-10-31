import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (rootElement) {
  let hydrated = false;
  const mountApp = () => {
    if (hydrated) return;
    hydrated = true;
    window.removeEventListener('scroll', mountApp);
    window.removeEventListener('pointerdown', mountApp);
    window.removeEventListener('touchstart', mountApp);
    if (rootElement.hasChildNodes()) {
      ReactDOM.hydrateRoot(rootElement, <App />);
    } else {
      ReactDOM.createRoot(rootElement).render(<App />);
    }
  };

  window.addEventListener('scroll', mountApp, { passive: true, once: true });
  window.addEventListener('pointerdown', mountApp, { passive: true, once: true });
  window.addEventListener('touchstart', mountApp, { passive: true, once: true });

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(mountApp, { timeout: 2000 });
  } else {
    setTimeout(mountApp, 100);
  }
}
