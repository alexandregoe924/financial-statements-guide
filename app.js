// ============================================================
// APP — rendu, navigation, recherche
// ============================================================

function stars(n){ return n ? `<span class="card-star">${'★'.repeat(n)}${'☆'.repeat(3-n)}</span>` : ''; }

function langDelta(d){
  return d ? `<div class="lang-delta"><span class="flag">FR/US</span><span>${d}</span></div>` : '';
}

function renderCard(item){
  const cls = ['card', item.milestone?'milestone':'', item.derived?'derived':'', item.total?'total':'', item.entry?'entry':''].filter(Boolean).join(' ');
  const badge = item.derived ? '<span class="derived-badge">calcul dérivé</span>'
    : item.entry ? '<span class="entry-badge">point de départ</span>'
    : '';
  const inlineRatios = item.ratios ? renderInlineRatios(item.ratios) : '';
  return `
  <div class="${cls}" data-fr="${item.fr.toLowerCase()}" data-en="${item.en.toLowerCase()}">
    <div class="card-head" onclick="this.parentElement.classList.toggle('open')">
      <div class="card-titles">
        <span class="card-fr">${item.fr}</span>${badge}
        <span class="card-en">${item.en}</span>
        ${stars(item.star)}
      </div>
      <div class="card-chevron"></div>
    </div>
    <div class="card-body"><div class="card-body-inner">${item.body}${langDelta(item.delta)}${inlineRatios}</div></div>
  </div>`;
}

function renderInlineRatios(ratios){
  const chips = r => r.bench.map(b => `<span class="bench-chip">${b}</span>`).join('');
  return `<div class="inline-ratios">
    <div class="inline-ratios-title">Ratios associés</div>
    ${ratios.map(r => `
    <div class="inline-ratio-card">
      <div class="inline-ratio-head">
        <span class="inline-ratio-name">${r.name}</span>
        <span class="inline-ratio-formula">${r.formula}</span>
      </div>
      <div class="inline-ratio-desc">${r.desc}</div>
      <div class="inline-ratio-bench">${chips(r)}</div>
    </div>`).join('')}
  </div>`;
}

function renderFlow(items){
  return `<div class="flow">${items.map((it,i)=>`
    <div class="flow-item${it.milestone?' is-milestone':''}">
      <div class="flow-dot"></div>
      ${i>0 && !it.derived && !it.milestone ? `<div class="flow-op">−</div>` : ''}
      ${renderCard(it)}
    </div>`).join('')}</div>`;
}

// ---------- P&L PANEL ----------
function renderPL(){
  const el = document.getElementById('panel-pl');
  el.innerHTML = `
    <div class="panel-intro">
      <div class="panel-intro-left">
        <span class="panel-intro-num">01</span>
        <div><h2>Compte de résultat</h2><p class="sub">Ce que l'entreprise a gagné et dépensé sur la période — un résultat comptable, pas un relevé de trésorerie.<br><span style="font-family:var(--mono);font-size:11px;color:var(--ink-faint)">Income Statement / Profit &amp; Loss (P&amp;L)</span></p></div>
      </div>
      <div class="flow-eq">Revenue → Gross Profit → EBIT → EBT → Net Income → EPS</div>
    </div>
    ${renderFlow(PL_DATA)}
  `;
}

// ---------- BALANCE SHEET PANEL ----------
// Zone class map for balance sheet groups
const ZONE_CLASSES = {
  'Current Assets': 'zone-current-assets',
  'Non-Current Assets': 'zone-noncurrent-assets',
  'Current Liabilities': 'zone-current-liab',
  'Non-Current Liabilities': 'zone-noncurrent-liab',
  'Equity': 'zone-equity',
};

function renderBS(){
  const el = document.getElementById('panel-bs');
  let assetsHTML = BS_ASSETS.map(g => `
    <div class="zone-wrap ${ZONE_CLASSES[g.group]||''}">
      <div class="zone-label">${g.group}</div>
      ${g.items.map(renderCard).join('')}
    </div>
  `).join('');

  let liabHTML = BS_LIAB.map(g => `
    <div class="zone-wrap ${ZONE_CLASSES[g.group]||''}">
      <div class="zone-label">${g.group}</div>
      ${g.items.map(renderCard).join('')}
    </div>
  `).join('');

  el.innerHTML = `
    <div class="panel-intro">
      <div class="panel-intro-left">
        <span class="panel-intro-num">02</span>
        <div><h2>Bilan</h2><p class="sub">Une photo à l'instant T de ce que l'entreprise possède et de ce qu'elle doit. Toujours équilibré.<br><span style="font-family:var(--mono);font-size:11px;color:var(--ink-faint)">Balance Sheet</span></p></div>
      </div>
      <div class="flow-eq">Assets = Liabilities + Equity</div>
    </div>
    <div class="bs-grid">
      <div>
        <div class="bs-side-label">Assets <span style="font-family:var(--mono);font-size:13px;color:var(--ink-faint);font-weight:400">/ Actif</span></div>
        <div class="bs-eq-note">ce que la boîte possède</div>
        ${assetsHTML}
      </div>
      <div>
        <div class="bs-side-label">Liabilities &amp; Equity <span style="font-family:var(--mono);font-size:13px;color:var(--ink-faint);font-weight:400">/ Passif</span></div>
        <div class="bs-eq-note">ce que la boîte doit + ce qui appartient aux actionnaires</div>
        ${liabHTML}
      </div>
    </div>
    <div class="bs-total">Total Assets = Total Liabilities &amp; Shareholders' Equity — vérification que le bilan est équilibré.</div>
  `;
}

// ---------- CASH FLOW PANEL ----------
function renderCF(){
  const el = document.getElementById('panel-cf');
  const FCF_BRIDGE = `<div class="fcf-bridge">
      <div class="fcf-bridge-title">🔗 FCF — comment il se calcule depuis le CFO</div>
      <div class="fcf-bridge-formula" style="color:#2C4A7C">FCFF = CFO − Capex</div>
      <div class="fcf-bridge-formula" style="color:#2C4A7C">FCFE = FCFF − Interest × (1 − Tax Rate) + Net Borrowing</div>
      <div class="fcf-bridge-note">Tu viens de calculer le CFO. La prochaine étape : soustraire le Capex (dans le CFI) pour obtenir le <strong>FCFF</strong>, puis ajuster pour la dette (dans le CFF) pour obtenir le <strong>FCFE</strong>. Ces deux métriques sont la base du DCF — garde-les en tête en lisant les sections suivantes.</div>
    </div>`;

  let html = CF_DATA.map((g,gi) => `
    <div class="subgroup ${gi===0?'first':''}">${g.group}</div>
    ${g.items.map(renderCard).join('')}
    ${gi===0 ? FCF_BRIDGE : ''}
  `).join('');

  el.innerHTML = `
    <div class="panel-intro">
      <div class="panel-intro-left">
        <span class="panel-intro-num">03</span>
        <div><h2>Tableau des flux de trésorerie</h2><p class="sub">Le cash réellement encaissé et décaissé — contrairement au résultat net qui est comptable.<br><span style="font-family:var(--mono);font-size:11px;color:var(--ink-faint)">Cash Flow Statement</span></p></div>
      </div>
      <div class="flow-eq">CFO + CFI + CFF + FX = Net Change in Cash</div>
    </div>
    ${html}
  `;
}

// ---------- RATIOS PANEL ----------
function renderRatioCard(r){
  let benchHTML = r.bench ? `
    <table class="bench-table"><thead><tr><th>Niveau</th><th>Lecture</th></tr></thead>
    <tbody>${r.bench.map(b=>`<tr><td>${b[0]}</td><td>${b[1]}</td></tr>`).join('')}</tbody></table>` : '';
  let signalHTML = (r.pos || r.neg) ? `<div class="signal-row">
    ${r.pos ? `<div class="signal signal-pos"><span class="signal-label">Signal positif</span>${r.pos}</div>` : ''}
    ${r.neg ? `<div class="signal signal-neg"><span class="signal-label">Signal négatif / limite</span>${r.neg}</div>` : ''}
  </div>` : '';
  let detailHTML = r.detail ? `<div class="ratio-detail">${r.detail}</div>` : '';

  return `
  <div class="card" data-fr="${r.fr.toLowerCase()} ${(r.frName||'').toLowerCase()}" data-en="${r.formula.toLowerCase()}">
    <div class="card-head" onclick="this.parentElement.classList.toggle('open')">
      <div class="card-titles">
        <span class="card-fr">${r.fr}</span>
        ${r.frName ? `<span class="card-en">${r.frName}</span>` : ''}
        ${stars(r.star)}
      </div>
      <div class="card-chevron"></div>
    </div>
    <div class="card-body"><div class="card-body-inner">
      <div class="card-formula-block">${r.formula}</div>
      <p>${r.desc}</p>
      ${benchHTML}
      ${signalHTML}
      ${detailHTML}
    </div></div>
  </div>`;
}

function renderRatios(){
  const el = document.getElementById('panel-ratios');
  let catsHTML = RATIO_CATS.map(cat => `
    <div>
      <div class="ratio-cat-head">
        <span class="ratio-cat-dot" style="background:${cat.color}"></span>
        <span class="ratio-cat-title">${cat.title}</span>
        <span class="ratio-cat-count">${cat.items.length} ratios</span>
      </div>
      ${cat.items.map(renderRatioCard).join('')}
    </div>
  `).join('');

  el.innerHTML = `
    <div class="panel-intro">
      <div class="panel-intro-left">
        <span class="panel-intro-num">04</span>
        <div><h2>Ratios &amp; benchmarks</h2><p class="sub">~35 ratios classés par catégorie, avec niveaux de référence par secteur et signaux à surveiller. Toujours comparer au sein du même secteur.</p></div>
      </div>
    </div>
    <div class="example-box" style="margin-bottom:32px;">${RATIO_ORDER_NOTE}</div>
    <div class="ratio-cats">${catsHTML}</div>
  `;
}

// ---------- NAVIGATION (scroll continu, pas de tabs cachés) ----------
function scrollToSection(id){
  const target = document.getElementById('panel-'+id);
  if(!target) return;
  target.scrollIntoView({behavior:'smooth', block:'start'});
}

document.getElementById('navTabs').addEventListener('click', e => {
  const btn = e.target.closest('.nav-tab');
  if(!btn) return;
  scrollToSection(btn.dataset.panel);
});

document.getElementById('mapNav').addEventListener('click', e => {
  const btn = e.target.closest('.mapnav-item');
  if(!btn) return;
  scrollToSection(btn.dataset.panel);
});

// highlight active nav-tab based on scroll position
const sections = ['pl','bs','cf','ratios'];
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const id = entry.target.id.replace('panel-','');
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.toggle('active', t.dataset.panel === id));
    }
  });
}, { rootMargin: '-100px 0px -70% 0px', threshold: 0 });

sections.forEach(id => {
  const el = document.getElementById('panel-'+id);
  if(el) observer.observe(el);
});

// ---------- SEARCH ----------
const searchInput = document.getElementById('searchInput');
let searchTimeout;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(doSearch, 120);
});

function doSearch(){
  const q = searchInput.value.trim().toLowerCase();
  const allCards = document.querySelectorAll('.card');
  const noResults = document.getElementById('noResults');

  if(!q){
    allCards.forEach(c => { c.style.display=''; c.classList.remove('open'); });
    noResults.style.display='none';
    return;
  }

  let anyVisible = false;
  let firstMatch = null;

  allCards.forEach(c => {
    const match = c.dataset.fr.includes(q) || c.dataset.en.includes(q);
    c.style.display = match ? '' : 'none';
    if(match){
      anyVisible = true;
      c.classList.add('open');
      if(!firstMatch) firstMatch = c;
    } else {
      c.classList.remove('open');
    }
  });

  if(firstMatch){
    firstMatch.scrollIntoView({behavior:'smooth', block:'center'});
  }

  noResults.style.display = anyVisible ? 'none' : 'block';
}

// keyboard shortcut: "/" focuses search
document.addEventListener('keydown', e => {
  if(e.key === '/' && document.activeElement !== searchInput){
    e.preventDefault();
    searchInput.focus();
  }
  if(e.key === 'Escape'){
    searchInput.value=''; searchInput.blur(); doSearch();
  }
});

// ---------- INIT ----------
renderPL();
renderBS();
renderCF();
renderRatios();
