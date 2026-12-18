JD.pageEnvironments = async function() {
  const data = await JD.loadCatalog();
  const terrain = data.assets.filter(a => a.categoryId === 'terrain');
  const tunnels = data.assets.filter(a => a.categoryId === 'tunnels');
  const underwater = data.assets.filter(a => a.categoryId === 'underwater');

  document.getElementById('main-mount').innerHTML = `
    <section class="page-hero">
      <a href="${JD.u('index.html')}" class="back-link">← Back to Home</a>
      <h1>🌳 Environments</h1>
      <p>Land terrain, tunnels and underwater biome tiles for all 5 realms.</p>
    </section>
    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 30px">
      <h2 class="section-title">Land Terrain (${terrain.length})</h2>
      <div class="grid">${terrain.map(JD.cardHTML).join('')}</div>
    </section>
    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 30px">
      <h2 class="section-title">Tunnels (${tunnels.length})</h2>
      <div class="grid">${tunnels.map(JD.cardHTML).join('')}</div>
    </section>
    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 60px">
      <h2 class="section-title">Underwater (${underwater.length})</h2>
      <div class="grid">${underwater.map(JD.cardHTML).join('')}</div>
    </section>
  `;
};
