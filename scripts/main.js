window.addEventListener('DOMContentLoaded', () => {
  const mm = document.getElementById('main-mount');
  if (mm) mm.innerHTML = '<div class="loading-wrap"><img src="' + (window.JD_BASE||'') + 'logo.png" class="loading-logo" alt="Loading"><div class="loading-text">Loading…</div></div>';
  JD.startPage();
});
