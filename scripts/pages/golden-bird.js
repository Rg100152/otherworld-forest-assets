JD.pageGoldenBird = async function() {
  const data = await JD.loadCatalog();
  const list = data.assets.filter(a => a.categoryId === 'golden-bird');
  JD.renderListingPage('golden-bird', '🦅 The Golden Bird', '14 frames — main design, flying cycle, perched idle, summon, feather drop, reunion.', list);
};
