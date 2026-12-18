const PER_PAGE = 24;
let catalog = null;

async function loadCatalog() {
  if (catalog) return catalog;
  const res = await fetch('assets.json');
  catalog = await res.json();
  return catalog;
}

async function renderHome() {
  const data = await loadCatalog();
  const mainHTML = `
    <section class="hero">
      <div class="hero-art">
        <img src="assets/14_golden_bird/golden_bird_main_design.png" alt="Golden Bird" id="hero-bird">
        <img src="assets/joy_energy_powerup_assets/joy_character.png" alt="Joy" class="hero-joy">
        <img src="assets/joy_energy_powerup_assets/dacco_dog.png" alt="Dacco" class="hero-dacco">
      </div>
      <div class="hero-text">
        <p class="hero-eyebrow">The Otherworld Forest — Open Asset Library</p>
        <h1>FREE & OPEN SOURCE<br>2D GAME ASSETS</h1>
        <p class="hero-desc">
          Hand-painted Storybook Game Art Library for Joy &amp; Dacco 2D Adventure Game —
          <strong>${data.total_assets}</strong> transparent PNG assets.
        </p>
        <div class="hero-actions">
          <a href="downloads/otherworld-forest-assets.zip" class="btn btn-gold btn-big" download>⬇ DOWNLOAD COMPLETE PACK</a>
          <a href="#categories" class="btn btn-teal btn-big">🗂 BROWSE CATEGORIES</a>
        </div>
        <div class="hero-stats">
          <span class="stat"><strong>${data.total_assets}</strong> PNGs</span>
          <span class="stat"><strong>50</strong> Bosses</span>
          <span class="stat"><strong>16</strong> Heroes</span>
          <span class="stat"><strong>5</strong> Realms</span>
          <span class="stat"><strong>CC0 / MIT</strong></span>
        </div>
      </div>
    </section>

    <section id="categories" class="home-categories">
      <h2 class="section-title">🗂 Browse by Category</h2>
      <div class="cat-cards">
        ${categoryCard('characters.html', '🧙', 'Playable Heroes', '16 heroes', 'assets/04_playable_characters/character_joy.png')}
        ${categoryCard('bosses.html', '👾', 'Bosses & Enemies', '50 bosses + 4 enemies', 'assets/01_crystal_guardian_bosses/dawn_stag.png')}
        ${categoryCard('crystals.html', '💎', 'Sacred Crystals', '50 crystals', 'assets/03_sacred_crystals/dawn_quartz.png')}
        ${categoryCard('environments.html', '🌳', 'Environments', '20 biome tiles', 'assets/05_land_terrain_tiles/terrain_01_moss_covered_forest_soil.png')}
        ${categoryCard('golden-bird.html', '🦅', 'Golden Bird', '14 frames', 'assets/14_golden_bird/golden_bird_main_design.png')}
        ${categoryCard('joy.html', '🦸', 'Joy Animations', '28 frames', 'assets/13_joy_animations/joy_run_1.png')}
        ${categoryCard('powerups.html', '🎒', 'Dacco & Powerups', '9 items', 'assets/joy_energy_powerup_assets/dacco_dog.png')}
      </div>
    </section>
  `;
  mountPage('home', mainHTML);
}

function categoryCard(href, icon, title, sub, img) {
  return `
    <a class="cat-card" href="${href}">
      <div class="cat-preview">
        <img src="${img}" alt="${title}" loading="lazy">
      </div>
      <div class="cat-body">
        <div class="cat-icon">${icon}</div>
        <h3>${title}</h3>
        <p>${sub}</p>
      </div>
    </a>
  `;
}

async function renderCategoryPage(pageKey, config) {
  const data = await loadCatalog();
  const { title, subtitle, filter } = config;

  let list = data.assets.filter(filter);

  const mainHTML = `
    <section class="page-hero">
      <a href="index.html" class="back-link">← Back to Home</a>
      <h1>${title}</h1>
      <p>${subtitle}</p>
      <p class="results-count" style="margin-top:10px">${list.length} assets</p>
    </section>
    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 60px">
      <div class="grid" id="grid"></div>
    </section>
  `;
  mountPage(pageKey, mainHTML);

  const grid = document.getElementById('grid');
  grid.innerHTML = list.map(a => cardHTML(a)).join('');
}

function cardHTML(a) {
  const detailUrl = a.detailPage || `asset.html?id=${a.id}`;
  return `
    <div class="card">
      <div class="card-preview">
        <img src="assets/${a.path}" alt="${a.name}" loading="lazy"
             onerror="this.style.display='none';this.parentNode.insertAdjacentHTML('beforeend','<span style=font-size:10px>' + '${a.filename}' + '</span>')">
      </div>
      <div class="card-body">
        <div class="card-name">${a.name}</div>
        <div class="card-sub">${a.realm || a.category}</div>
        <div class="card-actions">
          <a class="card-btn" href="assets/${a.path}" download>⬇ PNG</a>
          <a class="card-btn cream" href="${detailUrl}">ℹ</a>
        </div>
      </div>
    </div>
  `;
}

async function renderCharacters() {
  await renderCategoryPage('characters', {
    title: '🧙 Playable Heroes',
    subtitle: '16 hand-painted heroes — boys and girls, each with unique stats.',
    filter: a => a.categoryId === 'characters',
  });
}

async function renderBosses() {
  const data = await loadCatalog();
  const bosses = data.assets.filter(a => a.categoryId === 'bosses').sort((a,b) => (a.level||999) - (b.level||999));
  const enemies = data.assets.filter(a => ['shroom','lantern','behemoth','slime','boar'].includes(a.categoryId));

  const mainHTML = `
    <section class="page-hero">
      <a href="index.html" class="back-link">← Back to Home</a>
      <h1>👾 Bosses & Enemies</h1>
      <p>50 Crystal Guardian Bosses (one per level) + 4 enemy types with full animation frames.</p>
    </section>

    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 30px">
      <h2 class="section-title">Bosses (${bosses.length})</h2>
      <div class="grid" id="boss-grid">${bosses.map(cardHTML).join('')}</div>
    </section>

    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 60px">
      <h2 class="section-title">Enemies (${enemies.length} frames)</h2>
      <div class="grid" id="enemy-grid">${enemies.map(cardHTML).join('')}</div>
    </section>
  `;
  mountPage('bosses', mainHTML);
}

async function renderCrystals() {
  await renderCategoryPage('crystals', {
    title: '💎 Sacred Crystals',
    subtitle: '50 collectible crystals — one per level, each a unique gem.',
    filter: a => a.categoryId === 'crystals',
  });
}

async function renderEnvironments() {
  const data = await loadCatalog();
  const terrain = data.assets.filter(a => a.categoryId === 'terrain');
  const tunnels = data.assets.filter(a => a.categoryId === 'tunnels');
  const underwater = data.assets.filter(a => a.categoryId === 'underwater');

  const mainHTML = `
    <section class="page-hero">
      <a href="index.html" class="back-link">← Back to Home</a>
      <h1>🌳 Environments</h1>
      <p>Land terrain, tunnels and underwater biome tiles for all 5 realms.</p>
    </section>

    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 30px">
      <h2 class="section-title">Land Terrain (${terrain.length})</h2>
      <div class="grid">${terrain.map(cardHTML).join('')}</div>
    </section>

    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 30px">
      <h2 class="section-title">Tunnels (${tunnels.length})</h2>
      <div class="grid">${tunnels.map(cardHTML).join('')}</div>
    </section>

    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 60px">
      <h2 class="section-title">Underwater (${underwater.length})</h2>
      <div class="grid">${underwater.map(cardHTML).join('')}</div>
    </section>
  `;
  mountPage('environments', mainHTML);
}

async function renderGoldenBird() {
  await renderCategoryPage('golden-bird', {
    title: '🦅 The Golden Bird',
    subtitle: '14 frames — main design, flying cycle, perched idle, glowing summon, feather drop, reunion.',
    filter: a => a.categoryId === 'golden-bird',
  });
}

async function renderJoy() {
  await renderCategoryPage('joy', {
    title: '🦸 Joy Animations',
    subtitle: 'Animation frames — idle, walk, run, jump, crouch, victory, etc.',
    filter: a => a.categoryId === 'joy',
  });
}

async function renderPowerups() {
  await renderCategoryPage('powerups', {
    title: '🎒 Dacco & Powerups',
    subtitle: 'Dacco the dog, Joy character, golden feather, berries, honeycomb, canteen, fruit.',
    filter: a => a.categoryId === 'powerups',
  });
}

async function renderAssetDetail() {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const cat = params.get('cat');

  const data = await loadCatalog();
  let asset = data.assets.find(a => a.id === id && (!cat || a.categoryId === cat));
  if (!asset) asset = data.assets.find(a => a.id === id);

  if (!asset) {
    mountPage('', `
      <section class="page-hero">
        <a href="index.html" class="back-link">← Back to Home</a>
        <h1>Asset not found</h1>
        <p>ID: ${id || '(missing)'}</p>
      </section>
    `);
    return;
  }

  const mainHTML = `
    <section class="page-hero">
      <a href="index.html" class="back-link">← Back to Home</a>
    </section>
    <section class="detail-layout">
      <div class="detail-preview">
        <img src="assets/${asset.path}" alt="${asset.name}">
      </div>
      <div class="detail-info">
        <h1>${asset.name}</h1>
        <div class="subtitle">${asset.category}${asset.realm ? ' · ' + asset.realm : ''}</div>
        <p class="desc">${asset.description || ''}</p>
        <div class="detail-meta">
          ${metaItem('Category', asset.category)}
          ${metaItem('Realm', asset.realm || '—')}
          ${metaItem('Level', asset.level ? '#' + asset.level : '—')}
          ${metaItem('Format', (asset.format || 'png').toUpperCase())}
          ${metaItem('Dimensions', asset.dimensions || '—')}
          ${metaItem('File Size', asset.size_kb ? asset.size_kb + ' KB' : '—')}
          ${metaItem('Filename', asset.filename || asset.path.split('/').pop())}
          ${asset.crystal ? metaItem('Crystal', asset.crystal) : ''}
        </div>
        <div class="detail-actions">
          <a class="btn btn-gold" href="assets/${asset.path}" download>⬇ Download PNG</a>
          <button class="btn btn-cream" onclick="navigator.clipboard.writeText('assets/${asset.path}')">📋 Copy Path</button>
        </div>
        ${asset.bossKey ? `<a class="crystal-link-card" href="boss.html?key=${asset.bossKey}"><img src="assets/01_crystal_guardian_bosses/${asset.bossKey}.png" alt=""><div><strong>View full boss page →</strong><span>${asset.name} — attack frames, crystal, lore</span></div></a>` : ''}
      </div>
    </section>
  `;
  mountPage('', mainHTML);
}

function metaItem(k, v) {
  return `<div class="meta-item"><div class="meta-label">${k}</div><div class="meta-value">${v}</div></div>`;
}

async function renderBossDetail() {
  const params = new URLSearchParams(location.search);
  const key = params.get('key');
  const data = await loadCatalog();

  const boss = data.assets.find(a => a.id === key && a.categoryId === 'bosses');
  const attacks = data.assets.filter(a => a.id.startsWith(key + '_attack_'))
    .sort((a,b) => a.id.localeCompare(b.id));
  const crystal = boss && boss.crystal ? data.assets.find(a => a.id === boss.crystal) : null;

  if (!boss) {
    mountPage('bosses', `
      <section class="page-hero">
        <a href="bosses.html" class="back-link">← Back to Bosses</a>
        <h1>Boss not found</h1>
        <p>Key: ${key || '(missing)'}</p>
      </section>
    `);
    return;
  }

  const attackHTML = attacks.length ? `
    <div class="boss-attacks">
      <h3>⚔️ Attack Frames (${attacks.length})</h3>
      <div class="attack-grid">
        ${attacks.map((at, i) => {
          const label = ['Telegraph', 'Attack', 'Cooldown'][i] || `Frame ${i+1}`;
          const cls = ['tele', 'atk', 'cool'][i] || '';
          return `
            <div class="attack-frame">
              <img src="assets/${at.path}" alt="${at.name}" loading="lazy">
              <div class="label ${cls}">${label}</div>
              <a class="btn btn-gold" href="assets/${at.path}" download style="margin-top:8px">⬇ PNG</a>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  ` : '';

  const crystalHTML = crystal ? `
    <a class="crystal-link-card" href="asset.html?id=${crystal.id}&cat=crystals">
      <img src="assets/${crystal.path}" alt="${crystal.name}">
      <div>
        <strong>💎 ${crystal.name}</strong>
        <span>Click to view crystal →</span>
      </div>
    </a>
  ` : '';

  const mainHTML = `
    <section class="page-hero">
      <a href="bosses.html" class="back-link">← Back to Bosses</a>
    </section>
    <section class="detail-layout">
      <div class="detail-preview">
        <img src="assets/${boss.path}" alt="${boss.name}">
      </div>
      <div class="detail-info">
        <h1>${boss.name}</h1>
        <div class="subtitle">${boss.realm} · Level ${boss.level}</div>
        <p class="desc">${boss.description || ''}</p>
        <div class="detail-meta">
          ${metaItem('Realm', boss.realm || '—')}
          ${metaItem('Level', boss.level ? '#' + boss.level : '—')}
          ${metaItem('Dimensions', boss.dimensions || '—')}
          ${metaItem('File Size', boss.size_kb ? boss.size_kb + ' KB' : '—')}
        </div>
        <div class="detail-actions">
          <a class="btn btn-gold" href="assets/${boss.path}" download>⬇ Download Boss PNG</a>
          <button class="btn btn-cream" onclick="navigator.clipboard.writeText('assets/${boss.path}')">📋 Copy Path</button>
        </div>
        ${crystalHTML}
        ${attackHTML}
      </div>
    </section>
  `;
  mountPage('bosses', mainHTML);
}

const PAGES = {
  home:        renderHome,
  characters:  renderCharacters,
  bosses:      renderBosses,
  crystals:    renderCrystals,
  environments: renderEnvironments,
  'golden-bird': renderGoldenBird,
  joy:         renderJoy,
  powerups:    renderPowerups,
  asset:       renderAssetDetail,
  boss:        renderBossDetail,
};

window.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page || 'home';
  (PAGES[page] || renderHome)();
});
