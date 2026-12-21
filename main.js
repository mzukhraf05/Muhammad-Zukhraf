/* Zukhraf portfolio. One page. Pressing a button in the menu swaps the whole view. Works on GitHub Pages with no build step. */
(() => {
'use strict';
const P = window.PORTFOLIO || { projects: [], skillGroups: [], experience: [], awards: [], education: [] };
const CFG = window.SITE_CONFIG || {};
const PROJECTS = P.projects.filter(p => !p.draft);
const main = document.getElementById('main');
const overlay = document.getElementById('overlay');
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const photo = n => 'assets/photos/' + n + '.webp';
const state = { pf: 'All', cf: 'All', skill: (P.skillGroups[0] || {}).id, ov: null, lastFocus: null };

/* ---------- certificate library ---------- */
const MAIN_GROUPS = ['Google Data Analytics', 'Google Digital Marketing & E-commerce', 'Google AI Essentials', 'Google Stakeholder Management'];
const LIB = [
  ...(window.CERTIFICATES || []).map(c => ({
    id: c.id, name: c.name, issuer: 'Coursera', master: !!c.master, file: c.file, verify: c.verify || '',
    preview: c.file.replace('assets/certificates/', 'assets/certificate-previews/').replace(/\.pdf$/i, '.jpg'),
    filter: MAIN_GROUPS.includes(c.group) ? c.group : 'Other courses', group: c.group
  })),
  ...P.awards.map(a => ({ id: a.id, name: a.name, issuer: a.issuer, master: false, file: a.file, verify: a.verify || '', preview: a.preview, filter: 'Awards', group: 'Award' }))
];
const CERT_FILTERS = ['All', ...MAIN_GROUPS, 'Other courses', 'Awards'];

/* ---------- small helpers ---------- */
const tags = list => `<ul class="tags">${list.map(t => `<li class="tag">${esc(t)}</li>`).join('')}</ul>`;
const pageHead = (title, lede) => `<section class="page-head wrap"><h1 tabindex="-1">${title}</h1><p>${lede}</p></section><hr class="rule">`;
const projectById = id => PROJECTS.find(p => p.id === id);

/* ---------- views ---------- */
const VIEWS = {
  home() {
    const tiles = [
      ['projects', 'Projects', `${PROJECTS.length} uni projects. Fraud models and customer groups and a TikTok I filmed myself.`],
      ['about', 'About', 'Who I am outside the spreadsheets.'],
      ['experience', 'Experience', 'An internship and a lot of volunteering.'],
      ['skills', 'Skills', 'SAS and R and SEO and video editing.'],
      ['certificates', 'Certificates', `${LIB.filter(c => c.filter !== 'Awards').length} courses and ${P.awards.length} awards you can open and check.`],
      ['resume', 'Resume', 'The two page version.'],
      ['contact', 'Contact', 'Say hello. I reply to everything.']
    ];
    return `
    <section class="hero wrap">
      <div class="hero-text">
        <p class="kicker">Fresh graduate from Monash University Malaysia</p>
        <h1 tabindex="-1">I’m Zukhraf and I’m nosy about why people buy things.</h1>
        <p class="lede">I just finished my Bachelor of Business and Commerce with majors in Business Analytics and Digital Marketing. Most of my uni time went into two kinds of work. I ran models in SAS and R and I made content people might actually want to watch. This site has all of it.</p>
        <div class="actions">
          <a class="btn btn-primary" href="#projects">See my projects</a>
          <a class="btn btn-line" href="#contact">Say hello</a>
        </div>
        <dl class="facts">
          <div><dt>${PROJECTS.length}</dt><dd>uni projects</dd></div>
          <div><dt>${LIB.filter(c => c.filter !== 'Awards').length}</dt><dd>certificates</dd></div>
          <div><dt>30</dt><dd>students I led at one cleanup</dd></div>
        </dl>
      </div>
      <figure class="hero-photo">
        <img src="${photo('hero-laptop')}" alt="Muhammad Zukhraf sitting at a café table with his laptop and an iced coffee" width="1600" height="900" fetchpriority="high">
        <figcaption class="sticker">Open to graduate roles and internships</figcaption>
      </figure>
    </section>
    <section class="signpost on-dark" aria-labelledby="whereNext">
      <div class="wrap">
        <h2 id="whereNext">Where to next?</h2>
        <p class="sub">Pick a page. Each one opens on its own so nothing gets in the way.</p>
        <div class="tiles">${tiles.map(([r, t, d]) => `<a class="tile" href="#${r}"><h3>${t}</h3><p>${d}</p><span class="go">Open ${t.toLowerCase()}</span></a>`).join('')}</div>
      </div>
    </section>`;
  },

  projects() {
    return `${pageHead('Projects', `${PROJECTS.length} things I built or figured out at uni. Some are data and some are campaigns and a couple are a bit of both. Press one to see what I did and what I found.`)}
    <section class="wrap" style="padding-top:1.6rem">
      <div class="chips" role="group" aria-label="Filter projects">${['All', 'Analytics', 'Marketing', 'Creative', 'Strategy'].map(f => `<button type="button" class="chip" data-filter="${f}" aria-pressed="${f === state.pf}">${f}</button>`).join('')}</div>
      <p class="count" id="pcount" aria-live="polite"></p>
      <div class="pgrid" id="pgrid"></div>
    </section>`;
  },

  project(id) {
    const i = PROJECTS.findIndex(p => p.id === id);
    const p = PROJECTS[i];
    const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(i + 1) % PROJECTS.length];
    return `
    <article>
      <div class="wrap detail-head">
        <a class="back" href="#projects">All projects</a>
        <h1 tabindex="-1">${esc(p.title)}</h1>
        <p class="subtitle">${esc(p.subtitle)}</p>
        <dl class="facts-row">
          <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
          <div><dt>Course</dt><dd>${esc(p.course)}</dd></div>
          <div><dt>What it was</dt><dd>${esc(p.role)}</dd></div>
        </dl>
        ${tags(p.tags)}
        ${p.link ? `<p style="margin-top:1.4rem"><a class="btn btn-dark" href="${esc(p.link.url)}" target="_blank" rel="noopener noreferrer">${esc(p.link.label)}</a></p>` : ''}
        <figure class="cover"><img src="${esc(p.thumb)}" alt="${esc(p.gallery[0] ? p.gallery[0].alt : p.subtitle)}"></figure>
      </div>
      <div class="pull on-dark"><div class="wrap"><span class="rule-short"></span><blockquote>${esc(p.hook)}</blockquote></div></div>
      <div class="wrap story">
        ${[['The question', p.question], ['What I did', p.did], ['What I found', p.found], ['What I took from it', p.learned]].map(([h, t]) => `<div class="story-row"><h2>${h}</h2><p>${esc(t)}</p></div>`).join('')}
        <div class="story-row"><h2>Quick version</h2><ul class="highlights">${p.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul></div>
      </div>
      <div class="wrap section">
        <h2>From the actual work</h2>
        <div class="gallery">${p.gallery.map((g, n) => `<figure><button type="button" data-gal="${p.id}:${n}" aria-label="Enlarge image: ${esc(g.caption)}"><img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy"></button><figcaption>${esc(g.caption)}</figcaption></figure>`).join('')}</div>
        <p class="note">This was a university project. Anything I call proposed is something we suggested on paper and not a result from a real launch.</p>
      </div>
      <nav class="wrap pager" aria-label="More projects">
        <a href="#project/${prev.id}"><small>Previous project</small><strong>${esc(prev.title)}</strong></a>
        <a class="next" href="#project/${next.id}"><small>Next project</small><strong>${esc(next.title)}</strong></a>
      </nav>
    </article>`;
  },

  about() {
    return `${pageHead('About me', 'The short version of who I am and how I got here.')}
    <section class="wrap section">
      <div class="about-grid">
        <div class="about-text">
          <p>I’m Muhammad Zukhraf but everyone just says Zukhraf. I have always been curious about why people pick one thing over another. At Monash that curiosity turned into two majors.</p>
          <p>Business Analytics gave me SAS and R and a habit of checking my data twice. Digital Marketing gave me campaigns to plan and a good excuse to learn video editing. The projects on this site are where those two sides meet. I built a fraud model and I also filmed and edited a TikTok for a popcorn brand.</p>
          <p>I have finished my degree and now I am looking for my first full time role. Graduate programs and internships in marketing or analytics both sound great to me. If you have something like that going I would love to hear about it.</p>
          <div class="actions" style="margin-top:1.6rem"><a class="btn btn-primary" href="#contact">Get in touch</a><a class="btn btn-line" href="#projects">See my projects</a></div>
          <div class="interest-row"><h2>Things I like</h2>${tags(P.interests)}</div>
        </div>
        <div class="photos">
          <figure><img src="${photo('portrait-brown')}" alt="Muhammad Zukhraf in a brown shirt" loading="lazy"></figure>
          <figure><img src="${photo('personality-snake')}" alt="Muhammad Zukhraf smiling while holding a snake" loading="lazy"></figure>
        </div>
      </div>
    </section>
    <section class="wrap section" style="padding-top:0">
      <h2>How I work on a project</h2>
      <div class="triple">
        <div><h3>Ask the plain question first</h3><p>What are we really trying to find out? I write that down before I open any software.</p></div>
        <div><h3>Check the data before trusting it</h3><p>Missing values and tiny samples can quietly wreck a result so I go looking for them early.</p></div>
        <div><h3>Say what it shows and what it does not</h3><p>If a result is shaky I say so. My AI and jobs project is the best example of that.</p></div>
      </div>
    </section>
    <section class="wrap section" style="padding-top:0">
      <h2>Where I studied</h2>
      <div class="edu">${P.education.map(e => `<article><p class="period">${esc(e.period)}</p><h3>${esc(e.title)}</h3><p><strong>${esc(e.place)}</strong></p><p>${esc(e.note)}</p></article>`).join('')}</div>
    </section>
    <section class="section section-dark on-dark">
      <div class="wrap feature">
        <img src="${photo('portrait-outdoor')}" alt="Muhammad Zukhraf outdoors" loading="lazy">
        <div>
          <h2>I led 30 students at a lake cleanup</h2>
          <p>At a Global Environment Centre event in Malaysia I led a group of 30 university students. I handed out tasks and kept everyone moving through the day. Herding 30 people is a different skill from writing a report and I liked it.</p>
          <p style="margin-top:1.4rem"><a class="btn btn-primary" href="#experience">See my experience</a></p>
        </div>
      </div>
    </section>`;
  },

  experience() {
    return `${pageHead('Experience', 'One internship and a lot of volunteering. Some part time jobs before that.')}
    <section class="wrap"><ol class="xp">${P.experience.map(e => `
      <li>
        <div class="when">${esc(e.period)}<span class="kind">${esc(e.type)}</span></div>
        <div>
          <h2>${esc(e.role)}</h2>
          <p class="place">${esc(e.place)}</p>
          <p>${esc(e.description)}</p>
          ${tags(e.tags)}
          ${e.proof ? `<p><button type="button" class="link" data-cert="${e.proof}">${esc(e.proofLabel)}</button></p>` : ''}
        </div>
      </li>`).join('')}</ol></section>`;
  },

  skills() {
    const counts = {};
    PROJECTS.forEach(p => { counts[p.areas[0]] = (counts[p.areas[0]] || 0) + 1; });
    const max = Math.max(...Object.values(counts));
    return `${pageHead('Skills', 'Pick an area to see the tools I use and the projects where I used them.')}
    <section class="wrap" style="padding-top:2rem">
      <div class="skills">
        <div class="skill-tabs" role="group" aria-label="Skill areas">${P.skillGroups.map(g => `<button type="button" data-skill="${g.id}" aria-pressed="${g.id === state.skill}">${esc(g.label)}</button>`).join('')}</div>
        <div class="skill-panel" id="skillPanel" aria-live="polite">${skillPanel()}</div>
      </div>
    </section>
    <section class="wrap section" style="padding-top:0">
      <h2>What my ${PROJECTS.length} projects are about</h2>
      <p>Each project is counted once under its main area.</p>
      <div class="chart" role="img" aria-label="Projects by area: ${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(', ')}">
        ${Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="bar-row"><span>${esc(k)}</span><span class="bar-track"><span class="bar-fill" style="width:${(v / max) * 100}%"></span></span><b>${v}</b></div>`).join('')}
      </div>
    </section>`;
  },

  certificates() {
    return `${pageHead('Certificates', `${LIB.filter(c => c.filter !== 'Awards').length} Coursera courses and ${P.awards.length} awards. Press one to read it up close or to check it on Coursera.`)}
    <section class="wrap" style="padding-top:1.6rem">
      <div class="chips" role="group" aria-label="Filter certificates">${CERT_FILTERS.map(f => `<button type="button" class="chip" data-cfilter="${esc(f)}" aria-pressed="${f === state.cf}">${esc(f)}</button>`).join('')}</div>
      <p class="count" id="ccount" aria-live="polite"></p>
      <div class="cgrid" id="cgrid"></div>
    </section>`;
  },

  resume() {
    const file = CFG.resumeFile;
    return `${pageHead('Resume', 'The two page version of everything on this site.')}
    <section class="wrap section">
      <div class="resume-box">
        <div>
          <h2>Take a copy</h2>
          <p>It has my education and experience and the projects I am proudest of. The full stories are on the Projects page.</p>
          <div class="actions">
            ${file ? `<a class="btn btn-primary" href="${esc(file)}" target="_blank" rel="noopener noreferrer">Open resume (PDF)</a><a class="btn btn-line" href="${esc(file)}" download>Download</a>` : `<a class="btn btn-primary" href="#contact">Ask me for my resume</a>`}
          </div>
        </div>
        <div class="paper" aria-label="Resume summary">
          <h2>${esc(P.name)}</h2>
          <p class="sub">Business Analytics and Digital Marketing graduate</p>
          <h3>Education</h3>
          <ul>${P.education.map(e => `<li>${esc(e.title)}, ${esc(e.place)} (${esc(e.period)})</li>`).join('')}</ul>
          <h3>Experience</h3>
          <ul>${P.experience.slice(0, 4).map(e => `<li>${esc(e.role)}, ${esc(e.place)} (${esc(e.period)})</li>`).join('')}</ul>
          <h3>Tools</h3>
          <ul><li>SAS Visual Analytics and Model Studio</li><li>R and Quarto</li><li>SEO and SEM with Ahrefs</li><li>Canva and video editing</li></ul>
        </div>
      </div>
    </section>`;
  },

  contact() {
    const wa = CFG.whatsappNumber ? `<a class="btn btn-line btn-small" href="https://wa.me/${esc(CFG.whatsappNumber.replace(/\D/g, ''))}" target="_blank" rel="noopener noreferrer">WhatsApp</a>` : '';
    return `${pageHead('Say hello', 'For jobs or internships or projects or just a question. I read everything and I reply by email.')}
    <section class="wrap" style="padding-top:2.4rem">
      <div class="contact-grid">
        <div class="contact-side">
          <img src="${photo('portrait-cafe')}" alt="Muhammad Zukhraf at a café" loading="lazy">
          <h2>Hiring or got a project?</h2>
          <p>I am happy to hear about graduate roles and internships and marketing or analytics work.</p>
          <a class="mail link" href="mailto:${esc(P.email)}">${esc(P.email)}</a>
          <div class="row">
            <a class="btn btn-dark btn-small" href="${esc(P.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <button type="button" class="btn btn-line btn-small" data-copy="${esc(P.email)}">Copy email</button>
            ${wa}
          </div>
        </div>
        <form class="card-form" id="contactForm" novalidate>
          <h2>Send a message</h2>
          <p>All four boxes are needed.</p>
          <div class="field"><label for="fName">Your name</label><input id="fName" name="name" type="text" autocomplete="name" maxlength="120" required></div>
          <div class="field"><label for="fEmail">Your email</label><input id="fEmail" name="email" type="email" autocomplete="email" maxlength="220" required></div>
          <div class="field"><label for="fSubject">What is it about?</label>
            <select id="fSubject" name="subject" required>
              <option value="">Choose one</option><option>Job or internship</option><option>Marketing or creative project</option><option>Analytics project</option><option>Collaboration</option><option>Resume request</option><option>Something else</option>
            </select></div>
          <div class="field"><label for="fMsg">Your message</label><textarea id="fMsg" name="message" maxlength="4000" required></textarea></div>
          <div style="display:none" aria-hidden="true"><input name="_gotcha" tabindex="-1" autocomplete="off"></div>
          <p class="fine">${CFG.formspreeId ? 'This sends straight to my inbox.' : 'This opens your email app with everything filled in. Press send there.'}</p>
          <button class="btn btn-primary" type="submit" style="margin-top:.6rem">Send message</button>
          <div class="status" id="formStatus" role="status" aria-live="polite"></div>
        </form>
      </div>
    </section>`;
  },

  thanks() {
    return `<section class="wrap thanks"><h1 tabindex="-1">Thanks for writing.</h1><p class="lede">Your message went through. I will reply by email as soon as I can.</p><div class="actions"><a class="btn btn-primary" href="#projects">See my projects</a><a class="btn btn-line" href="#home">Back home</a></div></section>`;
  }
};

const TITLES = { home: 'Business Analytics and Digital Marketing', projects: 'Projects', about: 'About', experience: 'Experience', skills: 'Skills', certificates: 'Certificates', resume: 'Resume', contact: 'Contact', thanks: 'Thank you' };

/* ---------- partial updates ---------- */
function skillPanel() {
  const g = P.skillGroups.find(x => x.id === state.skill) || P.skillGroups[0];
  const links = g.projects.map(projectById).filter(Boolean);
  return `<h2>${esc(g.label)}</h2><p class="intro">${esc(g.intro)}</p>
    <h3>Tools and methods</h3>${tags(g.skills)}
    <h3>Where I used them</h3><ul class="links">${links.map(p => `<li><a href="#project/${p.id}">${esc(p.subtitle)}</a></li>`).join('')}</ul>`;
}
function updateProjects() {
  const grid = document.getElementById('pgrid'); if (!grid) return;
  const list = PROJECTS.filter(p => state.pf === 'All' || p.areas.includes(state.pf));
  grid.className = 'pgrid' + (state.pf === 'All' ? ' is-all' : '');
  grid.innerHTML = list.map(p => `
    <article class="card">
      <div class="thumb"><img src="${esc(p.thumb)}" alt="" loading="lazy"></div>
      <div class="meta">${esc(p.course)}, ${esc(p.year)}</div>
      <h3><a href="#project/${p.id}">${esc(p.title)}</a></h3>
      <p class="sub">${esc(p.subtitle)}</p>
      ${tags(p.tags.slice(0, 3))}
    </article>`).join('');
  document.getElementById('pcount').textContent = `Showing ${list.length} of ${PROJECTS.length} projects`;
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === state.pf)));
}
function updateCerts() {
  const grid = document.getElementById('cgrid'); if (!grid) return;
  const list = LIB.filter(c => state.cf === 'All' || c.filter === state.cf);
  grid.innerHTML = list.map(c => `
    <button type="button" class="ccard" data-cert="${esc(c.id)}">
      <span class="cimg"><img src="${esc(c.preview)}" alt="" loading="lazy">${c.master ? '<span class="badge">Full certificate</span>' : ''}</span>
      <strong>${esc(c.name)}</strong>
      <small>${esc(c.filter === 'Other courses' ? c.group.replace(' (additional)', '') : c.filter)}</small>
    </button>`).join('');
  document.getElementById('ccount').textContent = `Showing ${list.length} of ${LIB.length}`;
  document.querySelectorAll('[data-cfilter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cfilter === state.cf)));
}

/* ---------- router ---------- */
function parse() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h === 'main') return null;
  if (!h) return { name: 'home' };
  if (h.startsWith('project/')) return projectById(h.slice(8)) ? { name: 'project', arg: h.slice(8) } : { name: 'projects' };
  return VIEWS[h] && h !== 'project' ? { name: h } : { name: 'home' };
}
function render() {
  const r = parse(); if (!r) return;
  closeOverlay(true);
  main.innerHTML = VIEWS[r.name](r.arg);
  const navName = r.name === 'project' ? 'projects' : r.name === 'thanks' ? 'contact' : r.name;
  nav.querySelectorAll('a').forEach(a => a.dataset.route === navName ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const p = r.name === 'project' ? projectById(r.arg) : null;
  document.title = (p ? p.title : TITLES[r.name]) + ' | Muhammad Zukhraf';
  if (r.name === 'projects') updateProjects();
  if (r.name === 'certificates') updateCerts();
  closeMenu();
  window.scrollTo(0, 0);
  const h1 = main.querySelector('h1'); if (h1) h1.focus({ preventScroll: true });
}

/* ---------- menu ---------- */
function closeMenu() { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
menuBtn.addEventListener('click', () => { const o = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(o)); });

/* ---------- pop-ups ---------- */
function openOverlay(kind, list, i) {
  if (overlay.hidden) state.lastFocus = document.activeElement;
  state.ov = { kind, list, i };
  drawOverlay();
}
function drawOverlay(focusSel) {
  const { kind, list, i } = state.ov; const it = list[i];
  let body;
  if (kind === 'cert') {
    const isPdf = it.file.toLowerCase().endsWith('.pdf');
    body = `<div class="dlg-cols">
      <div class="dlg-img"><img src="${esc(it.preview)}" alt="Preview of ${esc(it.name)}"></div>
      <div class="dlg-meta">
        <p class="kind">${it.filter === 'Awards' ? 'Award' : it.master ? 'Full certificate' : 'Course certificate'}</p>
        <h3 id="dlgTitle">${esc(it.name)}</h3>
        <p>${esc(it.issuer)}</p>
        <a class="btn btn-primary" href="${esc(it.file)}" target="_blank" rel="noopener noreferrer">${isPdf ? 'Open the PDF' : 'Open the full image'}</a>
        ${it.verify ? `<a class="btn btn-line" href="${esc(it.verify)}" target="_blank" rel="noopener noreferrer">Check it on Coursera</a>` : ''}
        <div class="dlg-nav"><button type="button" class="btn btn-line btn-small" data-step="-1">Previous</button><button type="button" class="btn btn-line btn-small" data-step="1">Next</button></div>
        <p class="dlg-count">${i + 1} of ${list.length}</p>
      </div></div>`;
  } else {
    body = `<div class="dlg-img"><img src="${esc(it.src)}" alt="${esc(it.alt)}"></div>
      <p id="dlgTitle" style="margin-top:1rem">${esc(it.caption)}</p>
      <div class="dlg-nav" style="max-width:24rem">${list.length > 1 ? `<button type="button" class="btn btn-line btn-small" data-step="-1">Previous</button><button type="button" class="btn btn-line btn-small" data-step="1">Next</button>` : ''}<a class="btn btn-primary btn-small" href="${esc(it.src)}" target="_blank" rel="noopener noreferrer">Full size</a></div>
      <p class="dlg-count">${i + 1} of ${list.length}</p>`;
  }
  overlay.innerHTML = `<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgTitle"><div class="dialog-top"><h2>${kind === 'cert' ? 'Certificate' : 'Project image'}</h2><button type="button" class="close" data-close>Close</button></div>${body}</div>`;
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  (focusSel && overlay.querySelector(focusSel) || overlay.querySelector('[data-close]')).focus();
}
function closeOverlay(silent) {
  if (overlay.hidden) return;
  overlay.hidden = true; overlay.innerHTML = ''; state.ov = null;
  document.body.style.overflow = '';
  if (!silent && state.lastFocus && document.contains(state.lastFocus)) state.lastFocus.focus();
}
function step(d) {
  if (!state.ov) return;
  const n = state.ov.list.length;
  state.ov.i = (state.ov.i + d + n) % n;
  drawOverlay(d > 0 ? '[data-step="1"]' : '[data-step="-1"]');
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  if (t === overlay) return closeOverlay();
  const skip = t.closest('.skip'); if (skip) { e.preventDefault(); main.focus(); main.scrollIntoView(); return; }
  if (t.closest('[data-top]')) { e.preventDefault(); window.scrollTo({ top: 0 }); main.focus({ preventScroll: true }); return; }
  const f = t.closest('[data-filter]'); if (f) { state.pf = f.dataset.filter; return updateProjects(); }
  const cf = t.closest('[data-cfilter]'); if (cf) { state.cf = cf.dataset.cfilter; return updateCerts(); }
  const sk = t.closest('[data-skill]');
  if (sk) { state.skill = sk.dataset.skill; document.getElementById('skillPanel').innerHTML = skillPanel(); document.querySelectorAll('[data-skill]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.skill === state.skill))); return; }
  const c = t.closest('[data-cert]'); if (c) { const i = LIB.findIndex(x => x.id === c.dataset.cert); if (i > -1) openOverlay('cert', LIB, i); return; }
  const g = t.closest('[data-gal]');
  if (g) { const [id, n] = g.dataset.gal.split(':'); const p = projectById(id); if (p) openOverlay('gal', p.gallery, Number(n)); return; }
  if (t.closest('[data-close]')) return closeOverlay();
  const s = t.closest('[data-step]'); if (s) return step(Number(s.dataset.step));
  const cp = t.closest('[data-copy]');
  if (cp) { const txt = cp.dataset.copy; (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => { cp.textContent = 'Copied'; }).catch(() => { cp.textContent = txt; }); setTimeout(() => { cp.textContent = 'Copy email'; }, 2500); return; }
  if (!t.closest('.site-header')) return;
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!overlay.hidden) closeOverlay(); else closeMenu(); }
  if (!overlay.hidden) {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'Tab') {
      const f = [...overlay.querySelectorAll('a[href],button')]; if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
});
document.addEventListener('submit', async e => {
  if (e.target.id !== 'contactForm') return;
  e.preventDefault();
  const form = e.target, status = document.getElementById('formStatus');
  const d = Object.fromEntries(new FormData(form));
  const bad = m => { status.className = 'status bad'; status.textContent = m; };
  if (d._gotcha) return;
  if (!d.name.trim()) return bad('Please add your name.');
  if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) return bad('That email address does not look right.');
  if (!d.subject) return bad('Please choose what it is about.');
  if (d.message.trim().length < 15) return bad('Your message is a bit short. A couple of sentences is plenty.');
  status.className = 'status';
  if (CFG.formspreeId) {
    status.textContent = 'Sending…';
    try {
      const r = await fetch('https://formspree.io/f/' + encodeURIComponent(CFG.formspreeId), { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: d.name, email: d.email, subject: d.subject, message: d.message }) });
      if (!r.ok) throw new Error('bad');
      location.hash = '#thanks';
    } catch (err) { bad('That did not send. Please email me at ' + P.email + ' instead.'); }
  } else {
    const body = `${d.message}\n\nFrom: ${d.name} (${d.email})`;
    location.href = `mailto:${P.email}?subject=${encodeURIComponent(d.subject + ' | ' + d.name)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Your email app should open with the message ready. Press send there.';
  }
});
window.addEventListener('hashchange', render);
document.getElementById('year').textContent = `© ${new Date().getFullYear()} Muhammad Zukhraf`;
render();
})();
