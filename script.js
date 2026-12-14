// ---- EASY TO UPDATE DATA ----
// Journey: newest first. Add a commit by adding one object here.
const journey = [
  { date: 'Aug–Sep 2026', tag: 'certification', title: 'NPTEL Elite — Software Conceptual Design', desc: 'IIT Bombay | Score: 72%',
    more: [['provider', 'NPTEL / IIT Bombay'], ['course', 'Software Conceptual Design'], ['result', 'Elite certificate · 72%'], ['duration', '4 weeks · Aug–Sep 2026']],
    proofs: [{ label: 'View NPTEL certificate', file: 'proofs/nptel-software-conceptual-design-public.png', type: 'image' }] },
  { date: '30 Jul 2026', tag: 'certification', title: 'AI & MS Excel Live Webinar', desc: 'Thinking Bridge | Certificate of Completion',
    more: [['provider', 'Thinking Bridge'], ['topics', 'AI, MS Excel, Power Query, finance use cases, VBA with AI'], ['issued', '30 July 2026']],
    proofs: [{ label: 'View AI & MS Excel certificate', file: 'proofs/thinking-bridge-ai-excel-webinar.webp', type: 'image' }] },
  { date: 'Jan 2026',  tag: 'lead',  title: 'Coordinator, IGNITE 2K26', desc: 'Cultural fest',
    more: [['role', 'Coordinator'], ['event', 'IGNITE 2K26 cultural fest'], ['when', 'Jan 2026']] },
  { date: 'Dec 08 2025', tag: 'certification', title: 'Planning a Generative AI Project', desc: 'AWS Training & Certification',
    more: [['provider', 'AWS Training & Certification'], ['completed', '08 December 2025']],
    proofs: [{ label: 'View AWS certificate', file: 'proofs/aws-planning-generative-ai-project.pdf', type: 'pdf' }] },
  { date: 'Dec 04 2025', tag: 'certification', title: 'Introduction to Generative AI — Art of the Possible', desc: 'AWS Training & Certification',
    more: [['provider', 'AWS Training & Certification'], ['completed', '04 December 2025']],
    proofs: [{ label: 'View AWS certificate', file: 'proofs/aws-introduction-generative-ai.pdf', type: 'pdf' }] },
  { date: '2025-26',   tag: 'lead',  title: 'Documentation Team Head', desc: 'NSS SIGCE',
    more: [['role', 'Documentation Team Head'], ['unit', 'NSS SIGCE'], ['when', '2025-26']] },
  { date: '2025-26',   tag: 'lead',  title: 'Documentation Head', desc: 'Kalasangam Club',
    more: [['role', 'Documentation Head'], ['club', 'Kalasangam Club'], ['when', '2025-26']] },
  { date: 'Aug 2025',  tag: 'award', title: '3rd place, elocution', desc: 'Mic & Metaphor elocution',
    more: [['result', '3rd place'], ['event', 'Mic & Metaphor elocution'], ['when', 'Aug 2025']] },
  { date: '09 Jul 2025', tag: 'academic', title: 'Mumbai University — Semester II Result', desc: 'B.E. Computer Engineering | SGPA: 7.34',
    more: [['university', 'University of Mumbai'], ['exam', 'Semester II · Summer 2025'], ['result', 'SGPA 7.34 · CGPA 7.64 · 68.27%'], ['note', 'Public preview hides student identifiers']],
    proofs: [{ label: 'View Semester II grade card', file: 'proofs/mumbai-university-semester-2-redacted.pdf', type: 'pdf' }] },
  { date: '27 Mar 2025', tag: 'academic', title: 'Mumbai University — Semester I Result', desc: 'B.E. Computer Engineering | SGPA: 7.93',
    more: [['university', 'University of Mumbai'], ['exam', 'Semester I · Winter 2024'], ['result', 'SGPA 7.93 · 72.50%'], ['note', 'Public preview hides student identifiers']],
    proofs: [{ label: 'View Semester I grade card', file: 'proofs/mumbai-university-semester-1-redacted.pdf', type: 'pdf' }] },
  { date: 'Jun 2025',  tag: 'learn', title: 'Started Full Stack Java training', desc: 'RKDEMY',
    more: [['course', 'Full Stack Java'], ['at', 'RKDEMY'], ['when', 'Jun 2025']] },
  { date: '2024',      tag: 'init',  title: 'Started B.E. Computer Engineering', desc: 'SIGCE, Navi Mumbai',
    more: [['degree', 'B.E. Computer Engineering'], ['honours', 'Data Science'], ['college', 'SIGCE, Ghansoli, Navi Mumbai'], ['when', '2024']] }
];
// Activity monitor: [label, value, show blinking dot?]
const activity = [
  ['Currently Learning', 'MySQL'],
  ['Exploring', 'Data Analytics'],
  ['Practicing', 'SQL'],
  ['Academic Focus', 'Computer Engineering'],
  ['Specialization', 'Honours in Data Science'],
  ['Availability', 'Open to Internships', true]
];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Decorative portfolio commit identifier; not a real Git commit hash.
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7); };

const skillDetails = {
  'Java': 'Programming language used for object-oriented application development.',
  'Spring Boot': 'Java framework used to build backend applications and REST APIs.',
  'Spring Security': 'Framework for authentication and authorization in Java applications.',
  'JDBC': 'Java API used to connect applications with relational databases.',
  'HTML': 'Markup language used to structure web pages.',
  'CSS': 'Stylesheet language used to style and lay out web pages.',
  'JavaScript': 'Programming language used to add interactions to web pages.',
  'React': 'JavaScript library for building component-based user interfaces.',
  'MySQL': 'Relational database management system used to store and query data.',
  'SQL Server': 'Microsoft relational database management system.',
  'Power BI': 'Business intelligence tool used to transform data and build reports.',
  'Excel': 'Spreadsheet tool used for organizing, analyzing and presenting data.',
  'Git': 'Version control system used to track changes in code.',
  'GitHub': 'Platform for hosting Git repositories and collaborating on code.',
  'Maven': 'Build automation and dependency management tool for Java projects.',
  'VS Code': 'Code editor used for development.'
};
const skillGroups = {
  backend: ['Java', 'Spring Boot', 'Spring Security', 'JDBC'],
  frontend: ['HTML', 'CSS', 'JavaScript', 'React'],
  database: ['MySQL', 'SQL Server'],
  analytics: ['Power BI', 'Excel'],
  tools: ['Git', 'GitHub', 'Maven', 'VS Code']
};
function skillsHTML() {
  const rows = Object.entries(skillGroups).map(([group, skills], index) =>
    `<div class="jsonline"><i>${index + 2}</i><span><span class="jsonkey">"${group}"</span>: [` +
    skills.map((skill, i) => `<button class="skill-token" type="button" data-skill="${esc(skill)}">"${esc(skill)}"</button>${i < skills.length - 1 ? ',' : ''}`).join(' ') +
    `]</span></div>`
  ).join('');
  return `<div class="json-editor"><div class="jsonline"><i>1</i><span>{</span></div>` + rows +
    `<div class="jsonline"><i>${Object.keys(skillGroups).length + 2}</i><span>}</span></div>` +
    `<p class="skill-hint">Select any skill to view what it is used for.</p></div>`;
}
function yearLabel(date) {
  const match = String(date).match(/(20\d{2})/);
  if (!match) return 'Earlier';
  if (/\d{4}-\d{2}/.test(date)) return match[1] + '–' + String(Number(match[1]) + 1).slice(-2);
  return match[1];
}
function gitHTML() {
  let lastYear = '';
  const items = journey.map((c, i) => {
    const year = yearLabel(c.date);
    const separator = year !== lastYear ? `<div class="year-separator">${esc(year)}</div>` : '';
    lastYear = year;
    const id = 'c' + i;
    const category = ['lead', 'award', 'learn', 'certification', 'academic'].includes(c.tag) ? c.tag : 'other';
    return separator + `<div class="commit ${i === 0 ? 'latest' : ''}" style="animation-delay:${i * .12}s">` +
      `<button class="chead" aria-expanded="false" aria-controls="${id}">` +
      `<span class="ctitle"><u>${hash(c.date + c.title)}</u>${i ? '' : ' <span class="ref">(HEAD -&gt; main)</span>'} <b class="tag-${category}">${esc(c.tag)}:</b> ${esc(c.title)}</span>` +
      `<span class="cmeta">Date: ${esc(c.date)}</span><span class="cmeta">${esc(c.desc)}</span></button>` +
      `<div class="cdet" id="${id}"><div><div class="cin">` +
      c.more.map(([k, v]) => `<div class="drow"><u>${esc(k)}</u><span>${esc(v)}</span></div>`).join('') +
      (c.proofs ? `<div class="proof-actions">${c.proofs.map(proof => `<button class="proof-open" type="button" data-proof="${esc(proof.file)}" data-proof-type="${esc(proof.type)}" data-proof-title="${esc(proof.label)}">${esc(proof.label)} ↗</button>`).join('')}</div>` : '') +
      `</div></div></div></div>`;
  }).join('');
  return '<div class="git">' + items + '</div>';
}
function monitorHTML() {
  const categories = ['learning', 'exploring', 'practicing', 'academic', 'specialization', 'availability'];
  return '<div class="mon"><div class="monh"><span class="dot"></span><span>NIDHI OS | ACTIVITY MONITOR v1.0</span><span class="monprompt">nidhi@workspace:~$ ./activity.monitor</span></div>' +
    activity.map(([k, v, d], i) => `<div class="mrow m-${categories[i] || 'default'}"><u>${esc(k)}</u><span class="mlead"></span>${d ? '<span class="dot"></span>' : ''}<em>${esc(v)}</em></div>`).join('') +
    '<div class="mfoot">last refreshed <span id="mtime"></span></div></div>';
}
function aboutHTML() {
  const rows = [
    ['name', 'Nidhi Nikam'],
    ['education', 'Third-year B.E. Computer Engineering student at Smt. Indira Gandhi College of Engineering, Ghansoli.'],
    ['interests', 'Database management, SQL, data analytics and business intelligence.'],
    ['currently_learning', 'MySQL and SQL query practice.'],
    ['also_exploring', 'Power BI, Tableau and practical data analysis.'],
    ['background', 'Experience with Java full-stack development and web technologies.'],
    ['seeking', 'Database and data analytics internship opportunities.']
  ];
  return `<div class="md-file"><div class="md-path"># about.md</div><h2>Hi, I’m Nidhi.</h2><p>Computer Engineering student interested in working with data, databases and useful software.</p><h3>Profile</h3><div class="md-code">{<br>${rows.map(([k,v]) => `<span class="md-key">  "${esc(k)}"</span>: <span class="md-value">"${esc(v)}"</span>`).join(',<br>')}<br>}</div><p class="md-note">I enjoy learning by building, experimenting and solving practical problems.</p></div>`;
}
const faqItems = [
  ['What are you studying?', 'I am pursuing B.E. in Computer Engineering at Smt. Indira Gandhi College of Engineering, Ghansoli.'],
  ['What technologies are you learning now?', 'I am focusing on SQL and MySQL, while exploring data analytics tools such as Power BI and Tableau.'],
  ['What internship roles interest you?', 'Database, SQL and data analytics internship roles.'],
  ['What is your technical background?', 'I have worked with Java full-stack technologies and web development, and I am currently strengthening my database and analytics skills.'],
  ['What are your career interests?', 'I am interested in database systems, data analytics and business intelligence.'],
  ['How can I contact you?', 'Use contact.sh to find my email, LinkedIn and GitHub links.']
];
function faqHTML() {
  return `<div class="faq-file"><div class="md-path"># FAQ.md</div><h2>Frequently Asked Questions</h2><p class="faq-intro">Quick answers for recruiters and collaborators.</p>${faqItems.map(([q,a],i)=>`<section class="faq-item"><button type="button" class="faq-question" aria-expanded="false" aria-controls="faq-${i}"><span>${esc(q)}</span><span class="faq-chevron">+</span></button><div class="faq-answer" id="faq-${i}" hidden><p>${esc(a)}</p></div></section>`).join('')}</div>`;
}
function notFoundHTML(filename='unknown.file') {
  return `<div class="not-found"><div class="nf-code">404</div><h2>File not found</h2><p><code>${esc(filename)}</code> does not exist in this workspace.</p><p>Perhaps this file hasn’t been created yet. Choose another file from Explorer.</p></div>`;
}

let booting = false, skipBoot = () => {};

const files = {
  'about.md': { cmd: 'cat about.md', html: aboutHTML, n: 8 },
  'FAQ.md': { cmd: 'cat FAQ.md', html: faqHTML, n: faqItems.length },
  'Nidhi.java': { cmd: 'java Nidhi', out: 'Hello, recruiter!', lines: [
    '<b>public class</b> <u>Nidhi</u> {',
    '    String role = <em>"Java Full Stack Developer"</em>;',
    '    String college = <em>"Smt. Indira Gandhi College of Engineering (SIGCE), Ghansoli, Navi Mumbai"</em>;',
    '    String degree = <em>"B.E. Computer Engineering, Honours in Data Science"</em>;',
    '    String year = <em>"Third year, Sem 6"</em>;',
    '    String[] hobbies = {<em>"dance"</em>, <em>"reading"</em>, <em>"photography"</em>};',
    '',
    '    <b>boolean</b> openToInternship() {',
    '        <b>return true</b>;',
    '    }',
    '}'] },
  'skills.json': { cmd: 'cat skills.json', html: skillsHTML, n: Object.values(skillGroups).flat().length },
  'Projects.java': { cmd: 'mvn spring-boot:run', run: 'shots', lines: [
    '<s>// Projects</s>',
    '<s>// Campus skill-exchange platform. Solo project.</s>',
    '<s>// Students discover each other and swap skills.</s>',
    '<b>class</b> <u>SkillSwapCampusConnect</u> {',
    '    auth     = <em>"Spring Security + JWT"</em>;',
    '    backend  = <em>"Spring Boot, REST APIs, layered"</em>;',
    '    database = <em>"MySQL, JDBC"</em>;',
    '    features = [<em>"profiles"</em>, <em>"discovery"</em>, <em>"swap requests"</em>];',
    '}'] },
  'journey.log': { cmd: 'git log --graph journey', html: gitHTML, n: journey.length },
  'activity.monitor': { cmd: './activity.monitor', html: monitorHTML, n: activity.length },
  'gallery/': { cmd: 'ls gallery/', gallery: true, lines: [
    '<s>// Photography by Nidhi. Click to enlarge.</s>'] },
  'resume.pdf': { cmd: 'open resume.pdf', resume: true, lines: [
    '<s>// Resume</s>'] },
  'contact.sh': { cmd: './contact.sh', run: 'links', lines: [
    '<s>#!/bin/bash</s>',
    '<b>echo</b> <em>"Open to internships. Say hi."</em>',
    '<s># press Run</s>'] }
};
const EMAIL = 'nidhinikam1904@gmail.com';
const links = [
  ['Email', 'mailto:nidhinikam1904@gmail.com'],
  ['LinkedIn', 'https://www.linkedin.com/in/nidhi-nikam-a57565308/'],
  ['GitHub', 'https://github.com/Nidhi-Nikam'],
  ['HackerRank', 'https://www.hackerrank.com/profile/nidhinikam1904']
];
const $ = id => document.getElementById(id);
let timer;

function log(text, cls = '') {
  const d = document.createElement('div');
  d.textContent = text; d.className = cls;
  $('term').append(d);
  $('term').parentElement.scrollTop = 1e6;
}

function add(tag, cls, parent = $('extra')) {
  const e = document.createElement(tag);
  e.className = cls; parent.append(e);
  return e;
}

function link(parent, text, href) {
  const a = add('a', '', parent);
  a.textContent = text; a.href = href;
  if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
}

function run(type) {
  $('extra').innerHTML = '';
  if (type === 'links') {
    const box = add('div', 'links');
    links.forEach(([t, h]) => link(box, t, h));
    const copy = add('button', 'run', box);
    copy.textContent = 'Copy email';
    copy.style.margin = 0;
    copy.onclick = () => navigator.clipboard.writeText(EMAIL)
      .then(() => log('Email copied.'), () => log(EMAIL));
    log('Choose a way to reach me.');
  } else {
    const box = add('div', 'links');
    link(box, 'View code', 'https://github.com/Nidhi194/SkillSwap-CampusConnect');
    const shots = add('div', 'shots');
    // add skillswap1.png, skillswap2.png, skillswap3.png to show screenshots
    [1, 2, 3].forEach(n => {
      const img = add('img', '', shots);
      img.alt = 'SkillSwap screenshot ' + n; img.tabIndex = 0;
      img.onerror = () => img.remove();
      img.src = `skillswap${n}.png`;
    });
    log('SkillSwap ready.');
  }
}

let openTabs = [];
let activeFile = null;
const scrollPositions = Object.create(null);
const editorScroll = document.querySelector('.work section');
editorScroll.addEventListener('scroll', () => {
  if (activeFile) scrollPositions[activeFile] = editorScroll.scrollTop;
}, { passive: true });

function fileGlyph(name) {
  if (name.endsWith('.md')) return ['M↓', 'markdown'];
  if (name.endsWith('.java')) return ['J', 'java'];
  if (name.endsWith('.json')) return ['{}', 'json'];
  if (name.endsWith('.log')) return ['≡', 'log'];
  if (name.endsWith('.monitor')) return ['◉', 'monitor'];
  if (name.endsWith('.sh')) return ['$ ', 'shell'];
  if (name.endsWith('.pdf')) return ['PDF', 'pdf'];
  if (name.endsWith('/')) return ['▸', 'folder'];
  return ['•', 'default'];
}
function renderTabs() {
  $('tablist').innerHTML = openTabs.map(name => {
    const [glyph, type] = fileGlyph(name);
    const active = name === activeFile;
    return `<div class="editor-tab ${active ? 'active' : ''}" role="presentation">` +
      `<button class="tab-open" type="button" role="tab" aria-selected="${active}" data-file="${esc(name)}">` +
      `<span class="file-glyph ${type}">${glyph}</span><span class="tab-name">${esc(name)}</span></button>` +
      `<button class="tab-close" type="button" aria-label="Close ${esc(name)}" data-close="${esc(name)}">×</button></div>`;
  }).join('');
}
function renderFile(name) {
  const f = files[name];
  if (!f) return;
  if (activeFile) scrollPositions[activeFile] = editorScroll.scrollTop;
  clearTimeout(timer);
  document.body.classList.remove('instant');
  activeFile = name;
  renderTabs();
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.textContent === name));
  $('code').innerHTML = f.html ? f.html() : f.lines.map((l, i) =>
    `<div class="line" style="animation-delay:${i * .25}s"><i>${i + 1}</i><span>${l || ' '}</span></div>`).join('');
  editorScroll.scrollTop = scrollPositions[name] || 0;
  tick();
  $('extra').innerHTML = ''; $('term').innerHTML = '';
  const done = () => {
    if (activeFile !== name) return;
    log('$ ' + f.cmd, 'cmd');
    if (f.out) log(f.out);
    if (f.run) {
      const b = add('button', 'run');
      b.textContent = '▶ Run';
      b.onclick = () => run(f.run);
    }
    if (f.gallery) gallery();
    if (f.resume) fetch('resume.pdf', { method: 'HEAD' }).then(r => {
      if (!r.ok) throw 0;
      if (activeFile === name) link(add('div', 'links'), 'Download resume', 'resume.pdf');
    }).catch(() => { if (activeFile === name) log('Resume coming soon.'); });
    timer = null;
  };
  timer = setTimeout(done, (f.html ? f.n : f.lines.length) * 250 + 300);
  $('skip').onclick = () => {
    document.body.classList.add('instant');
    if (timer) { clearTimeout(timer); done(); }
  };
}
function openFile(name) {
  if (!files[name]) return;
  if (!openTabs.includes(name)) openTabs.push(name);
  renderFile(name);
}
$('code').addEventListener('click', e => {
  const q = e.target.closest('.faq-question');
  if (!q) return;
  const answer = document.getElementById(q.getAttribute('aria-controls'));
  const opening = q.getAttribute('aria-expanded') !== 'true';
  q.setAttribute('aria-expanded', String(opening));
  answer.hidden = !opening;
  q.querySelector('.faq-chevron').textContent = opening ? '−' : '+';
});

$('tablist').addEventListener('click', e => {
  const close = e.target.closest('[data-close]');
  if (close) {
    const name = close.dataset.close;
    const index = openTabs.indexOf(name);
    openTabs = openTabs.filter(file => file !== name);
    if (activeFile === name) {
      const next = openTabs[Math.min(index, openTabs.length - 1)] || 'Nidhi.java';
      if (!openTabs.includes(next)) openTabs.push(next);
      renderFile(next);
    } else {
      renderTabs();
    }
    return;
  }
  const tab = e.target.closest('[data-file]');
  if (tab) renderFile(tab.dataset.file);
});

Object.keys(files).forEach(name => {
  const b = add('button', '', $('files'));
  b.textContent = name;
  b.onclick = () => openFile(name);
});
// gallery: put gallery1.jpg ... gallery8.jpg next to index.html
function gallery() {
  const box = add('div', 'shots gallery');
  let left = 8;
  for (let n = 1; n <= 8; n++) {
    const img = add('img', '', box);
    img.alt = 'Photo by Nidhi ' + n; img.tabIndex = 0;
    img.onerror = () => { img.remove(); if (!--left) log('Photos coming soon.'); };
    img.src = `gallery${n}.jpg`;
  }
}

// click photo or screenshot to enlarge
document.addEventListener('click', e => {
  if (e.target.matches('aside img, .shots img')) {
    $('big').src = e.target.src;
    $('big').alt = e.target.alt;
    $('box').showModal();
  }
});
$('box').onclick = () => $('box').close();
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('aside img, .shots img')) e.target.click();
});

// themes
const themes = ['Dark', 'Light', 'Dracula'];
let theme = 0;
try { theme = Number(localStorage.getItem('theme')) || 0; } catch {}
function setTheme(i) {
  theme = i % themes.length;
  document.body.classList.remove('light', 'dracula');
  document.body.classList.add(themes[theme].toLowerCase());
  $('theme').textContent = 'Theme: ' + themes[theme];
  try { localStorage.setItem('theme', theme); } catch {}
}
$('theme').onclick = () => setTheme(theme + 1);
setTheme(theme);

// typeable terminal
const helpText = () => Object.keys(commands).join(', ') + ', git log, git log --oneline, cat skills.json, theme, clear, hire (Ctrl+K: command palette)';
const commands = {
  about: 'about.md', faq: 'FAQ.md', projects: 'Projects.java', skills: 'skills.json',
  journey: 'journey.log', activity: 'activity.monitor', contact: 'contact.sh', gallery: 'gallery/', resume: 'resume.pdf'
};
$('form').onsubmit = e => {
  e.preventDefault();
  const c = $('in').value.trim().toLowerCase();
  $('in').value = '';
  if (!c) return;
  if (commands[c]) return openFile(commands[c]);
  if (c === 'cat skills.json') return openFile('skills.json');
  if (c === 'git log --oneline') {
    log('$ git log --oneline', 'cmd');
    journey.forEach((entry, i) => log(`${hash(entry.date + entry.title)}${i === 0 ? ' (HEAD -> main)' : ''} ${entry.tag}: ${entry.title}`));
    return;
  }
  if (c === 'git log') {
    log('$ git log', 'cmd');
    journey.forEach((entry, i) => {
      log(`commit ${hash(entry.date + entry.title)}${i === 0 ? ' (HEAD -> main)' : ''}`);
      log(`Date: ${entry.date}`);
      log(`${entry.tag}: ${entry.title}`);
      log(entry.desc);
      log('');
    });
    return;
  }
  if (c === 'clear') return $('term').replaceChildren();
  log('$ ' + c, 'cmd');
  if (/^(open|cat)\s+/.test(c)) {
    const requested = c.replace(/^(open|cat)\s+/, '').trim();
    if (files[requested]) return openFile(requested);
    $('code').innerHTML = notFoundHTML(requested);
    $('extra').innerHTML = '';
    log('404: file not found — ' + requested);
  }
  else if (c === 'help') log(helpText());
  else if (c === 'theme') setTheme(theme + 1);
  else if (c === 'hire' || c === 'sudo hire nidhi') {
    log('Great choice. Opening mail...');
    location.href = 'mailto:' + EMAIL;
  } else log('command not found: ' + c + ' (try help)');
};

// greeting by visitor's local time
const hour = new Date().getHours();
const hello = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
files['Nidhi.java'].out = hello + ', recruiter! Type help below.';
startBoot(() => openFile('Nidhi.java'));

// zoom only the code: buttons, or Ctrl + scroll over the editor
let size = 16;
function zoom(step) {
  size = Math.min(30, Math.max(12, size + step));
  $('code').style.setProperty('--zoom', size + 'px');
}
$('zin').onclick = () => zoom(2);
$('zout').onclick = () => zoom(-2);
document.querySelector('section').addEventListener('wheel', e => {
  if (!e.ctrlKey) return;
  e.preventDefault();
  zoom(e.deltaY < 0 ? 1 : -1);
}, { passive: false });

// git commit click: reveal details
$('code').addEventListener('click', e => {
  const proof = e.target.closest('.proof-open');
  if (proof) {
    const dialog = $('proofDialog');
    const isPdf = proof.dataset.proofType === 'pdf';
    $('proofTitle').textContent = proof.dataset.proofTitle || 'Certificate proof';
    $('proofFrame').hidden = !isPdf;
    $('proofImage').hidden = isPdf;
    $('proofFrame').src = isPdf ? proof.dataset.proof : 'about:blank';
    $('proofImage').src = isPdf ? '' : proof.dataset.proof;
    $('proofDownload').href = proof.dataset.proof;
    $('proofDownload').download = proof.dataset.proof.split('/').pop();
    dialog.showModal();
    return;
  }
  const skill = e.target.closest('.skill-token');
  if (skill) {
    const name = skill.dataset.skill;
    $('extra').innerHTML = '';
    const panel = add('div', 'skill-detail');
    const heading = add('strong', 'skill-detail-title', panel);
    heading.textContent = name;
    const description = add('p', '', panel);
    description.textContent = skillDetails[name] || 'Skill information coming soon.';
    skill.setAttribute('aria-pressed', 'true');
    document.querySelectorAll('.skill-token').forEach(token => {
      if (token !== skill) token.setAttribute('aria-pressed', 'false');
    });
    return;
  }
  const b = e.target.closest('.chead');
  if (!b) return;
  const c = b.parentElement, open = c.classList.toggle('open');
  b.setAttribute('aria-expanded', open);
});

$('proofClose').onclick = () => $('proofDialog').close();
$('proofDialog').addEventListener('click', e => {
  if (e.target === $('proofDialog')) $('proofDialog').close();
});

// live clock for activity.monitor
function tick() {
  const t = $('mtime');
  if (t) t.textContent = new Date().toLocaleString([], { dateStyle: 'medium', timeStyle: 'medium' });
}
setInterval(tick, 1000);

// boot animation: once per session
function startBoot(done) {
  let seen = false;
  try { seen = sessionStorage.getItem('booted'); } catch {}
  if (seen || matchMedia('(prefers-reduced-motion:reduce)').matches) return done();
  const el = $('boot'), out = $('bootlog'), bar = $('bootbar');
  const msgs = ['NIDHI OS v1.0', '[ OK ] loading profile', '[ OK ] mounting journey.log',
    '[ OK ] starting activity.monitor', '[ OK ] connecting terminal', 'Welcome. Starting portfolio...'];
  let i = 0, ticker, next, over = false;
  booting = true; el.classList.add('on'); $('bskip').focus();
  const finish = () => {
    if (over) return; over = true;
    clearInterval(ticker); clearTimeout(next);
    try { sessionStorage.setItem('booted', '1'); } catch {}
    bar.style.width = '100%';
    el.classList.add('out'); booting = false;
    done();
    setTimeout(() => el.classList.remove('on', 'out'), 400);
  };
  skipBoot = finish;
  $('bskip').onclick = finish;
  const line = () => {
    if (i >= msgs.length) { next = setTimeout(finish, 250); return; }
    const m = msgs[i++], d = document.createElement('div');
    out.append(d); bar.style.width = Math.round(i / msgs.length * 100) + '%';
    let c = 0;
    ticker = setInterval(() => {
      d.textContent = m.slice(0, ++c);
      if (c >= m.length) { clearInterval(ticker); next = setTimeout(line, 80); }
    }, 10);
  };
  line();
}

// command palette (Ctrl/Cmd + K)
const cmds = [
  ['Open About', () => openFile('about.md')],
  ['Open FAQ', () => openFile('FAQ.md')],
  ['Open Profile', () => openFile('Nidhi.java')],
  ['Open Journey', () => openFile('journey.log')],
  ['Open Activity Monitor', () => openFile('activity.monitor')],
  ['Open Gallery', () => openFile('gallery/')],
  ['Open Contact', () => openFile('contact.sh')],
  ['Change Theme', () => setTheme(theme + 1)],
  ['Open Terminal', () => { $('in').focus(); $('in').scrollIntoView({ block: 'nearest' }); }],
  ['Show Help', () => { log('$ help', 'cmd'); log(helpText()); $('term').scrollIntoView({ block: 'nearest' }); }]
];
let shown = [], sel = 0, prev = null;
const palOpen = () => $('pal').classList.contains('open');
function palSel(i) {
  sel = i;
  [...$('plist').children].forEach((li, k) => { li.classList.toggle('sel', k === i); li.setAttribute('aria-selected', k === i); });
  const a = shown.length && $('plist').children[i];
  if (a) { $('pin').setAttribute('aria-activedescendant', a.id); a.scrollIntoView({ block: 'nearest' }); }
}
function palRender() {
  const q = $('pin').value.toLowerCase().split(/\s+/).filter(Boolean);
  shown = cmds.filter(c => q.every(w => c[0].toLowerCase().includes(w)));
  $('plist').innerHTML = shown.length
    ? shown.map((c, i) => `<li id="pc${i}" role="option" data-i="${i}">${c[0]}</li>`).join('')
    : '<li class="none">No matching commands</li>';
  palSel(0);
}
function palShow() {
  if (booting || palOpen()) return;
  prev = document.activeElement;
  if ($('box').open) $('box').close();
  $('pal').hidden = false; $('pin').value = ''; palRender();
  requestAnimationFrame(() => { $('pal').classList.add('open'); $('pin').focus(); });
}
function palClose() {
  if (!palOpen()) return;
  $('pal').classList.remove('open');
  setTimeout(() => { if (!palOpen()) $('pal').hidden = true; }, 200);
  if (prev && prev.focus) prev.focus();
}
function palRun(i) {
  const c = shown[i];
  if (!c) return;
  palClose(); c[1]();
}
$('kbtn').onclick = palShow;
$('pin').oninput = palRender;
$('pin').onkeydown = e => {
  const n = shown.length;
  if (e.key === 'ArrowDown' && n) { e.preventDefault(); palSel((sel + 1) % n); }
  else if (e.key === 'ArrowUp' && n) { e.preventDefault(); palSel((sel - 1 + n) % n); }
  else if (e.key === 'Enter') { e.preventDefault(); palRun(sel); }
  else if (e.key === 'Tab') e.preventDefault();
};
$('plist').onclick = e => { const li = e.target.closest('li[data-i]'); if (li) palRun(+li.dataset.i); };
$('plist').onmousemove = e => { const li = e.target.closest('li[data-i]'); if (li && +li.dataset.i !== sel) palSel(+li.dataset.i); };
$('pal').onmousedown = e => { if (e.target === $('pal')) palClose(); };
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    palOpen() ? palClose() : palShow();
  } else if (e.key === 'Escape') {
    if (booting) skipBoot(); else palClose();
  }
});
