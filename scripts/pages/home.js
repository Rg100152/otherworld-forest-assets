JD.pageHome = async function() {
  const data = await JD.loadCatalog();
  const B = JD.CONFIG.BASE;

  document.getElementById('main-mount').innerHTML = `
    <section class="hero">
      <div class="hero-art">
        <img src="${B}assets/14_golden_bird/golden_bird_main_design.png" alt="Golden Bird" id="hero-bird">
        <img src="${B}assets/joy_energy_powerup_assets/joy_character.png" alt="Joy" class="hero-joy">
        <img src="${B}assets/joy_energy_powerup_assets/dacco_dog.png" alt="Dacco" class="hero-dacco">
      </div>
      <div class="hero-text">
        <p class="hero-eyebrow">The Otherworld Forest — Open Asset Library</p>
        <h1>FREE &amp; OPEN SOURCE<br>2D GAME ASSETS</h1>
        <p class="hero-desc">Hand-painted Storybook Game Art Library for Joy &amp; Dacco 2D Adventure Game — <strong>${data.total_assets}</strong> transparent PNG assets.</p>
        <div class="hero-actions">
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
        ${catCard(JD.u('pages/characters.html'),'🧙','Playable Heroes','16 heroes',B+'assets/04_playable_characters/character_joy.png')}
        ${catCard(JD.u('pages/bosses.html'),'👾','Bosses & Enemies','50 bosses + 4 enemies',B+'assets/01_crystal_guardian_bosses/dawn_stag.png')}
        ${catCard(JD.u('pages/crystals.html'),'💎','Sacred Crystals','50 crystals',B+'assets/03_sacred_crystals/dawn_quartz.png')}
        ${catCard(JD.u('pages/environments.html'),'🌳','Environments','20 biome tiles',B+'assets/05_land_terrain_tiles/terrain_01_moss_covered_forest_soil.png')}
        ${catCard(JD.u('pages/golden-bird.html'),'🦅','Golden Bird','14 frames',B+'assets/14_golden_bird/golden_bird_main_design.png')}
        ${catCard(JD.u('pages/joy.html'),'🦸','Joy Animations','28 frames',B+'assets/13_joy_animations/joy_run_1.png')}
        ${catCard(JD.u('pages/powerups.html'),'🎒','Dacco & Powerups','9 items',B+'assets/joy_energy_powerup_assets/dacco_dog.png')}
      </div>
    </section>
  `;
};

function catCard(href, icon, title, sub, img) {
  return `<a class="cat-card" href="${href}">
    <div class="cat-preview"><img src="${img}" alt="${title}" loading="lazy"></div>
    <div class="cat-body">
      <div class="cat-icon">${icon}</div>
      <h3>${title}</h3>
      <p>${sub}</p>
    </div>
  </a>`;
}
