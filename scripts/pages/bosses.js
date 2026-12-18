JD.pageBosses = async function() {
  const data = await JD.loadCatalog();
  const bosses = data.assets.filter(a => a.categoryId === 'bosses').sort((a,b) => (a.level||99) - (b.level||99));
  const enemies = data.assets.filter(a => ['shroom','lantern','behemoth','slime','boar'].includes(a.categoryId));

  document.getElementById('main-mount').innerHTML = `
    <section class="page-hero">
      <a href="${JD.u('index.html')}" class="back-link">← Back to Home</a>
      <h1>👾 Bosses &amp; Enemies</h1>
      <p>50 Crystal Guardian Bosses (one per level) + 4 enemy types with full animation frames.</p>
    </section>
    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 30px">
      <h2 class="section-title">Bosses (${bosses.length})</h2>
      <div class="grid">${bosses.map(JD.cardHTML).join('')}</div>
    </section>
    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 60px">
      <h2 class="section-title">Enemies (${enemies.length} frames)</h2>
      <div class="grid">${enemies.map(JD.cardHTML).join('')}</div>
    </section>
  `;
};
