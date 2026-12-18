window.JD = window.JD || {};
const __BASE = window.JD_BASE || '';
JD.CONFIG = {
  PER_PAGE: 24,
  BASE: __BASE,
  ASSET_ROOT: __BASE + 'assets/',
  CATALOG_URL: __BASE + 'assets.json',
  VERSION: '1.0.0',
};
JD.u = (p) => __BASE + String(p).replace(/^\/+/, '');
