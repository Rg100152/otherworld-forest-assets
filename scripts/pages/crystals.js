JD.pageCrystals = async function() {
  const data = await JD.loadCatalog();
  const list = data.assets.filter(a => a.categoryId === 'crystals');
  JD.renderListingPage('crystals', '💎 Sacred Crystals', '50 collectible crystals — one per level, each a unique gem.', list);
};
