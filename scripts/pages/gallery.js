JD.pageGallery = async function() {
  const data = await JD.loadCatalog();
  const list = data.assets;
  const B = JD.CONFIG.BASE;
  document.getElementById('main-mount').innerHTML = `
    <section class="page-hero">
      <a href="${JD.u('index.html')}" class="back-link">← Back to Home</a>
      <h1>🖼 All Images Gallery</h1>
      <p>Every image in the store — ${list.length} assets + logo. Use the search box to filter.</p>
      <div style="margin-top:14px">
        <input id="g-search" type="search" placeholder="Search by name…" style="padding:8px 12px;border-radius:8px;border:1px solid #ccc;width:260px">
        <span id="g-count" style="margin-left:12px;font-weight:600"></span>
      </div>
    </section>
    <section class="grid-area" style="max-width:1360px;margin:0 auto;padding:0 40px 60px">
      <div class="grid" id="g-grid"></div>
    </section>
  `;
  const grid = document.getElementById('g-grid');
  const count = document.getElementById('g-count');
  const search = document.getElementById('g-search');
  function render() {
    const q = search.value.trim().toLowerCase();
    const filtered = q ? list.filter(a => (a.name||'').toLowerCase().includes(q) || (a.id||'').toLowerCase().includes(q)) : list;
    grid.innerHTML = filtered.map(JD.cardHTML).join('');
    count.textContent = filtered.length + ' / ' + list.length;
  }
  search.addEventListener('input', render);
  render();
};
