import { renderToString } from 'react-dom/server';
import App from './App.jsx';
export { profile, faqs, mainServices, extraServices } from './data';

export const render = () => renderToString(<App />);
