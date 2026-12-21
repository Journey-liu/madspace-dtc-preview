/* Interactions are loaded only by the reviewed Japanese pages. */
(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 640px)');
  let dialog;
  function showDetail(content, label) {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'ja-dialog';
      const close = document.createElement('button');
      close.className = 'ja-dialog-close';
      close.type = 'button';
      close.textContent = '閉じる ×';
      close.addEventListener('click', () => dialog.close());
      const body = document.createElement('div');
      body.className = 'ja-dialog-body';
      dialog.append(close, body);
      dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
      document.body.append(dialog);
    }
    dialog.setAttribute('aria-label', label);
    dialog.querySelector('.ja-dialog-body').replaceChildren(content);
    dialog.showModal();
  }

  document.querySelectorAll('.ja-press-grid figure').forEach(figure => {
    const image = figure.querySelector('img');
    const caption = figure.querySelector('figcaption').textContent;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ja-zoom-btn';
    button.textContent = '拡大して読む';
    button.setAttribute('aria-label', caption + 'を拡大して読む');
    function open() {
      const large = image.cloneNode();
      large.removeAttribute('loading');
      showDetail(large, caption);
    }
    button.addEventListener('click', open);
    image.addEventListener('click', open);
    figure.append(button);
  });

  document.querySelectorAll('[data-ja-quotes] .quote').forEach(quote => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ja-quote-more';
    button.textContent = '詳しく見る';
    button.addEventListener('click', () => {
      const full = quote.cloneNode(true);
      full.querySelectorAll('.ja-quote-more,.ja-quote-preview').forEach(e => e.remove());
      full.classList.remove('reveal');
      showDetail(full, 'お客様の評価');
    });
    const preview = document.createElement('div');
    preview.className = 'ja-quote-preview';
    preview.setAttribute('aria-hidden', 'true');
    preview.append(quote.querySelector('p').cloneNode(true));
    quote.append(button, preview);
  });

  document.querySelectorAll('[data-ja-carousel]').forEach(track => {
    const controls = document.createElement('div');
    controls.className = 'ja-carousel-controls';
    const hint = document.createElement('span');
    hint.textContent = '横にスワイプして見る';
    controls.append(hint);
    let pausedUntil = 0;
    let pointerInside = false;
    function move(direction, automatic = false) {
      const card = track.firstElementChild;
      const step = card.getBoundingClientRect().width + 14;
      const max = track.scrollWidth - track.clientWidth;
      const atEnd = track.scrollLeft >= max - 4;
      const target = direction > 0 && atEnd ? 0 : direction < 0 && track.scrollLeft <= 4 ? max : track.scrollLeft + step * direction;
      track.scrollTo({ left: target, behavior: reduced.matches ? 'instant' : 'smooth' });
      if (!automatic) pausedUntil = Date.now() + 10000;
    }
    for (const [direction, text, label] of [[-1,'←','前へ'],[1,'→','次へ']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text;
      button.setAttribute('aria-label', label);
      button.addEventListener('click', () => move(direction));
      controls.append(button);
    }
    track.after(controls);
    track.addEventListener('pointerenter', () => { pointerInside = true; });
    track.addEventListener('pointerleave', () => { pointerInside = false; });
    track.addEventListener('pointerdown', () => { pausedUntil = Date.now() + 10000; });
    track.addEventListener('focusin', () => { pausedUntil = Date.now() + 10000; });
    window.setInterval(() => {
      const rect = track.getBoundingClientRect();
      if (!mobile.matches || reduced.matches || document.hidden || pointerInside || Date.now() < pausedUntil || rect.bottom < 0 || rect.top > innerHeight || track.contains(document.activeElement)) return;
      move(1, true);
    }, 5500);
  });

  document.querySelectorAll('.ja-phase').forEach(phase => {
    phase.addEventListener('toggle', () => {
      if (!phase.open) return;
      phase.parentElement.querySelectorAll('.ja-phase').forEach(other => { if (other !== phase) other.open = false; });
      requestAnimationFrame(() => {
        const top = phase.getBoundingClientRect().top;
        const nav = document.querySelector('header');
        const inset = (nav ? nav.getBoundingClientRect().height : 80) + 18;
        if (top < inset) window.scrollBy({ top: top - inset, behavior: 'instant' });
      });
    });
  });
})();
