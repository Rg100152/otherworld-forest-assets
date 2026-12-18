JD.renderHeader = function(activeKey) {
  const B = JD.CONFIG.BASE;
  const nav = [
    { href: JD.u('index.html'),              label: '🏠 Home',        key: 'home' },
    { href: JD.u('pages/characters.html'),   label: '🧙 Heroes',      key: 'characters' },
    { href: JD.u('pages/bosses.html'),       label: '👾 Bosses',      key: 'bosses' },
    { href: JD.u('pages/crystals.html'),     label: '💎 Crystals',    key: 'crystals' },
    { href: JD.u('pages/environments.html'), label: '🌳 Environments',key: 'environments' },
    { href: JD.u('pages/golden-bird.html'),  label: '🦅 Golden Bird', key: 'golden-bird' },
    { href: JD.u('pages/joy.html'),          label: '🦸 Joy',         key: 'joy' },
    { href: JD.u('pages/powerups.html'),     label: '🎒 Powerups',    key: 'powerups' },
    { href: JD.u('pages/gallery.html'),      label: '🖼 Gallery',     key: 'gallery' },
  ];
  return `
    <header class="navbar">
      <a href="${JD.u('index.html')}" class="brand">
        <img src="${JD.CONFIG.BASE}logo.png" alt="Logo" class="brand-logo" onerror="this.style.display='none'">
        <span class="brand-icon">✦</span>
        <div>
          <div class="brand-title">Otherworld Forest</div>
          <div class="brand-sub">Open Asset Store</div>
        </div>
      </a>
      <nav class="nav-tabs">
        ${nav.map(n => `<a href="${n.href}" class="nav-tab ${activeKey===n.key?'active':''}">${n.label}</a>`).join('')}
      </nav>
    </header>
  `;
};
