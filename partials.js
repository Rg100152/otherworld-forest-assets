function renderHeader(activePage) {
  const nav = [
    { href: 'index.html',        label: '🏠 Home',           key: 'home' },
    { href: 'characters.html',   label: '🧙 Heroes',         key: 'characters' },
    { href: 'bosses.html',       label: '👾 Bosses & Enemies', key: 'bosses' },
    { href: 'crystals.html',     label: '💎 Crystals',       key: 'crystals' },
    { href: 'environments.html', label: '🌳 Environments',   key: 'environments' },
    { href: 'golden-bird.html',  label: '🦅 Golden Bird',    key: 'golden-bird' },
    { href: 'joy.html',          label: '🦸 Joy',            key: 'joy' },
    { href: 'powerups.html',     label: '🎒 Powerups',       key: 'powerups' },
  ];

  const headerHTML = `
    <header class="navbar">
      <a href="index.html" class="brand">
        <span class="brand-icon">✦</span>
        <div>
          <div class="brand-title">Otherworld Forest</div>
          <div class="brand-sub">Open Asset Store</div>
        </div>
      </a>
      <nav class="nav-tabs">
        ${nav.map(n => `<a href="${n.href}" class="nav-tab ${activePage === n.key ? 'active' : ''}">${n.label}</a>`).join('')}
      </nav>
      <a href="downloads/otherworld-forest-assets.zip" class="btn btn-gold" download>
        ⬇ Download All ZIP
      </a>
    </header>
  `;
  return headerHTML;
}

function renderFooter() {
  return `
    <footer class="footer">
      <p>Made with ❤️ by <strong>Joy &amp; Dacco Community</strong> · <strong>CC0 / MIT</strong> · Open Source</p>
      <p class="footer-small">Otherworld Forest: Open Asset Store — 431 hand-painted PNG assets for indie game developers.</p>
    </footer>
  `;
}

function mountPage(activePage, mainHTML) {
  document.getElementById('header-mount').innerHTML = renderHeader(activePage);
  document.getElementById('footer-mount').innerHTML = renderFooter();
  document.getElementById('main-mount').innerHTML = mainHTML;
}
