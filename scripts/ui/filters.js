JD.renderSidebarFilters = function(container, onChange) {
  const assets = JD.STATE.catalog.assets;
  const realmCounts = {};
  assets.forEach(a => { if (a.realm) realmCounts[a.realm] = (realmCounts[a.realm]||0) + 1; });
  const realms = Object.keys(realmCounts).sort();
  const catCounts = {};
  assets.forEach(a => { catCounts[a.category] = (catCounts[a.category]||0) + 1; });
  const catNames = Object.keys(catCounts).sort();

  container.innerHTML = `
    <div class="filter-block">
      <h3>Filter by Realm</h3>
      ${realms.map(r => `<label class="check"><input type="checkbox" data-realm="${JD.escapeHTML(r)}"> ${JD.escapeHTML(r)} <span class="count">${realmCounts[r]}</span></label>`).join('')}
    </div>
    <div class="filter-block">
      <h3>Category</h3>
      ${catNames.map(c => `<label class="check"><input type="checkbox" data-catname="${JD.escapeHTML(c)}"> ${JD.escapeHTML(c)} <span class="count">${catCounts[c]}</span></label>`).join('')}
    </div>
  `;

  container.querySelectorAll('input[data-realm]').forEach(cb => {
    cb.addEventListener('change', () => {
      cb.checked ? JD.STATE.filters.realms.add(cb.dataset.realm)
                 : JD.STATE.filters.realms.delete(cb.dataset.realm);
      onChange();
    });
  });
  container.querySelectorAll('input[data-catname]').forEach(cb => {
    cb.addEventListener('change', () => {
      cb.checked ? JD.STATE.filters.categories.add(cb.dataset.catname)
                 : JD.STATE.filters.categories.delete(cb.dataset.catname);
      onChange();
    });
  });
};
