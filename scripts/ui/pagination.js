JD.renderPagination = function(container, totalPages, currentPage, onPage) {
  if (totalPages <= 1) { container.innerHTML = ''; return; }
  const pages = new Set([1, totalPages, currentPage-1, currentPage, currentPage+1]);
  const sorted = [...pages].filter(p => p >= 1 && p <= totalPages).sort((a,b) => a-b);
  const html = [];
  html.push(`<button class="page-btn" data-page="${currentPage-1}" ${currentPage===1?'disabled':''}>◀</button>`);
  let prev = 0;
  sorted.forEach(p => {
    if (p - prev > 1) html.push(`<span class="page-dots">…</span>`);
    html.push(`<button class="page-btn ${p===currentPage?'active':''}" data-page="${p}">${p}</button>`);
    prev = p;
  });
  html.push(`<button class="page-btn" data-page="${currentPage+1}" ${currentPage===totalPages?'disabled':''}>▶</button>`);
  container.innerHTML = html.join('');
  container.querySelectorAll('.page-btn[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = parseInt(btn.dataset.page);
      if (p >= 1 && p <= totalPages) onPage(p);
    });
  });
};
