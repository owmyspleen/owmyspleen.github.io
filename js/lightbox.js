/* ==========================================================================
   Screenshot lightbox

   Click any screenshot to view it large without leaving the page.
   No dependencies, no build step, same as the rest of the site.

   Built on <dialog>, which gives us Escape-to-close, focus trapping and
   focus restore for free rather than hand-rolling them.

   If this script fails to load the page still works: the screenshots simply
   stay inline and nothing is clickable. Nothing here is load-bearing.
   ========================================================================== */

(() => {
  // The banner is screenshot 1, the gallery is the rest: one continuous set.
  const shots = [...document.querySelectorAll('.game-hero img, .gallery img')];
  if (!shots.length) return;

  let dialog, imgEl, countEl, index = 0;

  function build() {
    dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Screenshot viewer');
    dialog.innerHTML = `
      <button class="lightbox__close" type="button" aria-label="Close">&times;</button>
      <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Previous screenshot">&lsaquo;</button>
      <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Next screenshot">&rsaquo;</button>
      <figure class="lightbox__figure">
        <img class="lightbox__img" alt="">
        <figcaption class="lightbox__count" aria-live="polite"></figcaption>
      </figure>`;
    document.body.append(dialog);

    imgEl = dialog.querySelector('.lightbox__img');
    countEl = dialog.querySelector('.lightbox__count');

    dialog.querySelector('.lightbox__close').addEventListener('click', () => dialog.close());
    dialog.querySelector('.lightbox__nav--prev').addEventListener('click', () => show(index - 1));
    dialog.querySelector('.lightbox__nav--next').addEventListener('click', () => show(index + 1));

    // Click anywhere that isn't the image or a control to dismiss. Testing the
    // target rather than `e.target === dialog` because the figure fills the box.
    dialog.addEventListener('click', (e) => {
      if (!e.target.closest('.lightbox__img, .lightbox__nav, .lightbox__close')) dialog.close();
    });

    dialog.addEventListener('keydown', (e) => {
      // <dialog> closes itself on Escape, but that runs through the browser's
      // internal close-request path. Closing explicitly too costs nothing
      // (close() on a shut dialog is a no-op) and guarantees the behaviour.
      if (e.key === 'Escape') { dialog.close(); return; }

      if (shots.length < 2) return;
      if (e.key === 'ArrowLeft')  { e.preventDefault(); show(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    });

    // A single screenshot has nowhere to page to.
    if (shots.length < 2) {
      dialog.querySelectorAll('.lightbox__nav').forEach((b) => b.remove());
    }
  }

  function show(i) {
    index = (i + shots.length) % shots.length;   // wraps both ways
    const src = shots[index];
    imgEl.src = src.currentSrc || src.src;
    imgEl.alt = src.alt || '';
    countEl.textContent = `${index + 1} / ${shots.length}`;
  }

  shots.forEach((img, i) => {
    img.classList.add('is-zoomable');
    img.addEventListener('click', () => {
      if (!dialog) build();
      show(i);
      dialog.showModal();
    });
  });
})();
