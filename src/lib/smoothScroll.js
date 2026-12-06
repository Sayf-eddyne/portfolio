import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════════════════
   Défilement fluide : Lenis piloté par le ticker GSAP,
   pour que ScrollTrigger et Lenis restent synchronisés.
   ═══════════════════════════════════════════════ */
let lenis = null;
let tick = null;

const NAV_OFFSET = -80; // laisse de la place sous la capsule de navigation

export function initSmoothScroll() {
  if (lenis) return lenis;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: !reduced,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
  });

  lenis.on('scroll', ScrollTrigger.update);
  tick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function destroySmoothScroll() {
  if (!lenis) return;
  gsap.ticker.remove(tick);
  lenis.destroy();
  lenis = null;
  tick = null;
}

/** Défile vers une section (id) ou vers une position (nombre). */
export function scrollToTarget(target, options = {}) {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (el === null) return;
  if (lenis) {
    lenis.scrollTo(el, { offset: typeof el === 'number' ? 0 : NAV_OFFSET, duration: 1.4, ...options });
  } else if (typeof el === 'number') {
    window.scrollTo({ top: el, behavior: 'smooth' });
  } else {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

/** Bloque / débloque le défilement (menus, visionneuse). */
export function lockScroll(locked) {
  document.body.style.overflow = locked ? 'hidden' : '';
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}
