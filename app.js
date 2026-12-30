(function () {
  'use strict';

  var CFG = window.NY2027_CONFIG;
  var STORAGE_KEY = CFG.storageKey;
  var DEFAULT_CONFIG = CFG.defaults;
  var REDUCED_MOTION =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadConfig() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        var merged = Object.assign(clone(DEFAULT_CONFIG), parsed);
        if (!Array.isArray(merged.openedEnvelopes)) merged.openedEnvelopes = [];
        if (!Array.isArray(merged.bucketList)) merged.bucketList = clone(DEFAULT_CONFIG.bucketList);
        return merged;
      }
    } catch (e) {
      // Ignore storage access errors and fall back to defaults.
    }
    return clone(DEFAULT_CONFIG);
  }

  function saveConfig(cfg) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
      return true;
    } catch (e) {
      showToast('Could not save to browser storage (image may be too large).');
      return false;
    }
  }

  var state = loadConfig();
  var activeBucketFilter = 'all';
  var toastTimer = null;

  /* =========================================================
     1. HELPERS
     ========================================================= */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function icon(name, className, filled) {
    var span = el('span', 'material-symbols-outlined ' + (className || ''), name);
    span.setAttribute('aria-hidden', 'true');
    if (filled) {
      span.style.fontVariationSettings = "'FILL' 1";
    }
    return span;
  }

  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-shown');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-shown');
    }, 2800);
  }

  function wireBackdropClose(dialog) {
    if (!dialog) return;
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) {
        dialog.close();
      }
    });
  }

  /* =========================================================
     2. THEME PRESETS
     ========================================================= */
  function applyThemePreset(preset) {
    var normalized =
      preset === 'rosewood' || preset === 'starlight' ? preset : 'velvet';
    document.documentElement.setAttribute('data-theme', normalized);
    document.querySelectorAll('[data-theme-preset]').forEach(function (btn) {
      var isActive = btn.getAttribute('data-theme-preset') === normalized;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  /* =========================================================
     3. FLOATING SONG MINI-PLAYER (TUM HI HO — ARIJIT SINGH)
     ========================================================= */
  var playerEl = document.getElementById('arijit-player');
  var playerFrameWrap = document.getElementById('player-frame-wrap');
  var playerToggleBtn = document.getElementById('music-toggle-btn');
  var spotifyLinkEl = document.getElementById('song-spotify-link');
  var youtubeLinkEl = document.getElementById('song-youtube-link');
  var playerMounted = false;

  function renderSongMeta() {
    var song = state.song || DEFAULT_CONFIG.song;
    document.getElementById('song-title').textContent = song.title;
    document.getElementById('song-artist').textContent = song.artist;
    if (spotifyLinkEl) spotifyLinkEl.href = song.spotifyUrl;
    if (youtubeLinkEl) youtubeLinkEl.href = song.youtubeWatchUrl;
  }

  function mountSpotifyEmbed() {
    if (playerMounted) return;
    playerMounted = true;
    var song = state.song || DEFAULT_CONFIG.song;
    playerFrameWrap.textContent = '';

    var iframe = document.createElement('iframe');
    iframe.style.border = '0';
    iframe.style.width = '100%';
    iframe.style.height = '152px';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.title = song.title + ' — ' + song.artist;
    iframe.src = song.spotifyEmbedUrl;
    iframe.setAttribute(
      'allow',
      'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
    );
    iframe.allowFullscreen = true;
    playerFrameWrap.appendChild(iframe);
  }

  function openPlayer() {
    playerEl.hidden = false;
    playerToggleBtn.setAttribute('aria-expanded', 'true');
    renderSongMeta();
    mountSpotifyEmbed();
  }

  function closePlayer() {
    playerEl.hidden = true;
    playerToggleBtn.setAttribute('aria-expanded', 'false');
  }

  function togglePlayer() {
    if (playerEl.hidden) openPlayer();
    else closePlayer();
  }

  /* =========================================================
     4. PARTICLE BURSTS & FLOATING ROSE PETALS
     ========================================================= */
  function spawnHeartBurst(x, y, count) {
    if (REDUCED_MOTION) return;
    var symbols = ['❤️', '✨', '🌸', '💛'];
    for (var i = 0; i < count; i++) {
      var node = el('span', 'burst-particle text-title-lg', symbols[i % symbols.length]);
      var angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      var dist = 70 + Math.random() * 90;
      node.style.left = x + 'px';
      node.style.top = y + 'px';
      node.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
      node.style.setProperty('--ty', Math.sin(angle) * dist - 50 + 'px');
      document.body.appendChild(node);
      setTimeout(
        function (particle) {
          if (particle && particle.parentNode) {
            particle.parentNode.removeChild(particle);
          }
        },
        1250,
        node
      );
    }
  }

  function initPetals() {
    var layer = document.getElementById('petals-layer');
    layer.textContent = '';
    if (REDUCED_MOTION) return;
    for (var i = 0; i < 14; i++) {
      var petal = el(
        'div',
        'petal-particle rounded-full bg-soft-rose/35 border border-blush-pink/30'
      );
      var size = 8 + (i % 4) * 3;
      petal.style.width = size + 'px';
      petal.style.height = size * 1.35 + 'px';
      petal.style.left = i * 7.2 + (i % 3) * 2 + '%';
      petal.style.animationDuration = 11 + (i % 5) * 2.5 + 's';
      petal.style.animationDelay = i * 0.9 + 's';
      layer.appendChild(petal);
    }
  }

  /* =========================================================
     5. CANVAS FIREWORKS (HERO + FINALE)
     ========================================================= */
  var fwCanvas = document.getElementById('fireworks-canvas');
  var fwCtx = fwCanvas.getContext('2d');
  var sparks = [];

  function resizeFwCanvas() {
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeFwCanvas);
  resizeFwCanvas();

  function launchFirework(customX, customY) {
    var cx =
      typeof customX === 'number'
        ? customX
        : fwCanvas.width * (0.18 + Math.random() * 0.64);
    var cy =
      typeof customY === 'number'
        ? customY
        : fwCanvas.height * (0.15 + Math.random() * 0.35);
    var palette = ['#E8C88A', '#F8C8DC', '#EFA6B8', '#FFF5F0'];
    var color = palette[Math.floor(Math.random() * palette.length)];
    for (var i = 0; i < 32; i++) {
      var angle = (Math.PI * 2 * i) / 32;
      var speed = 1.4 + Math.random() * 3.2;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: color,
        radius: 1.5 + Math.random() * 1.5,
      });
    }
  }

  function animateFireworks() {
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    for (var i = sparks.length - 1; i >= 0; i--) {
      var s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.035;
      s.alpha -= 0.014;
      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      fwCtx.globalAlpha = s.alpha;
      fwCtx.fillStyle = s.color;
      fwCtx.beginPath();
      fwCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      fwCtx.fill();
    }
    fwCtx.globalAlpha = 1;
    requestAnimationFrame(animateFireworks);
  }
  if (!REDUCED_MOTION) {
    animateFireworks();
    setInterval(function () {
      if (Math.random() < 0.75) launchFirework();
    }, 2400);
  }

  /* =========================================================
     6. LIVE COUNTDOWN TO NEW YEAR 2027
     ========================================================= */
  function updateCountdown() {
    var target = new Date('2027-01-01T00:00:00').getTime();
    var now = Date.now();
    var diff = target - now;
    if (diff <= 0) {
      document.getElementById('countdown-label').textContent =
        '✨ Happy New Year 2027 Has Arrived ✨';
      document.getElementById('cd-days').textContent = '00';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-mins').textContent = '00';
      document.getElementById('cd-secs').textContent = '00';
      return;
    }
    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    var mins = Math.floor((diff / (1000 * 60)) % 60);
    var secs = Math.floor((diff / 1000) % 60);
    document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* =========================================================
     7. RENDER DYNAMIC SECTIONS FROM STATE (SAFE DOM)
     ========================================================= */
  function renderPromiseState() {
    var label = document.getElementById('keep-promise-label');
    var confirmation = document.getElementById('promise-confirmation');
    if (state.promiseKept) {
      label.textContent = 'Promise Kept ❤️';
      confirmation.hidden = false;
    } else {
      label.textContent = 'Keep This Promise ❤️';
      confirmation.hidden = true;
    }
  }

  function renderAll() {
    applyThemePreset(state.themePreset);

    // Personalized text bindings (recipient stays anonymous)
    var sender = state.senderName || DEFAULT_CONFIG.senderName;
    document.title = 'Happy New Year 2027 — From ' + sender;
    document.getElementById('opening-byline').textContent =
      'A Keepsake From ' + sender;
    document.getElementById('opening-envelope-note').textContent =
      'For My Favourite Person';
    document.getElementById('hero-heading').textContent =
      'Happy New Year, My Favourite Person ❤️';
    document.getElementById('hero-subtitle').textContent = state.heroSubtitle;
    document.getElementById('letter-salutation').textContent =
      state.letterSalutation;
    document.getElementById('letter-signature').textContent =
      state.letterSignature;
    document.getElementById('promise-text').textContent = state.promiseText;
    document.getElementById('finale-signoff').textContent =
      state.letterSignature;
    renderSongMeta();
    renderPromiseState();

    // Letter lines
    var letterContainer = document.getElementById('letter-lines-container');
    letterContainer.textContent = '';
    var revealBtn = document.getElementById('reveal-letter-btn');
    if (revealBtn) {
      revealBtn.disabled = false;
      revealBtn.classList.remove('opacity-60', 'cursor-default');
      var revealLabel = revealBtn.querySelector('span');
      if (revealLabel) revealLabel.textContent = 'Reveal Complete Letter';
    }
    state.letterLines.forEach(function (line, idx) {
      var p = el('p', 'letter-line text-pretty', line);
      p.style.transitionDelay = idx * 220 + 'ms';
      letterContainer.appendChild(p);
    });

    // Bucket List (Chapter Two)
    renderBucketList();

    // Reasons Flip Cards
    var reasonsGrid = document.getElementById('reasons-grid');
    reasonsGrid.textContent = '';
    state.reasons.forEach(function (item, idx) {
      var card = el(
        'div',
        'flip-card flip-perspective cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-xl'
      );
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-pressed', 'false');

      var inner = el('div', 'flip-inner');

      var front = el(
        'div',
        'flip-face flip-front rounded-xl bg-surface-elevated/75 backdrop-blur-md border border-soft-rose/30 p-gutter-lg flex flex-col items-center justify-center text-center gap-gutter-sm shadow-xl hover:border-champagne-gold transition-colors duration-state-change'
      );
      front.appendChild(icon('favorite', 'text-headline-lg text-champagne-gold', true));
      var fTitle = el('h3', 'font-headline text-headline-md text-blush-pink text-balance', item.title);
      fTitle.setAttribute('data-design-text-token', 'headline-md');
      var fHint = el('span', 'font-label text-label-sm text-neutral-70', 'Tap to reveal');
      fHint.setAttribute('data-design-text-token', 'label-sm');
      front.appendChild(fTitle);
      front.appendChild(fHint);

      var back = el(
        'div',
        'flip-face flip-back rounded-xl parchment-texture text-on-paper border border-champagne-gold p-gutter-lg flex flex-col items-center justify-center text-center gap-gutter-sm shadow-xl'
      );
      var bMsg = el('p', 'font-script text-script-md text-on-paper text-pretty', item.message);
      bMsg.setAttribute('data-design-text-token', 'script-md');
      var bNum = el('span', 'font-label text-label-sm text-primary', 'Reason #' + (idx + 1));
      bNum.setAttribute('data-design-text-token', 'label-sm');
      back.appendChild(bMsg);
      back.appendChild(bNum);

      inner.appendChild(front);
      inner.appendChild(back);
      card.appendChild(inner);

      function toggleFlip() {
        var flipped = card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', String(flipped));
      }
      card.addEventListener('click', toggleFlip);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFlip();
        }
      });
      reasonsGrid.appendChild(card);
    });

    // Wishes Cards
    var wishesGrid = document.getElementById('wishes-grid');
    wishesGrid.textContent = '';
    state.wishes.forEach(function (wish) {
      var card = el(
        'article',
        'rounded-xl bg-surface-container/80 backdrop-blur-md border border-champagne-gold/25 p-gutter-lg shadow-xl flex flex-col gap-gutter-md hover:border-champagne-gold/60 transition-colors duration-state-change'
      );
      card.setAttribute('data-component-id', 'card-elevated');
      card.setAttribute('data-component-type', 'card');
      card.setAttribute('data-component-variant', 'elevated');

      var header = el('header', 'flex items-center gap-gutter-sm');
      header.appendChild(icon(wish.icon, 'text-headline-md text-champagne-gold', true));
      var wTitle = el('h3', 'font-headline text-headline-md text-champagne-gold', wish.title);
      wTitle.setAttribute('data-design-text-token', 'headline-md');
      header.appendChild(wTitle);

      var wText = el('p', 'font-body text-body-md text-on-surface-container', wish.text);
      wText.setAttribute('data-design-text-token', 'body-md');

      card.appendChild(header);
      card.appendChild(wText);
      wishesGrid.appendChild(card);
    });

    // Open When Envelopes
    var envGrid = document.getElementById('envelopes-grid');
    envGrid.textContent = '';
    state.envelopes.forEach(function (env) {
      var isOpened = state.openedEnvelopes.indexOf(env.id) !== -1;
      var btn = el(
        'button',
        'text-left rounded-xl bg-deep-burgundy/80 backdrop-blur-md border border-champagne-gold/30 p-gutter-lg shadow-xl flex flex-col justify-between gap-gutter-md hover:border-champagne-gold hover:-translate-y-1 transition-transform transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold'
      );
      btn.type = 'button';
      btn.setAttribute('data-component-id', 'card-interactive-2');
      btn.setAttribute('data-component-type', 'card');
      btn.setAttribute('data-component-variant', 'interactive');

      var top = el('div', 'flex items-center justify-between gap-gutter-sm');
      top.appendChild(icon(isOpened ? 'drafts' : 'mail', 'text-headline-md text-blush-pink', true));
      var badge = el(
        'span',
        'font-label text-label-sm text-champagne-gold uppercase tracking-wider',
        isOpened ? 'Opened' : 'Sealed Note'
      );
      badge.setAttribute('data-design-text-token', 'label-sm');
      top.appendChild(badge);

      var label = el('h3', 'font-headline text-headline-md text-warm-ivory', env.label);
      label.setAttribute('data-design-text-token', 'headline-md');

      var cta = el('span', 'font-label text-label-sm text-soft-rose inline-flex items-center gap-gutter-xs');
      cta.setAttribute('data-design-text-token', 'label-sm');
      cta.appendChild(document.createTextNode(isOpened ? 'Read Again ' : 'Unseal & Read '));
      cta.appendChild(icon('arrow_forward', 'text-label-lg', false));

      btn.appendChild(top);
      btn.appendChild(label);
      btn.appendChild(cta);

      btn.addEventListener('click', function () {
        document.getElementById('envelope-modal-title').textContent = env.label;
        document.getElementById('envelope-modal-body').textContent = env.message;
        document.getElementById('envelope-dialog').showModal();
        if (state.openedEnvelopes.indexOf(env.id) === -1) {
          state.openedEnvelopes.push(env.id);
          saveConfig(state);
          badge.textContent = 'Opened';
          top.firstChild.textContent = 'drafts';
          cta.firstChild.textContent = 'Read Again ';
        }
      });
      envGrid.appendChild(btn);
    });

    observeLetterLines();
  }

  /* =========================================================
     8. BUCKET LIST RENDERER
     ========================================================= */
  function updateBucketProgress() {
    var total = state.bucketList.length;
    var done = state.bucketList.filter(function (item) {
      return Boolean(item.checked);
    }).length;
    var pct = total > 0 ? Math.round((done / total) * 100) : 0;
    document.getElementById('bucket-progress-text').textContent =
      done + ' of ' + total + ' dream' + (total === 1 ? '' : 's') + ' chosen';
    document.getElementById('bucket-progress-fill').style.width = pct + '%';
    var barWrap = document.getElementById('bucket-progress-bar-wrap');
    barWrap.setAttribute('aria-valuemax', String(total));
    barWrap.setAttribute('aria-valuenow', String(done));
  }

  function renderBucketList() {
    document.querySelectorAll('.bucket-filter-btn').forEach(function (btn) {
      var isActive = btn.getAttribute('data-bucket-filter') === activeBucketFilter;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    var grid = document.getElementById('bucket-list-grid');
    grid.textContent = '';

    var visibleItems = state.bucketList.filter(function (item) {
      return activeBucketFilter === 'all' || item.category === activeBucketFilter;
    });

    if (visibleItems.length === 0) {
      var empty = el(
        'p',
        'col-span-full text-center font-body text-body-md text-neutral-70 py-gutter-lg',
        'No dreams in this category yet—add one below!'
      );
      grid.appendChild(empty);
      updateBucketProgress();
      return;
    }

    visibleItems.forEach(function (item) {
      var card = el(
        'div',
        'bucket-item rounded-xl backdrop-blur-md border p-gutter-lg shadow-xl flex items-start gap-gutter-md transition-colors duration-state-change' +
          (item.checked ? ' is-checked' : '')
      );

      var toggleBtn = el(
        'button',
        'flex-1 text-left flex items-start gap-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-lg'
      );
      toggleBtn.type = 'button';
      toggleBtn.setAttribute('aria-pressed', String(Boolean(item.checked)));

      var checkWrap = el(
        'span',
        'w-9 h-9 rounded-full shrink-0 border flex items-center justify-center transition-colors duration-state-change mt-0.5 ' +
          (item.checked
            ? 'bg-secondary text-on-secondary border-champagne-gold'
            : 'bg-surface-elevated/70 text-champagne-gold border-champagne-gold/35')
      );
      checkWrap.appendChild(
        icon(item.checked ? 'check' : item.icon || 'favorite', 'text-title-md', item.checked)
      );

      var textWrap = el('div', 'flex-1 min-w-0 flex flex-col gap-gutter-xs');
      var topRow = el('div', 'flex flex-wrap items-center gap-gutter-sm');
      var title = el(
        'h3',
        'bucket-title font-headline text-headline-md text-warm-ivory leading-snug',
        item.title
      );
      var tag = el(
        'span',
        'font-label text-label-sm uppercase tracking-wider text-soft-rose',
        item.category
      );
      topRow.appendChild(title);
      topRow.appendChild(tag);

      textWrap.appendChild(topRow);
      if (item.note) {
        var note = el('p', 'font-body text-body-md text-neutral-70 text-pretty', item.note);
        textWrap.appendChild(note);
      }

      toggleBtn.appendChild(checkWrap);
      toggleBtn.appendChild(textWrap);

      toggleBtn.addEventListener('click', function (e) {
        item.checked = !item.checked;
        saveConfig(state);
        if (item.checked) {
          var rect = e.currentTarget.getBoundingClientRect();
          spawnHeartBurst(rect.left + 20, rect.top + 20, 8);
          var allDone =
            state.bucketList.length > 0 &&
            state.bucketList.every(function (x) { return x.checked; });
          if (allDone) {
            showToast('Every 2027 dream chosen—let’s make them real ✨');
          }
        }
        renderBucketList();
      });

      card.appendChild(toggleBtn);

      if (item.custom) {
        var removeBtn = el(
          'button',
          'shrink-0 w-8 h-8 rounded-full inline-flex items-center justify-center text-neutral-70 hover:text-blush-pink hover:bg-surface-elevated transition-colors',
          ''
        );
        removeBtn.type = 'button';
        removeBtn.setAttribute('aria-label', 'Remove ' + item.title);
        removeBtn.appendChild(icon('close', 'text-title-md', false));
        removeBtn.addEventListener('click', function () {
          state.bucketList = state.bucketList.filter(function (x) {
            return x.id !== item.id;
          });
          saveConfig(state);
          renderBucketList();
          showToast('Idea removed');
        });
        card.appendChild(removeBtn);
      }

      grid.appendChild(card);
    });

    updateBucketProgress();
  }

  /* =========================================================
     9. INTERSECTION OBSERVER FOR LETTER LINE REVEAL
     ========================================================= */
  var letterObserver = null;

  function markLetterRevealed() {
    var revealBtn = document.getElementById('reveal-letter-btn');
    if (!revealBtn) return;
    revealBtn.disabled = true;
    revealBtn.classList.add('opacity-60', 'cursor-default');
    var revealLabel = revealBtn.querySelector('span');
    if (revealLabel) revealLabel.textContent = 'All Words Revealed ✨';
  }

  function observeLetterLines() {
    if (letterObserver) {
      letterObserver.disconnect();
      letterObserver = null;
    }
    var lines = document.querySelectorAll('.letter-line');
    if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
      lines.forEach(function (l) {
        l.classList.add('is-visible');
      });
      markLetterRevealed();
      return;
    }
    var revealedCount = 0;
    letterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            letterObserver.unobserve(entry.target);
            revealedCount++;
            if (revealedCount >= lines.length) {
              markLetterRevealed();
            }
          }
        });
      },
      { threshold: 0.15 }
    );
    lines.forEach(function (l) {
      letterObserver.observe(l);
    });
  }

  /* =========================================================
     10. MODALS
     ========================================================= */
  var envelopeDialog = document.getElementById('envelope-dialog');
  var customizerDialog = document.getElementById('customizer-dialog');
  var resetAlertDialog = document.getElementById('reset-alert-dialog');

  document.getElementById('close-envelope-btn').addEventListener('click', function () {
    envelopeDialog.close();
  });
  document.getElementById('keep-envelope-btn').addEventListener('click', function () {
    envelopeDialog.close();
  });

  [envelopeDialog, customizerDialog, resetAlertDialog].forEach(wireBackdropClose);

  /* =========================================================
     10. INTERACTIVE EVENT HANDLERS
     ========================================================= */
  function handleOpenSurprise() {
    var wrap = document.getElementById('opening-envelope-wrap');
    wrap.classList.add('envelope-open');
    var rect = wrap.getBoundingClientRect();
    spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
    openPlayer();
    if (!REDUCED_MOTION) launchFirework();
    setTimeout(function () {
      document.getElementById('hero').scrollIntoView({
        behavior: REDUCED_MOTION ? 'auto' : 'smooth',
      });
    }, 720);
  }

  document.getElementById('open-surprise-btn').addEventListener('click', handleOpenSurprise);
  var envelopeWrap = document.getElementById('opening-envelope-wrap');
  envelopeWrap.addEventListener('click', handleOpenSurprise);
  envelopeWrap.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpenSurprise();
    }
  });

  document.getElementById('reveal-letter-btn').addEventListener('click', function () {
    document.querySelectorAll('.letter-line').forEach(function (l) {
      l.style.transitionDelay = '0ms';
      l.classList.add('is-visible');
    });
    markLetterRevealed();
    showToast('Complete letter revealed ✨');
  });

  document.getElementById('keep-promise-btn').addEventListener('click', function (e) {
    var rect = e.currentTarget.getBoundingClientRect();
    spawnHeartBurst(rect.left + rect.width / 2, rect.top, 20);
    state.promiseKept = true;
    saveConfig(state);
    renderSongMeta();
    renderPromiseState();
    showToast('Promise kept for all of 2027 ❤️');
  });

  document.getElementById('finale-fireworks-btn').addEventListener('click', function () {
    if (REDUCED_MOTION) {
      showToast('Happy New Year 2027 ✨');
      return;
    }
    if (!fwCtx) return;
    for (var i = 0; i < 6; i++) {
      setTimeout(function () {
        launchFirework();
      }, i * 220);
    }
  });

  // Song Mini-Player Controls
  playerToggleBtn.addEventListener('click', togglePlayer);
  document.getElementById('close-player-btn').addEventListener('click', closePlayer);

  // Bucket List Filter & Add Form
  document.querySelectorAll('.bucket-filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeBucketFilter = btn.getAttribute('data-bucket-filter') || 'all';
      renderBucketList();
    });
  });

  document.getElementById('bucket-add-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = document.getElementById('bucket-new-input');
    var catSelect = document.getElementById('bucket-new-category');
    var title = input.value.trim();
    if (!title) return;
    var category = catSelect.value || 'dates';
    var catIcons = { cozy: 'favorite', dates: 'auto_awesome', adventure: 'explore' };
    state.bucketList.push({
      id: 'bkt-custom-' + Date.now(),
      category: category,
      icon: catIcons[category] || 'favorite',
      title: title,
      note: 'Added just for us in 2027.',
      checked: false,
      custom: true,
    });
    saveConfig(state);
    input.value = '';
    if (activeBucketFilter !== 'all' && activeBucketFilter !== category) {
      activeBucketFilter = 'all';
    }
    renderBucketList();
    showToast('Added to our 2027 bucket list ✨');
  });

  // Customizer Studio
  document.getElementById('open-customizer-btn').addEventListener('click', function () {
    document.getElementById('cfg-sender').value = state.senderName || DEFAULT_CONFIG.senderName;
    document.getElementById('cfg-hero-subtitle').value = state.heroSubtitle;
    document.getElementById('cfg-letter').value = state.letterLines.join('\n');
    document.getElementById('cfg-promise').value = state.promiseText;
    document.getElementById('cfg-signature').value = state.letterSignature;
    applyThemePreset(state.themePreset);
    customizerDialog.showModal();
  });
  document.getElementById('close-customizer-btn').addEventListener('click', function () {
    customizerDialog.close();
  });
  document.querySelectorAll('[data-theme-preset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.themePreset = btn.getAttribute('data-theme-preset');
      applyThemePreset(state.themePreset);
      saveConfig(state);
    });
  });
  document.getElementById('customizer-form').addEventListener('submit', function (e) {
    e.preventDefault();
    state.senderName =
      document.getElementById('cfg-sender').value.trim() ||
      DEFAULT_CONFIG.senderName;
    state.heroSubtitle =
      document.getElementById('cfg-hero-subtitle').value.trim() ||
      DEFAULT_CONFIG.heroSubtitle;
    var rawLines = document
      .getElementById('cfg-letter')
      .value.split('\n')
      .map(function (s) {
        return s.trim();
      })
      .filter(Boolean);
    state.letterLines = rawLines.length ? rawLines : DEFAULT_CONFIG.letterLines;
    state.promiseText =
      document.getElementById('cfg-promise').value.trim() ||
      DEFAULT_CONFIG.promiseText;
    state.letterSignature =
      document.getElementById('cfg-signature').value.trim() ||
      DEFAULT_CONFIG.letterSignature;
    saveConfig(state);
    renderAll();
    document.querySelectorAll('.letter-line').forEach(function (l) {
      l.classList.add('is-visible');
    });
    markLetterRevealed();
    customizerDialog.close();
    showToast('Love letter updated ✨');
  });

  // Reset Confirmation Alert Dialog (matching modal-alert component)
  document.getElementById('reset-cfg-btn').addEventListener('click', function () {
    resetAlertDialog.showModal();
  });
  document.getElementById('cancel-reset-btn').addEventListener('click', function () {
    resetAlertDialog.close();
  });
  document.getElementById('confirm-reset-btn').addEventListener('click', function () {
    state = clone(DEFAULT_CONFIG);
    saveConfig(state);
    renderAll();
    resetAlertDialog.close();
    customizerDialog.close();
    showToast('Defaults restored');
  });

  // Boot
  initPetals();
  renderAll();
})();
