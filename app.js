/* ==========================================================================
   NEXUS — YOUR TASTE INTELLIGENCE  |  app.js  |  v2.0 (Fully Debugged)
   All logic: boot → wizard → engine → dashboard → search → drawer → export
   ========================================================================== */

'use strict';

// ═══════════════════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════════════════

const ITEMS = {
  cinema: [
    { id:'c01', title:'Blade Runner 2049',       tags:['Sci-Fi','Cerebral','Atmospheric','Dystopian'],        era:85, intensity:80, familiarity:65, domain:'cinema', year:2017 },
    { id:'c02', title:'Inception',               tags:['Sci-Fi','Thriller','Cerebral','Mainstream'],          era:75, intensity:85, familiarity:20, domain:'cinema', year:2010 },
    { id:'c03', title:'Parasite',                tags:['Drama','Thriller','Dark Comedy','Underground'],       era:90, intensity:90, familiarity:60, domain:'cinema', year:2019 },
    { id:'c04', title:'Interstellar',            tags:['Sci-Fi','Epic','Emotional','Mainstream'],             era:78, intensity:75, familiarity:15, domain:'cinema', year:2014 },
    { id:'c05', title:'2001: A Space Odyssey',   tags:['Sci-Fi','Cerebral','Arthouse','Classic'],             era: 5, intensity:70, familiarity:80, domain:'cinema', year:1968 },
    { id:'c06', title:'The Matrix',              tags:['Sci-Fi','Action','Philosophical','Mainstream'],       era:55, intensity:80, familiarity:10, domain:'cinema', year:1999 },
    { id:'c07', title:'Arrival',                 tags:['Sci-Fi','Cerebral','Emotional','Underground'],        era:85, intensity:65, familiarity:65, domain:'cinema', year:2016 },
    { id:'c08', title:'Hereditary',              tags:['Horror','Arthouse','Intense','Underground'],          era:87, intensity:95, familiarity:80, domain:'cinema', year:2018 },
    { id:'c09', title:'Mad Max: Fury Road',      tags:['Action','Post-Apocalyptic','Intense','Mainstream'],   era:82, intensity:90, familiarity:25, domain:'cinema', year:2015 },
    { id:'c10', title:'Mulholland Drive',        tags:['Mystery','Surreal','Arthouse','Underground'],         era:50, intensity:80, familiarity:95, domain:'cinema', year:2001 },
    { id:'c11', title:'Dune: Part Two',          tags:['Sci-Fi','Epic','Atmospheric','Mainstream'],           era:98, intensity:78, familiarity:20, domain:'cinema', year:2024 },
    { id:'c12', title:'Annihilation',            tags:['Sci-Fi','Horror','Cerebral','Underground'],           era:86, intensity:85, familiarity:70, domain:'cinema', year:2018 },
    { id:'c13', title:'The Lighthouse',          tags:['Horror','Drama','Arthouse','Underground'],            era:88, intensity:88, familiarity:90, domain:'cinema', year:2019 },
    { id:'c14', title:'Everything Everywhere',   tags:['Sci-Fi','Comedy','Action','Mainstream'],              era:95, intensity:70, familiarity:30, domain:'cinema', year:2022 },
    { id:'c15', title:'Stalker (Tarkovsky)',      tags:['Sci-Fi','Philosophical','Arthouse','Underground'],    era:10, intensity:75, familiarity:99, domain:'cinema', year:1979 },
  ],
  literature: [
    { id:'l01', title:'Neuromancer',             tags:['Sci-Fi','Cyberpunk','Cerebral','Underground'],        era:35, intensity:80, familiarity:75, domain:'literature', year:1984 },
    { id:'l02', title:'Dune',                    tags:['Sci-Fi','Epic','Philosophical','Mainstream'],         era:20, intensity:75, familiarity:35, domain:'literature', year:1965 },
    { id:'l03', title:'The Road',                tags:['Post-Apocalyptic','Drama','Intense','Mainstream'],    era:72, intensity:95, familiarity:40, domain:'literature', year:2006 },
    { id:'l04', title:'Solaris',                 tags:['Sci-Fi','Philosophical','Cerebral','Underground'],    era:12, intensity:72, familiarity:85, domain:'literature', year:1961 },
    { id:'l05', title:'House of Leaves',         tags:['Horror','Experimental','Cerebral','Underground'],     era:55, intensity:92, familiarity:90, domain:'literature', year:2000 },
    { id:'l06', title:'Blood Meridian',          tags:['Western','Intense','Literary','Underground'],         era:40, intensity:98, familiarity:85, domain:'literature', year:1985 },
    { id:'l07', title:'The Name of the Wind',    tags:['Fantasy','Adventure','Epic','Mainstream'],            era:78, intensity:60, familiarity:30, domain:'literature', year:2007 },
    { id:'l08', title:'Never Let Me Go',         tags:['Sci-Fi','Drama','Emotional','Underground'],           era:70, intensity:80, familiarity:65, domain:'literature', year:2005 },
    { id:'l09', title:'Project Hail Mary',       tags:['Sci-Fi','Adventure','Optimistic','Mainstream'],       era:97, intensity:55, familiarity:35, domain:'literature', year:2021 },
    { id:'l10', title:'Piranesi',                tags:['Mystery','Fantasy','Atmospheric','Underground'],      era:95, intensity:65, familiarity:70, domain:'literature', year:2020 },
    { id:'l11', title:'1984',                    tags:['Dystopian','Political','Cerebral','Mainstream'],      era: 8, intensity:85, familiarity:10, domain:'literature', year:1949 },
    { id:'l12', title:'Exhalation',              tags:['Sci-Fi','Philosophical','Atmospheric','Underground'],  era:85, intensity:70, familiarity:75, domain:'literature', year:2019 },
    { id:'l13', title:'The Left Hand of Darkness',tags:['Sci-Fi','Literary','Philosophical','Underground'],   era:18, intensity:72, familiarity:80, domain:'literature', year:1969 },
    { id:'l14', title:'Recursion',               tags:['Sci-Fi','Thriller','Cerebral','Mainstream'],          era:92, intensity:80, familiarity:40, domain:'literature', year:2019 },
    { id:'l15', title:'The Dispossessed',        tags:['Sci-Fi','Political','Philosophical','Underground'],    era:22, intensity:68, familiarity:88, domain:'literature', year:1974 },
  ],
  commerce: [
    { id:'p01', title:'Sony WH-1000XM5',         tags:['Audio','Premium','Mainstream','Tech'],                era:95, intensity:60, familiarity:10, domain:'commerce', year:2022 },
    { id:'p02', title:'Kindle Paperwhite',        tags:['Reading','Productivity','Mainstream','Minimalist'],  era:80, intensity:40, familiarity:20, domain:'commerce', year:2021 },
    { id:'p03', title:'Leica M11 Camera',         tags:['Photography','Artisan','Premium','Underground'],     era:88, intensity:75, familiarity:90, domain:'commerce', year:2022 },
    { id:'p04', title:'Notion AI Workspace',      tags:['Productivity','AI','Mainstream','Tech'],             era:98, intensity:55, familiarity:25, domain:'commerce', year:2023 },
    { id:'p05', title:'Aesop Body Kit',           tags:['Skincare','Minimalist','Premium','Underground'],     era:70, intensity:50, familiarity:80, domain:'commerce', year:2020 },
    { id:'p06', title:'Teenage Engineering OP-1', tags:['Music','Artisan','Creative','Underground'],          era:75, intensity:80, familiarity:95, domain:'commerce', year:2011 },
    { id:'p07', title:'Peak Design Backpack',     tags:['Travel','Minimalist','Functional','Underground'],    era:82, intensity:60, familiarity:70, domain:'commerce', year:2019 },
    { id:'p08', title:'Framework Laptop',         tags:['Tech','Modular','Functional','Underground'],         era:92, intensity:65, familiarity:80, domain:'commerce', year:2021 },
    { id:'p09', title:'Dyson Zone Headphones',    tags:['Audio','Tech','Premium','Mainstream'],               era:97, intensity:65, familiarity:35, domain:'commerce', year:2023 },
    { id:'p10', title:'Lamy 2000 Fountain Pen',   tags:['Writing','Artisan','Classic','Underground'],         era:15, intensity:55, familiarity:90, domain:'commerce', year:1966 },
    { id:'p11', title:'Fujifilm X100VI',           tags:['Photography','Retro','Mainstream','Creative'],       era:99, intensity:60, familiarity:45, domain:'commerce', year:2024 },
    { id:'p12', title:'Arc Browser Pro',          tags:['Productivity','Design','Tech','Underground'],        era:96, intensity:55, familiarity:75, domain:'commerce', year:2023 },
    { id:'p13', title:'Monocle Magazine Sub',     tags:['Culture','Artisan','Premium','Underground'],         era:72, intensity:55, familiarity:90, domain:'commerce', year:2007 },
    { id:'p14', title:'Garmin Epix Pro Watch',    tags:['Fitness','Tech','Mainstream','Functional'],          era:95, intensity:70, familiarity:30, domain:'commerce', year:2023 },
    { id:'p15', title:'HHKB Pro Keyboard',        tags:['Tech','Artisan','Minimalist','Underground'],         era:50, intensity:65, familiarity:95, domain:'commerce', year:2006 },
  ],
};

const USER_PROFILES = [
  { id:'u01', archetype:'THE VISIONARY',      topItems:['c01','l01','c07','c12','l08'], tagWeights:{'Sci-Fi':.95,'Cerebral':.90,'Atmospheric':.85,'Underground':.80,'Philosophical':.70,'Arthouse':.60,'Action':.20,'Comedy':.10} },
  { id:'u02', archetype:'THE BERSERKER',      topItems:['c09','c02','l03','l06','c03'], tagWeights:{'Action':.95,'Intense':.90,'Post-Apocalyptic':.85,'Thriller':.75,'Drama':.60,'Dystopian':.55,'Sci-Fi':.50,'Cerebral':.20} },
  { id:'u03', archetype:'THE ARCHIVIST',      topItems:['c05','l11','c10','l02','l13'], tagWeights:{'Classic':.95,'Philosophical':.90,'Literary':.85,'Political':.75,'Arthouse':.80,'Cerebral':.70,'Mainstream':.10,'Action':.05} },
  { id:'u04', archetype:'THE EMPATH',         topItems:['c04','l08','c07','l09','c14'], tagWeights:{'Emotional':.95,'Drama':.90,'Epic':.75,'Optimistic':.85,'Sci-Fi':.65,'Action':.40,'Comedy':.60,'Mainstream':.50} },
  { id:'u05', archetype:'THE CRYPTOGRAPHER',  topItems:['c01','l05','l01','c13','c08'], tagWeights:{'Mystery':.95,'Horror':.90,'Surreal':.85,'Experimental':.88,'Underground':.92,'Cerebral':.80,'Atmospheric':.75,'Action':.15} },
  { id:'u06', archetype:'THE CONSTRUCTOR',    topItems:['p08','p12','p06','p15','p04'], tagWeights:{'Tech':.95,'Modular':.90,'Functional':.88,'Minimalist':.82,'Creative':.75,'Artisan':.70,'Underground':.78,'Premium':.30} },
  { id:'u07', archetype:'THE CURATOR',        topItems:['p03','p10','p13','p05','p06'], tagWeights:{'Artisan':.95,'Premium':.90,'Underground':.85,'Culture':.88,'Creative':.82,'Classic':.70,'Minimalist':.75,'Mainstream':.05} },
  { id:'u08', archetype:'THE ANALYST',        topItems:['c02','l14','c04','l09','p04'], tagWeights:{'Thriller':.90,'Cerebral':.88,'Sci-Fi':.85,'AI':.80,'Productivity':.78,'Epic':.65,'Mainstream':.50,'Optimistic':.60} },
];

const ARCHETYPES_BY_TAG = [
  { tags:['Sci-Fi','Cerebral','Philosophical'], archetype:'THE VISIONARY',     mindsCount:412 },
  { tags:['Action','Intense','Thriller'],       archetype:'THE BERSERKER',     mindsCount:387 },
  { tags:['Classic','Arthouse','Literary'],     archetype:'THE ARCHIVIST',     mindsCount:203 },
  { tags:['Emotional','Drama','Optimistic'],    archetype:'THE EMPATH',        mindsCount:528 },
  { tags:['Horror','Mystery','Surreal'],        archetype:'THE CRYPTOGRAPHER', mindsCount:144 },
  { tags:['Tech','Functional','Modular'],       archetype:'THE CONSTRUCTOR',   mindsCount:299 },
  { tags:['Artisan','Premium','Culture'],       archetype:'THE CURATOR',       mindsCount:176 },
  { tags:['Thriller','Productivity','AI'],      archetype:'THE ANALYST',       mindsCount:341 },
];

const BOOT_LINES = [
  { type:'comment', text:'// NEXUS Core Boot — Version 2.0.0' },
  { type:'ok',      text:'> Initializing NEXUS...' },
  { type:'ok',      text:'> Loading neural graph topology...' },
  { type:'ok',      text:'> Allocating taste vector memory (256 GB)...' },
  { type:'ok',      text:'> Loading user neural map...' },
  { type:'ok',      text:'> Mounting content-based filter corpus: [45 items]' },
  { type:'ok',      text:'> Activating 8 collaborative profiles...' },
  { type:'ok',      text:'> Calibrating hybrid scoring engine (content 60% + collab 40%)...' },
  { type:'ok',      text:'> Search index compiled. 45 items indexed.' },
  { type:'status',  text:'> Taste engine ready.' },
];

const LOADING_MESSAGES = [
  'Mapping taste vectors...',
  'Finding your cluster...',
  'Cross-referencing 847 profiles...',
  'Running hybrid scoring engine...',
  'Applying collaborative filter...',
  'Ranking results...',
  'Match found.',
];

// ═══════════════════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════════════════

const state = {
  step: 1,
  domain: null,
  seedItems: [],
  seedIndex: 0,
  ratings: {},
  sliders: { familiarity:50, mood:50, era:50 },
  recommendations: [],
  filteredRecs: [],
  savedItems: [],
  archetype: null,
  mindsCount: 0,
  radarData: [],
  userTagVector: {},
  activeFilter: 'all',
  searchQuery: '',
  graphIntervalId: null,
};

// Load saved items safely
try {
  const raw = localStorage.getItem('nexus_saved');
  state.savedItems = raw ? JSON.parse(raw) : [];
} catch(e) { state.savedItems = []; }

// ═══════════════════════════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════════════════════════

const $id = id => document.getElementById(id);

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length-1; i > 0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

function cosineSim(vecA, vecB) {
  const keys = new Set([...Object.keys(vecA), ...Object.keys(vecB)]);
  let dot=0, magA=0, magB=0;
  keys.forEach(k => {
    const a = vecA[k]||0, b = vecB[k]||0;
    dot += a*b; magA += a*a; magB += b*b;
  });
  if (!magA || !magB) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function animateCounter(el, target, ms=1200) {
  const start = performance.now();
  (function step(now) {
    const t = Math.min((now-start)/ms, 1);
    const eased = 1 - Math.pow(1-t, 3);
    el.textContent = `[ ${(target*eased).toFixed(1)}% ]`;
    if (t < 1) requestAnimationFrame(step);
  })(performance.now());
}

function svgEl(tag, attrs={}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attrs).forEach(([k,v]) => el.setAttribute(k,v));
  return el;
}

// ═══════════════════════════════════════════════════════════════════
// VIEW MANAGER
// ═══════════════════════════════════════════════════════════════════

function showView(view) {
  const wizardV  = $id('wizard-view');
  const loadingV = $id('loading-view');
  const dashV    = $id('dashboard-view');
  const appC     = $id('app-container');

  // Reset app container
  appC.style.cssText = '';

  wizardV.classList.add('hidden');
  loadingV.classList.add('hidden');
  dashV.classList.add('hidden');

  if (view === 'wizard') {
    appC.style.cssText = 'align-items:center;justify-content:center;padding:1.5rem;';
    wizardV.classList.remove('hidden');
  }
  else if (view === 'loading') {
    loadingV.classList.remove('hidden');
  }
  else if (view === 'dashboard') {
    appC.style.cssText = 'align-items:stretch;justify-content:flex-start;padding:0;';
    dashV.classList.remove('hidden');
  }
}

// ═══════════════════════════════════════════════════════════════════
// BOOT SEQUENCE
// ═══════════════════════════════════════════════════════════════════

async function runBoot() {
  const log = $id('boot-log');
  log.innerHTML = '';

  for (const line of BOOT_LINES) {
    const span = document.createElement('span');
    span.style.color = line.type==='comment' ? '#5a7a90'
                     : line.type==='status'  ? '#8B5CF6'
                     : '#00F5FF';
    const wrapper = document.createElement('div');
    wrapper.className = 'boot-line';
    wrapper.appendChild(span);
    log.appendChild(wrapper);
    log.scrollTop = log.scrollHeight;
    await typeText(span, line.text, 30);
    await sleep(100);
  }

  const cursor = document.createElement('span');
  cursor.className = 'boot-cursor';
  log.appendChild(cursor);
  await sleep(500);
  $id('enter-container').classList.add('show');
}

function typeText(el, text, ms) {
  return new Promise(resolve => {
    let i=0;
    const iv = setInterval(() => {
      el.textContent += text[i++];
      if (i >= text.length) { clearInterval(iv); resolve(); }
    }, ms);
  });
}

// ═══════════════════════════════════════════════════════════════════
// WIZARD
// ═══════════════════════════════════════════════════════════════════

function syncWizardUI() {
  const s = state.step;

  ['wizard-step-1','wizard-step-2','wizard-step-3'].forEach((id,i) => {
    $id(id).classList.toggle('hidden', s !== i+1);
  });

  const titles = ['','Neural Profile Builder','Taste Calibration','Intensity Calibration'];
  const hints  = ['','Phase 1 // Select Target Domain','Phase 2 // Rate Seed Catalog','Phase 3 // Calibrate Vectors'];
  $id('wizard-step-title').textContent = titles[s];
  $id('wizard-step-indicator').textContent = hints[s];

  // Progress
  const pct = ((s-1)/2)*100;
  $id('progress-fill').style.width = pct+'%';
  for (let i=1; i<=3; i++) {
    $id(`dot-${i}`).classList.toggle('active',   i===s);
    $id(`dot-${i}`).classList.toggle('complete', i<s);
  }

  $id('wizard-prev-btn').classList.toggle('hidden', s===1);
  $id('wizard-next-btn').classList.toggle('hidden', s===3);
  $id('wizard-compute-btn').classList.toggle('hidden', s!==3);
}

function stepNext() {
  if (state.step === 1) {
    if (!state.domain) { showError('Please select a domain to continue.'); return; }
    state.seedItems = shuffle(ITEMS[state.domain]).slice(0,5);
    state.seedIndex = 0;
    state.ratings = {};
    renderSeedCard();
    updateRatingBar();
    state.step = 2;
    syncWizardUI();
    return;
  }
  if (state.step === 2) {
    // Allow skip if fewer than 5 rated (user can manually advance)
    state.step = 3;
    syncWizardUI();
    return;
  }
}

function stepBack() {
  if (state.step > 1) { state.step--; syncWizardUI(); }
}

function showError(msg) {
  let el = $id('wizard-err');
  if (!el) {
    el = document.createElement('p');
    el.id = 'wizard-err';
    el.style.cssText = 'text-align:center;color:#FF4A5A;font-family:var(--font-m);font-size:.8rem;margin:.5rem 0;';
    $id('wizard-compute-btn').parentElement.before(el);
  }
  el.textContent = msg;
  setTimeout(() => el && el.remove(), 2800);
}

// Domain tile selection
function setupDomains() {
  document.querySelectorAll('.domain-tile').forEach(tile => {
    const select = () => {
      document.querySelectorAll('.domain-tile').forEach(t => {
        t.classList.remove('selected');
        t.setAttribute('aria-pressed','false');
      });
      tile.classList.add('selected');
      tile.setAttribute('aria-pressed','true');
      state.domain = tile.dataset.domain;
    };
    tile.addEventListener('click', select);
    tile.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') { e.preventDefault(); select(); }});
  });
}

// ═══════════════════════════════════════════════════════════════════
// SEED CARD RENDERING
// ═══════════════════════════════════════════════════════════════════

function renderSeedCard() {
  const wrap = $id('seed-card-wrapper');
  wrap.innerHTML = '';

  if (state.seedIndex >= state.seedItems.length) {
    wrap.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:210px;font-family:var(--font-m);color:var(--cyan);text-align:center;gap:1rem;">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
        <span>All items evaluated.<br>Proceeding to calibration...</span>
      </div>`;
    setTimeout(() => { state.step = 3; syncWizardUI(); }, 1200);
    return;
  }

  const item = state.seedItems[state.seedIndex];
  const card = document.createElement('div');
  card.className = 'seed-card';
  card.id = `scard-${item.id}`;

  const eraLabel = item.era >= 80 ? 'Contemporary' : item.era >= 50 ? 'Modern' : item.era >= 25 ? 'Classic' : 'Archive';
  const famLabel = item.familiarity >= 75 ? 'Underground' : item.familiarity >= 40 ? 'Indie' : 'Mainstream';

  card.innerHTML = `
    <div class="seed-card-header">
      <span>ITEM ${state.seedIndex+1} / ${state.seedItems.length}</span>
      <span>${item.domain.toUpperCase()}</span>
    </div>
    <div class="seed-card-title">${item.title}</div>
    <div class="seed-card-tags">${item.tags.slice(0,3).map(t=>`<span class="seed-card-tag">${t}</span>`).join('')}</div>
    <div class="seed-card-meta">
      <span><strong>${eraLabel}</strong><small>Era</small></span>
      <span><strong>${famLabel}</strong><small>Access</small></span>
      <span><strong>${item.year}</strong><small>Year</small></span>
    </div>`;

  wrap.appendChild(card);
}

function rate(choice) {
  if (state.seedIndex >= state.seedItems.length) return;
  const item = state.seedItems[state.seedIndex];
  const card = $id(`scard-${item.id}`);
  if (!card) return;

  state.ratings[item.id] = choice;
  card.classList.add(choice === 'love' ? 'swipe-love' : choice === 'hate' ? 'swipe-hate' : 'swipe-skip');
  state.seedIndex++;
  updateRatingBar();

  setTimeout(renderSeedCard, 480);
}

function updateRatingBar() {
  const el = $id('rating-counter');
  const bar = $id('rating-progress-fill');
  const total = state.seedItems.length || 5;
  const done  = Math.min(state.seedIndex, total);
  if (el)  el.textContent = `rated: ${done} / ${total}`;
  if (bar) bar.style.width = (done/total*100)+'%';
}

// ═══════════════════════════════════════════════════════════════════
// SLIDER SETUP
// ═══════════════════════════════════════════════════════════════════

const SLIDER_LABELS = {
  familiarity: ['Mainstream','Indie','Balanced','Alternative','Underground'],
  mood:        ['Lighthearted','Casual','Balanced','Gripping','Intense'],
  era:         ['Classic','Retro','Modern','Current','Contemporary'],
};

function setupSliders() {
  ['familiarity','mood','era'].forEach(key => {
    const sl = $id(`slider-${key}`);
    const vl = $id(`val-${key}`);
    if (!sl || !vl) return;
    sl.value = state.sliders[key];
    vl.textContent = SLIDER_LABELS[key][Math.round(sl.value/25)];
    sl.addEventListener('input', () => {
      state.sliders[key] = +sl.value;
      vl.textContent = SLIDER_LABELS[key][Math.round(sl.value/25)];
    });
  });
}

// ═══════════════════════════════════════════════════════════════════
// LOADING + COMPUTE
// ═══════════════════════════════════════════════════════════════════

async function startCompute() {
  showView('loading');
  let idx=0;
  const iv = setInterval(() => {
    const el = $id('loading-status-text');
    if (el) el.textContent = LOADING_MESSAGES[idx++ % LOADING_MESSAGES.length];
  }, 480);

  await sleep(2600);
  clearInterval(iv);
  const el = $id('loading-status-text');
  if (el) el.textContent = 'Match found.';
  await sleep(350);

  computeRecommendations();
  showView('dashboard');
  renderDashboard();
}

// ═══════════════════════════════════════════════════════════════════
// HYBRID RECOMMENDATION ENGINE
// ═══════════════════════════════════════════════════════════════════

function buildUserVector() {
  const vec = {};
  state.seedItems.forEach(item => {
    const r = state.ratings[item.id];
    const w = r==='love' ? 1.0 : r==='skip' ? 0.4 : 0.0;
    item.tags.forEach(tag => { vec[tag] = (vec[tag]||0) + w; });
  });
  const maxW = Math.max(...Object.values(vec), 0.01);
  Object.keys(vec).forEach(k => vec[k] /= maxW);
  state.userTagVector = vec;
  return vec;
}

function scoreContent(item, vec) {
  const { familiarity, mood, era } = state.sliders;
  let tagScore = 0;
  item.tags.forEach(t => { tagScore += vec[t]||0; });
  tagScore /= Math.max(item.tags.length,1);

  const fd = 1 - Math.abs(item.familiarity - familiarity)/100;
  const md = 1 - Math.abs(item.intensity   - mood)       /100;
  const ed = 1 - Math.abs(item.era         - era)        /100;
  const sliderScore = (fd+md+ed)/3;

  return 0.6*tagScore + 0.4*sliderScore;
}

function scoreCollab(item, vec) {
  const sims = USER_PROFILES.map(p => ({ p, s: cosineSim(vec, p.tagWeights) }));
  sims.sort((a,b) => b.s-a.s);
  const top = sims.slice(0,3);
  let score=0, total=0;
  top.forEach(({ p, s }) => {
    if (p.topItems.includes(item.id)) score += s;
    total += s;
  });
  return total > 0 ? score/total : 0;
}

function computeRecommendations() {
  const vec = buildUserVector();
  const rated = new Set(Object.keys(state.ratings));

  const results = ITEMS[state.domain]
    .filter(item => !rated.has(item.id) || state.ratings[item.id]==='love')
    .map(item => {
      const cs = scoreContent(item, vec);
      const cl = scoreCollab(item, vec);
      const hybrid = 0.6*cs + 0.4*cl;
      const via = item.tags.filter(t => (vec[t]||0)>0.25).slice(0,3).join(' + ')
               || item.tags.slice(0,2).join(' + ');
      return { ...item, score: hybrid, matchVia: via };
    });

  results.sort((a,b) => b.score-a.score);
  state.recommendations = results.slice(0,10);
  state.filteredRecs = [...state.recommendations];

  // Archetype
  let best=null, bestS=-1;
  ARCHETYPES_BY_TAG.forEach(a => {
    const s = a.tags.reduce((acc,t) => acc+(vec[t]||0), 0);
    if (s > bestS) { bestS=s; best=a; }
  });
  state.archetype  = best?.archetype  || 'THE EXPLORER';
  state.mindsCount = best?.mindsCount || 300;

  // Radar
  const axes = {
    cinema:     ['Sci-Fi','Action','Drama','Horror','Arthouse','Thriller'],
    literature: ['Sci-Fi','Fantasy','Literary','Philosophical','Horror','Drama'],
    commerce:   ['Tech','Artisan','Premium','Minimalist','Creative','Functional'],
  };
  state.radarData = axes[state.domain].map(label => ({
    label,
    value: Math.min((vec[label]||0)*100 + Math.random()*20 + 5, 100),
  }));
}

// ═══════════════════════════════════════════════════════════════════
// DASHBOARD RENDER
// ═══════════════════════════════════════════════════════════════════

function renderDashboard() {
  $id('archetype-name').textContent = state.archetype;
  $id('sim-minds-count').textContent = state.mindsCount.toLocaleString();
  $id('recs-title').textContent = `◈ Intel // ${state.domain.toUpperCase()} DOMAIN`;
  $id('domain-badge-label').textContent = state.domain.toUpperCase();
  updateSavedCount();

  // Reset search state
  state.searchQuery = '';
  state.activeFilter = 'all';
  const si = $id('search-input'); if (si) si.value='';
  const sc = $id('search-clear-btn'); if (sc) sc.classList.add('hidden');
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('active', c.dataset.filter==='all'));

  // Update filter chips based on tags in current domain
  updateFilterChips();

  renderRadarChart();
  renderRecCards();
  renderNodeGraph();
}

function updateFilterChips() {
  // Collect all unique tags from recommendations
  const allTags = new Set();
  state.recommendations.forEach(r => r.tags.forEach(t => allTags.add(t)));
  const chips = document.getElementById('search-filter-chips');
  if (!chips) return;
  chips.innerHTML = '';

  ['all', ...Array.from(allTags).slice(0,6)].forEach(tag => {
    const btn = document.createElement('button');
    btn.className = 'filter-chip' + (tag==='all' ? ' active' : '');
    btn.dataset.filter = tag;
    btn.textContent = tag==='all' ? 'ALL' : tag;
    btn.addEventListener('click', () => applyFilter(tag, btn));
    chips.appendChild(btn);
  });
}

// ═══════════════════════════════════════════════════════════════════
// RADAR CHART
// ═══════════════════════════════════════════════════════════════════

function renderRadarChart() {
  const svg = $id('radar-chart-svg');
  svg.innerHTML = '';

  const cx=50, cy=50, R=38, N=state.radarData.length, levels=4;
  const angle = i => (i/N)*2*Math.PI - Math.PI/2;

  function pt(i, r) {
    return { x: cx+r*Math.cos(angle(i)), y: cy+r*Math.sin(angle(i)) };
  }
  function pts(r) {
    return Array.from({length:N},(_,i)=>pt(i,r)).map(p=>`${p.x},${p.y}`).join(' ');
  }

  // Grid layers
  for (let l=1; l<=levels; l++) {
    const poly = svgEl('polygon',{points:pts(R*l/levels),class:'radar-grid'});
    svg.appendChild(poly);
  }

  // Axis lines
  state.radarData.forEach((_,i) => {
    const p = pt(i,R);
    svg.appendChild(svgEl('line',{x1:cx,y1:cy,x2:p.x,y2:p.y,class:'radar-grid'}));
  });

  // Data polygon
  const dataPoints = state.radarData.map((d,i) => pt(i, R*(d.value/100)));
  const poly = svgEl('polygon',{points:dataPoints.map(p=>`${p.x},${p.y}`).join(' '),class:'radar-polygon'});
  poly.style.opacity='0';
  svg.appendChild(poly);
  setTimeout(() => { poly.style.transition='opacity .8s ease'; poly.style.opacity='1'; }, 80);

  // Data dots + scores
  dataPoints.forEach((p,i) => {
    const c = svgEl('circle',{cx:p.x,cy:p.y,r:'2.5',class:'radar-score-points'});
    c.style.opacity='0';
    svg.appendChild(c);
    setTimeout(() => { c.style.transition='opacity .3s ease'; c.style.opacity='1'; }, 200+i*90);

    const lp = pt(i, R+9);
    const lbl = svgEl('text',{x:lp.x,y:lp.y+2,class:'radar-labels'});
    lbl.setAttribute('text-anchor','middle');
    lbl.textContent = state.radarData[i].label;
    svg.appendChild(lbl);

    // Score %
    const sp = pt(i, R*(state.radarData[i].value/100)-5);
    const sc = svgEl('text',{x:sp.x,y:sp.y,class:'radar-labels'});
    sc.setAttribute('text-anchor','middle');
    sc.style.fill='#00F5FF';
    sc.style.fontSize='6px';
    sc.textContent = Math.round(state.radarData[i].value)+'%';
    svg.appendChild(sc);
  });
}

// ═══════════════════════════════════════════════════════════════════
// RECOMMENDATION CARDS
// ═══════════════════════════════════════════════════════════════════

function renderRecCards(items) {
  const list = items || state.filteredRecs;
  const container = $id('recs-container');
  const noResults = $id('search-no-results');
  const badge = $id('rec-count-badge');
  container.innerHTML = '';

  if (list.length === 0) {
    noResults.classList.remove('hidden');
    if (badge) badge.textContent = '0 results';
    return;
  }
  noResults.classList.add('hidden');
  if (badge) badge.textContent = `${list.length} result${list.length!==1?'s':''}`;

  list.forEach((item, idx) => {
    const saved = state.savedItems.some(s => s.id===item.id);
    const pct   = (item.score*100).toFixed(1);

    const card = document.createElement('div');
    card.className = 'rec-card';
    card.dataset.id = item.id;
    card.style.animationDelay = `${idx*60}ms`;

    card.innerHTML = `
      <div class="rec-card-header">
        <div class="match-score-badge mono" id="sb-${item.id}">[ 0.0% ]</div>
        <button class="bookmark-icon-btn${saved?' bookmarked':''}" data-id="${item.id}" title="Bookmark">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="${saved?'currentColor':'none'}" stroke="currentColor" stroke-width="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
      </div>
      <div class="rec-card-title">${item.title}</div>
      <div class="rec-card-tags">${item.tags.slice(0,3).map(t=>`<span class="rec-card-tag">${t}</span>`).join('')}</div>
      <div class="rec-card-reason">// matched via: ${item.matchVia}</div>`;

    container.appendChild(card);

    // Animate score badge
    const badge2 = card.querySelector(`#sb-${item.id}`);
    setTimeout(() => animateCounter(badge2, parseFloat(pct), 1000), idx*80+100);

    // Bookmark
    card.querySelector('.bookmark-icon-btn').addEventListener('click', e => {
      toggleSave(item, e.currentTarget);
    });
  });
}

function toggleSave(item, btn) {
  const idx = state.savedItems.findIndex(s => s.id===item.id);
  if (idx === -1) {
    state.savedItems.push(item);
    btn.classList.add('bookmarked');
    btn.querySelector('svg').setAttribute('fill','currentColor');
  } else {
    state.savedItems.splice(idx,1);
    btn.classList.remove('bookmarked');
    btn.querySelector('svg').setAttribute('fill','none');
  }
  try { localStorage.setItem('nexus_saved', JSON.stringify(state.savedItems)); } catch(e){}
  updateSavedCount();
  renderDrawerItems();
}

function updateSavedCount() {
  const el = $id('saved-count');
  if (el) el.textContent = state.savedItems.length;
}

// ═══════════════════════════════════════════════════════════════════
// SEARCH & FILTER
// ═══════════════════════════════════════════════════════════════════

function applyFilter(tag, clickedBtn) {
  state.activeFilter = tag;
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  if (clickedBtn) clickedBtn.classList.add('active');
  applySearch();
}

function applySearch() {
  const q = state.searchQuery.toLowerCase().trim();
  const f = state.activeFilter;

  state.filteredRecs = state.recommendations.filter(item => {
    const matchesTag = f==='all' || item.tags.includes(f);
    const matchesQ = !q
      || item.title.toLowerCase().includes(q)
      || item.tags.some(t => t.toLowerCase().includes(q))
      || item.matchVia.toLowerCase().includes(q);
    return matchesTag && matchesQ;
  });

  renderRecCards(state.filteredRecs);
}

function setupSearch() {
  const input = $id('search-input');
  const clearBtn = $id('search-clear-btn');
  const drawerInput = $id('drawer-search-input');

  if (input) {
    input.addEventListener('input', () => {
      state.searchQuery = input.value;
      clearBtn.classList.toggle('hidden', !input.value);
      applySearch();
    });
    input.addEventListener('keydown', e => {
      if (e.key==='Escape') { input.value=''; state.searchQuery=''; clearBtn.classList.add('hidden'); applySearch(); }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      state.searchQuery = '';
      clearBtn.classList.add('hidden');
      applySearch();
      input.focus();
    });
  }

  if (drawerInput) {
    drawerInput.addEventListener('input', () => {
      const q = drawerInput.value.toLowerCase();
      document.querySelectorAll('.saved-intel-item').forEach(el => {
        const title = el.querySelector('.saved-item-title')?.textContent.toLowerCase()||'';
        el.style.display = title.includes(q) ? '' : 'none';
      });
    });
  }
}

// ═══════════════════════════════════════════════════════════════════
// NODE GRAPH
// ═══════════════════════════════════════════════════════════════════

function renderNodeGraph() {
  const svg = $id('network-svg');
  const container = $id('signal-graph');
  if (!svg || !container) return;

  const W = container.offsetWidth || 700;
  const H = 290;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = '';

  const tooltip = $id('node-tooltip-card');
  const cx = W/2, cy = H/2;
  const orbitR = Math.min(W*0.38, H*0.38);

  const mockNodes = USER_PROFILES.slice(0,6);
  const allNodes  = [{ id:'user', archetype:'YOU' }, ...mockNodes];

  const positions = allNodes.map((node,i) => {
    if (i===0) return { x:cx, y:cy };
    const a = ((i-1)/mockNodes.length)*2*Math.PI - Math.PI/2;
    return { x: cx+orbitR*Math.cos(a), y: cy+orbitR*Math.sin(a) };
  });

  // Lines
  mockNodes.forEach((_,i) => {
    const p1 = positions[0], p2 = positions[i+1];
    const line = svgEl('line',{x1:p1.x,y1:p1.y,x2:p2.x,y2:p2.y,class:'node-link-line'});
    line.setAttribute('stroke-dasharray','5 4');
    line.style.animation = `dash-flow 2s ${i*0.25}s linear infinite`;
    svg.appendChild(line);
  });

  // Nodes
  allNodes.forEach((node, i) => {
    const pos = positions[i];
    const isUser = node.id==='user';
    const r = isUser ? 20 : 14;

    const g = svgEl('g',{class:`graph-node ${isUser?'node-user':'node-mock'}`});
    g.setAttribute('transform',`translate(${pos.x},${pos.y})`);

    // Ripple rings for center
    if (isUser) {
      [1,2,3].forEach(ri => {
        const ring = svgEl('circle',{r,fill:'none',stroke:'#00F5FF','stroke-width':'1'});
        ring.style.animation = `sonar-ring 3s ${ri*0.85}s ease-out infinite`;
        g.appendChild(ring);
      });
    }

    const circle = svgEl('circle',{r});
    g.appendChild(circle);

    const label = svgEl('text',{'text-anchor':'middle','dominant-baseline':'middle','font-size': isUser?'8':'7'});
    label.textContent = isUser ? 'YOU' : node.archetype.replace('THE ','').slice(0,4);
    g.appendChild(label);

    // Tooltip on hover
    if (!isUser) {
      g.addEventListener('mouseenter', () => {
        const topRec = state.recommendations[Math.floor(Math.random()*Math.min(3,state.recommendations.length))];
        $id('tooltip-archetype').textContent = node.archetype;
        $id('tooltip-similarity').textContent = `Similarity: ${Math.round(55+Math.random()*40)}%`;
        $id('tooltip-shared').textContent = `// Also loved: ${topRec?.title||'Unknown'}`;
        tooltip.style.display='block';

        // Position tooltip intelligently
        const gx = pos.x+r+10, gy = pos.y-30;
        tooltip.style.left = (gx > W-200 ? gx-220 : gx)+'px';
        tooltip.style.top  = Math.max(5, gy)+'px';
      });
      g.addEventListener('mouseleave', () => { tooltip.style.display='none'; });
    }

    svg.appendChild(g);
  });

  // Periodic pulse on a random line every 3 seconds
  if (state.graphIntervalId) clearInterval(state.graphIntervalId);
  state.graphIntervalId = setInterval(() => {
    const lines = svg.querySelectorAll('.node-link-line');
    if (!lines.length) return;
    lines.forEach(l => l.classList.remove('pulse'));
    const picked = lines[Math.floor(Math.random()*lines.length)];
    picked.classList.add('pulse');
    setTimeout(() => picked.classList.remove('pulse'), 1500);
  }, 3000);
}

// ═══════════════════════════════════════════════════════════════════
// SAVED INTEL DRAWER
// ═══════════════════════════════════════════════════════════════════

function openDrawer() {
  $id('saved-drawer').classList.add('open');
  $id('drawer-overlay').classList.add('open');
  const di = $id('drawer-search-input');
  if (di) di.value='';
  renderDrawerItems();
}

function closeDrawer() {
  $id('saved-drawer').classList.remove('open');
  $id('drawer-overlay').classList.remove('open');
}

function renderDrawerItems() {
  const container = $id('saved-drawer-items');
  if (!container) return;
  container.innerHTML='';

  if (state.savedItems.length===0) {
    container.innerHTML='<p class="empty-drawer-text mono">No active intel bookmarked.<br>Tap the bookmark icon on any recommendation.</p>';
    return;
  }

  state.savedItems.forEach(item => {
    const div = document.createElement('div');
    div.className = 'saved-intel-item';
    div.innerHTML = `
      <div class="saved-item-info">
        <span class="saved-item-title">${item.title}</span>
        <span class="saved-item-meta mono">${item.domain.toUpperCase()} // ${(item.score*100).toFixed(1)}% match</span>
      </div>
      <button class="remove-saved-btn" data-id="${item.id}" title="Remove">✕</button>`;

    div.querySelector('.remove-saved-btn').addEventListener('click', () => {
      state.savedItems = state.savedItems.filter(s => s.id!==item.id);
      try { localStorage.setItem('nexus_saved', JSON.stringify(state.savedItems)); } catch(e){}
      updateSavedCount();
      renderDrawerItems();
      // Sync bookmark button in cards
      const btn = document.querySelector(`.bookmark-icon-btn[data-id="${item.id}"]`);
      if (btn) {
        btn.classList.remove('bookmarked');
        btn.querySelector('svg')?.setAttribute('fill','none');
      }
    });

    container.appendChild(div);
  });
}

function downloadReport() {
  const lines = [
    '══════════════════════════════════════════════════',
    '  NEXUS INTELLIGENCE REPORT  //  v2.0',
    '══════════════════════════════════════════════════',
    `  Generated: ${new Date().toLocaleString()}`,
    `  Domain:    ${(state.domain||'').toUpperCase()}`,
    `  Archetype: ${state.archetype||'—'}`,
    `  Similar Minds: ${state.mindsCount}`,
    '',
    '── CALIBRATION VECTORS ─────────────────────────',
    `  Familiarity : ${state.sliders.familiarity} / 100`,
    `  Mood        : ${state.sliders.mood} / 100`,
    `  Era         : ${state.sliders.era} / 100`,
    '',
    '── TASTE DNA ────────────────────────────────────',
    ...state.radarData.map(d=>`  ${d.label.padEnd(18)} ${Math.round(d.value)}%`),
    '',
    '── TOP RECOMMENDATIONS ──────────────────────────',
    ...state.recommendations.slice(0,5).map((r,i)=>
      `  ${i+1}. ${r.title}\n     Score: ${(r.score*100).toFixed(1)}% // via: ${r.matchVia}`),
    '',
    '── SAVED INTEL ──────────────────────────────────',
    ...(state.savedItems.length
      ? state.savedItems.map((r,i)=>`  ${i+1}. ${r.title} [${(r.score*100).toFixed(1)}% match]`)
      : ['  [nothing saved]']),
    '',
    '══════════════════════════════════════════════════',
    '  NEXUS v2.0 // Hybrid Recommendation Engine',
    '  Content-Based (60%) + Collaborative (40%)',
    '══════════════════════════════════════════════════',
  ];

  const blob = new Blob([lines.join('\n')], {type:'text/plain'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `NEXUS_INTEL_${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function clearAllSaved() {
  if (!state.savedItems.length) return;
  state.savedItems = [];
  try { localStorage.removeItem('nexus_saved'); } catch(e){}
  updateSavedCount();
  renderDrawerItems();
  // Sync all bookmark buttons
  document.querySelectorAll('.bookmark-icon-btn.bookmarked').forEach(btn => {
    btn.classList.remove('bookmarked');
    btn.querySelector('svg')?.setAttribute('fill','none');
  });
}

// ═══════════════════════════════════════════════════════════════════
// RESET / RECALIBRATE
// ═══════════════════════════════════════════════════════════════════

function recalibrate() {
  // Clear graph interval
  if (state.graphIntervalId) { clearInterval(state.graphIntervalId); state.graphIntervalId=null; }

  state.step=1;
  state.domain=null;
  state.seedItems=[];
  state.seedIndex=0;
  state.ratings={};
  state.recommendations=[];
  state.filteredRecs=[];
  state.sliders={familiarity:50,mood:50,era:50};

  // Reset domain tiles
  document.querySelectorAll('.domain-tile').forEach(t => {
    t.classList.remove('selected');
    t.setAttribute('aria-pressed','false');
  });
  // Reset sliders
  ['familiarity','mood','era'].forEach(k => {
    const sl = $id(`slider-${k}`);
    if(sl) sl.value=50;
    const vl = $id(`val-${k}`);
    if(vl) vl.textContent = SLIDER_LABELS[k][2];
  });

  showView('wizard');
  syncWizardUI();
}

// ═══════════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════════

function init() {
  // Boot enter
  $id('enter-nexus-btn').addEventListener('click', () => {
    const boot = $id('boot-screen');
    boot.style.transition='opacity .5s ease';
    boot.style.opacity='0';
    setTimeout(() => {
      boot.style.display='none';
      $id('app-container').classList.remove('hidden');
      showView('wizard');
      syncWizardUI();
    }, 500);
  });

  // Wizard nav
  $id('wizard-next-btn').addEventListener('click', stepNext);
  $id('wizard-prev-btn').addEventListener('click', stepBack);
  $id('wizard-compute-btn').addEventListener('click', startCompute);

  // Rating buttons
  $id('btn-love').addEventListener('click', () => rate('love'));
  $id('btn-skip').addEventListener('click', () => rate('skip'));
  $id('btn-hate').addEventListener('click', () => rate('hate'));

  // Domain tiles
  setupDomains();

  // Sliders
  setupSliders();

  // Dashboard controls
  $id('saved-counter-trigger').addEventListener('click', openDrawer);
  $id('saved-counter-trigger').addEventListener('keydown', e => { if(e.key==='Enter') openDrawer(); });
  $id('close-drawer').addEventListener('click', closeDrawer);
  $id('drawer-overlay').addEventListener('click', closeDrawer);
  $id('download-report-btn').addEventListener('click', downloadReport);
  $id('clear-saved-btn').addEventListener('click', clearAllSaved);
  $id('recalibrate-trigger').addEventListener('click', recalibrate);

  // Search
  setupSearch();

  // Start boot
  runBoot();
}

// ── Entry point ──────────────────────────────────────────────────────────────
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
