import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { useGSAP } from '@gsap/react';

import { RaceProvider } from './context/RaceContext.jsx';

gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RaceProvider>
      <App />
    </RaceProvider>
  </StrictMode>,
)
