import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import App from './App';
import { firstName, profile } from './data/portfolio';
import './index.css';

document.title = firstName + ' — The Series';
document.documentElement.dataset.person = profile.firstName.toLowerCase();
document.querySelector('meta[name="description"]')?.setAttribute('content', profile.intro);
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
);
