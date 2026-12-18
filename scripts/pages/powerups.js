JD.pagePowerups = async function() {
  const data = await JD.loadCatalog();
  const list = data.assets.filter(a => a.categoryId === 'powerups');
  JD.renderListingPage('powerups', '🎒 Dacco & Powerups', 'Dacco the dog, Joy character, golden feather, berries, honeycomb, canteen, fruit.', list);
};

JD.renderListingPage = function(activeKey, title, subtitle, list) {
  document.getElementById('main-mount').innerHTML = `
    <section class="page-hero">
      <a href="${JD.u('index.html')}" class="back-link">← Back to Home</a>
      <h1>${title}</h1>
      <p>${subtitle}</p>
      <p class="results-count" style="margin-top:10px">${list.length} assets</p>
    </section>
    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 60px">
      <div class="grid">${list.map(JD.cardHTML).join('')}</div>
    </section>
  `;
};
