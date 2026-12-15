import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

// Silence console logs in production
if (import.meta.env.PROD) {
  console.log = () => {};
  console.warn = () => {};
  console.error = () => {};
}

// Initialize application root with performance metrics and telemetry providers
const localPreview = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <StrictMode>
      <App />
      {!localPreview && <Analytics />}
      {!localPreview && <SpeedInsights />}
    </StrictMode>,
  );
}
