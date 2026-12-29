import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import './i18n/config.js';
import './styles/index.css';

// Recover once automatically if a deploy replaces hashed lazy chunks while a tab is open
window.addEventListener('vite:preloadError', (event) => {
  const key = 'vite-preload-reloaded';
  if (!sessionStorage.getItem(key)) {
    event.preventDefault();
    sessionStorage.setItem(key, '1');
    window.location.reload();
  }
});

// Clear reload guards after the app stays healthy so future deploys can also recover
setTimeout(() => {
  sessionStorage.removeItem('vite-preload-reloaded');
  sessionStorage.removeItem('chunk-load-reloaded');
}, 10000);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>,
);
