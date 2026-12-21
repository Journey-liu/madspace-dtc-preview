/* MADSPACE site engine: nav, reveals, lang switcher, tabs, lightbox.
   No scroll listeners: IntersectionObserver only. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  /* ---------- Nav scrolled state (sentinel, no scroll listener) ---------- */
  var nav = document.querySelector('.nav');
  var canObserve = typeof window.IntersectionObserver === 'function';
  if (nav && canObserve) {
    var sentinel = document.createElement('div');
    sentinel.style.cssText = 'position:absolute;top:0;height:10px;width:1px;pointer-events:none;';
    document.body.prepend(sentinel);
    new IntersectionObserver(function (entries) {
      nav.classList.toggle('scrolled', !entries[0].isIntersecting);
    }).observe(sentinel);
  }

  /* ---------- Mobile menu ---------- */
  var burger = document.querySelector('.nav-burger');
  var links = document.querySelector('.nav-links');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('open'); burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Language switcher ---------- */
  var lang = document.querySelector('.lang');
  if (lang) {
    var btn = lang.querySelector('.lang-btn');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      lang.classList.toggle('open');
      btn.setAttribute('aria-expanded', lang.classList.contains('open') ? 'true' : 'false');
    });
    document.addEventListener('click', function () {
      lang.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
    });
    lang.querySelectorAll('.lang-menu a').forEach(function (a) {
      a.addEventListener('click', function () {
        try { localStorage.setItem('ms-lang', a.getAttribute('data-lang')); } catch (err) {}
      });
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (lang && lang.classList.contains('open')) {
      lang.classList.remove('open');
      lang.querySelector('.lang-btn').setAttribute('aria-expanded', 'false');
      lang.querySelector('.lang-btn').focus();
    } else if (burger && links && links.classList.contains('open')) {
      links.classList.remove('open'); burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false'); burger.focus();
    }
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal, .reveal-l, .reveal-r');
  if (revealEls.length && !reduceMotion && canObserve) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Hero video: responsive source + reduced-motion/save-data ---------- */
  var heroVideo = document.querySelector('.hero-media video[data-src-desktop]');
  if (heroVideo) {
    var saveData = navigator.connection && navigator.connection.saveData;
    if (reduceMotion || saveData) {
      heroVideo.removeAttribute('autoplay');
    } else {
      var mobile = window.matchMedia('(max-width: 640px)').matches;
      var src = mobile ? heroVideo.getAttribute('data-src-mobile') : heroVideo.getAttribute('data-src-desktop');
      if (src) {
        var loadHeroVideo = function () {
          if (heroVideo.src) return;
          heroVideo.src = src;
          heroVideo.play().catch(function () {});
        };
        window.addEventListener('load', function () {
          if (mobile) {
            window.addEventListener('pointerdown', loadHeroVideo, { once: true, passive: true });
            window.addEventListener('scroll', loadHeroVideo, { once: true, passive: true });
            window.setTimeout(loadHeroVideo, 15000);
          } else {
            window.setTimeout(loadHeroVideo, 800);
          }
        }, { once: true });
      }
    }
  }

  /* ---------- Tabs ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    var btns = root.querySelectorAll('.tab-btn');
    var panels = root.querySelectorAll('.tab-panel');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.remove('active'); });
        panels.forEach(function (p) { p.classList.remove('active'); });
        b.classList.add('active');
        var panel = root.querySelector('#' + b.getAttribute('data-tab'));
        if (panel) panel.classList.add('active');
      });
    });
  });

  /* ---------- Video lightbox ---------- */
  var lb = document.querySelector('.lightbox');
  if (lb) {
    var lbVideo = lb.querySelector('video');
    document.querySelectorAll('[data-video]').forEach(function (t) {
      t.addEventListener('click', function (e) {
        e.preventDefault();
        lbVideo.src = t.getAttribute('data-video');
        lb.classList.add('open');
        lbVideo.play().catch(function () {});
      });
    });
    function closeLb() { lb.classList.remove('open'); lbVideo.pause(); lbVideo.removeAttribute('src'); lbVideo.load(); }
    lb.querySelector('.lightbox-close').addEventListener('click', closeLb);
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });
  }

  /* ---------- First-party analytics ---------- */
  var caseHosts = [
    'greenfunding.jp', 'store.3dmakerpro.com', 'www.flyingv.cc', 'www.indiegogo.com',
    'www.kickstarter.com', 'www.makuake.com', 'www.wadiz.kr', 'www.zeczec.com'
  ];
  var caseDetail = /^\/(zh-cn|en)\/case-(rokid-glasses|monster-x|hoverair-x1|dnsys-x1|nasync)$/;

  function optedOut() {
    var nav = window.navigator;
    if (nav.globalPrivacyControl || [nav.doNotTrack, nav.msDoNotTrack, window.doNotTrack].some(function (v) {
      return /^(1|yes|true)$/i.test(v);
    })) return true;
    var storage = window.localStorage;
    return storage && (storage.getItem('umami.disabled') || storage.getItem('ms-analytics-disabled'));
  }

  function addAttribution(body) {
    // Omit arbitrary query parameters, link paths, credentials and numeric identifiers.
    if (document.referrer) {
      try {
        var source = new URL(document.referrer);
        var host = source.hostname;
        if (/^https?:$/.test(source.protocol) && host.length <= 253 &&
            /^(?:[a-z0-9-]{1,63}\.)+[a-z]{2,63}$/.test(host) &&
            !/(^|\.)(madspace-global\.com|madspace-japan\.net|local|internal)$/.test(host) &&
            !/\d{7}/.test(host.replace(/[-.]/g, ''))) body.referrer = host;
      } catch (err) { /* malformed referrer */ }
    }
    var query = new URLSearchParams(window.location.search);
    ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (key) {
      var value = query.get(key);
      if (value && /^[A-Za-z0-9_-]{1,64}$/.test(value) &&
          !/\d{7}|[a-f0-9]{24}/i.test(value.replace(/[-_]/g, ''))) {
        if (!body.utm) body.utm = {};
        body.utm[key] = value;
      }
    });
  }

  function track(event, target) {
    try {
      var loc = window.location;
      if (loc.protocol !== 'https:' || !/^(www\.)?madspace-global\.com$/.test(loc.host) ||
          (!/^\/(zh-cn|zh-tw|en|ja)\/(crowdfunding|pr|dtc|operation|cases|about|contact)?$/.test(loc.pathname) &&
           !caseDetail.test(loc.pathname)) ||
          loc.pathname === '/ja/contact' || optedOut()) return;
      var body = { path: loc.pathname };
      if (event) body.event = event;
      else addAttribution(body);
      if (event === 'case_click') body.target = target;
      fetch('/api/analytics', {
        method: 'POST', mode: 'same-origin', credentials: 'omit', referrerPolicy: 'no-referrer',
        redirect: 'error', keepalive: true, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      }).catch(function () {});
    } catch (err) { /* Storage or requests may be blocked. Never interrupt the page. */ }
  }

  track();
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || !e.target.closest) return;
    var link = e.target.closest('a[href]');
    if (!link) return;
    if (link.protocol === 'mailto:') track('email_click');
    else if (link.protocol === 'tel:') track('phone_click');
    else if (link.origin === window.location.origin && /^\/(zh-cn|zh-tw|en)\/contact$/.test(link.pathname) &&
             !/\/contact$/.test(window.location.pathname)) track('contact_click');
    else if (link.protocol === 'https:' &&
             (link.classList.contains('pcard') ||
              (caseDetail.test(window.location.pathname) && link.classList.contains('campaign-source'))) &&
             caseHosts.indexOf(link.hostname) !== -1) track('case_click', link.hostname);
  });

  /* ---------- Contact form ---------- */
  var form = document.querySelector('form.contact-form');
  if (form) {
    function onFirstInput(e) {
      if (!/^(name|company|email|phone|category|message)$/.test(e.target.name)) return;
      form.removeEventListener('input', onFirstInput);
      track('form_start');
    }
    form.addEventListener('input', onFirstInput);

    // A honeypot response also has HTTP 200. Only a saved inquiry has a receipt.
    async function countSavedInquiry(response) {
      try {
        var receipt = await response.json();
        if (receipt && receipt.ok === true && typeof receipt.submissionId === 'string' &&
            receipt.submissionId.trim()) track('generate_lead');
      } catch (err) { /* Do not change the visitor's submission feedback. */ }
    }

    var formStartedAt = Date.now();
    var honeypot = document.createElement('input');
    honeypot.type = 'text';
    honeypot.name = 'website';
    honeypot.tabIndex = -1;
    honeypot.autocomplete = 'off';
    honeypot.setAttribute('aria-hidden', 'true');
    honeypot.className = 'form-honeypot';
    form.appendChild(honeypot);

    var status = document.createElement('p');
    status.className = 'form-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    form.appendChild(status);

    var messages = {
      'zh-cn': { sending: '正在发送…', success: '已成功提交，我们会尽快与您联系。', error: '暂时无法提交，请稍后再试。' },
      'zh-tw': { sending: '正在送出…', success: '已成功送出，我們會盡快與您聯絡。', error: '暫時無法送出，請稍後再試。' },
      'ja': { sending: '送信中…', success: '送信が完了しました。担当者よりご連絡いたします。', error: '現在送信できません。しばらくしてから再度お試しください。' },
      'en': { sending: 'Sending…', success: 'Thank you. Your inquiry has been submitted.', error: 'We could not submit the form. Please try again shortly.' }
    };
    /* 命名避开顶部语言切换器的 var lang——var 无块级作用域，重名会把 DOM 引用覆盖成字符串（联系页下拉菜单曾因此报错） */
    var formLang = (document.documentElement.lang || 'en').toLowerCase();
    formLang = formLang.indexOf('zh') === 0 ? (formLang.indexOf('tw') > -1 || formLang.indexOf('hant') > -1 ? 'zh-tw' : 'zh-cn') : (formLang.indexOf('ja') === 0 ? 'ja' : 'en');
    var copy = messages[formLang];
    var feedbackMessage = function (details, fallback) {
      var feedback = window.MS_CONTACT_FEEDBACK;
      if (!feedback || typeof feedback.messageFor !== 'function') return fallback;
      try { return feedback.messageFor(formLang, details) || fallback; }
      catch (feedbackError) { return fallback; }
    };

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var required = form.querySelectorAll('[required]');
      var ok = true;
      required.forEach(function (input) {
        var field = input.closest('.field');
        var valid = input.value.trim() !== '' &&
          (input.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value));
        if (field) field.classList.toggle('invalid', !valid);
        if (!valid) ok = false;
      });
      var get = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; };
      var trapValue = get('website');
      if (!ok) {
        if (!trapValue) track('form_error');
        return;
      }

      var button = form.querySelector('button[type="submit"]');
      if (button) button.disabled = true;
      status.className = 'form-status sending';
      status.textContent = copy.sending;

      try {
        var response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: get('name'),
            company: get('company'),
            email: get('email'),
            phone: get('phone'),
            category: get('category'),
            message: get('message'),
            website: trapValue,
            startedAt: formStartedAt,
            language: document.documentElement.lang || formLang,
            pageUrl: window.location.href
          })
        });
        if (!response.ok) {
          var payload = {};
          try { payload = await response.json(); } catch (parseError) {}
          var detailedMessage = feedbackMessage({
            code: payload && payload.error,
            status: response.status
          }, copy.error);
          status.className = 'form-status error';
          status.textContent = detailedMessage;
          if (!trapValue) track('form_error');
          return;
        }
        form.reset();
        formStartedAt = Date.now();
        status.className = 'form-status success';
        status.textContent = copy.success;
        if (!trapValue) countSavedInquiry(response);
      } catch (err) {
        status.className = 'form-status error';
        status.textContent = feedbackMessage({ networkError: true }, copy.error);
        if (!trapValue) track('form_error');
      } finally {
        if (button) button.disabled = false;
      }
    });
  }

  /* ---------- Cases: persistent market region rail ---------- */
  var caseJump = document.querySelector('[data-case-jump]');
  if (caseJump) {
    var caseJumpLinks = Array.prototype.slice.call(caseJump.querySelectorAll('.case-jump-link'));
    var caseJumpSections = caseJumpLinks.map(function (link) {
      return document.getElementById(link.getAttribute('href').slice(1));
    }).filter(Boolean);
    var caseJumpFrame = 0;

    function setActiveCaseRegion(id) {
      caseJumpLinks.forEach(function (link) {
        var active = link.getAttribute('href') === '#' + id;
        if (active) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    function syncActiveCaseRegion() {
      caseJumpFrame = 0;
      if (!caseJumpSections.length) return;
      var probeY = Math.min(Math.max(window.innerHeight * .32, 120), 360);
      var activeSection = caseJumpSections[0];
      caseJumpSections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= probeY) activeSection = section;
      });
      setActiveCaseRegion(activeSection.id);
    }

    function requestCaseRegionSync() {
      if (!caseJumpFrame) caseJumpFrame = window.requestAnimationFrame(syncActiveCaseRegion);
    }

    caseJumpLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setActiveCaseRegion(link.getAttribute('href').slice(1));
      });
    });

    var hashRegion = window.location.hash ? window.location.hash.slice(1) : '';
    var knownHash = caseJumpLinks.some(function (link) { return link.getAttribute('href') === '#' + hashRegion; });
    setActiveCaseRegion(knownHash ? hashRegion : caseJumpLinks[0].getAttribute('href').slice(1));

    window.addEventListener('hashchange', function () {
      var region = window.location.hash ? window.location.hash.slice(1) : '';
      var knownRegion = caseJumpLinks.some(function (link) { return link.getAttribute('href') === '#' + region; });
      if (knownRegion) setActiveCaseRegion(region);
    });
    window.addEventListener('scroll', requestCaseRegionSync, { passive: true });
    window.addEventListener('resize', requestCaseRegionSync);

    if (canObserve) {
      var caseRegionObserver = new IntersectionObserver(requestCaseRegionSync, {
        rootMargin: '-20% 0px -60% 0px', threshold: [0, .01]
      });
      caseJumpSections.forEach(function (section) { caseRegionObserver.observe(section); });
    }
  }

  /* ---------- Case slider arrows ---------- */
  document.querySelectorAll('[data-slider]').forEach(function (root) {
    var track = root.querySelector('.case-slider, .quote-slider');
    if (!track) return;
    root.querySelectorAll('.slider-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var dir = b.getAttribute('data-dir') === 'prev' ? -1 : 1;
        track.scrollBy({ left: dir * (track.clientWidth - 80), behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    });
  });

  /* ---------- Marquee: duplicate track content for seamless loop ---------- */
  document.querySelectorAll('.marquee-track[data-clone]').forEach(function (track) {
    track.innerHTML += track.innerHTML;
  });

  /* ---------- Partner wall: collapse to first 6 on mobile (button is CSS-hidden on desktop) ---------- */
  document.querySelectorAll('.partner-wall').forEach(function (wall) {
    var cells = wall.querySelectorAll('.cell');
    if (cells.length <= 6) return;
    for (var i = 6; i < cells.length; i++) cells[i].style.setProperty('--k', i - 6); // stagger the reveal
    var lg = (document.documentElement.lang || 'zh-CN').toLowerCase();
    if (lg.indexOf('zh') === 0) lg = (lg.indexOf('tw') > -1 || lg.indexOf('hant') > -1) ? 'zh-tw' : 'zh-cn';
    else if (lg.indexOf('ja') === 0) lg = 'ja'; else lg = 'en';
    var L = { 'zh-cn': ['展开更多', '收起'], 'zh-tw': ['展開更多', '收起'],
      en: ['Show more', 'Show less'], ja: ['もっと見る', '閉じる'] };
    var lbl = L[lg] || L.en;
    var wrap = document.createElement('div');
    wrap.className = 'case-more-wrap';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-textlink';
    btn.innerHTML = '<span class="pm-txt">' + lbl[0] + '</span><span class="chev">▾</span>';
    var savedY = null;
    btn.addEventListener('click', function () {
      var open = wall.classList.toggle('expanded');
      if (open) { savedY = window.scrollY; }
      btn.classList.toggle('open', open);
      btn.querySelector('.pm-txt').textContent = open ? lbl[1] : lbl[0];
      // collapsing: put the reader back where they were before expanding
      if (!open && savedY !== null) { restoreScroll(savedY); savedY = null; }
    });
    wrap.appendChild(btn);
    wall.parentNode.insertBefore(wrap, wall.nextSibling);
    wall.classList.add('can-collapse');
  });

  /* Minimal nav dropdown toggle (click + outside click + Escape) */
  document.querySelectorAll('[data-nav-dropdown]').forEach(function (item) {
    if (item.dataset.ddInit) return;
    item.dataset.ddInit = '1';
    var trigger = item.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!item.contains(e.target)) {
        item.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && item.classList.contains('open')) {
        item.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.focus();
      }
    });
  });

})();
