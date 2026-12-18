JD.pageJoy = async function() {
  const data = await JD.loadCatalog();
  const list = data.assets.filter(a => a.categoryId === 'joy');
  JD.renderListingPage('joy', '🦸 Joy Animations', 'Animation frames — idle, walk, run, jump, crouch, slide, roll, victory, interact.', list);
};
