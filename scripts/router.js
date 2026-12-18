JD.ROUTES = {
  'home':         JD.pageHome,
  'characters':   JD.pageCharacters,
  'bosses':       JD.pageBosses,
  'crystals':     JD.pageCrystals,
  'environments': JD.pageEnvironments,
  'golden-bird':  JD.pageGoldenBird,
  'joy':          JD.pageJoy,
  'powerups':     JD.pagePowerups,
  'gallery':      JD.pageGallery,
  'asset':        JD.pageAssetDetail,
  'boss':         JD.pageBossDetail,
  'crystal':      JD.pageCrystalDetail,
};

JD.startPage = async function() {
  const page = document.body.dataset.page || 'home';
  const fn = JD.ROUTES[page];
  if (!fn) {
    console.warn('Unknown page:', page);
    return;
  }
  try {
    const hm = document.getElementById('header-mount');
    const fm = document.getElementById('footer-mount');
    if (hm) hm.innerHTML = JD.renderHeader(page);
    if (fm) fm.innerHTML = JD.renderFooter();
    await fn();
  } catch (err) {
    console.error(err);
    const mm = document.getElementById('main-mount');
    if (mm) mm.innerHTML = `<section class="page-hero"><h1>Something went wrong</h1><p>${err.message}</p></section>`;
  }
};
