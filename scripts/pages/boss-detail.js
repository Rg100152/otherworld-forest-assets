JD.pageBossDetail = async function() {
  const params = new URLSearchParams(location.search);
  const key = params.get('key');
  const data = await JD.loadCatalog();
  const B = JD.CONFIG.BASE;

  const boss = data.assets.find(a => a.id === key && a.categoryId === 'bosses');
  const attacks = data.assets.filter(a => a.id.startsWith(key + '_attack_')).sort((a,b) => a.id.localeCompare(b.id));
  const crystal = boss?.crystal ? data.assets.find(a => a.id === boss.crystal) : null;

  if (!boss) {
    document.getElementById('main-mount').innerHTML = `
      <section class="page-hero">
        <a href="${JD.u('pages/bosses.html')}" class="back-link">← Back to Bosses</a>
        <h1>Boss not found</h1><p>Key: ${JD.escapeHTML(key || '(missing)')}</p>
      </section>`;
    return;
  }

  const attacksHTML = attacks.length ? `
    <div class="boss-attacks">
      <h3>⚔️ Attack Frames (${attacks.length})</h3>
      <div class="attack-grid">
        ${attacks.map((at, i) => {
          const labels = ['Telegraph','Attack','Cooldown'];
          const classes = ['tele','atk','cool'];
          const lbl = labels[i] || `Frame ${i+1}`;
          const cls = classes[i] || '';
          return `<div class="attack-frame">
            <img src="${B}assets/${at.path}" alt="${JD.escapeHTML(at.name)}" loading="lazy">
            <div class="label ${cls}">${lbl}</div>
            <a class="btn btn-gold" href="${B}assets/${at.path}" download style="margin-top:8px">⬇ PNG</a>
          </div>`;
        }).join('')}
      </div>
    </div>` : '';

  const crystalHTML = crystal ? `
    <a class="crystal-link-card" href="${JD.u('pages/crystal.html')}?key=${crystal.id}">
      <img src="${B}assets/${crystal.path}" alt="${JD.escapeHTML(crystal.name)}">
      <div><strong>💎 ${JD.escapeHTML(crystal.name)}</strong><span>Click to view crystal →</span></div>
    </a>` : '';

  document.getElementById('main-mount').innerHTML = `
    <section class="page-hero">
      <a href="${JD.u('pages/bosses.html')}" class="back-link">← Back to Bosses</a>
    </section>
    <section class="detail-layout">
      <div class="detail-preview">
        <img src="${B}assets/${boss.path}" alt="${JD.escapeHTML(boss.name)}">
      </div>
      <div class="detail-info">
        <h1>${JD.escapeHTML(boss.name)}</h1>
        <div class="subtitle">${JD.escapeHTML(boss.realm || '')} · Level ${boss.level || '—'}</div>
        <p class="desc">${JD.escapeHTML(boss.description || '')}</p>
        <div class="detail-meta">
          ${meta('Realm', boss.realm || '—')}
          ${meta('Level', boss.level ? '#' + boss.level : '—')}
          ${meta('Dimensions', boss.dimensions)}
          ${meta('File Size', boss.size_kb + ' KB')}
        </div>
        <div class="detail-actions">
          <a class="btn btn-gold" href="${B}assets/${boss.path}" download>⬇ Download Boss PNG</a>
          <button class="btn btn-cream" onclick="JD.copyToClipboard('assets/${boss.path}')">📋 Copy Path</button>
        </div>
        ${crystalHTML}
        ${attacksHTML}
      </div>
    </section>
  `;

  function meta(k, v) {
    return `<div class="meta-item"><div class="meta-label">${k}</div><div class="meta-value">${JD.escapeHTML(v)}</div></div>`;
  }
};
