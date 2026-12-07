import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { lockScroll, scrollToTarget } from '../lib/smoothScroll';

const LINKS = [
  { id: 'projects', label: 'Projets' },
  { id: 'stats', label: 'Parcours' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'cv', label: 'CV' },
  { id: 'business', label: 'Compétences' },
  { id: 'about', label: 'À propos' },
];

const scrollTo = (id) => scrollToTarget(id);

export default function Navbar() {
  const [active, setActive] = useState(null);      // section visible à l'écran
  const [hovered, setHovered] = useState(null);    // lien survolé
  const [compact, setCompact] = useState(false);   // capsule réduite après le hero
  const [hidden, setHidden] = useState(false);     // masquée en descendant
  const [open, setOpen] = useState(false);         // menu mobile
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });
  const progressRef = useRef(null);
  const linksRef = useRef({});
  const trackRef = useRef(null);

  /* Défilement : progression, réduction, masquage intelligent */
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        setCompact(y > 80);
        setHidden(y > 400 && y > lastY + 4);
        if (y < lastY - 4 || y < 400) setHidden(false);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Scroll-spy : quelle section occupe le centre de l'écran */
  useEffect(() => {
    const ids = [...LINKS.map((l) => l.id), 'footer', 'hero'];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(LINKS.some((l) => l.id === e.target.id) ? e.target.id : null);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  /* Pastille glissante : suit le lien survolé, sinon la section active */
  const target = hovered || active;
  const measure = useCallback(() => {
    const el = target && linksRef.current[target];
    const track = trackRef.current;
    if (!el || !track) {
      setIndicator((i) => ({ ...i, visible: false }));
      return;
    }
    const a = el.getBoundingClientRect();
    const t = track.getBoundingClientRect();
    setIndicator({ left: a.left - t.left, width: a.width, visible: true });
  }, [target]);

  useLayoutEffect(() => {
    measure();
  }, [measure, compact]);

  useEffect(() => {
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  /* Menu mobile : bloque le défilement et se ferme avec Échap */
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    lockScroll(true);
    return () => {
      window.removeEventListener('keydown', onKey);
      lockScroll(false);
    };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    if (open) {
      // Libère immédiatement le défilement bloqué par le menu, sinon le scroll est ignoré
      lockScroll(false);
      setOpen(false);
      scrollTo(id);
    } else {
      scrollTo(id);
    }
  };

  return (
    <>
      <header className={`nav ${compact ? 'nav--compact' : ''} ${hidden && !open ? 'nav--hidden' : ''}`}>
        <div className="nav-pill">
          {/* Logo : monogramme à bordure animée */}
          <a href="#hero" className="nav-brand" onClick={(e) => go(e, 'hero')} aria-label="Retour en haut">
            <span className="nav-mono"><span>SEB</span></span>
            <span className="nav-brand-text">
              <strong>Saif Eddine</strong>
              <small>Mobile Engineer</small>
            </span>
          </a>

          {/* Liens + pastille glissante */}
          <nav className="nav-track" ref={trackRef} onMouseLeave={() => setHovered(null)} aria-label="Navigation principale">
            <span
              className="nav-indicator"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: indicator.width,
                opacity: indicator.visible ? 1 : 0,
              }}
              aria-hidden="true"
            />
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                ref={(el) => (linksRef.current[l.id] = el)}
                className={`nav-link ${active === l.id ? 'is-active' : ''} ${target === l.id ? 'is-target' : ''}`}
                onMouseEnter={() => setHovered(l.id)}
                onFocus={() => setHovered(l.id)}
                onBlur={() => setHovered(null)}
                onClick={(e) => go(e, l.id)}
                aria-current={active === l.id ? 'true' : undefined}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Appel à l'action */}
          <a href="#footer" className="nav-cta" onClick={(e) => go(e, 'footer')}>
            <span className="nav-cta-dot" aria-hidden="true"></span>
            <span className="nav-cta-text">Me contacter</span>
            <span className="nav-cta-arrow" aria-hidden="true">→</span>
          </a>

          {/* Bouton menu mobile */}
          <button
            type="button"
            className={`nav-burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="nav-overlay"
          >
            <span></span>
            <span></span>
          </button>

          {/* Progression de lecture */}
          <span className="nav-progress" aria-hidden="true">
            <span ref={progressRef}></span>
          </span>
        </div>
      </header>

      {/* Menu plein écran (mobile / tablette) */}
      <div id="nav-overlay" className={`nav-overlay ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="nav-overlay-bg" aria-hidden="true"></div>
        <nav className="nav-overlay-links" aria-label="Menu mobile">
          {[...LINKS, { id: 'footer', label: 'Contact' }].map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`nav-overlay-link ${active === l.id ? 'is-active' : ''}`}
              style={{ '--i': i }}
              onClick={(e) => go(e, l.id)}
              tabIndex={open ? 0 : -1}
            >
              <span className="nav-overlay-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="nav-overlay-label">{l.label}</span>
            </a>
          ))}
        </nav>
        <div className="nav-overlay-foot">
          <span className="nav-cta-dot" aria-hidden="true"></span>
          Disponible pour stage &amp; freelance
        </div>
      </div>
    </>
  );
}
