JD.loadCatalog = async function() {
  if (JD.STATE.catalog) return JD.STATE.catalog;
  if (window.JD_CATALOG) {
    JD.STATE.catalog = window.JD_CATALOG;
    return window.JD_CATALOG;
  }
  const res = await fetch(JD.CONFIG.CATALOG_URL);
  if (!res.ok) throw new Error('assets.json fetch failed');
  const data = await res.json();
  JD.STATE.catalog = data;
  return data;
};
