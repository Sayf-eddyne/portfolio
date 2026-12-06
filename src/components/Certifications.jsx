import { useCallback, useEffect, useRef, useState } from 'react';
import { lockScroll } from '../lib/smoothScroll';

/* ═══════════════════════════════════════════════
   DONNÉES — certificats réels (fichiers dans /public/certifications)
   ═══════════════════════════════════════════════ */
const CERTS = [
  {
    id: 'scrum',
    category: 'agile',
    kind: 'Certification',
    code: 'SFC™',
    title: 'Scrum Fundamentals Certified',
    issuer: 'SCRUMstudy · VMEdu',
    date: '25 octobre 2026',
    credential: '1202618',
    accent: '#FF2D95',
    skills: ['Framework Scrum', 'Rôles & cérémonies', 'Sprints & backlog', 'Livraison itérative'],
    image: '/certifications/scrum.jpg',
    pdf: '/certifications/scrum-fundamentals.pdf',
  },
  {
    id: 'okr',
    category: 'agile',
    kind: 'Certification',
    code: 'OKRFC',
    title: 'OKR Fundamentals Certified',
    issuer: 'OKRstudy · VMEdu',
    date: '24 octobre 2026',
    credential: '1202440',
    accent: '#007BA7',
    skills: ['Objectifs & résultats clés', 'Alignement stratégique', 'Mesure de la performance'],
    image: '/certifications/okr.jpg',
    pdf: '/certifications/okr-fundamentals.pdf',
  },
  {
    id: 'cisco',
    category: 'network',
    kind: 'Évaluation validée',
    code: 'NetAcad',
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    date: '30 janvier 2025',
    score: 78,
    level: 'Niveau intermédiaire',
    accent: '#4FB3DB',
    modules: [
      ['Communication dans un monde connecté', 85],
      ['Composants, types et connexions réseau', 82],
      ['Réseaux sans fil et mobiles', 85],
      ['Construire un réseau domestique', 82],
      ['Principes de communication', 70],
    ],
    image: '/certifications/cisco.jpg',
    pdf: '/certifications/cisco-networking-basics.pdf',
  },
  {
    id: 'genai',
    category: 'ai',
    kind: 'Formation',
    code: 'GenAI',
    title: 'IA générative',
    issuer: 'Module de formation',
    accent: '#FF6FB5',
    skills: ['Transformers & LLM', 'DALL·E & Stable Diffusion', 'Text-to-Speech', 'Super-résolution (ESRGAN)'],
  },
];

const FILTERS = [
  { id: 'all', label: 'Tout' },
  { id: 'agile', label: 'Agile & Management' },
  { id: 'network', label: 'Réseaux' },
  { id: 'ai', label: 'Intelligence artificielle' },
];

const IconFlip = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
    <path d="M12 6V3L8 7l4 4V8c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
  </svg>
);

/* ── Carte holographique retournable ── */
function CertCard({ cert, onOpen, index }) {
  const ref = useRef(null);
  const [flipped, setFlipped] = useState(false);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--tx', `${(x - 0.5) * 16}deg`);
    el.style.setProperty('--ty', `${(0.5 - y) * 16}deg`);
    el.style.setProperty('--gx', `${x * 100}%`);
    el.style.setProperty('--gy', `${y * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tx', '0deg');
    el.style.setProperty('--ty', '0deg');
  };
  const toggle = () => setFlipped((f) => !f);
  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div
      ref={ref}
      className={`cert-card ${flipped ? 'is-flipped' : ''}`}
      style={{ '--accent': cert.accent, '--delay': `${index * 90}ms` }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div
        className="cert-card-inner interactive"
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${cert.title} — retourner la carte`}
        onClick={toggle}
        onKeyDown={onKey}
      >
        {/* ── RECTO ── */}
        <div className="cert-face cert-front">
          <div className="cert-holo" aria-hidden="true"></div>
          <div className="cert-top">
            <span className="cert-kind">{cert.kind}</span>
            <span className="cert-chip" aria-hidden="true"></span>
          </div>

          <div className="cert-seal" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id={`arc-${cert.id}`} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
              </defs>
              <circle cx="60" cy="60" r="56" className="cert-seal-ring" />
              <circle cx="60" cy="60" r="34" className="cert-seal-core" />
              <text className="cert-seal-arc">
                <textPath href={`#arc-${cert.id}`}>
                  {`${cert.issuer} • ${cert.kind} • `.toUpperCase()}
                </textPath>
              </text>
            </svg>
            <span className="cert-seal-code">{cert.code}</span>
          </div>

          <div className="cert-body">
            <h3 className="cert-title">{cert.title}</h3>
            <p className="cert-issuer">{cert.issuer}</p>
          </div>

          <div className="cert-bottom">
            <span>{cert.date || 'Compétences acquises'}</span>
            <span className="cert-hint"><IconFlip /> Détails</span>
          </div>
        </div>

        {/* ── VERSO ── */}
        <div className="cert-face cert-back">
          <div className="cert-back-head">
            <span className="cert-kind">{cert.code}</span>
            <span className="cert-hint"><IconFlip /> Retour</span>
          </div>

          {cert.modules ? (
            <div className="cert-score">
              <div className="cert-score-ring" style={{ '--p': cert.score }}>
                <span>{cert.score}</span>
              </div>
              <div>
                <strong>Score global</strong>
                <span>{cert.level}</span>
              </div>
            </div>
          ) : null}

          {cert.modules ? (
            <ul className="cert-modules">
              {cert.modules.map(([name, val]) => (
                <li key={name}>
                  <span className="cert-module-name">{name}</span>
                  <span className="cert-bar"><span style={{ '--w': `${val}%` }}></span></span>
                  <span className="cert-module-val">{val}</span>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="cert-skills">
              {cert.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          )}

          {cert.credential && (
            <p className="cert-credential">
              ID du certificat <code>{cert.credential}</code>
            </p>
          )}

          {cert.image ? (
            <div className="cert-actions">
              <button
                type="button"
                className="cert-btn cert-btn--primary"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen(cert.id);
                }}
              >
                Voir le certificat
              </button>
              <a
                className="cert-btn"
                href={cert.pdf}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                PDF
              </a>
            </div>
          ) : (
            <p className="cert-credential">Formation suivie — notions validées par quiz.</p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Visionneuse plein écran ── */
function Lightbox({ items, index, onClose, onNav }) {
  const cert = items[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNav(1);
      if (e.key === 'ArrowLeft') onNav(-1);
    };
    window.addEventListener('keydown', onKey);
    lockScroll(true);
    return () => {
      window.removeEventListener('keydown', onKey);
      lockScroll(false);
    };
  }, [onClose, onNav]);

  return (
    <div className="cert-lightbox" role="dialog" aria-modal="true" aria-label={cert.title} onClick={onClose}>
      <div className="cert-lightbox-panel" onClick={(e) => e.stopPropagation()} key={cert.id}>
        <div className="cert-lightbox-head">
          <div>
            <span className="cert-kind" style={{ '--accent': cert.accent }}>{cert.code}</span>
            <h3>{cert.title}</h3>
            <p>{cert.issuer}{cert.date ? ` · ${cert.date}` : ''}</p>
          </div>
          <button type="button" className="cert-lightbox-close" onClick={onClose} aria-label="Fermer">×</button>
        </div>
        <div className="cert-lightbox-img">
          <img src={cert.image} alt={`Certificat ${cert.title} — ${cert.issuer}`} />
        </div>
        <div className="cert-lightbox-foot">
          {items.length > 1 && (
            <button type="button" className="cert-btn" onClick={() => onNav(-1)} aria-label="Précédent">←</button>
          )}
          <a className="cert-btn cert-btn--primary" href={cert.pdf} target="_blank" rel="noreferrer">
            Ouvrir le PDF original
          </a>
          {items.length > 1 && (
            <button type="button" className="cert-btn" onClick={() => onNav(1)} aria-label="Suivant">→</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Certifications() {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null); // index dans `viewable`

  const visible = CERTS.filter((c) => filter === 'all' || c.category === filter);
  const viewable = CERTS.filter((c) => c.image);

  const openById = (id) => setOpen(viewable.findIndex((c) => c.id === id));
  const close = useCallback(() => setOpen(null), []);
  const nav = useCallback(
    (d) => setOpen((i) => (i === null ? i : (i + d + viewable.length) % viewable.length)),
    [viewable.length]
  );

  return (
    <section className="certs-section" id="certifications">
      <h2 className="section-huge-title">Certifications</h2>

      <div className="certs-head fade-in-element">
        <p className="certs-intro">
          Des compétences <em>validées</em> au-delà du code : méthodes agiles, pilotage par objectifs,
          réseaux et intelligence artificielle. <span>Cliquez sur une carte pour la retourner.</span>
        </p>
        <div className="certs-filters" role="tablist" aria-label="Filtrer les certifications">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`certs-filter ${filter === f.id ? 'is-active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
              <span className="certs-filter-count">
                {f.id === 'all' ? CERTS.length : CERTS.filter((c) => c.category === f.id).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="certs-grid" key={filter}>
        {visible.map((c, i) => (
          <CertCard key={c.id} cert={c} index={i} onOpen={openById} />
        ))}
      </div>

      {open !== null && <Lightbox items={viewable} index={open} onClose={close} onNav={nav} />}
    </section>
  );
}
