/**
 * main.js — Animations & interactions des pages statiques du portfolio
 * Couvre : about.html et toute autre page statique.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ══════════════════════════════════════════════════════
     1. NAVBAR — Devient opaque après 100 px de scroll
     ══════════════════════════════════════════════════════ */
  const nav = document.querySelector('.bio-nav');
  if (nav) {
    const onNavScroll = () => {
      if (window.scrollY > 100) {
        nav.classList.add('bio-nav--scrolled');
      } else {
        nav.classList.remove('bio-nav--scrolled');
      }
    };
    window.addEventListener('scroll', onNavScroll, { passive: true });
    onNavScroll(); // état initial
  }


  /* ══════════════════════════════════════════════════════
     2. SMOOTH SCROLL pour tous les liens d'ancrage (#...)
     ══════════════════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  /* ══════════════════════════════════════════════════════
     3. FADE-IN / SLIDE-UP au scroll (Intersection Observer)
        Cible : éléments avec classe .fade-in-element
        Ajout automatique sur : sections, chapitres, blockquotes, timeline
     ══════════════════════════════════════════════════════ */

  // Sélecteurs à animer (classes génériques + spécifiques bio page)
  const SELECTORS_TO_ANIMATE = [
    '.bio-chapter',
    '.bio-pullquote',
    '.bio-timeline-item',
    '.bio-skills-cloud',
    '.bio-contact-inner > *',
    '.fade-in-element',
  ].join(', ');

  const animatables = document.querySelectorAll(SELECTORS_TO_ANIMATE);

  if (animatables.length) {
    // Styles initiaux (invisible + décalé)
    animatables.forEach((el, i) => {
      el.style.opacity        = '0';
      el.style.transform      = 'translateY(32px)';
      el.style.transition     = `opacity 0.75s cubic-bezier(0.16,1,0.3,1) ${i * 0.06}s,
                                  transform 0.75s cubic-bezier(0.16,1,0.3,1) ${i * 0.06}s`;
    });

    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity   = '1';
            entry.target.style.transform = 'translateY(0)';
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    animatables.forEach(el => fadeObserver.observe(el));
  }


  /* ══════════════════════════════════════════════════════
     4. COMPTEUR ANIMÉ (easeOutQuart) pour .stats-count
        Utilisé si la page contient une section stats
     ══════════════════════════════════════════════════════ */
  const statsEls = document.querySelectorAll('.stats-count');

  if (statsEls.length) {
    const animateCounter = (el, target, duration = 1800) => {
      const start   = performance.now();
      const easeOut = t => 1 - Math.pow(1 - t, 4);

      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(easeOut(progress) * target);
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const target = parseInt(entry.target.dataset.target, 10);
            if (!isNaN(target)) animateCounter(entry.target, target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statsEls.forEach(el => counterObserver.observe(el));
  }


  /* ══════════════════════════════════════════════════════
     5. BOUTON "RETOUR EN HAUT" FLOTTANT
        Crée et injecte le bouton s'il n'existe pas déjà
     ══════════════════════════════════════════════════════ */
  let topBtn = document.getElementById('js-back-to-top');

  if (!topBtn) {
    topBtn = document.createElement('button');
    topBtn.id            = 'js-back-to-top';
    topBtn.className     = 'js-back-to-top';
    topBtn.setAttribute('aria-label', 'Retour en haut de page');
    topBtn.setAttribute('title',      'Retour en haut');
    topBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
        <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
      </svg>`;
    document.body.appendChild(topBtn);
  }

  // Style inline (appliqué via JS pour éviter de modifier les CSS existants)
  Object.assign(topBtn.style, {
    position:       'fixed',
    bottom:         '2.5rem',
    left:           '2.5rem',
    width:          '52px',
    height:         '52px',
    borderRadius:   '50%',
    background:     '#15171B',
    border:         '1.5px solid rgba(234,242,72,0.2)',
    color:          'rgba(245,244,240,0.85)',
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'center',
    cursor:         'pointer',
    zIndex:         '488',
    opacity:        '0',
    transform:      'translateY(20px) scale(0.85)',
    pointerEvents:  'none',
    transition:     'opacity 0.4s ease, transform 0.4s ease, background 0.3s ease',
    boxShadow:      '0 4px 20px rgba(0,0,0,0.2)',
  });

  // Hover via JS
  topBtn.addEventListener('mouseenter', () => {
    topBtn.style.background   = '#EAF248';
    topBtn.style.borderColor  = '#EAF248';
    topBtn.style.color        = '#15171B';
    topBtn.style.transform    = 'translateY(-4px) scale(1.05)';
    topBtn.style.boxShadow    = '0 10px 25px rgba(234,242,72,0.25)';
  });
  topBtn.addEventListener('mouseleave', () => {
    topBtn.style.background   = '#15171B';
    topBtn.style.borderColor  = 'rgba(234,242,72,0.2)';
    topBtn.style.color        = 'rgba(245,244,240,0.85)';
    topBtn.style.transform    = 'translateY(0) scale(1)';
    topBtn.style.boxShadow    = '0 4px 20px rgba(0,0,0,0.2)';
  });

  // Apparition au scroll
  const toggleTopBtn = () => {
    if (window.scrollY > 400) {
      topBtn.style.opacity      = '1';
      topBtn.style.transform    = 'translateY(0) scale(1)';
      topBtn.style.pointerEvents = 'auto';
    } else {
      topBtn.style.opacity      = '0';
      topBtn.style.transform    = 'translateY(20px) scale(0.85)';
      topBtn.style.pointerEvents = 'none';
    }
  };

  window.addEventListener('scroll', toggleTopBtn, { passive: true });

  // Clic → smooth scroll vers le haut
  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  toggleTopBtn(); // état initial

  /* ══════════════════════════════════════════════════════
     6. CUSTOM CURSOR (Desktop only)
     ══════════════════════════════════════════════════════ */
  if (window.matchMedia("(pointer: fine)").matches) {
    const cursorContainer = document.createElement('div');
    cursorContainer.className = 'custom-cursor';
    
    const circle = document.createElement('div');
    circle.className = 'cursor-circle';
    
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    
    cursorContainer.appendChild(circle);
    cursorContainer.appendChild(dot);
    document.body.appendChild(cursorContainer);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let circleX = mouseX;
    let circleY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate3d(-50%, -50%, 0)`;
    });

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('a, button, input, textarea, select');
      if (target) {
        circle.classList.add('hovered');
      }
    });

    document.addEventListener('mouseout', (e) => {
      const target = e.target.closest('a, button, input, textarea, select');
      if (target) {
        circle.classList.remove('hovered');
      }
    });

    const tick = () => {
      circleX += (mouseX - circleX) * 0.15;
      circleY += (mouseY - circleY) * 0.15;
      circle.style.transform = `translate3d(${circleX}px, ${circleY}px, 0) translate3d(-50%, -50%, 0)`;
      requestAnimationFrame(tick);
    };
    tick();
  }

}); // end DOMContentLoaded
