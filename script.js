const root = document.documentElement;
const themeButton = document.querySelector('#theme-switch');
const themeMeta = document.querySelector('meta[name="theme-color"]');

function updateTheme(theme) {
  const isLight = theme === 'light';
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(isLight));
  themeButton.setAttribute('aria-label', isLight ? 'Activer le thème sombre' : 'Activer le thème clair');
  themeButton.querySelector('.theme-label').textContent = isLight ? 'Sombre' : 'Clair';
  themeMeta.content = isLight ? '#ffffff' : '#101725';
}

updateTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateTheme(theme);
  try {
    localStorage.setItem('warera-theme', theme);
  } catch {
    // Theme still works for the current page.
  }
});

const costs = document.querySelector('#couts');
document.querySelector('.header-link').addEventListener('click', () => {
  costs.open = true;
});
if (location.hash === '#couts') costs.open = true;
window.addEventListener('hashchange', () => {
  if (location.hash === '#couts') costs.open = true;
});

const dialog = document.querySelector('#image-dialog');
const dialogImage = document.querySelector('#dialog-image');
const imageCaption = document.querySelector('#image-caption');
let lastScreenshot = null;

if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('.shot-link').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = link.querySelector('img');
      lastScreenshot = link;
      dialogImage.src = link.href;
      dialogImage.alt = image.alt;
      imageCaption.textContent = image.alt;
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) {
        dialog.close();
      }
    }
  });
  dialog.addEventListener('close', () => {
    if (lastScreenshot) lastScreenshot.focus({ preventScroll: true });
  });
}
