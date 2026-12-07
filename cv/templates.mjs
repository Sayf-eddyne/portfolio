import { person, profile, education, skills, projects, certifications, languages, softSkills, competencyAreas } from './data.mjs';

/* ═══════════════════════════════════════════════
   Les 7 modèles de CV. Chaque fonction renvoie un document HTML complet,
   imprimé ensuite en PDF A4 par Chrome (voir build-cv.mjs).
   ═══════════════════════════════════════════════ */

const PHOTO = '../../src/assets/hero.png';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fullName = `${person.firstName} ${person.lastName}`;
const main = projects.filter((p) => ['mobileguard', 'isgconnect', 'smartexchange', 'portfolio'].includes(p.id));
const minor = projects.filter((p) => !main.includes(p));
const lc = (t) => t.charAt(0).toLowerCase() + t.slice(1);
const li = (items) => items.map((i) => `<li>${esc(i)}</li>`).join('');

const doc = (title, css, body) => `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8" />
<title>${esc(title)} - ${esc(fullName)}</title>
<meta name="author" content="${esc(fullName)}" />
<style>
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
ul{margin-left:13pt} a{color:inherit;text-decoration:none}
${css}
</style></head><body>
${body}
</body></html>`;

/* ─────────────── 1. ATS ─────────────── */
export function ats() {
  const css = `
  @page{size:A4;margin:8mm 12mm 7mm}
  @media screen{body{padding:8mm 12mm;width:210mm}}
  body{font-family:Calibri,Arial,Helvetica,sans-serif;font-size:9.4pt;line-height:1.2;color:#000}
  h1{font-size:20pt}
  .headline{font-size:11.5pt;font-weight:700;margin-top:1pt}
  .contact{margin-top:3pt;font-size:9.4pt}
  h2{font-size:10.5pt;text-transform:uppercase;letter-spacing:.6pt;border-bottom:1pt solid #000;padding-bottom:1pt;margin:6pt 0 3pt}
  p{margin-bottom:1.5pt} li{margin-bottom:.5pt}
  .item{margin-bottom:3.5pt} .head{font-weight:700} .sub{font-style:italic}
  .row{display:flex;justify-content:space-between;gap:8pt}`;
  const body = `
<h1>${esc(fullName)}</h1>
<p class="headline">${esc(person.title)} | ${esc(person.status)}</p>
<p class="contact">${esc(person.location)} | ${esc(person.phone)} | ${esc(person.email)}<br/>
LinkedIn : ${esc(person.linkedin)} | GitHub : ${esc(person.github)} | ${esc(person.portfolio)}</p>

<h2>Profil</h2><p>${esc(profile)} Recherche un stage ou une mission freelance en développement mobile.</p>

<h2>Formation</h2>
${education.map((e) => `<div class="item"><p class="row"><span class="head">${esc(e.degree)}</span><span>${esc(e.period)}</span></p><p>${esc(e.school)}, ${esc(e.place)}</p></div>`).join('')}

<h2>Compétences techniques</h2>
${skills.map(([k, v]) => `<p><b>${esc(k)} :</b> ${esc(v.join(', '))}</p>`).join('')}

<h2>Projets</h2>
${main.map((p) => `<div class="item"><p class="head">${esc(p.name)} - ${esc(p.subtitle)} (${esc(p.context)})</p><p class="sub">${esc(p.stack.join(', '))}</p><ul>${li(p.bullets)}</ul></div>`).join('')}
<div class="item"><p class="head">Autres projets académiques</p><ul>${minor.map((p) => `<li>${esc(p.name)} (${esc(p.stack.join(', '))})</li>`).join('')}</ul></div>

<h2>Certifications</h2>
<ul>${certifications.map((c) => `<li>${esc(c.name)} - ${esc(c.org)}${c.date ? `, ${esc(c.date.toLowerCase())}` : ''}${c.extra ? ` - ${esc(c.extra)}` : ''}</li>`).join('')}</ul>

<h2>Langues et qualités</h2>
<p><b>Langues :</b> ${languages.map((l) => `${esc(l.name)} : ${esc(lc(l.level))}`).join(' | ')}</p>
<p><b>Qualités :</b> ${esc(softSkills.join(', '))}</p>`;
  return doc('CV ATS', css, body);
}

/* ─────────────── 2. CANADIEN ───────────────
   Normes canadiennes : pas de photo, ni âge, ni état civil ;
   sommaire des compétences en tête, réalisations concrètes, références sur demande. */
export function canadien() {
  const css = `
  @page{size:A4;margin:12mm 15mm 11mm}
  @media screen{body{padding:12mm 15mm;width:210mm}}
  body{font-family:'Segoe UI',Calibri,Arial,sans-serif;font-size:9.6pt;line-height:1.3;color:#1d2530}
  header{text-align:center;border-bottom:2pt solid #1F3A5F;padding-bottom:6pt}
  h1{font-size:21pt;letter-spacing:1pt;color:#1F3A5F;text-transform:uppercase}
  .title{font-size:11pt;font-weight:600;margin-top:2pt}
  .contact{font-size:9pt;margin-top:4pt;color:#333}
  h2{font-size:10.5pt;color:#1F3A5F;text-transform:uppercase;letter-spacing:.8pt;margin:9pt 0 4pt;display:flex;align-items:center;gap:6pt}
  h2::after{content:'';flex:1;border-bottom:.8pt solid #9fb0c4}
  li{margin-bottom:1.2pt}
  .row{display:flex;justify-content:space-between;gap:10pt}
  .item{margin-bottom:5pt} .head{font-weight:700} .meta{color:#4a5a6e;font-style:italic;font-size:9pt}
  .skills{display:grid;grid-template-columns:auto 1fr;gap:1.5pt 8pt}
  .skills b{color:#1F3A5F}
  .refs{margin-top:10pt;text-align:center;font-style:italic;color:#4a5a6e}`;
  const summary = [
    "Développement d'applications Android natives en Kotlin et Jetpack Compose, selon l'architecture MVVM.",
    "Conception d'applications multiplateformes avec Flutter et React Native.",
    "Création d'API REST sécurisées (NestJS, JWT, Argon2) et gestion de bases PostgreSQL, MySQL et SQLite.",
    'Mise en œuvre de pratiques de sécurité mobile : chiffrement AES-GCM, Android Keystore, signature SHA-256.',
    'Connaissance des méthodes agiles, attestée par les certifications Scrum Fundamentals et OKR Fundamentals.',
  ];
  const body = `
<header>
  <h1>${esc(fullName)}</h1>
  <p class="title">${esc(person.title)}</p>
  <p class="contact">${esc(person.location)} &nbsp;|&nbsp; ${esc(person.phone)} &nbsp;|&nbsp; ${esc(person.email)}<br/>
  ${esc(person.linkedin)} &nbsp;|&nbsp; ${esc(person.github)} &nbsp;|&nbsp; ${esc(person.portfolio)}</p>
</header>

<h2>Profil professionnel</h2>
<p>${esc(profile)}</p>

<h2>Sommaire des compétences</h2>
<ul>${li(summary)}</ul>

<h2>Compétences techniques</h2>
<div class="skills">${skills.map(([k, v]) => `<b>${esc(k)}</b><span>${esc(v.join(', '))}</span>`).join('')}</div>

<h2>Projets réalisés</h2>
${main.map((p) => `<div class="item"><p class="row"><span class="head">${esc(p.name)} — ${esc(p.subtitle)}</span><span class="meta">${esc(p.context)}</span></p><p class="meta">${esc(p.stack.join(' · '))}</p><ul>${li(p.bullets)}</ul></div>`).join('')}
<div class="item"><p class="head">Autres projets</p><ul>${minor.map((p) => `<li>${esc(p.bullets[0])}</li>`).join('')}</ul></div>

<h2>Formation</h2>
${education.map((e) => `<div class="item"><p class="row"><span class="head">${esc(e.degree)}</span><span class="meta">${esc(e.period)}</span></p><p>${esc(e.school)}, ${esc(e.place)}</p></div>`).join('')}

<h2>Certifications</h2>
<ul>${certifications.map((c) => `<li><b>${esc(c.name)}</b> — ${esc(c.org)}${c.date ? `, ${esc(c.date.toLowerCase())}` : ''}</li>`).join('')}</ul>

<h2>Langues</h2>
<p>${languages.map((l) => `<b>${esc(l.name)}</b> : ${esc(lc(l.level))}`).join(' &nbsp;·&nbsp; ')}</p>

<p class="refs">Références disponibles sur demande.</p>`;
  return doc('CV canadien', css, body);
}

/* ─────────────── 3. EUROPASS ─────────────── */
export function europass() {
  const blue = '#0E47A1';
  const css = `
  @page{size:A4;margin:11mm 12mm 11mm}
  @media screen{body{padding:11mm 12mm;width:210mm}}
  body{font-family:Arial,Helvetica,sans-serif;font-size:8.7pt;line-height:1.26;color:#222}
  .top{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2.5pt solid ${blue};padding-bottom:6pt;margin-bottom:6pt}
  .brand{color:${blue};font-size:16pt;font-weight:700;letter-spacing:.5pt}
  .brand small{display:block;font-size:8.5pt;font-weight:400;color:#555;letter-spacing:0}
  .stars{color:#FFCC00;font-size:12pt;letter-spacing:1pt}
  .photo{width:27mm;height:33mm;object-fit:cover;object-position:50% 18%;border:1pt solid #ccc}
  .sec{display:grid;grid-template-columns:44mm 1fr;gap:0 12pt;margin-top:7pt;page-break-inside:avoid}
  .lab{color:${blue};text-align:right;font-weight:700;text-transform:uppercase;font-size:8.3pt;letter-spacing:.3pt;padding-top:1pt}
  .sec > div:last-child{border-left:1pt solid #c9d4ea;padding-left:12pt}
  .k{color:#666;font-size:8.3pt;text-align:right}
  .pair{display:grid;grid-template-columns:44mm 1fr;gap:0 12pt;margin-top:2pt}
  h1{font-size:17pt;color:#111}
  .entry{margin-bottom:5pt;page-break-inside:avoid}
  .entry .date{color:${blue};font-weight:700;font-size:8.5pt}
  .entry .t{font-weight:700}
  table{border-collapse:collapse;width:100%;margin-top:3pt;font-size:8.3pt}
  th,td{border:.6pt solid #b9c6e2;padding:2pt 3pt;text-align:center}
  th{background:#eef2fa;color:${blue};font-weight:700}
  td.l{text-align:left;font-weight:700}
  .note{font-size:7.5pt;color:#666;margin-top:2pt}
  li{margin-bottom:1pt}`;
  const cefr = (l) => (l.cefr === 'native' ? '' : `<tr><td class="l">${esc(l.name)}</td>${Array(5).fill(`<td>${l.cefr}</td>`).join('')}</tr>`);
  const sec = (label, content) => `<div class="sec"><div class="lab">${label}</div><div>${content}</div></div>`;
  const body = `
<div class="top">
  <div><div class="brand">europass <span class="stars">★</span><small>Curriculum Vitae</small></div></div>
  <img class="photo" src="${PHOTO}" alt="" />
</div>

${sec('Informations personnelles', `<h1>${esc(fullName)}</h1>
<p>${esc(person.location)}</p><p>${esc(person.phone)}</p><p>${esc(person.email)}</p>
<p>${esc(person.linkedin)}</p><p>${esc(person.github)} &nbsp;·&nbsp; ${esc(person.portfolio)}</p>`)}

${sec('Emploi recherché', `<p><b>${esc(person.target)}</b></p>`)}

${sec('Éducation et formation', education.map((e) => `<div class="entry"><p class="date">${esc(e.start)} – ${esc(e.end)}</p><p class="t">${esc(e.degree)}</p><p>${esc(e.school)}, ${esc(e.place)}</p><p>${esc(e.details)}</p></div>`).join(''))}

${sec('Projets', main.map((p) => `<div class="entry"><p class="t">${esc(p.name)} — ${esc(p.subtitle)}</p><p class="date">${esc(p.context)}</p><ul>${li(p.bullets)}</ul><p><i>${esc(p.stack.join(', '))}</i></p></div>`).join('') +
  `<div class="entry"><p class="t">Autres projets</p><ul>${minor.map((p) => `<li>${esc(p.bullets[0])}</li>`).join('')}</ul></div>`)}

${sec('Compétences linguistiques', `<p><b>Langue maternelle :</b> Arabe</p>
<table><tr><th rowspan="2">Autres langues</th><th colspan="2">Comprendre</th><th colspan="2">Parler</th><th rowspan="2">Écrire</th></tr>
<tr><th>Écouter</th><th>Lire</th><th>Prendre part à une conversation</th><th>S'exprimer oralement en continu</th></tr>
${languages.map(cefr).join('')}</table>
<p class="note">Niveaux : A1 et A2 : utilisateur élémentaire · B1 et B2 : utilisateur indépendant · C1 et C2 : utilisateur expérimenté — Cadre européen commun de référence pour les langues (CECR).</p>`)}

${sec('Compétences numériques', skills.map(([k, v]) => `<p><b>${esc(k)} :</b> ${esc(v.join(', '))}</p>`).join(''))}

${sec('Compétences en communication et organisation', `<p>${esc(softSkills.join(', '))}. Travail en équipe sur des projets universitaires ; connaissance des méthodes agiles (Scrum) et du pilotage par objectifs (OKR).</p>`)}

${sec('Certifications', `<ul>${certifications.map((c) => `<li><b>${esc(c.name)}</b> — ${esc(c.org)}${c.date ? `, ${esc(c.date.toLowerCase())}` : ''}${c.extra ? ` (${esc(c.extra)})` : ''}</li>`).join('')}</ul>`)}`;
  return doc('CV Europass', css, body);
}

/* ─────────────── 4. CHRONOLOGIQUE ─────────────── */
export function chronologique() {
  const css = `
  @page{size:A4;margin:9mm 13mm 8mm}
  @media screen{body{padding:9mm 13mm;width:210mm}}
  body{font-family:Georgia,'Times New Roman',serif;font-size:9pt;line-height:1.22;color:#1a1a1a}
  header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1.5pt solid #1a1a1a;padding-bottom:5pt}
  h1{font-size:22pt;font-weight:400;letter-spacing:.5pt}
  .title{font-family:Arial,sans-serif;font-size:9.5pt;text-transform:uppercase;letter-spacing:1.2pt;color:#555;margin-top:2pt}
  .contact{text-align:right;font-family:Arial,sans-serif;font-size:8.4pt;line-height:1.45}
  h2{font-family:Arial,sans-serif;font-size:9.5pt;text-transform:uppercase;letter-spacing:1.5pt;margin:9pt 0 4pt;color:#555}
  .tl{display:grid;grid-template-columns:24mm 1fr;gap:0 10pt}
  .when{font-family:Arial,sans-serif;font-weight:700;font-size:8.8pt;padding-top:1pt;text-align:right;border-right:1.5pt solid #1a1a1a;padding-right:8pt}
  .what{padding-bottom:4pt}
  .deg{font-weight:700;font-size:10pt}
  .school{font-style:italic;color:#444}
  .proj{margin-top:3pt;padding-left:9pt;border-left:.8pt solid #bbb}
  .proj .n{font-weight:700}
  .proj .s{font-family:Arial,sans-serif;font-size:7.9pt;color:#666}
  li{margin-bottom:.8pt}
  .flat p{margin-bottom:1pt}`;
  const projBlock = (p) => `<div class="proj"><p><span class="n">${esc(p.name)}</span> — ${esc(p.subtitle)}</p><p class="s">${esc(p.stack.join(' · '))}</p><ul>${li(p.bullets)}</ul></div>`;
  const certSorted = [...certifications].filter((c) => c.date);
  const body = `
<header>
  <div><h1>${esc(fullName)}</h1><p class="title">${esc(person.title)}</p></div>
  <div class="contact">${esc(person.location)}<br/>${esc(person.phone)}<br/>${esc(person.email)}<br/>${esc(person.linkedin)}<br/>${esc(person.portfolio)}</div>
</header>

<h2>Profil</h2>
<p>${esc(profile)}</p>

<h2>Parcours</h2>
${education.map((e, i) => `<div class="tl"><div class="when">${esc(e.period)}</div><div class="what">
  <p class="deg">${esc(e.degree)}${i === 0 ? ' — en cours' : ''}</p><p class="school">${esc(e.school)}, ${esc(e.place)}</p>
  ${projects.filter((p) => p.cycle === (i === 0 ? 'master' : 'licence')).filter((p) => i !== 0 || main.includes(p)).map(projBlock).join('')}
  ${i === 0 ? `<div class="proj"><p class="n">Autres projets du Master</p><ul>${minor.filter((p) => p.cycle === 'master').map((p) => `<li>${esc(p.bullets[0])}</li>`).join('')}</ul></div>` : ''}
</div></div>`).join('')}

<h2>Certifications</h2>
${certSorted.map((c) => `<div class="tl"><div class="when">${esc(c.date)}</div><div class="what" style="padding-bottom:3pt"><b>${esc(c.name)}</b> — ${esc(c.org)} (${esc(c.extra)})</div></div>`).join('')}
<div class="tl"><div class="when">Formation</div><div class="what" style="padding-bottom:3pt"><b>IA générative</b> — Transformers et LLM, DALL-E, Stable Diffusion, Text-to-Speech</div></div>

<h2>Compétences et langues</h2>
<div class="flat">
${skills.slice(0, 5).map(([k, v]) => `<p><b>${esc(k)} :</b> ${esc(v.join(', '))}</p>`).join('')}
<p><b>Langues :</b> ${languages.map((l) => `${esc(l.name)} : ${esc(lc(l.level))}`).join(' · ')}</p>
</div>`;
  return doc('CV chronologique', css, body);
}

/* ─────────────── 5. FONCTIONNEL ─────────────── */
export function fonctionnel() {
  const accent = '#00607F';
  const css = `
  @page{size:A4;margin:11mm 14mm 10mm}
  @media screen{body{padding:11mm 14mm;width:210mm}}
  body{font-family:'Segoe UI',Calibri,Arial,sans-serif;font-size:9.5pt;line-height:1.3;color:#1b1b1b}
  header{border-left:5pt solid ${accent};padding-left:10pt}
  h1{font-size:21pt;font-weight:700}
  .title{color:${accent};font-weight:600;font-size:11pt}
  .contact{font-size:8.6pt;color:#444;margin-top:3pt}
  h2{font-size:10.5pt;color:${accent};text-transform:uppercase;letter-spacing:1pt;margin:10pt 0 5pt;padding-bottom:2pt;border-bottom:.8pt solid #cfe0e6}
  .area{margin-bottom:6pt;page-break-inside:avoid}
  .area h3{font-size:10pt;margin-bottom:1.5pt;display:flex;align-items:center;gap:5pt}
  .area h3::before{content:'';width:6pt;height:6pt;background:${accent};border-radius:1pt}
  li{margin-bottom:1.2pt}
  .tags{display:flex;flex-wrap:wrap;gap:3pt}
  .tags span{border:.7pt solid #b9d3dc;border-radius:3pt;padding:.5pt 4pt;font-size:8.3pt}
  .two{display:grid;grid-template-columns:1fr 1fr;gap:0 16pt}
  .ed p{margin-bottom:1pt}`;
  const allTech = [...new Set(skills.flatMap(([, v]) => v))];
  const body = `
<header>
  <h1>${esc(fullName)}</h1>
  <p class="title">${esc(person.title)}</p>
  <p class="contact">${esc(person.location)} · ${esc(person.phone)} · ${esc(person.email)} · ${esc(person.linkedin)} · ${esc(person.github)} · ${esc(person.portfolio)}</p>
</header>

<h2>Profil</h2>
<p>${esc(profile)}</p>

<h2>Domaines de compétence</h2>
${competencyAreas.map((a) => `<div class="area"><h3>${esc(a.title)}</h3><ul>${li(a.items)}</ul></div>`).join('')}

<h2>Technologies</h2>
<div class="tags">${allTech.map((t) => `<span>${esc(t)}</span>`).join('')}</div>

<div class="two">
  <div>
    <h2>Formation</h2>
    <div class="ed">${education.map((e) => `<p><b>${esc(e.degree)}</b></p><p>${esc(e.school)} · ${esc(e.period)}</p>`).join('<br/>')}</div>
  </div>
  <div>
    <h2>Certifications</h2>
    <ul>${certifications.map((c) => `<li>${esc(c.name)} — ${esc(c.org)}</li>`).join('')}</ul>
    <h2>Langues</h2>
    <p>${languages.map((l) => `${esc(l.name)} : ${esc(lc(l.level))}`).join('<br/>')}</p>
  </div>
</div>`;
  return doc('CV fonctionnel', css, body);
}

/* ─────────────── 6. MIXTE ─────────────── */
export function mixte() {
  const accent = '#007BA7';
  const css = `
  @page{size:A4;margin:0}
  body{font-family:'Segoe UI',Calibri,Arial,sans-serif;font-size:9.2pt;line-height:1.28;color:#1b1b1b;width:210mm}
  header{background:#101820;color:#fff;padding:9mm 13mm 7mm}
  h1{font-size:22pt;letter-spacing:.5pt}
  .title{color:#7CCBE8;font-weight:600;font-size:11pt;margin-top:1pt}
  .contact{font-size:8.4pt;color:#cfd6dc;margin-top:4pt}
  .wrap{padding:4mm 13mm 6mm}
  h2{font-size:10pt;color:${accent};text-transform:uppercase;letter-spacing:1pt;margin:8pt 0 4pt;display:flex;align-items:center;gap:6pt}
  h2::after{content:'';flex:1;height:.8pt;background:#cde3ec}
  .keys{display:grid;grid-template-columns:repeat(3,1fr);gap:6pt}
  .key{background:#f2f8fb;border-top:2pt solid ${accent};padding:5pt 6pt;border-radius:0 0 3pt 3pt}
  .key h3{font-size:9pt;margin-bottom:2pt}
  .key p{font-size:8.3pt;color:#333}
  .item{margin-bottom:5pt;page-break-inside:avoid}
  .row{display:flex;justify-content:space-between;gap:8pt}
  .n{font-weight:700} .m{color:#5b6b75;font-size:8.3pt;font-style:italic}
  li{margin-bottom:.8pt}
  .two{display:grid;grid-template-columns:1.2fr 1fr;gap:0 16pt}`;
  const keys = [
    ['Mobile natif', 'Kotlin, Jetpack Compose, Material 3, MVVM, StateFlow, Room, WorkManager.'],
    ['Multiplateforme', 'Flutter (Riverpod), React Native et Expo en TypeScript.'],
    ['Back-end et sécurité', 'NestJS, Prisma, PostgreSQL, Redis, Docker ; JWT, Argon2, AES-GCM, Android Keystore.'],
  ];
  const body = `
<header>
  <h1>${esc(fullName)}</h1>
  <p class="title">${esc(person.title)} · ${esc(person.status)}</p>
  <p class="contact">${esc(person.location)} · ${esc(person.phone)} · ${esc(person.email)}<br/>${esc(person.linkedin)} · ${esc(person.github)} · ${esc(person.portfolio)}</p>
</header>
<div class="wrap">
<h2>Profil</h2>
<p>${esc(profile)}</p>

<h2>Compétences clés</h2>
<div class="keys">${keys.map(([t, d]) => `<div class="key"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>

<h2>Projets</h2>
${main.map((p) => `<div class="item"><p class="row"><span class="n">${esc(p.name)} — ${esc(p.subtitle)}</span><span class="m">${esc(p.context)}</span></p><p class="m">${esc(p.stack.join(' · '))}</p><ul>${li(p.bullets)}</ul></div>`).join('')}
<div class="item"><p class="n">Autres projets</p><ul>${minor.map((p) => `<li>${esc(p.bullets[0])}</li>`).join('')}</ul></div>

<div class="two">
  <div>
    <h2>Formation</h2>
    ${education.map((e) => `<div class="item"><p class="row"><span class="n">${esc(e.degree)}</span></p><p class="m">${esc(e.school)} · ${esc(e.period)}</p></div>`).join('')}
    <h2>Langues</h2>
    <p>${languages.map((l) => `<b>${esc(l.name)}</b> : ${esc(lc(l.level))}`).join('<br/>')}</p>
  </div>
  <div>
    <h2>Certifications</h2>
    <ul>${certifications.map((c) => `<li><b>${esc(c.name)}</b><br/><span class="m">${esc(c.org)}${c.date ? `, ${esc(c.date.toLowerCase())}` : ''}</span></li>`).join('')}</ul>
    <h2>Qualités</h2>
    <p>${esc(softSkills.join(' · '))}</p>
  </div>
</div>
</div>`;
  return doc('CV mixte', css, body);
}

/* ─────────────── 7. CRÉATIF ─────────────── */
export function creatif() {
  const rose = '#FF2D95', cer = '#007BA7', light = '#4FB3DB';
  const css = `
  @page{size:A4;margin:0}
  body{font-family:'Segoe UI',Calibri,Arial,sans-serif;font-size:8.5pt;line-height:1.25;color:#1a1a1a;width:210mm;height:297mm;overflow:hidden}
  .page{display:grid;grid-template-columns:68mm 1fr;height:297mm}
  aside{background:#0A0A0A;color:#e8e8ea;padding:11mm 7mm 8mm;position:relative;overflow:hidden}
  aside::before{content:'';position:absolute;width:90mm;height:90mm;border-radius:50%;background:radial-gradient(circle,${rose}55,transparent 65%);top:-30mm;left:-25mm}
  aside::after{content:'';position:absolute;width:80mm;height:80mm;border-radius:50%;background:radial-gradient(circle,${cer}55,transparent 65%);bottom:-30mm;right:-35mm}
  aside > *{position:relative;z-index:1}
  .ph{width:36mm;height:36mm;border-radius:50%;padding:1.2mm;background:conic-gradient(${rose},${cer},${light},${rose});margin:0 auto 5mm}
  .ph img{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:50% 15%;border:1mm solid #0A0A0A;display:block}
  aside h3{font-size:8.4pt;text-transform:uppercase;letter-spacing:1.6pt;color:${rose};margin:6mm 0 2.5mm}
  .ct p{font-size:8pt;margin-bottom:1.6mm;word-break:break-all;color:#d0d0d6}
  .ct b{display:block;color:${light};font-size:6.8pt;text-transform:uppercase;letter-spacing:1pt;font-weight:600}
  .grp{margin-bottom:2.2mm}
  .grp .k{font-size:7pt;color:#8E8E93;text-transform:uppercase;letter-spacing:.8pt;margin-bottom:1mm}
  .chips{display:flex;flex-wrap:wrap;gap:1.2mm}
  .chips span{font-size:7.2pt;padding:.5mm 2mm;border-radius:10mm;background:#1b1b1d;border:.3mm solid #2c2c30;color:#eee}
  .lang{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.8mm;font-size:8.2pt}
  .dots{display:flex;gap:1mm}
  .dots i{width:2.2mm;height:2.2mm;border-radius:50%;background:#2c2c30;display:block}
  .dots i.on{background:${rose}}
  .lvl{display:block;font-size:6.8pt;color:#8E8E93}
  main{padding:12mm 10mm 8mm 10mm}
  h1{font-size:27pt;line-height:1;font-weight:800;letter-spacing:-.5pt}
  h1 span{display:block;color:${rose}}
  .role{margin-top:2.5mm;font-size:10.5pt;font-weight:600;color:${cer}}
  .status{font-size:8.5pt;color:#666}
  .intro{margin-top:4mm;padding:3mm 4mm;background:#f6f6f8;border-left:1mm solid ${rose};border-radius:0 2mm 2mm 0}
  h2{font-size:10pt;text-transform:uppercase;letter-spacing:1.5pt;margin:4.5mm 0 2.5mm;display:flex;align-items:center;gap:2.5mm}
  h2::before{content:'';width:5mm;height:1mm;background:linear-gradient(90deg,${rose},${cer});border-radius:1mm}
  .tl{position:relative;padding-left:5mm;border-left:.4mm solid #e2e2e6;margin-left:1mm}
  .ev{position:relative;margin-bottom:2.2mm}
  .ev::before{content:'';position:absolute;left:-6.3mm;top:1mm;width:2.4mm;height:2.4mm;border-radius:50%;background:#fff;border:.6mm solid ${rose}}
  .ev.c::before{border-color:${cer}}
  .ev .n{font-weight:700;font-size:9.4pt}
  .ev .m{font-size:7.6pt;color:${cer};font-weight:600;text-transform:uppercase;letter-spacing:.5pt}
  .ev ul{margin:.6mm 0 0 3.5mm}
  .ev li{margin-bottom:.4mm}
  .stk{font-size:7.4pt;color:#777;margin-top:.5mm}
  .others{font-size:8.2pt}
  .cert{display:grid;grid-template-columns:1fr 1fr;gap:2mm}
  .cert div{border:.3mm solid #e4e4e8;border-radius:2mm;padding:2mm 2.5mm;border-top:.8mm solid ${rose}}
  .cert div:nth-child(even){border-top-color:${cer}}
  .cert b{display:block;font-size:8.2pt}
  .cert span{font-size:7.4pt;color:#666}`;
  const dots = (n) => `<span class="dots">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
  const sideSkills = [
    ['Mobile', ['Kotlin', 'Jetpack Compose', 'Flutter', 'React Native', 'Java', 'Dart']],
    ['Architecture', ['MVVM', 'Clean Archi', 'StateFlow', 'Riverpod', 'Coroutines']],
    ['Back-end & data', ['NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'Firebase', 'SQLite']],
    ['Sécurité', ['AES-GCM', 'Keystore', 'JWT', 'Argon2']],
    ['Outils', ['Git', 'Docker', 'Figma', 'Scrum']],
  ];
  const body = `
<div class="page">
<aside>
  <div class="ph"><img src="${PHOTO}" alt="" /></div>
  <h3>Contact</h3>
  <div class="ct">
    <p><b>Téléphone</b>${esc(person.phone)}</p>
    <p><b>E-mail</b>${esc(person.email)}</p>
    <p><b>Localisation</b>${esc(person.location)}</p>
    <p><b>LinkedIn</b>${esc(person.linkedin.replace('linkedin.com', 'linkedin.com'))}</p>
    <p><b>GitHub</b>${esc(person.github)}</p>
    <p><b>Portfolio</b>${esc(person.portfolio)}</p>
  </div>
  <h3>Compétences</h3>
  ${sideSkills.map(([k, v]) => `<div class="grp"><div class="k">${esc(k)}</div><div class="chips">${v.map((s) => `<span>${esc(s)}</span>`).join('')}</div></div>`).join('')}
  <h3>Langues</h3>
  ${languages.map((l) => `<div class="lang"><span>${esc(l.name)}<span class="lvl">${esc(l.level)}</span></span>${dots(l.dots)}</div>`).join('')}
  <h3>Qualités</h3>
  <div class="chips">${softSkills.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
</aside>
<main>
  <h1>${esc(person.firstName)}<span>${esc(person.lastName)}</span></h1>
  <p class="role">${esc(person.title)}</p>
  <p class="status">${esc(person.status)}</p>
  <p class="intro">${esc(profile)}</p>

  <h2>Projets phares</h2>
  <div class="tl">
  ${main.map((p, i) => `<div class="ev ${i % 2 ? 'c' : ''}"><p class="m">${esc(p.context)}</p><p class="n">${esc(p.name)} — ${esc(p.subtitle)}</p><ul>${li(p.bullets.slice(0, 2))}</ul><p class="stk">${esc(p.stack.join(' · '))}</p></div>`).join('')}
  <div class="ev c"><p class="m">Et aussi</p><p class="others">${minor.map((p) => esc(p.name)).join(' · ')}</p></div>
  </div>

  <h2>Formation</h2>
  <div class="tl">
  ${education.map((e, i) => `<div class="ev ${i ? 'c' : ''}"><p class="m">${esc(e.period)}</p><p class="n">${esc(e.degree)}</p><p>${esc(e.school)}</p></div>`).join('')}
  </div>

  <h2>Certifications</h2>
  <div class="cert">${certifications.map((c) => `<div><b>${esc(c.name)}</b><span>${esc(c.org)}${c.date ? ` · ${esc(c.date)}` : ''}</span></div>`).join('')}</div>
</main>
</div>`;
  return doc('CV créatif', css, body);
}

export const TEMPLATES = [
  { id: 'ats', label: 'ATS', fn: ats },
  { id: 'canadien', label: 'Canadien', fn: canadien },
  { id: 'europass', label: 'Europass', fn: europass },
  { id: 'chronologique', label: 'Chronologique', fn: chronologique },
  { id: 'fonctionnel', label: 'Fonctionnel', fn: fonctionnel },
  { id: 'mixte', label: 'Mixte', fn: mixte },
  { id: 'creatif', label: 'Créatif', fn: creatif },
];
