// Progressive enhancement: the academic content remains readable without JS.
const figureDialog = document.querySelector('#figure-dialog');
const expandedFigure = document.querySelector('#expanded-figure');
const figureCaption = document.querySelector('#figure-caption');
let lastFigureButton = null;
let previousOverflow = '';
if (figureDialog && typeof figureDialog.showModal === 'function') {
  document.querySelectorAll('[data-figure]').forEach((button) => {
    button.addEventListener('click', () => {
      lastFigureButton = button;
      expandedFigure.src = button.dataset.figure;
      expandedFigure.alt = button.querySelector('img').alt;
      figureCaption.textContent = button.dataset.caption;
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      figureDialog.showModal();
    });
  });
  figureDialog.querySelector('.close-dialog').addEventListener('click', () => figureDialog.close());
  figureDialog.addEventListener('click', (event) => {
    if (event.target !== figureDialog) return;
    const bounds = figureDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) figureDialog.close();
  });
  figureDialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    lastFigureButton?.focus();
  });
} else {
  document.querySelectorAll('[data-figure]').forEach((button) => {
    button.addEventListener('click', () => { window.location.href = button.dataset.figure; });
  });
}
