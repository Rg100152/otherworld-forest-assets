JD.cardHTML = function(asset) {
  const url = asset.detailPage ? JD.u(asset.detailPage) : JD.u(`pages/asset.html?id=${asset.id}`);
  const name = JD.escapeHTML(asset.name);
  const sub = JD.escapeHTML(asset.realm || asset.category);
  return `
    <div class="card">
      <div class="card-preview">
        <img src="${JD.assetURL(asset)}" alt="${name}" loading="lazy" decoding="async"
             onerror="this.style.display='none';this.parentNode.insertAdjacentHTML('beforeend','<span style=font-size:10px;color:#6B5A4B>${JD.escapeHTML(asset.filename)}</span>')">
      </div>
      <div class="card-body">
        <div class="card-name">${name}</div>
        <div class="card-sub">${sub}</div>
        <div class="card-actions">
          <a class="card-btn" href="${JD.assetURL(asset)}" download>⬇ PNG</a>
          <a class="card-btn cream" href="${url}">ℹ</a>
        </div>
      </div>
    </div>
  `;
};
