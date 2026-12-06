import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

/* ═══════════════════════════════════════════════
   Animations GSAP liées au défilement.
   Tout est créé dans un gsap.context() pour être nettoyé proprement
   et désactivé si l'utilisateur préfère réduire les animations.
   ═══════════════════════════════════════════════ */
export function setupScrollAnimations(root = document) {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const q = (sel) => gsap.utils.toArray(root.querySelectorAll(sel));

    /* 1 ─ Titres géants en filigrane : glissement horizontal en parallaxe */
    q('.section-huge-title').forEach((title, i) => {
      gsap.fromTo(
        title,
        { xPercent: i % 2 ? 14 : -14 },
        {
          xPercent: i % 2 ? -14 : 14,
          ease: 'none',
          scrollTrigger: { trigger: title.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    });

    /* 2 ─ Citations : les mots s'allument un à un au fil du défilement */
    q('.business-quote').forEach((quote) => {
      const split = SplitText.create(quote, { type: 'words', wordsClass: 'gsap-word' });
      gsap.fromTo(
        split.words,
        { opacity: 0.12, filter: 'blur(3px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: { trigger: quote, start: 'top 85%', end: 'bottom 45%', scrub: true },
        }
      );
    });

    /* 3 ─ Grands titres : révélation ligne par ligne derrière un masque */
    q('.stats-title, .about-title, .projects-cta-title, .contact-big-title, .tech-galaxy-text h3').forEach((title) => {
      SplitText.create(title, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'gsap-line',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.12,
            scrollTrigger: { trigger: title, start: 'top 85%', once: true },
          }),
      });
    });

    /* 4 ─ Cartes : apparition en cascade, par lots, avec un léger basculement 3D */
    const batchReveal = (selector, vars = {}) => {
      const items = q(selector);
      if (!items.length) return;
      gsap.set(items, { opacity: 0, y: 70, rotationX: -12, transformPerspective: 900, transformOrigin: '50% 100%' });
      ScrollTrigger.batch(items, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.12,
            // rend la main aux effets 3D CSS (inclinaison au survol)
            clearProps: 'transform,opacity,transformOrigin',
            ...vars,
          }),
      });
    };
    batchReveal('.project-card');
    batchReveal('.stats-card');
    batchReveal('.business-card');
    batchReveal('.social-card');

    /* 5 ─ Photo « À propos » : parallaxe verticale */
    q('.about-blob-wrapper').forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: 8 },
        {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    });

    /* 6 ─ Bandeau défilant : vitesse et inclinaison pilotées par la vitesse de scroll */
    q('.media-marquee-track').forEach((track) => {
      track.style.animation = 'none';
      const loop = gsap.to(track, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
      loop.totalTime(loop.duration() * 500); // marge pour pouvoir reculer quand on remonte
      const skew = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3' });
      let dir = 1;
      ScrollTrigger.create({
        trigger: track,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity();
          if (self.direction !== dir) dir = self.direction;
          gsap.to(loop, {
            timeScale: dir * (1 + Math.min(Math.abs(v) / 250, 6)),
            duration: 0.25,
            overwrite: true,
            onComplete: () => gsap.to(loop, { timeScale: dir, duration: 1.2, ease: 'power2.out' }),
          });
          skew(gsap.utils.clamp(-8, 8, v / -300));
        },
        onLeave: () => skew(0),
        onLeaveBack: () => skew(0),
      });
    });

    /* 7 ─ Bannières sombres : léger zoom à l'entrée */
    q('.dark-banner').forEach((el) => {
      gsap.fromTo(
        el,
        { scale: 0.92 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: true },
        }
      );
    });
  });

  // Recalcule les positions quand le contenu change de taille (images, 3D chargée en différé)
  let raf = 0;
  const ro = new ResizeObserver(() => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => ScrollTrigger.refresh());
  });
  ro.observe(document.body);

  return () => {
    ro.disconnect();
    cancelAnimationFrame(raf);
    mm.revert();
  };
}
