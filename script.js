const files = {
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
  'skills.json': { cmd: 'cat skills.json', lines: [
    '{',
    '  <u>"backend"</u>: [<em>"Java"</em>, <em>"Spring Boot"</em>, <em>"Spring Security"</em>, <em>"JDBC"</em>],',
    '  <u>"frontend"</u>: [<em>"HTML"</em>, <em>"CSS"</em>, <em>"JavaScript"</em>, <em>"React"</em>],',
    '  <u>"database"</u>: [<em>"MySQL"</em>, <em>"SQL Server"</em>],',
    '  <u>"tools"</u>: [<em>"Git"</em>, <em>"GitHub"</em>, <em>"Maven"</em>, <em>"VS Code"</em>]',
    '}'] },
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
  'journey.log': { cmd: 'tail -f journey.log', lines: [
    '<u>[Jan 2026]</u> Coordinator, IGNITE 2K26 cultural fest',
    '<u>[2025-26]</u>  Documentation Team Head, NSS SIGCE',
    '<u>[2025-26]</u>  Documentation Head, Kalasangam Club',
    '<u>[Aug 2025]</u> 3rd place, Mic &amp; Metaphor elocution',
    '<u>[Jun 2025]</u> Started Full Stack Java training, RKDEMY',
    '<u>[2024]</u>     Started B.E. Computer Engineering'] },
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

function openFile(name) {
  const f = files[name];
  clearTimeout(timer);
  document.body.classList.remove('instant');
  $('tab').textContent = name;
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.textContent === name));
  $('code').innerHTML = f.lines.map((l, i) =>
    `<div class="line" style="animation-delay:${i * .25}s"><i>${i + 1}</i><span>${l || ' '}</span></div>`).join('');
  $('extra').innerHTML = ''; $('term').innerHTML = '';
  const done = () => {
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
      if ($('tab').textContent === name) link(add('div', 'links'), 'Download resume', 'resume.pdf');
    }).catch(() => { if ($('tab').textContent === name) log('Resume coming soon.'); });
    timer = null;
  };
  timer = setTimeout(done, f.lines.length * 250 + 300);
  $('skip').onclick = () => {
    document.body.classList.add('instant');
    if (timer) { clearTimeout(timer); done(); }
  };
}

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
const commands = {
  about: 'Nidhi.java', projects: 'Projects.java', skills: 'skills.json',
  journey: 'journey.log', contact: 'contact.sh', gallery: 'gallery/', resume: 'resume.pdf'
};
$('form').onsubmit = e => {
  e.preventDefault();
  const c = $('in').value.trim().toLowerCase();
  $('in').value = '';
  if (!c) return;
  if (commands[c]) return openFile(commands[c]);
  if (c === 'clear') return $('term').replaceChildren();
  log('$ ' + c, 'cmd');
  if (c === 'help') log(Object.keys(commands).join(', ') + ', theme, clear, hire');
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
openFile('Nidhi.java');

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
