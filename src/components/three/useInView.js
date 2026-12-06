import { useEffect, useRef, useState } from 'react';

// Ne fait tourner la boucle WebGL que lorsque la scène est visible à l'écran
// (économie de batterie / GPU quand l'utilisateur fait défiler la page).
export default function useInView(rootMargin = '100px') {
  const ref = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return [ref, inView];
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
