JD.pageCharacters = async function() {
  const data = await JD.loadCatalog();
  const list = data.assets.filter(a => a.categoryId === 'characters');
  JD.renderListingPage('characters', '🧙 Playable Heroes', '16 hand-painted heroes — boys and girls, each with unique stats.', list);
};
