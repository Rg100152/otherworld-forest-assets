JD.pageCrystalDetail = async function() {
  const params = new URLSearchParams(location.search);
  const key = params.get('key');
  const data = await JD.loadCatalog();
  const B = JD.CONFIG.BASE;
  const crystal = data.assets.find(a => a.id === key);

  if (!crystal) {
    document.getElementById('main-mount').innerHTML = `
      <section class="page-hero">
        <a href="${JD.u('pages/crystals.html')}" class="back-link">← Back to Crystals</a>
        <h1>Crystal not found</h1><p>Key: ${JD.escapeHTML(key || '(missing)')}</p>
      </section>`;
    return;
  }

  const boss = data.assets.find(a => a.crystal === key && a.categoryId === 'bosses');

  const bossHTML = boss ? `
    <a class="crystal-link-card" href="${JD.u('bosses/' + JD.slugify(boss.bossKey) + '.html')}">
      <img src="${B}assets/${boss.path}" alt="${JD.escapeHTML(boss.name)}">
      <div><strong>⚔️ ${JD.escapeHTML(boss.name)}</strong><span>Click to view boss →</span></div>
    </a>` : '';

  document.getElementById('main-mount').innerHTML = `
    <section class="page-hero">
      <a href="${JD.u('pages/crystals.html')}" class="back-link">← Back to Crystals</a>
    </section>
    <section class="detail-layout">
      <div class="detail-preview">
        <img src="${B}assets/${crystal.path}" alt="${JD.escapeHTML(crystal.name)}">
      </div>
      <div class="detail-info">
        <h1>${JD.escapeHTML(crystal.name)}</h1>
        <div class="subtitle">${JD.escapeHTML(crystal.realm || '')} · Level ${crystal.level || '—'}</div>
        <p class="desc">${JD.escapeHTML(crystal.description || '')}</p>
        <div class="detail-meta">
          ${meta('Realm', crystal.realm || '—')}
          ${meta('Level', crystal.level ? '#' + crystal.level : '—')}
          ${meta('Dimensions', crystal.dimensions)}
          ${meta('File Size', crystal.size_kb + ' KB')}
        </div>
        <div class="detail-actions">
          <a class="btn btn-gold" href="${B}assets/${crystal.path}" download>⬇ Download Crystal PNG</a>
          <button class="btn btn-cream" onclick="JD.copyToClipboard('assets/${crystal.path}')">📋 Copy Path</button>
        </div>
        ${bossHTML}
      </div>
    </section>
  `;

  function meta(k, v) {
    return `<div class="meta-item"><div class="meta-label">${k}</div><div class="meta-value">${JD.escapeHTML(v)}</div></div>`;
  }
};
