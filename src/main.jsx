import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

const root = document.getElementById('root');
const app = <StrictMode><App /></StrictMode>;

// En producción el HTML ya viene renderizado (ver scripts/prerender.js).
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
