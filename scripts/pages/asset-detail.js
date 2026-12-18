JD.pageAssetDetail = async function() {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const cat = params.get('cat');
  const data = await JD.loadCatalog();
  const B = JD.CONFIG.BASE;
  let a = data.assets.find(x => x.id === id && (!cat || x.categoryId === cat))
       || data.assets.find(x => x.id === id);

  if (!a) {
    document.getElementById('main-mount').innerHTML = `
      <section class="page-hero">
        <a href="${JD.u('index.html')}" class="back-link">← Back to Home</a>
        <h1>Asset not found</h1><p>ID: ${JD.escapeHTML(id || '(missing)')}</p>
      </section>`;
    return;
  }

  const isBoss = !!a.bossKey && a.categoryId === 'bosses';
  const bossLink = isBoss ? `<a class="crystal-link-card" href="${JD.u('bosses/' + JD.slugify(a.bossKey) + '.html')}">
      <img src="${B}assets/${a.path}" alt="">
      <div><strong>View boss page →</strong><span>${JD.escapeHTML(a.name)} — attacks, crystal, lore</span></div>
    </a>` : '';

  document.getElementById('main-mount').innerHTML = `
    <section class="page-hero">
      <a href="${JD.u('index.html')}" class="back-link">← Back to Home</a>
    </section>
    <section class="detail-layout">
      <div class="detail-preview">
        <img src="${B}assets/${a.path}" alt="${JD.escapeHTML(a.name)}">
      </div>
      <div class="detail-info">
        <h1>${JD.escapeHTML(a.name)}</h1>
        <div class="subtitle">${JD.escapeHTML(a.category)}${a.realm ? ' · ' + JD.escapeHTML(a.realm) : ''}</div>
        <p class="desc">${JD.escapeHTML(a.description || '')}</p>
        <div class="detail-meta">
          ${meta('Category', a.category)}
          ${meta('Realm', a.realm || '—')}
          ${meta('Level', a.level ? '#' + a.level : '—')}
          ${meta('Format', (a.format || 'png').toUpperCase())}
          ${meta('Dimensions', a.dimensions)}
          ${meta('File Size', a.size_kb + ' KB')}
          ${meta('Filename', a.filename)}
          ${a.crystal ? meta('Crystal', a.crystal) : ''}
        </div>
        <div class="detail-actions">
          <a class="btn btn-gold" href="${B}assets/${a.path}" download>⬇ Download PNG</a>
          <button class="btn btn-cream" onclick="JD.copyToClipboard('assets/${a.path}')">📋 Copy Path</button>
        </div>
        ${bossLink}
      </div>
    </section>
  `;

  function meta(k, v) {
    return `<div class="meta-item"><div class="meta-label">${k}</div><div class="meta-value">${JD.escapeHTML(v)}</div></div>`;
  }
};
