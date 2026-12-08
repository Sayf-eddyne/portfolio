import { useRef, useState } from 'react';
import { CV_VERSION } from '../cvVersion';

/* ═══════════════════════════════════════════════
   Section « CV » : 7 formats générés par cv/build-cv.mjs (dossier public/cv)
   ═══════════════════════════════════════════════ */
const CVS = [
  {
    id: 'ats',
    name: 'ATS',
    usage: 'Recrutement automatisé',
    desc: 'Une seule colonne, texte brut et titres standards : lu sans erreur par les logiciels de tri des candidatures.',
    tags: ['1 page', 'Noir et blanc', 'Sans photo'],
  },
  {
    id: 'canadien',
    name: 'Canadien',
    usage: 'Candidatures au Canada',
    desc: 'Sans photo ni informations personnelles, sommaire des compétences en tête et références disponibles sur demande.',
    tags: ['2 pages', 'Sans photo', 'Normes canadiennes'],
  },
  {
    id: 'europass',
    name: 'Europass',
    usage: 'Candidatures européennes',
    desc: 'Format européen avec photo, rubriques officielles et grille d’auto-évaluation des langues (CECR).',
    tags: ['2 pages', 'Avec photo', 'Niveaux CECR'],
  },
  {
    id: 'chronologique',
    name: 'Chronologique',
    usage: 'Parcours dans l’ordre',
    desc: 'Formation, projets et certifications présentés période par période, du plus récent au plus ancien.',
    tags: ['1 page', 'Frise des dates'],
  },
  {
    id: 'fonctionnel',
    name: 'Fonctionnel',
    usage: 'Mise en avant des compétences',
    desc: 'Organisé par domaines de compétence plutôt que par dates, chacun illustré par des réalisations concrètes.',
    tags: ['1 page', 'Par domaines'],
  },
  {
    id: 'mixte',
    name: 'Mixte',
    usage: 'Compétences + projets',
    desc: 'Compétences clés en tête, puis les projets et la formation : le meilleur des deux approches.',
    tags: ['1 page', 'Polyvalent'],
  },
  {
    id: 'creatif',
    name: 'Créatif',
    usage: 'Métiers créatifs',
    desc: 'Mise en page aux couleurs du portfolio, avec photo, frise des projets et compétences en pastilles.',
    tags: ['1 page', 'Avec photo', 'Couleurs'],
  },
];

const IconDownload = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
  </svg>
);
const IconEye = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
  </svg>
);

export default function CvSection() {
  const [active, setActive] = useState(0);
  const paperRef = useRef(null);
  const cv = CVS[active];

  const select = (i) => {
    if (i === active) return;
    setActive(i);
  };

  const onKey = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      select((active + 1) % CVS.length);
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      select((active - 1 + CVS.length) % CVS.length);
    }
  };

  // Inclinaison 3D de la feuille au survol
  const onMove = (e) => {
    const el = paperRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
  };
  const onLeave = () => {
    const el = paperRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <section className="cvs-section" id="cv">
      <h2 className="section-huge-title">Resume</h2>

      <div className="cvs-head fade-in-element">
        <span className="cvs-label">Curriculum vitae</span>
        <h3 className="cvs-title">
          Un CV pour <em>chaque candidature</em>
        </h3>
        <p className="cvs-intro">
          Sept formats du même parcours, adaptés au pays, au recruteur ou au logiciel de tri. Choisissez-en un, prévisualisez-le
          et téléchargez le PDF.
        </p>
      </div>

      <div className="cvs-layout fade-in-element">
        {/* Liste des formats */}
        <div className="cvs-list" role="tablist" aria-label="Formats de CV" aria-orientation="vertical" onKeyDown={onKey}>
          {CVS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`cvs-tab-${c.id}`}
              aria-selected={i === active}
              aria-controls="cvs-panel"
              tabIndex={i === active ? 0 : -1}
              className={`cvs-item ${i === active ? 'is-active' : ''}`}
              onClick={() => select(i)}
              onMouseEnter={() => select(i)}
            >
              <span className="cvs-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="cvs-item-text">
                <strong>{c.name}</strong>
                <small>{c.usage}</small>
              </span>
              <span className="cvs-arrow" aria-hidden="true">→</span>
            </button>
          ))}
        </div>

        {/* Aperçu */}
        <div className="cvs-preview" id="cvs-panel" role="tabpanel" aria-labelledby={`cvs-tab-${cv.id}`}>
          <div className="cvs-stage" onMouseMove={onMove} onMouseLeave={onLeave}>
            <div className="cvs-paper" ref={paperRef}>
              <span className="cvs-sheet cvs-sheet--3" aria-hidden="true"></span>
              <span className="cvs-sheet cvs-sheet--2" aria-hidden="true"></span>
              <a
                className="cvs-sheet cvs-sheet--front interactive"
                href={`/cv/cv-${cv.id}.pdf?v=${CV_VERSION}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ouvrir le CV ${cv.name} en PDF`}
              >
                {CVS.map((c, i) => (
                  <img
                    key={c.id}
                    src={`/cv/cv-${c.id}.png?v=${CV_VERSION}`}
                    alt={i === active ? `Aperçu du CV ${c.name} de Saif Eddine Bouallegui` : ''}
                    className={i === active ? 'is-on' : ''}
                    loading="lazy"
                    width="595"
                    height="842"
                  />
                ))}
                <span className="cvs-sheet-shine" aria-hidden="true"></span>
              </a>
            </div>
          </div>

          <div className="cvs-info" key={`info-${cv.id}`}>
            <span className="cvs-info-usage">{cv.usage}</span>
            <h4>CV {cv.name}</h4>
            <p>{cv.desc}</p>
            <div className="cvs-tags">
              {cv.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="cvs-actions">
              <a className="cvs-btn cvs-btn--primary" href={`/cv/cv-${cv.id}.pdf?v=${CV_VERSION}`} download={`CV_${cv.name}_Saif_Eddine_Bouallegui.pdf`}>
                <IconDownload /> Télécharger
              </a>
              <a className="cvs-btn" href={`/cv/cv-${cv.id}.pdf?v=${CV_VERSION}`} target="_blank" rel="noreferrer">
                <IconEye /> Ouvrir le PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
