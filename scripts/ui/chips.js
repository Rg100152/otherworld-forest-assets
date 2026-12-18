JD.renderChips = function(container, activeCat, onSelect) {
  const groups = [
    { key: 'all',          label: '★ All',           icon: '✦' },
    { key: 'characters',   label: 'Characters',       icon: '🧙' },
    { key: 'enemies',      label: 'Enemies & Bosses', icon: '👾' },
    { key: 'environments', label: 'Environments',     icon: '🌳' },
    { key: 'items',        label: 'Items & Crystals', icon: '💎' },
  ];
  const assets = JD.STATE.catalog.assets;
  const html = groups.map(g => {
    const count = g.key === 'all' ? assets.length : assets.filter(a => a.group === g.key).length;
    return `<button class="chip ${activeCat===g.key?'active':''}" data-cat="${g.key}">
      ${g.icon} ${g.label} <span class="chip-count">${count}</span>
    </button>`;
  }).join('');
  container.innerHTML = html;
  container.querySelectorAll('.chip').forEach(c => {
    c.addEventListener('click', () => onSelect(c.dataset.cat));
  });
};
