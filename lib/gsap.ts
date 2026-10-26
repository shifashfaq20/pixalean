'use client';

// Single place where GSAP plugins are registered. Import gsap / ScrollTrigger /
// useGSAP from here, never from 'gsap' directly, so registration always happens.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ overwrite: 'auto' });
}

export { gsap, ScrollTrigger, useGSAP };
