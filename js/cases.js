/* MADSPACE case renderer — builds product-image case cards from MS_CASES into
   any [data-cases] container. Works on both light and space themes. */
(function () {
  'use strict';
  if (!window.MS_CASES) return;
  var D = window.MS_CASES;
  var lang = (document.documentElement.lang || 'zh-CN').toLowerCase();
  if (lang.indexOf('zh') === 0) lang = (lang.indexOf('tw') > -1 || lang.indexOf('hant') > -1) ? 'zh-tw' : 'zh-cn';
  else if (lang.indexOf('ja') === 0) lang = 'ja';
  else lang = 'en';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* Put the reader back at `y` after a collapse. Scroll anchoring re-adjusts the offset
     during the collapse reflow and would otherwise overwrite the restore, and html has
     scroll-behavior:smooth — both are suspended for the duration of the jump. */
  function restoreScroll(y) {
    var de = document.documentElement;
    var anchor = de.style.overflowAnchor, behav = de.style.scrollBehavior;
    de.style.overflowAnchor = 'none';
    de.style.scrollBehavior = 'auto';
    window.scrollTo(0, y);
    setTimeout(function () { de.style.overflowAnchor = anchor; de.style.scrollBehavior = behav; }, 0);
  }

  function card(item, corner) {
    var a = document.createElement('a');
    a.className = 'pcard' + (corner ? ' logo-' + corner : '');
    a.href = item.url || document.body.getAttribute('data-cases-href') || 'cases';
    if (item.url) {
      var caseLink = { 'zh-cn': '查看原项目', 'zh-tw': '查看原專案', en: 'Open original campaign', ja: '元のプロジェクトを見る' };
      a.target = '_blank';
      a.rel = 'noopener external';
      a.setAttribute('aria-label', [item.brand, item.name, item.amt, caseLink[lang] || caseLink.en].join(', '));
    }
    var flag = '';
    if (item.flag && D.F[item.flag]) {
      var isGold = D.GOLD && D.GOLD.indexOf(item.flag) > -1;
      flag = '<span class="pcard-flag' + (isGold ? ' pcard-flag-gold' : '') + '">' + esc(D.F[item.flag][lang] || D.F[item.flag]['en']) + '</span>';
    }
    var plats = (item.plats || []).map(function (p) {
      var slug = D.P[p];
      var label = (D.PL && D.PL[p]) || p;
      if (!slug) return '<span class="pcard-plat-text">' + esc(label) + '</span>';
      return '<img src="../assets/img/platform/icon-' + slug + '.png" alt="' + esc(label) + '" class="pcard-plat-ico">';
    }).join('');
    var logo = item.logo
      ? '<img class="pcard-logo pcard-logo-tr" src="../assets/img/partners/badge/' + item.logo + '.webp" alt="' + esc(item.brand) + '" loading="lazy">'
      : '';
    a.innerHTML =
      '<div class="pcard-img">' + flag + logo +
        '<img src="../assets/img/products/' + esc(item.slug) + '.webp" alt="' + esc(item.brand) + ' ' + esc(item.name) + ' ' + esc(item.amt) + '" loading="lazy">' +
      '</div>' +
      '<div class="pcard-body">' +
        '<div class="pcard-name">' + esc(item.name || item.brand) + '</div>' +
        '<div class="pcard-amt">' + esc(item.amt) + '</div>' +
        (plats ? '<div class="pcard-plats">' + plats + '</div>' : '') +
      '</div>';
    return a;
  }

  var caseLbl = { 'zh-cn': ['展开全部 %d 个', '收起'], 'zh-tw': ['展開全部 %d 個', '收起'],
    en: ['Show all %d', 'Show less'], ja: ['%d 件をすべて表示', '閉じる'] };
  document.querySelectorAll('[data-cases]').forEach(function (box) {
    var key = box.getAttribute('data-cases');
    var set = D.sets[key];
    if (!set) return;
    // cards shown before "show more" (mobile only): featured is a 2-up teaser, regions show 6
    var CASE_INIT = (key === 'featured') ? 4 : 6;
    var corner = 'tr';
    if (!box.querySelector('.pcard')) {
      var frag = document.createDocumentFragment();
      set.forEach(function (item, i) {
        var c = card(item, corner);
        if (i >= CASE_INIT) { c.classList.add('pcard-extra'); c.style.setProperty('--k', i - CASE_INIT); }
        frag.appendChild(c);
      });
      box.appendChild(frag);
    }
    if (set.length > CASE_INIT) {
      var lbl = caseLbl[lang] || caseLbl.en;
      var expandTxt = lbl[0].replace('%d', set.length);
      var wrap = document.createElement('div');
      wrap.className = 'case-more-wrap';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-textlink case-more-btn';
      btn.innerHTML = '<span class="cm-txt">' + esc(expandTxt) + '</span><span class="chev">▾</span>';
      var savedY = null;
      btn.addEventListener('click', function () {
        var open = box.classList.toggle('expanded');
        if (open) { savedY = window.scrollY; }
        btn.classList.toggle('open', open);
        btn.querySelector('.cm-txt').textContent = open ? lbl[1] : expandTxt;
        // collapsing: put the reader back where they were before expanding
        if (!open && savedY !== null) { restoreScroll(savedY); savedY = null; }
      });
      wrap.appendChild(btn);
      box.parentNode.insertBefore(wrap, box.nextSibling);
    }
  });

  /* ---------- Media wall (all outlets + animated expand/collapse) ---------- */
  function mediaCell(m) {
    var cell = document.createElement('div');
    cell.className = 'cell';
    cell.innerHTML = '<img src="../assets/img/media/' + m[0] + '.png" alt="' + esc(m[1]) + '" loading="lazy">';
    return cell;
  }
  document.querySelectorAll('[data-media-wall]').forEach(function (box) {
    if (!D.media) return;
    var initial = parseInt(box.getAttribute('data-media-wall'), 10) || 18;
    var frag = document.createDocumentFragment();
    D.media.slice(0, initial).forEach(function (m, i) {
      var c = mediaCell(m);
      if (i >= 6) c.style.setProperty('--k', i - 6); // mobile shows 2 rows; stagger the rest on reveal
      frag.appendChild(c);
    });
    box.appendChild(frag);
    var rest = D.media.slice(initial);
    if (!rest.length) return;
    // extra logos live in an animated container that transitions on both expand AND collapse
    var extra = document.createElement('div');
    extra.className = 'media-extra';
    rest.forEach(function (m, k) { var c = mediaCell(m); c.style.setProperty('--k', k); extra.appendChild(c); });
    box.parentNode.insertBefore(extra, box.nextSibling);
    var lbl = (D.moreLabel && D.moreLabel[lang]) || ['Show all', 'Show less'];
    var wrap = document.createElement('div');
    wrap.className = 'load-more-wrap';
    var btn = document.createElement('button');
    btn.className = 'btn-textlink'; btn.type = 'button';
    btn.innerHTML = '<span class="lm-txt">' + esc(lbl[0]) + '</span><span class="chev">▾</span>';
    var savedY = null;
    btn.addEventListener('click', function () {
      var open = extra.classList.toggle('open');
      if (open) { savedY = window.scrollY; }
      btn.classList.toggle('open', open);
      box.classList.toggle('expanded', open); // mobile: also reveal the wall rows hidden past row 2
      btn.querySelector('.lm-txt').textContent = open ? lbl[1] : lbl[0];
      // collapsing: put the reader back where they were before expanding
      if (!open && savedY !== null) { restoreScroll(savedY); savedY = null; }
    });
    wrap.appendChild(btn);
    extra.parentNode.insertBefore(wrap, extra.nextSibling);
  });
})();
