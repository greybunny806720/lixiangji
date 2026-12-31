// 全屏滚动、首页轮播、礼物展示、信封、短片和开盒动效。
function createGiftHome({ location, esc, icon, onPage, onPageExit, pictureClass, showToast, pauseMark, arrows }) {
  let manualMotion = false,
    visitedGiftHome = false,
    lastOpen = null,
    restoreShelf = null;
  function bindLetters(previous) {
    const home = document.body.dataset.page === 'home',
      root = document.documentElement,
      body = document.body;
    const $1 = (s, n = document) => n.querySelector(s),
      all = (s, n = document) => Array.from(n.querySelectorAll(s));
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => document.hidden || (reduced.matches && !manualMotion) || !Element.prototype.animate;
    const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n)),
      mod = (x, n) => ((x % n) + n) % n;
    const ease = 'cubic-bezier(.22,.78,.18,1)',
      motion = new Map();
    let gone = false;
    const live = (el, name, fn, opts) => {
      if (el) onPage(el, name, fn, opts);
    };
    function move(el, k, ms = 750, lag = 0, timing = ease) {
      if (!el || gone || stop()) return;
      motion.get(el)?.cancel();
      const a = el.animate(k, { duration: ms, delay: lag, easing: timing, fill: 'backwards' });
      motion.set(el, a);
      a.onfinish = a.oncancel = () => {
        if (motion.get(el) === a) motion.delete(el);
      };
      return a;
    }
    const rise = (el, y = 40, lag = 0, ms = 685) =>
      move(
        el,
        [
          { transform: 'translate3d(0,' + y + 'px,0)', opacity: 0.08 },
          { transform: 'none', opacity: 1 },
        ],
        ms,
        lag
      );
    onPageExit(() => {
      gone = true;
      motion.forEach((a) => a.cancel());
      motion.clear();
    });
    const source = lastOpen;
    lastOpen = null;
    live(
      document,
      'click',
      (e) => {
        const link = e.target.closest('a[href*="detail.html"]');
        if (!link || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        let grid = link.closest('.gift-card,.story-card,.lucky-gift');
        if (link.matches('#inspect,#details')) grid = $1('#selection .selected');
        const tile = grid?.querySelector('.gift-image,.story-photo') || link.closest('.drawn-card');
        if (!tile || stop()) return;
        const box = tile.getBoundingClientRect();
        if (box.y < innerHeight && box.bottom > 0) lastOpen = box;
      },
      true
    );
    if (!home) {
      const img = $1('.detail-photo');
      if (img && source) {
        const r = img.getBoundingClientRect();
        move(
          img,
          [
            {
              transformOrigin: '0 0',
              transform:
                'translate3d(' +
                (source.x - r.x) +
                'px,' +
                (source.y - r.y) +
                'px,0) scale(' +
                source.width / r.width +
                ',' +
                source.height / r.height +
                ')',
            },
            { transformOrigin: '0 0', transform: 'none' },
          ],
          700
        );
        all('.detail-copy>*').forEach((el, i) => rise(el, 30, 115 + 45 * i));
      } else if (previous !== 'detail.html' && previous !== 'compare.html') {
        rise($1('#page-content'), 23, 0, 500);
      }
      return;
    }
    const head = $1('#site-header'),
      hero = $1('#welcome'),
      nav = $1('.site-header .nav'),
      strip = $1('#folio-track');
    const scenes = all('.scene', strip),
      names = ['首页', '精选礼物', '帮我挑', '礼物短片', '灵感手册', '我的礼想集'];
    const wide = matchMedia('(min-width:801px) and (min-height:475px)');
    const stamp = (i) => String(i).padStart(2, '0');
    const goBtn = (n, cls = '') =>
      '<button type="button" data-jump="' + n + '" class="' + cls + '">' + names[n] + '</button>';
    const origin = nav.querySelector('a'),
      browseItem = nav.querySelector('[href*="browse.html"]');
    if (origin) origin.outerHTML = goBtn(0, 'nav-start');
    if (browseItem) browseItem.insertAdjacentHTML('beforebegin', goBtn(1) + goBtn(2) + goBtn(3) + goBtn(4));
    head.insertAdjacentHTML(
      'beforeend',
      '<div class="chapter-rail" aria-label="首页章节">' +
        names
          .map(
            (name, i) =>
              '<button data-jump="' +
              i +
              '" title="' +
              name +
              '" aria-label="' +
              name +
              '"><span>' +
              name +
              '</span></button>'
          )
          .join('') +
        '</div>'
    );
    $1('.head-tools').insertAdjacentHTML(
      'afterbegin',
      '<button class="nav-search" data-jump="2" aria-label="搜索礼物">' + icon('search', 20) + '</button>'
    );
    $1('.fine-print').insertAdjacentHTML(
      'beforeend',
      '<button type="button" id="replay-gift">' + icon('refresh', 15) + '重播开场</button>'
    );
    const rail = $1('.chapter-rail');
    let active = -1,
      opening = false,
      turning = null,
      turnTo = -1,
      ready = false,
      entering = 0;
    let first = !visitedGiftHome;
    visitedGiftHome = true;
    onPageExit(() => {
      head.removeAttribute('data-section');
      body.classList.remove('book-turn');
      root.classList.remove('gift-paged');
    });
    // Gift rack

    const rack = $1('#rack'),
      deck = $1('#selection'),
      dots = $1('#g-dots'),
      rackBase = $1('#rack-base');
    let cards = [],
      labels = [],
      size = 0,
      slot = -1,
      angle = 0,
      goal = 0,
      spinFrame = 0,
      drag = null,
      blockUntil = 0;
    const badge = $1('#saved-count');

    const gallery = $1('#exhibit'),
      artCaption = $1('.art-caption'),
      artNote = $1('.art-desc'),
      artSave = $1('.art-heart');
    const studioLook = {
      G051: ['garden', 0, '绘画', '挑一个下午，和朋友各画一幅画。离开画室的时候，交换彼此的作品。'],
      G057: ['garden', 1, '烘焙', '抹一层奶油，摆上爱吃的水果。亲手做个小蛋糕，留给今天的寿星。'],
      G023: ['garden', 2, '户外', '挂在帐篷前，照亮一桌晚餐。也送给那个总爱在夜里散步的人。'],
      G054: ['garden', 3, '声音', '一人录一句生日快乐。把熟悉的声音放进一张专属唱片里。'],
      G049: ['studio', 0, '手作', '把一团陶泥慢慢拉成杯子。两个人一起做，连杯口的弧度都不一样。'],
      G038: ['studio', 1, '日常', '给窗边留一点绿色。每天拉开窗帘，都能看一眼它有没有长新叶。'],
      G052: ['studio', 2, '手作', '一锤一锤，敲出独一无二的纹理。再把只有你们知道的日期刻在内圈。'],
      G008: ['scent', 0, '香氛', '在书桌上留一瓶喜欢的香气。周末读书时，正好闻到一点木香。'],
      G031: ['studio', 3, '阅读', '挑一套他总提起的书。在扉页上，写下你最想和他分享的一句话。'],
    };
    let artMode = false,
      depthFrame = 0,
      depth = 0,
      groupW = 0,
      groupH = 0,
      unitSize = 0;
    function mountArt() {
      artMode = desktopEdition() && galleryFloating && wide.matches && cards.length > 0;
      gallery.classList.toggle('float-shelf', artMode);
      rack.classList.toggle('single-work', artMode && cards.length === 1);
      if (!artMode) {
        artSave.replaceChildren();
        artNote.textContent = '';
        depth = 0;
      }
      for (const item of cards) {
        const id = $1('.save-heart', item).dataset.addGift;
        const fig = $1('.gift-image', item),
          spec = studioLook[id];
        item.classList.toggle('cutout', artMode && !!spec);
        if (artMode && spec) {
          fig.dataset.plate = spec[0];
          fig.dataset.cell = spec[1];
        } else {
          delete fig.dataset.plate;
          delete fig.dataset.cell;
        }
        if (!artMode) {
          item.style.removeProperty('translate');
          item.style.removeProperty('visibility');
          item.style.removeProperty('--paper-tilt');
          item.removeAttribute('data-size');
          fig.removeAttribute('title');
          fig.removeAttribute('aria-label');
          if (motion.has(fig)) motion.get(fig).cancel();
        }
      }
      if (artMode) {
        groupW = rack.clientWidth;
        groupH = rack.clientHeight;
        unitSize = deck.clientWidth;
      }
    }
    // Locations are centres, measured in fractions of the actual display area.
    // Each layer has its own travel on both axes. The right and left edges
    // drift in opposite directions, and the front layer travels least.
    const places = [
      [-0.41, -0.155, 0.03, 13, 0, -0.34, 0.25],
      [-0.315, -0.291, 0.445, -13, 0.98, -0.32, -0.28],
      [-0.324, 0.225, 0.57, 11, 1, -0.26, 0.2],
      [0, 0, 1, -4, 1, 0.12, -0.12],
      [0.334, 0.258, 0.525, 9, 1, 0.38, 0.21],
      [0.311, -0.268, 0.507, -9, 1, 0.36, -0.24],
      [0.399, -0.18, 0.03, -14, 0, 0.31, 0.23],
    ];
    function poseArt(item, d, n, index) {
      const abs = Math.abs(d),
        i = Math.min(5, Math.floor(clamp(d + 3, 0, 6))),
        k = clamp(d + 3 - i);
      const a = places[i],
        b = places[i + 1],
        mix = (j) => a[j] + (b[j] - a[j]) * k;
      const main = abs < 0.5,
        alpha = mix(4);
      let cx = mix(0),
        cy = mix(1),
        scale = mix(2);
      if (n <= 3) {
        cx *= 0.94;
        cy *= 0.78;
      }
      if (n === 2) {
        cy = abs * 0.13;
        cx = d * 0.33;
      }
      const turn = mix(3) + ((index % 3) - 1) * 1.8;
      if (!item.classList.contains('cutout')) scale *= 0.925;
      const tx = cx * groupW,
        ty = cy * groupH - Math.sin(k * Math.PI) * unitSize * 0.074;
      item.style.transform =
        'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) scale(' + scale.toFixed(4) + ')';
      item.style.setProperty('--paper-tilt', turn.toFixed(2) + 'deg');
      item.style.zIndex = String(Math.round(40 - abs * 10));
      item.style.visibility = alpha < 0.003 ? 'hidden' : 'visible';
      item.style.opacity = String(alpha);
      item.style.pointerEvents = alpha < 0.36 ? 'none' : 'auto';
      item._depthX = mix(5);
      item._depthY = mix(6);
      item.dataset.size = main ? 'large' : 'small';
      if (item.classList.contains('selected') !== main || slot === -1) {
        item.classList.toggle('selected', main);
        item.setAttribute('aria-hidden', String(!main));
        const link = $1('.gift-image', item);
        link.tabIndex = main ? 0 : -1;
        link.setAttribute('aria-label', (main ? '查看详情，' : '切换到') + labels[index]);
        link.title = (main ? '查看' : '切换到') + labels[index];
        for (const control of all('a:not(.gift-image),button', item)) control.tabIndex = -1;
      }
      shiftArt(item);
    }
    function selectArt(i) {
      const card = cards[i],
        heart = $1('.save-heart', card),
        item = studioLook[heart.dataset.addGift];
      const count = $1('span', artCaption);
      if (count.textContent !== stamp(i + 1)) {
        count.textContent = stamp(i + 1);
        if (active === 1 && !drag)
          move(
            count,
            [
              { transform: 'translateY(70%)', opacity: 0 },
              { transform: 'none', opacity: 1 },
            ],
            380
          );
      }
      $1('em', artCaption).textContent = stamp(cards.length);
      artNote.textContent = item?.[3] || $1('.gift-body p', card)?.textContent || '';
      const button = heart.cloneNode(true);
      button.tabIndex = 0;
      artSave.replaceChildren(button);
      const heading = $1('.rack-info h3');
      heading.classList.toggle('long-title', labels[i].length > 10);
    }
    function shiftArt(item) {
      const x = depth * (item._depthX || 0) * groupW,
        y = depth * (item._depthY || 0) * groupH;
      item.style.translate = Math.abs(depth) < 0.0002 ? 'none' : x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
    }
    function queueDepth() {
      if (!depthFrame && artMode && !gone) depthFrame = requestAnimationFrame(readDepth);
    }
    function readDepth() {
      depthFrame = 0;
      if (!artMode || gone) return;
      const rect = gallery.getBoundingClientRect(),
        target = stop() ? 0 : clamp(rect.top / Math.max(1, innerHeight), -1, 1);
      const fresh = stop() || Math.abs(target - depth) > 0.72;
      depth = fresh ? target : depth + (target - depth) * 0.24;
      if (Math.abs(depth - target) < 0.0008) depth = target;
      for (const item of cards) shiftArt(item);
      if (!stop() && (turning || depth !== target)) queueDepth();
    }
    function launchArt(dir, multiplier) {
      if (!artMode || stop()) return;
      queueDepth();
      for (const [i, card] of cards.entries()) {
        if (card.style.visibility === 'hidden') continue;
        const link = $1('.gift-image', card);
        const dx = card._depthX,
          dy = card._depthY;
        const amount = turning ? 0.32 : 0.57;
        const lag = (40 + 33 * Math.abs(i - slot) + 15 * (i % 3)) * multiplier;
        move(
          link,
          [
            {
              opacity: 0.06,
              transform:
                'translate3d(' +
                dx * groupW * amount * dir +
                'px,' +
                dy * groupH * amount * dir +
                'px,0) rotate(' +
                dx * dir * 39 +
                'deg) scale(.78)',
            },
            { opacity: 1, transform: 'translate3d(0,0,0) rotate(0) scale(1)' },
          ],
          850 + (i % 3) * 116,
          lag,
          'cubic-bezier(.16,.7,.19,1)'
        );
      }
    }

    // The same focus and drag geometry for the desktop carousel.
    function paintRack() {
      const N = cards.length;
      if (!N) return;
      const cur = mod(Math.round(angle), N);
      cards.forEach((item, n) => {
        let d = mod(n - angle + N / 2, N) - N / 2;
        if (N === 2) d = n - angle;
        if (artMode) {
          poseArt(item, d, N, n);
          return;
        }
        const value = Math.abs(d),
          yaw = -d * (innerWidth < 800 ? 28 : 31);
        const rad = d * 0.72,
          x = Math.sin(rad) * size * (innerWidth < 800 ? 1.5 : 1.74),
          z = (Math.cos(rad) - 1) * size * 1.44;
        const s = 1 - 0.085 * Math.min(value, 1);
        item.style.transform =
          'translate3d(' +
          x.toFixed(2) +
          'px,' +
          (value * 4).toFixed(2) +
          'px,' +
          z.toFixed(2) +
          'px) rotateY(' +
          yaw.toFixed(2) +
          'deg) scale(' +
          s +
          ')';
        item.style.opacity = clamp(1 - (value - 1.12) / 0.67);
        item.style.pointerEvents = value > 1.42 ? 'none' : 'auto';
        item.style.zIndex = String(Math.round(45 - value * 10));
        if (cur !== slot) {
          item.classList.toggle('selected', cur === n);
          item.setAttribute('aria-hidden', String(cur !== n));
          all('a,button', item).forEach((e) => (e.tabIndex = cur === n && !e.closest('.gift-body') ? 0 : -1));
        }
      });
      if (cur === slot) return;
      slot = cur;
      if (artMode) selectArt(cur);
      const card = cards[slot],
        href = $1('a.gift-image', card).getAttribute('href');
      $1('#inspect h3').textContent = labels[slot];
      $1('.rack-info p').innerHTML = $1('.price', card).innerHTML;
      for (const a of all('#details,#inspect')) a.setAttribute('href', href);
      all('button', dots).forEach((b, i) => b.setAttribute('aria-pressed', String(i === slot)));
      if (active === 1 && !drag) rise($1('.rack-info'), 14, 0, 380);
    }
    function spin(to) {
      cancelAnimationFrame(spinFrame);
      if (!cards.length) return;
      const n = cards.length;
      goal = n === 1 ? 0 : n === 2 ? mod(Math.round(to), n) : to;
      const start = angle,
        at = performance.now(),
        ms = clamp(560 + Math.abs(goal - angle) * 149, 460, 945);
      if (stop() || Math.abs(goal - angle) < 0.003) {
        angle = goal;
        paintRack();
        return;
      }
      function tick(now) {
        const k = clamp((now - at) / ms);
        angle = start + (goal - start) * (1 - (1 - k) ** 4);
        paintRack();
        if (k < 1 && !gone) spinFrame = requestAnimationFrame(tick);
      }
      spinFrame = requestAnimationFrame(tick);
    }
    function target(n) {
      const N = cards.length;
      spin(N < 3 ? n : goal + mod(n - goal + N / 2, N) - N / 2);
    }
    function spinUp(dir = 1) {
      if (stop() || drag || cards.length < 3) return;
      angle = goal - dir * 0.74;
      paintRack();
      spin(goal);
    }
    function fill(initial) {
      cancelAnimationFrame(spinFrame);
      drag = null;
      rack.classList.remove('dragging');
      cards = all('.gift-card', deck);
      labels = cards.map((e) => $1('.gift-body h3', e).textContent);
      const key = cards.map((c) => $1('.save-heart', c).dataset.addGift).join('.');
      mountArt();
      size = deck.offsetWidth;
      slot = -1;
      goal = 0;
      if (initial && key === restoreShelf?.key && previous === 'detail.html') goal = restoreShelf.index;
      else if (
        initial &&
        !(desktopEdition() && galleryFloating) &&
        cards.length >= 5 &&
        $1('.save-heart', cards[2]).dataset.addGift === 'G003'
      )
        goal = 2;
      angle = goal;
      dots.replaceChildren();
      cards.forEach((node, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', '转到' + labels[i]);
        b.onclick = () => target(i);
        dots.appendChild(b);
        const im = $1('img', node);
        if (im) {
          im.draggable = false;
          im.loading = 'eager';
        }
        $1('.gift-image', node).draggable = false;
      });
      rackBase.hidden = cards.length === 0;
      $1('.rack-arrows').hidden = dots.hidden = cards.length < 2;
      paintRack();
      if (!initial && active === 1 && cards.length) {
        if (artMode) {
          launchArt(1, 0.72);
          return;
        }
        move(
          rack,
          [
            { opacity: 0.36, transform: 'translate3d(5%,0,0) scale(.88)' },
            { opacity: 1, transform: 'none' },
          ],
          570
        );
        spinUp();
      }
    }
    live(
      rack,
      'click',
      (e) => {
        if (e.button || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
        const card = e.target.closest('.gift-card');
        if (!card) return;
        if (performance.now() < blockUntil || cards[slot] !== card) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (performance.now() >= blockUntil) target(cards.indexOf(card));
        }
      },
      true
    );
    live(
      document,
      'click',
      (e) => {
        if (e.target.closest('a[href*="detail.html"]'))
          restoreShelf = { index: slot, key: cards.map((c) => $1('.save-heart', c).dataset.addGift).join('.') };
      },
      true
    );
    all('[data-spin]').forEach((b) => (b.onclick = () => spin(goal + Number(b.dataset.spin))));
    live(rack, 'keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        spin(goal + (e.key === 'ArrowLeft' ? -1 : 1));
      }
      if (e.key === 'Enter' && e.target === rack && cards.length) $1('#details').click();
    });
    live(rack, 'pointerdown', (e) => {
      if (!e.isPrimary || e.button !== 0 || e.target.closest('button') || cards.length < 2) return;
      blockUntil = 0;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, start: angle, active: false };
    });
    live(rack, 'pointermove', (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      if (!drag.active) {
        if (Math.abs(dx) < 7) return;
        if (Math.abs(e.clientY - drag.y) > Math.abs(dx)) {
          drag = null;
          return;
        }
        drag.active = true;
        cancelAnimationFrame(spinFrame);
        drag.start = angle;
        rack.setPointerCapture(e.pointerId);
        rack.classList.add('dragging');
      }
      angle = drag.start - dx / (size * 0.84);
      if (cards.length === 2) angle = clamp(angle);
      paintRack();
    });
    function release(e) {
      if (!drag || drag.id !== e.pointerId || (e.type === 'lostpointercapture' && e.target !== rack)) return;
      const start = drag.start,
        delta = angle - start;
      if (drag.active) {
        blockUntil = performance.now() + 185;
        rack.classList.remove('dragging');
        spin(
          Math.abs(delta) > 0.12 && Math.abs(delta) < 0.68 ? Math.round(start) + Math.sign(delta) : Math.round(angle)
        );
      }
      drag = null;
    }
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((s) => live(rack, s, release));
    live(
      window,
      'resize',
      () => {
        mountArt();
        slot = -1;
        size = deck.offsetWidth;
        paintRack();
        queueDepth();
      },
      { passive: true }
    );
    live(window, 'scroll', queueDepth, { passive: true });
    live(reduced, 'change', queueDepth);
    onPageExit(() => cancelAnimationFrame(depthFrame));
    fill(true);
    const changes = new MutationObserver(() => {
      fill(false);
      resetDraw();
      $1('.book-link').href = $1('#story-book').getAttribute('href');
    });
    changes.observe(deck, { childList: true });
    onPageExit(() => {
      cancelAnimationFrame(spinFrame);
      changes.disconnect();
    });
    live(document, 'gift-lists', () => {
      if (badge && !badge.hidden)
        move(badge, [{ transform: 'scale(.75)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], 520);
    });
    // A sealed note draws only from the currently filtered catalogue.
    const envelope = $1('.envelope'),
      pick = $1('#pick-card'),
      open = $1('#open-gift'),
      seal = $1('#seal');
    let drawList = [],
      lastDraw = '',
      drawTimer = 0;
    let mailFlight = null,
      mailVersion = 0;
    function stopCard() {
      mailVersion++;
      mailFlight?.cancel();
      mailFlight = null;
      motion.get(pick)?.cancel();
      pick.removeAttribute('data-gift-id');
    }
    function desktopDraw(show) {
      const token = ++mailVersion;
      const isNext = envelope.classList.contains('open');
      if (stop()) {
        show();
        return;
      }
      open.disabled = true;
      function present() {
        if (token !== mailVersion || gone) return;
        show();
        open.disabled = true;
        const arrive = { transform: 'translate(-50%,-59%)', opacity: 1, clipPath: 'inset(-30% -36% -34%)' };
        const poses = isNext
          ? [
              { transform: 'translate(-35%,-38%) rotate(12deg) scale(.86)', opacity: 0, clipPath: 'inset(0% 0% 10%)' },
              { ...arrive, offset: 0.73, transform: 'translate(-51%,-60.5%) rotate(-1deg) scale(1.008)' },
              arrive,
            ]
          : [
              { transform: 'translate(-50%,-14%) rotate(0deg) scale(.68)', opacity: 0, clipPath: 'inset(0% 0% 90%)' },
              {
                transform: 'translate(-50%,-43%) rotate(1deg) scale(.82)',
                opacity: 1,
                clipPath: 'inset(-10% -12% 47%)',
                offset: 0.32,
              },
              { ...arrive, offset: 0.73, transform: 'translate(-51%,-63%) rotate(2deg) scale(1.02)' },
              arrive,
            ];
        mailFlight = move(pick, poses, isNext ? 540 : 785, isNext ? 0 : 190, 'cubic-bezier(.33,.08,.21,1)');
        const settle = () => {
          if (token === mailVersion && !gone) {
            mailFlight = null;
            open.disabled = false;
          }
        };
        if (mailFlight) mailFlight.finished.then(settle, settle);
        else settle();
      }
      if (!isNext) {
        present();
        return;
      }
      mailFlight = move(
        pick,
        [
          { transform: 'translate(-50%,-59%)', opacity: 1 },
          { transform: 'translate(-75%,-70%) rotate(-9deg) scale(.96)', opacity: 0 },
        ],
        250,
        0,
        'cubic-bezier(.6,.02,.75,.46)'
      );
      if (mailFlight) mailFlight.finished.then(present, () => {});
      else present();
    }

    function resetDraw() {
      stopCard();
      clearTimeout(drawTimer);
      drawList = [];
      envelope.classList.remove('open');
      open.disabled = false;
      pick.tabIndex = -1;
      pick.setAttribute('aria-hidden', 'true');
      seal.tabIndex = 0;
      open.innerHTML = '拆开看看 ' + icon('next', 17);
      if (!window.giftPool().length) {
        open.textContent = '调整筛选条件';
        seal.setAttribute('aria-label', '调整筛选条件');
      } else seal.setAttribute('aria-label', '拆开信封，随机抽一份匹配的礼物');
    }
    function openGift() {
      if (desktopEdition() && open.disabled) return;
      const pool = window.giftPool();
      if (!pool.length) {
        $1('#gift-query').focus();
        showToast('这组条件没有匹配的礼物，试试减少一个条件。');
        return;
      }
      if (pool.length === 1 && envelope.classList.contains('open')) {
        pick.click();
        return;
      }
      if (!drawList.length) drawList = pool.filter((x) => pool.length === 1 || x.id !== lastDraw);
      const card = drawList.splice(Math.floor(Math.random() * drawList.length), 1)[0];
      lastDraw = card.id;
      const show = () => {
        pick.setAttribute('href', card.href);
        $1('div', pick).innerHTML =
          '<img class="' + pictureClass(card) + '" alt="" data-local-src="' + esc(card.src) + '">';
        $1('span', pick).textContent = card.name + (desktopEdition() ? '' : ' ↗');
        $1('.mail-price', pick).textContent = card.price;
        pick.dataset.giftId = card.id;

        pick.setAttribute('aria-label', '查看' + card.name + '，' + card.price);
        pick.tabIndex = 0;
        pick.removeAttribute('aria-hidden');
        seal.tabIndex = -1;
        envelope.classList.add('open');
        open.disabled = false;
        open.innerHTML = pool.length > 1 ? icon('refresh', 16) + ' 再抽一件' : '查看这件礼物 ' + icon('next', 16);
      };
      if (desktopEdition()) return desktopDraw(show);
      if (envelope.classList.contains('open') && !stop()) {
        open.disabled = true;
        move(
          pick,
          [
            { transform: 'translateY(-81%) rotate(7deg)' },
            { transform: 'translateY(-100%) rotate(21deg)', opacity: 0 },
            { transform: 'translateY(-20%) rotate(-5deg)', opacity: 0 },
            { transform: 'translateY(-81%) rotate(7deg)', opacity: 1 },
          ],
          780,
          0,
          'ease-in-out'
        );
        drawTimer = setTimeout(show, 322);
      } else show();
    }
    live(largeScreen, 'change', resetDraw);
    resetDraw();
    open.onclick = seal.onclick = openGift;
    live(envelope, 'click', (e) => {
      if (!e.target.closest('button,a') && !envelope.classList.contains('open')) openGift();
    });
    onPageExit(() => clearTimeout(drawTimer));

    const slides = [
      [
        '礼想集　/　日常赠礼',
        '挑一份',
        '刚好的礼物。',
        '记住 TA 的小爱好，挑一份藏着心意的礼物。',
        '浏览精选',
        1,
        '日常礼物　/　心意之选',
      ],
      [
        '礼想集　/　留住此刻',
        '趁这一刻，',
        '拍张照片吧。',
        '拍立得、照片书和定制小物，留住一起走过的日子。',
        '翻开灵感手册',
        4,
        '影像礼物　/　一起收藏',
      ],
      [
        '礼想集　/　送礼故事',
        '随口提过，',
        '你却记得。',
        '找了很久的那本书，藏在周末野餐的礼盒里。',
        '看礼物短片',
        3,
        '周末读书　/　礼物短片',
      ],
    ];
    const shots = all('#shots button'),
      visions = all('.vision'),
      cycle = $1('#cycle'),
      teaser = $1('#teaser');
    const copyEls = all('#kicker,.hero-text h1 span,#intro-copy,.hero-text .actions');
    const weekday = slides[2];
    const voices = [
      '礼想集　/　礼物短片',
      '这次，',
      '送什么？',
      '从一个小爱好，想到一份刚好的礼物。',
      '看礼物短片',
      3,
      '挑一份心意　/　礼物短片',
    ];

    let idx = 0,
      start = 0,
      elapsed = 0,
      playing = !stop(),
      frame = 0,
      swipe = null,
      curtain = null,
      openingTimer = 0;
    function copyIn(delay = 0, dir = 1) {
      copyEls.forEach((e, i) =>
        move(
          e,
          [
            { opacity: 0.05, transform: 'translateY(' + dir * 34 + 'px)', clipPath: 'inset(0 0 98% 0)' },
            { opacity: 1, transform: 'none', clipPath: 'inset(-12% -8% -12% -8%)' },
          ],
          820,
          delay + i * 82
        )
      );
    }
    const safeMute = (video) => {
      cueSource(video, false);
      video.muted = true;
      video.play().catch(() => {});
    };
    teaser.ontimeupdate = () => {
      if (!desktopEdition() && teaser.currentTime > 12.82 && active === 0 && idx === 2) teaser.currentTime = 1.85;
    };
    teaser.onplaying = () => teaser.classList.add('ready');
    let holdScene = false;
    function playHero() {
      const show = !gone && active === 0 && !opening && !document.hidden && !document.querySelector('dialog[open]');
      if (show && idx === 2 && !stop() && (playing || (!desktopEdition() && !teaser.classList.contains('ready')))) {
        if (teaser.paused) safeMute(teaser);
      } else teaser.pause();
      const go = show && playing && !stop() && !holdScene;
      hero.classList.toggle('frozen', !go);
      if (go && !frame) {
        start = 0;
        frame = requestAnimationFrame(clock);
      } else if (!go && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }
    function clock(t) {
      frame = 0;
      if (gone || active !== 0 || opening || !playing || stop() || document.querySelector('dialog[open]')) return;
      if (start) elapsed += Math.min(120, t - start);
      start = t;
      if (elapsed > [7800, 6800, 7600][idx]) {
        setSlide(idx + 1, false);
        return;
      }
      shots[idx].style.setProperty('--read', (100 * elapsed) / [7800, 6800, 7600][idx] + '%');
      frame = requestAnimationFrame(clock);
    }
    function togglePlay(flag) {
      playing = flag;
      cycle.innerHTML = playing ? pauseMark : icon('play', 13);
      cycle.setAttribute('aria-label', holdScene && playing ? '暂停礼物动效' : playing ? '暂停轮播' : '播放轮播');
      playHero();
    }
    const finishHeroTransition = () => {
      if (!desktopEdition()) return;
      if (curtain) {
        curtain.onfinish = null;
        curtain.cancel();
        curtain = null;
      }
      visions.forEach((v, i) => {
        v.classList.remove('leaving');
        v.classList.toggle('live', i === idx);
      });
    };
    live(document, 'visibilitychange', finishHeroTransition);
    live(window, 'pageshow', finishHeroTransition);
    function setSlide(n, manual = true) {
      n = mod(n, 3);
      elapsed = 0;
      holdScene = n === 2 && desktopEdition() && manual && !stop();
      if (n === idx) {
        if (manual) togglePlay(holdScene);
        else playHero();
        return;
      }
      const old = visions[idx];
      idx = n;
      if (curtain) {
        curtain.onfinish = null;
        curtain.cancel();
        curtain = null;
      }
      visions.forEach((v, i) => {
        v.classList.remove('leaving');
        v.classList.toggle('live', i === n);
      });
      if (!stop()) {
        old.classList.add('leaving');
        curtain = old.animate(
          [{ clipPath: 'polygon(0 0,100% 0,100% 125%,0 100%)' }, { clipPath: 'polygon(0 0,100% 0,100% -3%,0 -28%)' }],
          { duration: 1030, easing: 'cubic-bezier(.68,0,.16,1)', fill: 'both' }
        );
        const leaving = curtain;
        leaving.onfinish = () => {
          if (curtain !== leaving) return;
          old.classList.remove('leaving');
          leaving.cancel();
          curtain = null;
        };
        if (n === 1 && !desktopEdition())
          all('.prints>div').forEach((el, i) =>
            move(
              el,
              [
                { opacity: 0.6, transform: 'translate3d(15%,31%,0) rotate(-4deg)' },
                { opacity: 1, transform: getComputedStyle(el).transform },
              ],
              1180,
              220 + i * 115
            )
          );
      }
      const s = slides[n];
      [
        '#kicker',
        '.hero-text h1 span:first-child',
        '.hero-text h1 span:last-child',
        '#intro-copy',
        '#first-link span',
      ].forEach((sel, i) => ($1(sel).textContent = s[i]));
      const lineEnd = s[3].indexOf('，') + 1;
      if (lineEnd)
        $1('#intro-copy').replaceChildren(s[3].slice(0, lineEnd), document.createElement('br'), s[3].slice(lineEnd));
      $1('#first-link').dataset.jump = s[5];
      $1('#shot-title').textContent = s[6];
      shots.forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === n));
        b.style.setProperty('--read', '0%');
      });
      if (manual) togglePlay(holdScene);
      else playHero();
      copyIn(300);
    }
    cycle.onclick = () => {
      holdScene = false;
      togglePlay(!playing);
    };
    shots.forEach((b, i) => (b.onclick = () => setSlide(i)));
    all('[data-slide]').forEach((b) => (b.onclick = () => setSlide(idx + Number(b.dataset.slide))));
    function touchHero(e) {
      if (e.type === 'touchstart') {
        swipe = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
        return;
      }
      if (!swipe) return;
      const dx = e.changedTouches[0].clientX - swipe[0],
        dy = e.changedTouches[0].clientY - swipe[1];
      if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) setSlide(idx - Math.sign(dx));
      swipe = null;
    }
    live(hero, 'touchstart', touchHero, { passive: true });
    live(hero, 'touchend', touchHero, { passive: true });
    function endIntro(copy = true) {
      clearTimeout(openingTimer);
      if (!opening) return;
      opening = false;
      $1('#curtain')?.remove();
      if (copy && active === 0) copyIn(0);
      playHero();
    }
    function intro() {
      if (stop()) return;
      endIntro(false);
      opening = true;
      playHero();
      let veil = document.createElement('div');
      veil.id = 'curtain';
      veil.innerHTML =
        '<div class="opening-logo"><span class="logo-art"><img data-local-src="assets/logo.png" alt=""></span><b>礼想集</b><em>Thoughtful gifts, gathered</em></div><button type="button">跳过开场　↗</button>';
      body.append(veil);
      $1('button', veil).onclick = () => endIntro();
      const logo = $1('.opening-logo', veil);
      if (desktopEdition() && typeof SVGSVGElement !== 'undefined' && SVGSVGElement.prototype.setCurrentTime) {
        veil.classList.add('signature-opening');
        logo.className = 'brand-opening';
        logo.innerHTML = giftSignature;
        const mark = logo.firstElementChild;
        mark.pauseAnimations();
        mark.setCurrentTime(0);
        const begin = () => {
          if (gone || !opening || !veil.isConnected) return;
          if (stop()) {
            endIntro();
            return;
          }
          mark.setCurrentTime(0);
          mark.unpauseAnimations();
          // The star-shaped aperture springs from the original knot at (484,289).
          const box = mark.getBoundingClientRect();
          const x = (100 * (box.left + (box.width * 484) / 1072)) / innerWidth;
          const y = (100 * (box.top + (box.height * 289) / 807)) / innerHeight;
          const aperture = (size, pinch) => {
            const points = [
              [0, 0],
              [100, 0],
              [100, 100],
              [0, 100],
              [0, y],
            ];
            for (const [a, b] of [
              [-1, 0],
              [-0.53, pinch * 0.29],
              [-pinch, pinch],
              [-pinch * 0.29, 0.53],
              [0, 1],
              [pinch * 0.29, 0.53],
              [pinch, pinch],
              [0.53, pinch * 0.29],
              [1, 0],
              [0.53, -pinch * 0.29],
              [pinch, -pinch],
              [pinch * 0.29, -0.53],
              [0, -1],
              [-pinch * 0.29, -0.53],
              [-pinch, -pinch],
              [-0.53, -pinch * 0.29],
              [-1, 0],
            ]) {
              points.push([x + size * a, y + size * b]);
            }
            points.push([0, y]);
            return 'polygon(' + points.map(([a, b]) => a.toFixed(3) + '% ' + b.toFixed(3) + '%').join(',') + ')';
          };
          const uncover = move(
            veil,
            [
              { clipPath: aperture(0, 0.22) },
              { clipPath: aperture(15, 0.22), offset: 0.23 },
              { clipPath: aperture(179, 0.48) },
            ],
            850,
            2470,
            'cubic-bezier(.65,0,.16,1)'
          );
          logo.style.opacity = '0';
          move(
            logo,
            [
              { opacity: 1, transform: 'scale(1)' },
              { opacity: 0, transform: 'scale(1.09)' },
            ],
            350,
            2480,
            'cubic-bezier(.52,0,.24,1)'
          );
          if (uncover)
            uncover.finished.then(
              () => {
                if (veil.isConnected) endIntro(false);
              },
              () => {}
            );
          openingTimer = setTimeout(() => {
            if (!veil.isConnected) return;
            copyIn(45);
            move($1('.panorama'), [{ transform: 'scale(1.115)' }, { transform: 'none' }], 1190);
            openingTimer = setTimeout(() => {
              if (veil.isConnected) endIntro(false);
            }, 800);
          }, 2665);
        };
        requestAnimationFrame(() => requestAnimationFrame(begin));
        return;
      }

      move(
        logo,
        [
          { clipPath: 'polygon(0% 0%,0% 0%,-20% 100%,0% 100%)', opacity: 0.3 },
          { clipPath: 'polygon(0 0,130% 0,110% 100%,0 100%)', opacity: 1 },
        ],
        680
      );
      const start = () => {
        if (gone || !opening || !veil.isConnected) return;
        move(
          logo,
          [
            { transform: 'scale(1)', opacity: 1 },
            { transform: 'scale(1.11)', opacity: 0 },
          ],
          290,
          540
        );
        const a = move(
          veil,
          [
            { clipPath: 'polygon(0 0,100% 0,100% 100%,0 100%,0 50%,50% 50%,50% 50%,50% 50%,50% 50%,50% 50%,0 50%)' },
            {
              clipPath: 'polygon(0 0,100% 0,100% 100%,0 100%,0 50%,-62% 50%,50% 153%,162% 50%,50% -53%,-62% 50%,0 50%)',
            },
          ],
          930,
          735,
          'cubic-bezier(.71,.03,.14,.99)'
        );
        if (a)
          a.finished.then(
            () => {
              if (veil.isConnected) endIntro(false);
            },
            () => {}
          );
        openingTimer = setTimeout(() => {
          if (veil.isConnected) {
            copyIn(85);
            move($1('.panorama'), [{ transform: 'scale(1.14)' }, { transform: 'none' }], 1290);
            openingTimer = setTimeout(() => {
              if (veil.isConnected) endIntro(false);
            }, 920);
          }
        }, 956);
      };
      requestAnimationFrame(() => requestAnimationFrame(start));
    }
    $1('#replay-gift').onclick = () => {
      finish();
      scrollTo({ top: 0, behavior: 'instant' });
      mark(0);
      setSlide(0, false);
      togglePlay(!stop());
      intro();
    };
    const film = $1('#film-preview'),
      screen = $1('#story'),
      seek = $1('#story-time'),
      sound = $1('#film-toggle'),
      pause = $1('#film-pause'),
      close = $1('#film-close'),
      watch = $1('#watch');
    let movie = false,
      manualPause = false,
      unavailable = false; // Keep the surrounding paper and playback controls on the same clock as the film.
    let lightFrame = 0,
      joinFrame = 0,
      joinSheet = null,
      lightValue = '';
    const tones = [
      [13, 23, 31],
      [29, 47, 58],
      [64, 88, 101],
      [130, 149, 151],
      [203, 195, 173],
      [247, 230, 203],
      [249, 244, 235],
    ];
    function setSurround(k) {
      const p = Math.min(6, Math.max(0, k * 6)),
        i = Math.min(5, Math.floor(p)),
        f = p - i;
      const color = 'rgb(' + tones[i].map((c, j) => Math.round(c + (tones[i + 1][j] - c) * f)).join(',') + ')';
      if (color === lightValue) return;
      lightValue = color;
      screen.style.setProperty('--paper-light', color);
      screen.classList.toggle('daylight-finish', k > 0.528);
    }
    function drawSurround() {
      cancelAnimationFrame(lightFrame);
      lightFrame = 0;
      if (gone || !desktopEdition() || joinSheet) return;
      const t = film.currentTime || 0;
      const p = clamp((t - 7.48) / 1.33);
      setSurround(0.5 - 0.5 * Math.cos(Math.PI * p));
      if (!film.paused && !film.ended && active === 3 && !document.hidden)
        lightFrame = requestAnimationFrame(drawSurround);
    }
    function clearJoin() {
      cancelAnimationFrame(joinFrame);
      joinFrame = 0;
      if (joinSheet) {
        joinSheet.remove();
        joinSheet = null;
      }
    }
    function dissolveToStart() {
      if (gone || !desktopEdition() || active !== 3 || unavailable) return;
      if (stop() || manualPause) {
        manualPause = true;
        mediaUI();
        return;
      }
      clearJoin();
      const sheet = document.createElement('canvas');
      sheet.className = 'film-dissolve';
      sheet.setAttribute('aria-hidden', 'true');
      sheet.width = film.videoWidth;
      sheet.height = film.videoHeight;
      try {
        sheet.getContext('2d', { alpha: false }).drawImage(film, 0, 0);
      } catch {
        film.currentTime = 0;
        syncFilm();
        return;
      }
      joinSheet = sheet;
      film.parentElement.append(sheet);
      film.currentTime = 0;
      let started = 0;
      const begin = performance.now();
      function fade(now) {
        if (joinSheet !== sheet || gone) return;
        if (!started && (film.seeking || film.readyState < 2) && now - begin < 900) {
          joinFrame = requestAnimationFrame(fade);
          return;
        }
        started ||= now;
        const p = clamp((now - started) / 620);
        const a = 0.5 + 0.5 * Math.cos(Math.PI * p);
        sheet.style.opacity = a;
        setSurround(a);
        if (p < 1) {
          joinFrame = requestAnimationFrame(fade);
          return;
        }
        clearJoin();
        syncFilm();
        mediaUI();
      }
      joinFrame = requestAnimationFrame(fade);
      mediaUI();
    }
    live(film, 'playing', drawSurround);
    live(film, 'timeupdate', () => {
      if (!lightFrame) drawSurround();
    });
    live(film, 'seeked', drawSurround);
    live(film, 'pause', drawSurround);
    live(largeScreen, 'change', () => {
      clearJoin();
      setSurround(0);
    });
    onPageExit(() => {
      clearJoin();
      cancelAnimationFrame(lightFrame);
    });

    const aboutFilm = $1('#film-description'),
      screenTitle = $1('.film-text h2'),
      screenCopy = $1('.film-text>p'),
      screenKicker = $1('.film-in .kicker');
    const phoneFilm = {
      name: film.getAttribute('aria-label'),
      description: aboutFilm.textContent,
      heading: screenTitle.innerHTML,
      about: screenCopy.textContent,
      watch: watch.innerHTML,
      kicker: screenKicker.textContent,
      shot: shots[2].getAttribute('aria-label'),
      link: $1('.book-link').innerHTML,
    };
    let lastWide = false,
      allowFilmMotion = false;
    function primeFeature() {
      if (!desktopEdition() || unavailable) return;
      clearJoin();
      setSurround(0);
      screen.classList.add('watching');
      movie = true;
      manualPause = false;
      allowFilmMotion = false;
      film.muted = true;
      film.preload = 'auto';
      cueSource(film, true);
      if (film.readyState && film.currentTime !== 0) film.currentTime = 0;
      screen.classList.remove('daylight-finish');
      seek.value = '0';
      $1('.film-timer').textContent = '00:00';
      mediaUI();
    }
    function restartFeature() {
      if (!desktopEdition() || unavailable) return;
      clearJoin();
      setSurround(0);
      manualPause = false;
      allowFilmMotion = true;
      film.currentTime = 0;
      screen.classList.remove('daylight-finish');
      syncFilm();
      mediaUI();
    }
    live(film, 'loadeddata', () => {
      if (desktopEdition() && film.dataset.reel === 'spot') screen.classList.add('is-ready');
    });
    live(film, 'seeking', drawSurround);

    function cueSource(video, full) {
      const reel = desktopEdition() ? (video === film || full ? 'spot' : 'preview') : 'original';
      if (video.dataset.reel === reel && video.getAttribute('src')) return;
      video.dataset.reel = reel;
      video.loop = reel === 'preview';
      if (video === film) {
        screen.classList.remove('is-ready');
        const short = reel === 'preview';
        seek.max = short ? '8' : reel === 'spot' ? '10' : '16';
        seek.value = '0';
        seek.nextElementSibling.textContent = short ? '00:08' : reel === 'spot' ? '00:10' : '00:16';
        seek.setAttribute('aria-label', short ? '预告片进度' : '短片进度');
        $1('.film-timer').textContent = '00:00';
        film.setAttribute(
          'aria-label',
          reel === 'original'
            ? phoneFilm.name
            : short
              ? '这次，送什么？ · 无字幕预告'
              : '这次，送什么？ · 礼想集品牌短片'
        );
      } else video.classList.remove('ready');
      video.src = campaignMedia[reel];
    }
    function setFilmEdition() {
      const desktop = desktopEdition();
      if (lastWide === desktop) return;
      lastWide = desktop;
      slides[2] = desktop ? voices : weekday;
      shots[2].setAttribute('aria-label', desktop ? '这次，送什么？' : phoneFilm.shot);
      if (idx === 2) {
        [
          '#kicker',
          '.hero-text h1 span:first-child',
          '.hero-text h1 span:last-child',
          '#intro-copy',
          '#first-link span',
        ].forEach((sel, i) => ($1(sel).textContent = slides[2][i]));
        $1('#shot-title').textContent = slides[2][6];
      }
      const poster = desktop ? campaignMedia.poster : campaignMedia.studio;
      const openingGift = $1('.vision.still>img');
      openingGift.removeAttribute('data-local-src');
      openingGift.src = desktop ? campaignMedia.ribbon : campaignMedia.studio;
      if (!desktop) holdScene = false;
      for (const pic of all('.vision.field>img,.film-stage>img')) {
        pic.removeAttribute('data-local-src');
        pic.src = poster;
      }
      film.setAttribute('aria-label', desktop ? '这次，送什么？ · 礼想集品牌短片' : phoneFilm.name);
      aboutFilm.textContent = desktop
        ? '给什么都不缺的人，送什么？不同的礼物从素色卡片上浮现，图案铺开，最后汇成礼想集的礼盒标志。礼想集，挑一份刚好的礼物。'
        : phoneFilm.description;
      screenTitle.innerHTML = desktop ? '这次，<br>送什么？' : phoneFilm.heading;
      screenCopy.textContent = desktop ? '给那个总说「什么都不缺」的人。' : phoneFilm.about;
      screenKicker.textContent = desktop ? '礼想集短片　/　GIFT STORY' : phoneFilm.kicker;
      watch.innerHTML = phoneFilm.watch;
      watch.hidden = desktop;
      $1('.book-link').innerHTML = desktop ? '去挑礼物 ' + icon('next', 18) : phoneFilm.link;
      if (desktop) $1('#story-book').innerHTML = '去挑礼物 ' + icon('next', 14);
      else $1('#story-book').innerHTML = '片中好书 ' + icon('next', 14);
      if (teaser.hasAttribute('src')) {
        teaser.pause();
        cueSource(teaser, false);
      }
      if (film.hasAttribute('src')) {
        film.pause();
        movie = false;
        film.muted = true;
        manualPause = false;
        unavailable = false;
        close.hidden = true;
        watch.disabled = false;
        screen.classList.remove('watching', 'is-ready');
        $1('.film-tools').hidden = false;
        cueSource(film, false);
        mediaUI();
      }
      screen.classList.remove('daylight-finish');
      close.hidden = !desktop;
      label(close, desktop ? '从头播放' : '回到短片封面', desktop ? icon('refresh', 17) : icon('close', 19));
      if (desktop) primeFeature();
      else {
        movie = false;
        film.preload = 'none';
        screen.classList.remove('watching');
      }
      if (ready) {
        syncFilm();
        playHero();
      }
    }

    function label(b, l, svg) {
      b.setAttribute('aria-label', l);
      b.title = l;
      b.innerHTML = svg;
    }
    function mediaUI() {
      const stopped = film.paused && !joinSheet;

      label(pause, stopped ? '播放短片' : '暂停短片', stopped ? icon('play', 15) : pauseMark);
      label(sound, film.muted ? '开启声音' : '静音', icon(film.muted ? 'speakerOff' : 'speaker', 18));
    }
    function syncFilm() {
      if (
        gone ||
        document.hidden ||
        active !== 3 ||
        manualPause ||
        unavailable ||
        (desktopEdition() ? !!turning || !!joinSheet || (!allowFilmMotion && stop()) : !movie && stop()) ||
        document.querySelector('dialog[open]')
      ) {
        film.pause();
        return;
      }
      cueSource(film, movie);
      film.play().catch((err) => {
        if (err.name === 'NotAllowedError') {
          film.muted = true;
          film.play().catch(() => {});
        }
      });
    }
    function mode(on) {
      movie = on;
      screen.classList.remove('daylight-finish');
      close.hidden = !on;
      screen.classList.toggle('watching', on);
      cueSource(film, on);
      film.currentTime = 0;
      film.muted = !on;
      manualPause = false;
      syncFilm();
      mediaUI();
    }
    watch.onclick = () => {
      mode(true);
      pause.focus({ preventScroll: true });
    };
    close.onclick = () => {
      if (desktopEdition()) {
        restartFeature();
        return;
      }
      mode(false);
      watch.focus({ preventScroll: true });
    };
    pause.onclick = () => {
      manualPause = !!joinSheet || !film.paused;
      clearJoin();
      if (desktopEdition()) allowFilmMotion = true;
      syncFilm();
      drawSurround();
      mediaUI();
    };
    sound.onclick = () => {
      film.muted = !film.muted;
      mediaUI();
    };
    seek.oninput = () => {
      clearJoin();
      if (film.readyState) film.currentTime = +seek.value;
    };
    film.ontimeupdate = () => {
      seek.value = String(film.currentTime || 0);
      $1('.film-timer').textContent = '00:' + stamp(Math.floor(film.currentTime));
      if (!desktopEdition() && !movie && film.currentTime > 12.75) film.currentTime = 0;
    };
    film.onplaying = () => {
      screen.classList.add('is-ready');
      mediaUI();
    };
    film.onpause = film.onvolumechange = mediaUI;
    film.onended = () => {
      if (desktopEdition()) {
        dissolveToStart();
        return;
      }
      mode(false);
    };
    film.onerror = () => {
      if (gone) return;
      unavailable = true;
      screen.classList.remove('is-ready', 'watching');
      watch.hidden = false;
      $1('.film-tools').hidden = true;
      watch.textContent = '换用 Chrome 或 Edge 播放';
      watch.disabled = true;
    };
    live(largeScreen, 'change', setFilmEdition);
    setFilmEdition();
    const overlayWatch = new MutationObserver(() => {
      playHero();
      syncFilm();
    });
    overlayWatch.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
    live(document, 'visibilitychange', () => {
      if (document.hidden) endIntro(false);
      playHero();
      syncFilm();
    });
    live(reduced, 'change', () => {
      if (desktopEdition()) {
        allowFilmMotion = false;
        syncFilm();
      }
    });
    live(window, 'pagehide', () => {
      film.pause();
      teaser.pause();
    });
    live(window, 'pageshow', () => {
      playHero();
      syncFilm();
    });
    onPageExit(() => {
      endIntro(false);
      overlayWatch.disconnect();
      cancelAnimationFrame(frame);
      curtain?.cancel();
      for (const v of [film, teaser]) {
        v.onplaying = v.onended = v.onerror = v.ontimeupdate = v.onpause = v.onvolumechange = null;
        v.pause();
        v.removeAttribute('src');
        v.load();
      }
    });

    function createSampleBook(button, names, onSelect, reduced) {
      const board = button.querySelector('.sample-book'),
        wire = board.querySelector('.wire');
      const rig = board.querySelector('.page-rig'),
        shade = board.querySelector('.book-shade');
      const pages = [...board.querySelectorAll('.book-page')];
      const cover = document.createElement('span');
      cover.className = 'folio-cover';
      cover.innerHTML =
        '<span class="cover-title"><small>THE GIFT EDIT</small>灵感手册</span><span class="cover-foot">礼想集</span>';
      wire.innerHTML = '<i></i>'.repeat(15);
      pages.forEach((page, i) => {
        const folio = document.createElement('span');
        folio.className = 'proof-line';
        folio.innerHTML =
          '<span class="proof-number">0' +
          (i + 1) +
          ' <small>/ 0' +
          pages.length +
          '</small></span><span class="proof-patches"></span><span class="proof-turn">翻页<span> →</span></span>';
        page.append(folio);
      });
      let current = 0,
        turn = [],
        pointer,
        dragged = false,
        revision = 0;
      function rest() {
        pages.forEach((el, i) => el.classList.toggle('selected', current === i));
        button.setAttribute(
          'aria-label',
          names[current] + '，第' + (current + 1) + '页。翻到下一页，' + names[(current + 1) % names.length]
        );
      }
      function stop() {
        revision++;
        for (const a of turn) {
          a.onfinish = null;
          a.cancel();
        }
        turn = [];
        rig.replaceChildren();
        rest();
      }
      // Each strip follows the tangent of the same curved sheet. Integrating its
      // angle keeps the paper length fixed as the free edge lifts over the binding.
      async function flip(sheet, duration, delay = 0, reverse = false) {
        const ticket = revision;
        const w = board.clientWidth;
        if (!w || reduced.matches || !rig.animate) {
          stop();
          return;
        }
        const pieces = w < 410 ? 12 : 18,
          step = w / pieces,
          frames = 44,
          poses = [],
          light = [];
        for (let i = 0; i < pieces; i++) {
          poses.push([]);
          light.push([]);
        }
        for (let k = 0; k <= frames; k++) {
          const t = k / frames;
          const angle = 1.5 * Math.PI * t ** 1.83;
          const bend = 0.64 * Math.sin(Math.min(Math.PI, angle));
          let x = 0,
            z = 0;
          for (let i = 0; i < pieces; i++) {
            const a = angle + bend * (((i + 0.5) * 2) / pieces - 1);
            const c = Math.cos(a),
              s = Math.sin(a);
            poses[i].push({
              transform:
                'translate3d(' + x.toFixed(2) + 'px,0,' + z.toFixed(2) + 'px) rotateY(' + (-a).toFixed(5) + 'rad)',
            });
            const luminance = Math.max(0, Math.min(1, 0.5 + 0.42 * Math.cos(a - 0.38)));
            const white = Math.round(196 + luminance * 60);
            const glaze =
              a < Math.PI * 0.5
                ? 'rgba(12,26,37,' + Math.max(0, 0.9 - luminance).toFixed(3) + ')'
                : 'rgba(' + white + ',' + (white + 1) + ',' + (white - 7) + ',.97)';
            light[i].push({ backgroundColor: glaze });
            x += step * c;
            z += step * s;
          }
        }
        const options = { duration, delay, fill: 'both', direction: reverse ? 'reverse' : 'normal' };
        rig.style.perspective = Math.round(w * 3.4) + 'px';
        const fragment = document.createDocumentFragment();
        for (let i = 0; i < pieces; i++) {
          const part = document.createElement('span'),
            face = sheet.cloneNode(true),
            glaze = document.createElement('span');
          part.className = 'leaf-strip';
          part.style.width = step + (i === pieces - 1 ? 0 : 1.1) + 'px';
          face.style.left = -i * step + 'px';
          face.style.width = w + 'px';
          glaze.className = 'leaf-light';
          part.append(face, glaze);
          fragment.append(part);
        }
        // Cloning an image can leave a blank sheet for one paint on a cold decoder.
        // Keep the original page in view until the strips and destination are ready.
        const images = [pages[current].querySelector('img'), ...fragment.querySelectorAll('img')];
        try {
          await Promise.all(images.map((img) => (img.decode ? img.decode() : Promise.resolve())));
        } catch {
          if (ticket === revision) stop();
          return;
        }
        if (ticket !== revision) return;
        if (board.clientWidth !== w || reduced.matches) {
          stop();
          return;
        }
        if (!reverse) rest();
        rig.replaceChildren(fragment);
        [...rig.children].forEach((part, i) => {
          turn.push(part.animate(poses[i], options), part.lastChild.animate(light[i], options));
        });
        const shadow = shade.animate(
          [
            { opacity: 0, transform: 'scaleX(1)' },
            { offset: 0.29, opacity: 0.63, transform: 'scaleX(1)' },
            { offset: 0.54, opacity: 0.46, transform: 'scaleX(.81)' },
            { offset: 0.76, opacity: 0, transform: 'scaleX(.08)' },
            { opacity: 0, transform: 'scaleX(.01)' },
          ],
          options
        );
        turn.push(shadow);
        shadow.onfinish = stop;
      }
      function open(delay = 240) {
        stop();
        if (!reduced.matches) flip(cover, 1090, delay);
      }
      function select(i, dir) {
        const old = current;
        stop();
        if (old === i) return;
        const reverse = dir ? dir < 0 : i < old;
        current = i;
        flip(pages[reverse ? i : old], reverse ? 670 : 800, 0, reverse);
      }
      function next(dir) {
        onSelect((current + dir + pages.length) % pages.length, dir);
      }
      button.addEventListener('click', (e) => {
        if (!dragged || e.detail === 0) next(1);
        dragged = false;
      });
      button.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        next(e.key === 'ArrowRight' ? 1 : -1);
      });
      button.addEventListener('pointerdown', (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        dragged = false;
        pointer = [e.clientX, e.clientY];
        button.setPointerCapture(e.pointerId);
      });
      button.addEventListener('pointermove', (e) => {
        if (pointer && e.isPrimary && Math.hypot(e.clientX - pointer[0], e.clientY - pointer[1]) > 10) dragged = true;
      });
      button.addEventListener('pointercancel', () => {
        pointer = null;
        dragged = true;
      });
      button.addEventListener('pointerup', (e) => {
        if (!pointer || !e.isPrimary) return;
        const dx = e.clientX - pointer[0],
          dy = e.clientY - pointer[1];
        pointer = null;
        dragged = dragged || Math.hypot(dx, dy) > 10;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.45) next(dx < 0 ? 1 : -1);
      });
      onPageExit(stop);
      live(window, 'resize', stop);
      live(window, 'pagehide', stop);
      rest();
      return { select, open, stop };
    }

    const bookButton = $1('.sector-photos'),
      tabs = all('.edition-tabs button'),
      editions = all('.editions>a');
    const sentences = [
      '把一缕香气带回家。想想 TA 常待的房间，再从清淡的花香、木香里选一种。',
      '选一张照片，留一段只有你们懂的声音。哪怕是一句平常的问候，也值得好好收藏。',
      '找一个都有空的下午，去做一对银戒，或把一团陶土捏成两只不一样的杯子。',
    ];
    editions.forEach((el, i) => {
      const p = document.createElement('p');
      p.textContent = sentences[i];
      $1('div', el).append(p);
      $1('span', el).textContent = '查看' + $1('span', el).textContent.replace(' · ', '礼物，共 ');
    });
    const book = createSampleBook(bookButton, ['香氛', '定制', '手作'], select, {
      get matches() {
        return stop();
      },
    });
    // Same deterministic, time-based paper simulation in the browser and in the film.
    // Positions and seconds are relative to the box opening, independent of display fps.
    function paperBurst(ctx, seconds, theme = 0, little = false) {
      const limit = little ? 1.46 : 2.36;
      const size = ctx.canvas.width;
      ctx.clearRect(0, 0, size, ctx.canvas.height);
      if (seconds < 0 || seconds > limit) return;
      const sat = (v) => Math.max(0, Math.min(1, v));
      const rand = (i) => {
        const v = Math.sin(i * 17.91 + 19.14) * 19397.1364;
        return v - Math.floor(v);
      };
      const palette = [
        ['#9a5924', '#dfa23e', '#ffed9c'],
        ['#bc7736', '#f5cb7d', '#fff6bd'],
        ['#843728', '#b83938', '#f5715a'],
        ['#346182', '#80a7c0', '#deebf4'],
        ['#987031', '#e7b658', '#fff3d0'],
        ['#bf9d5b', '#f9e1aa', '#fff9e8'],
      ];
      ctx.save();
      ctx.scale(size / 1000, ctx.canvas.height / 1000);
      const n = little ? 22 : 53;
      for (let i = 0; i < n; i++) {
        const seed = 311 * theme + 31 * i + 7;
        const k = (j) => rand(seed + j);
        const t = seconds - k(1) * 0.123;
        if (t <= 0) continue;
        const side = i % 2 === 0 ? -1 : 1,
          phi = k(2);
        const flight = t * (little ? 1.38 : 1);
        // Exponential drag with buoyant flutter. Heavier, edge-on pieces fall faster.
        const drag = 1.93 + k(3) * 0.76;
        const u = (1 - Math.exp(-drag * flight)) / drag;
        const terminal = 317 + 248 * k(4),
          air = 1.61 + 1.18 * k(5);
        const wind = 3.9 + 3.8 * k(6),
          theta = k(7) * 6.28318;
        const lift = (little ? 0.78 : 1) * (1190 + 1110 * k(8) - 231 * phi);
        const reach = (little ? 0.76 : 1) * (295 + phi * 744);
        const x =
          500 + side * (k(9) * 81 + reach * u) + flight * 13 + 21 * Math.sin(wind * flight + theta) * sat(flight * 1.4);
        const y =
          680 +
          k(10) * 26 -
          (lift * (1 - Math.exp(-air * flight))) / air +
          terminal * flight +
          14 * Math.sin(wind * flight + theta);
        const z = -0.16 + (k(11) - 0.3) * 0.42 * (1 - Math.exp(-4 * flight)),
          d = 1 / (1 - z);
        const xp = 500 + (x - 500) * d,
          yp = 500 + (y - 500) * d;
        const life = limit * (0.65 + 0.35 * k(12));
        const alpha =
          sat(t / 0.064) *
          sat((life - t) / 0.43) *
          sat((984 - yp) / 124) *
          sat((xp - 8) / 77) *
          sat((994 - xp) / 77) *
          sat(yp / 72);
        if (alpha <= 0.002) continue;
        const large = i % 10 === 1;
        const yaw = theta + flight * (6.3 + 6 * k(13)) * side,
          tilt = theta + flight * (3.1 + 5 * k(14)) * -side;
        const width = (large ? 6 : 4 + k(15) * 6.8) * d;
        const length = (large ? 42 + k(16) * 19 : 8 + k(17) * 13) * d;
        const tone = palette[(i + (theme === 2 ? 2 : 0)) % palette.length];
        ctx.save();
        ctx.translate(xp, yp);
        ctx.rotate(tilt);
        ctx.globalAlpha = alpha * (large ? 1 : 0.89);
        if (!large && i % 13 === 0) {
          const s = (7.6 + k(16) * 6) * d;
          ctx.scale(0.55 + 0.46 * Math.abs(Math.cos(yaw)), 1);
          ctx.fillStyle = tone[1];
          ctx.beginPath();
          for (let j = 0; j < 10; j++) {
            const r = j % 2 === 0 ? s : s * 0.47;
            ctx.lineTo(r * Math.cos(j * 0.62832), r * Math.sin(j * 0.62832));
          }
          ctx.closePath();
          ctx.fill();
        } else {
          const divisions = large ? 18 : 4;
          // A curled strip is split into small facets. The bright line follows its
          // projected normal instead of blinking on a timer.
          const bend = (large ? 8.2 : 2.3) * d;
          const hull = (j) => {
            const v = j / divisions;
            const normal = yaw + (large ? 5.74 : 1.33) * v;
            const xc = bend * Math.sin(normal),
              half = width * (0.18 + 0.82 * Math.abs(Math.cos(normal))) * 0.5;
            return [xc - half, xc + half, (v - 0.5) * length, normal];
          };
          for (let j = 0; j < divisions; j++) {
            const a = hull(j),
              b = hull(j + 1);
            const light = Math.cos(a[3] - 0.71);
            ctx.fillStyle = tone[light > 0.78 ? 2 : light < -0.6 ? 0 : 1];
            ctx.beginPath();
            ctx.moveTo(a[0], a[2]);
            ctx.lineTo(a[1], a[2]);
            ctx.lineTo(b[1], b[2] + 0.45);
            ctx.lineTo(b[0], b[2] + 0.45);
            ctx.closePath();
            ctx.fill();
          }
        }
        ctx.restore();
      }
      ctx.restore();
    }

    const album = $1('#album'),
      box = $1('.box-stage'),
      caseLid = $1('.case-lid'),
      caseFront = $1('.case-front');
    const contents = $1('.case-gifts'),
      repeat = $1('.unbox-again'),
      trims = all('.case-trim', box);
    const caseTitle = $1('#curated-heading'),
      caseKicker = $1('.album-copy .kicker');
    const smallScreenTitles = editions.map((el) => [
      $1('h3', el).textContent,
      $1('p', el).textContent,
      $1('span', el).textContent,
    ]);
    const themedCopy = [
      ['给忙碌的日子一点香气', '推开家门，闻到一缕熟悉的香气。清淡的花香，或是温暖的木香，哪一种更像 TA？'],
      ['把只有你们懂的事，做成礼物', '一段录音、一个小挂件，或一本写满小事的手账，都可以留住你们的故事。'],
      ['留一个下午，一起动手', '揉一团陶土，敲一对银戒，或者一起调一款香薰蜡烛。亲手做的，每一件都不同。'],
    ];
    // Gift id, transparent plate, cell, centre x/y, size, tilt and motion depth.
    const layouts = [
      [
        ['G008', 'scent', 0, 49.5, 50.8, 34, 5, 0.65],
        ['G034', 'scent', 2, 15.2, 45.7, 24, -16, 1.23],
        ['G037', 'scent', 1, 83.2, 35.6, 24, 4, 1.1],
        ['G053', 'scent', 3, 85.2, 68.4, 22.6, 10, 1.33],
      ],
      [
        ['G054', 'garden', 3, 50, 50.6, 37, -8, 0.64],
        ['G005', 'detail', 0, 15.9, 47, 26, 6, 1.15],
        ['G001', 'detail', 1, 81.6, 44, 27, 14, 1.39],
      ],
      [
        ['G049', 'studio', 0, 50, 51.2, 33, -5, 0.7],
        ['G052', 'studio', 2, 15.7, 48.6, 27, -12, 1.24],
        ['G053', 'scent', 3, 81, 33.9, 23.5, 9, 1.03],
        ['G005', 'detail', 0, 84.1, 67.6, 22, 12, 1.38],
      ],
    ];
    let boxParts = [],
      depthCall = 0,
      boxLift = 0,
      boxIndex = -1,
      boxSwipe = null,
      easingOut = 0;
    const housing = $1('.gift-housing', box);
    const shortNames = {
      G001: '定制挂件',
      G005: '手工礼物',
      G008: '香薰',
      G034: '护手霜礼盒',
      G037: '香薰蜡烛',
      G049: '陶艺体验',
      G052: '银饰手作',
      G053: '香薰蜡烛手作',
      G054: '语音唱片',
    };
    function requestBoxDepth() {
      if (!gone && desktopEdition() && !depthCall) depthCall = requestAnimationFrame(trackBoxDepth);
    }
    function trackBoxDepth() {
      depthCall = 0;
      if (!desktopEdition() || gone) return;
      const n = stop() ? 0 : clamp(album.getBoundingClientRect().top / Math.max(innerHeight, 1), -1, 1);
      boxLift = stop() || Math.abs(n - boxLift) > 0.67 ? n : boxLift + (n - boxLift) * 0.26;
      if (Math.abs(n - boxLift) < 0.00065) boxLift = n;
      const place = (el, x, y) => {
        const vx = (x * boxLift).toFixed(3),
          vy = (y * boxLift).toFixed(3);
        el.style.translate = boxLift === 0 ? 'none' : vx + '% ' + vy + '%';
      };
      for (const el of boxParts) place(el, el._drift[0], el._drift[1]);
      place(caseLid, -22, -33);
      place(trims[0], -105, 69);
      place(trims[1], 143, -48);
      if (!stop() && (turning || boxLift !== n)) requestBoxDepth();
    }
    function unwrapProducts(dir = 1, lag = 0, quick = false) {
      if (stop()) return;
      for (const [i, el] of boxParts.entries()) {
        const [, , , x, y, w, r] = layouts[boxIndex][i];
        const u = ((50 - x) * 100) / w,
          v = ((73 - y) * 100) / w;
        const from = 'translate3d(' + u + '%,' + v + '%,0) rotate(' + (-dir * 18 - r) + 'deg) scale(.21)';
        const exit = 'translate3d(' + u * 0.76 + '%,' + (v * 0.52 - 15) + '%,0) rotate(' + -r * 0.7 + 'deg) scale(.55)';
        const hover = 'translate3d(' + -u * 0.028 + '%,-4%,0) rotate(' + r * 0.18 + 'deg) scale(1.018)';
        move(
          el,
          [
            { opacity: 0, transform: from },
            { opacity: 0.98, transform: exit, offset: 0.27 },
            { opacity: 1, transform: hover, offset: 0.74 },
            { opacity: 1, transform: 'none' },
          ],
          (quick ? 738 : 996) + 44 * i,
          lag + i * (quick ? 42 : 66),
          'cubic-bezier(.23,.54,.18,1)'
        );
      }
      for (const [j, el] of trims.entries())
        move(
          el,
          [
            {
              opacity: 0,
              transform: 'translate3d(' + (j ? -1 : 1) * 110 + '%,9%,0) rotate(' + (j ? 135 : -64) + 'deg) scale(.42)',
            },
            { opacity: 1, transform: 'none' },
          ],
          1020,
          lag + 160 + 86 * j
        );
    }
    let replayTimer = 0;
    function cancelReplay() {
      clearTimeout(replayTimer);
      replayTimer = 0;
      silenceFoil();
      for (const el of [housing, caseLid, ...trims, ...boxParts]) motion.get(el)?.cancel();
    }
    function liftGift(dir = 1, t = 1) {
      if (!desktopEdition()) return;
      if (stop()) {
        if (!t) nextGiftTheme(1);
        return;
      }
      cancelReplay();
      requestBoxDepth();
      const delay = (turning ? 333 : 178) * t,
        closed = 'translate(0,195%) rotate(0)',
        rest = 'translate(-10%,0) rotate(-11deg)';
      const hold = 'translate3d(0,-18%,0) scale(1.18)';
      const start = () => {
        replayTimer = 0;
        move(
          housing,
          [
            { transform: hold, offset: 0 },
            { transform: hold, offset: 0.09, easing: 'ease-in-out' },
            {
              transform: 'translate3d(0,-15.5%,0) rotate(1.2deg) scale(1.13)',
              offset: 0.223,
              easing: 'cubic-bezier(.45,.06,.4,1)',
            },
            {
              transform: 'translate3d(0,-19%,0) rotate(-.5deg) scale(1.19)',
              offset: 0.32,
              easing: 'cubic-bezier(.3,.08,.2,1)',
            },
            { transform: 'translate3d(0,.72%,0) scale(.99)', offset: 0.88, easing: 'ease-in-out' },
            { transform: 'none' },
          ],
          1136,
          delay,
          'linear'
        );
        move(
          caseLid,
          [
            { transform: closed, offset: 0 },
            { transform: closed, offset: 0.221, easing: 'cubic-bezier(.38,.1,.24,1)' },
            { transform: 'translate(-13%,-6%) rotate(-16deg)', offset: 0.68, easing: 'cubic-bezier(.25,.3,.2,1)' },
            { transform: 'translate(-9.6%,2%) rotate(-9.5deg)', offset: 0.86, easing: 'ease-in-out' },
            { transform: rest, offset: 1 },
          ],
          1170,
          delay,
          'linear'
        );
        scatterPaper(delay + 361);
        move(
          $1('.case-shadow'),
          [
            { opacity: 0.52, transform: 'scaleX(.87)' },
            { opacity: 1, transform: 'none' },
          ],
          1050,
          delay
        );
        unwrapProducts(dir, delay + 508, false);
      };
      if (t) {
        start();
        return;
      }
      for (const el of [...boxParts, ...trims])
        move(
          el,
          [
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: 'translateY(24%) scale(.35)' },
            { opacity: 0, transform: 'scale(.1)' },
          ],
          446,
          0,
          'ease-in'
        );
      move(housing, [{ transform: 'none' }, { transform: hold }], 443, 0, 'cubic-bezier(.51,0,.3,1)');
      move(caseLid, [{ transform: rest }, { transform: closed }], 440, 0, 'cubic-bezier(.56,.11,.18,1)');
      replayTimer = setTimeout(() => {
        if (!gone && desktopEdition()) start();
      }, 422);
    }
    function unpackChoice(index) {
      if (index === boxIndex) {
        if (ready && active === 4) liftGift(1, 0);
        return;
      }
      if (replayTimer) cancelReplay();
      const switching = boxIndex >= 0 && ready && active === 4 && !stop();
      const before = boxParts;
      const old = $1('.case-out', contents);
      if (old) old.remove();
      if (easingOut) clearTimeout(easingOut);
      if (switching && before.length) {
        const outgoing = document.createElement('div');
        outgoing.className = 'case-out';
        outgoing.inert = true;
        outgoing.setAttribute('aria-hidden', 'true');
        contents.append(outgoing);
        for (const item of before) {
          outgoing.append(item);
          const here = getComputedStyle(item).transform;
          move(
            item,
            [
              { transform: here, opacity: getComputedStyle(item).opacity },
              { transform: 'translateY(15%) scale(.7)', opacity: 0 },
            ],
            220,
            0
          );
        }
        easingOut = setTimeout(() => {
          outgoing.remove();
          easingOut = 0;
        }, 242);
      } else contents.replaceChildren();
      const dir = index < boxIndex ? -1 : 1;
      boxIndex = chosenGiftBox = index;
      box.dataset.edit = String(index);
      box.setAttribute('aria-label', tabs[index].textContent + '灵感礼盒，点选礼物查看详情');
      caseFront.setAttribute('aria-label', '切换到' + tabs[(index + 1) % 3].textContent + '礼盒');
      boxParts = layouts[index].map(([id, plate, cell, x, y, size, r, k], i) => {
        const gift = album.ideaFor(id),
          link = document.createElement('a');
        link.className = 'case-item';
        link.href = gift.href;
        link.dataset.gift = id;
        link.setAttribute('aria-label', '查看' + gift.name);
        link.dataset.caption = shortNames[id] + ' ↗';
        link.style.left = x - size / 2 + '%';
        link.style.top = y - size / 2 + '%';
        link.style.width = size + '%';
        link.style.setProperty('--twist', r + 'deg');
        link.style.setProperty('--drift-time', 4.8 + 0.42 * i + 's');
        link._drift = [(x < 48 ? -1 : 1) * (i ? 104 : 41) * k, (i % 2 ? -35 : 26) * k];
        const span = document.createElement('span');
        span.className = 'gift-cutout';
        span.dataset.tray = plate;
        span.dataset.part = String(cell);
        link.append(span);
        contents.append(link);
        return link;
      });
      requestBoxDepth();
      if (switching) {
        move(
          caseLid,
          [
            { transform: 'translate(-10%,0) rotate(-11deg)' },
            { transform: 'translate(-11%,-5%) rotate(-14deg)', offset: 0.4 },
            { transform: 'translate(-10%,0) rotate(-11deg)' },
          ],
          760
        );
        unwrapProducts(dir, 110, true);
        scatterPaper(54, true);
      }
    }
    function updateBoxEdition() {
      const web = desktopEdition(),
        title = web ? '灵感礼盒' : '灵感手册';
      caseTitle.textContent = title;
      caseKicker.textContent = web ? 'THE GIFT BOX' : 'THE GIFT EDIT';
      names[4] = title;
      slides[1][4] = web ? '拆开灵感礼盒' : '翻开灵感手册';
      if (idx === 1) $1('#first-link span').textContent = slides[1][4];
      all('[data-jump="4"]', nav).forEach((node) => (node.textContent = title));
      for (const control of all('[data-jump="4"]', rail)) {
        control.setAttribute('aria-label', title);
        control.title = title;
        $1('span', control).textContent = title;
      }
      editions.forEach((el, i) => {
        $1('h3', el).textContent = web ? themedCopy[i][0] : smallScreenTitles[i][0];
        $1('p', el).textContent = web ? themedCopy[i][1] : smallScreenTitles[i][1];
        $1('span', el).textContent = web
          ? smallScreenTitles[i][2].replace('礼物，共 ', '礼物 · ')
          : smallScreenTitles[i][2];
      });
      if (!web) {
        silenceFoil();
        cancelAnimationFrame(depthCall);
        depthCall = 0;
        boxLift = 0;
        boxIndex = -1;
        contents.replaceChildren();
        boxParts = [];
        chosenGiftBox = 0;
      } else book.stop();
      select(web ? chosenGiftBox : 0);
    }
    const nextGiftTheme = (d) => select(mod(boxIndex + d, tabs.length), d);
    caseFront.onclick = () => nextGiftTheme(1);
    caseLid.onclick = repeat.onclick = () => liftGift(1, 0);
    live(box, 'keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      nextGiftTheme(e.key === 'ArrowLeft' ? -1 : 1);
      tabs[boxIndex].focus({ preventScroll: true });
    });
    for (const b of tabs)
      live(b, 'keydown', (e) => {
        if (!desktopEdition() || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
        e.preventDefault();
        nextGiftTheme(e.key === 'ArrowRight' ? 1 : -1);
        tabs[boxIndex].focus({ preventScroll: true });
      });
    live(
      box,
      'touchstart',
      (e) => {
        const s = e.touches[0];
        boxSwipe = e.touches.length === 1 ? [s.clientX, s.clientY] : null;
      },
      { passive: true }
    );
    live(
      box,
      'touchend',
      (e) => {
        if (!boxSwipe) return;
        const touch = e.changedTouches[0],
          dx = touch.clientX - boxSwipe[0],
          dy = touch.clientY - boxSwipe[1];
        boxSwipe = null;
        if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.45) nextGiftTheme(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );
    live(largeScreen, 'change', updateBoxEdition);
    live(window, 'scroll', requestBoxDepth, { passive: true });
    live(reduced, 'change', requestBoxDepth);
    live(
      contents,
      'click',
      (e) => {
        const a = e.target.closest('a.case-item');
        if (a) a.setAttribute('href', '#/' + album.ideaFor(a.dataset.gift).href);
      },
      true
    );
    onPageExit(() => {
      cancelAnimationFrame(depthCall);
      clearTimeout(easingOut);
      clearTimeout(replayTimer);
    });

    const flecks = $1('.paper-fleck', box),
      aura = $1('.box-radiance', box),
      ctx = flecks.getContext('2d');
    let foilFrame = 0,
      flashTimer = 0;
    function silenceFoil() {
      cancelAnimationFrame(foilFrame);
      foilFrame = 0;
      clearTimeout(flashTimer);
      motion.get(flecks)?.cancel();
      motion.get(aura)?.cancel();
      caseFront.classList.remove('shine-foil');
      if (ctx) ctx.clearRect(0, 0, flecks.width, flecks.height);
    }
    function scatterPaper(delay, small = false) {
      silenceFoil();
      if (stop() || !ctx || !desktopEdition()) return;
      const edge = Math.ceil(Math.min(1640, box.clientWidth * (window.devicePixelRatio || 1) * 1.18));
      if (!edge) return;
      if (flecks.width !== edge) flecks.width = flecks.height = edge;
      const length = small ? 1460 : 2360;
      const clock = move(flecks, [{ opacity: 1 }, { opacity: 1 }], length, delay, 'linear');
      if (!clock) return;
      const render = () => {
        foilFrame = 0;
        if (gone || active !== 4 || stop() || !desktopEdition() || clock.playState === 'idle') {
          silenceFoil();
          return;
        }
        const age = (clock.currentTime || 0) - delay;
        if (age >= 0) paperBurst(ctx, age / 1000, boxIndex, small);
        if (age < length) foilFrame = requestAnimationFrame(render);
      };
      foilFrame = requestAnimationFrame(render);
      move(
        aura,
        [
          { opacity: 0, transform: 'scale(.41,.05)', offset: 0 },
          { opacity: small ? 0.61 : 1, transform: 'scale(.82,.7)', offset: 0.22 },
          { opacity: 0.61, transform: 'scale(1.05,1)', offset: 0.57 },
          { opacity: 0, transform: 'scale(1.25,1.08)' },
        ],
        small ? 488 : 786,
        delay - 20,
        'linear'
      );
      if (!small)
        flashTimer = setTimeout(() => {
          if (!gone && active === 4) caseFront.classList.add('shine-foil');
        }, delay + 382);
    }
    live(document, 'visibilitychange', () => {
      if (document.hidden) silenceFoil();
    });
    onPageExit(silenceFoil);

    function select(index, dir) {
      if (desktopEdition()) {
        unpackChoice(index);
      } else {
        book.select(index, dir);
      }
      tabs.forEach((b, i) => {
        b.setAttribute('aria-pressed', String(index === i));
        editions[i].hidden = i !== index;
      });
      if (ready) rise(editions[index], 20, 55, 495);
    }
    tabs.forEach((b, n) => (b.onclick = () => select(n)));
    updateBoxEdition();
    const back = $1('.postcard'),
      flipLabel = $1('.reverse');
    function flip() {
      const turning = back.getAttribute('aria-pressed') !== 'true';
      back.setAttribute('aria-pressed', String(turning));
      $1('span', flipLabel).textContent = turning ? '查看正面' : '翻转礼物卡';
    }
    back.onclick = flipLabel.onclick = flip;
    function fan(lag) {
      all('.slips i').forEach((s, i) =>
        move(
          s,
          [
            { transform: 'translateX(6%) rotate(6deg)', opacity: 0.3 },
            { transform: 'translateX(0) rotate(var(--tilt))', opacity: 1 },
          ],
          1090 - i * 72,
          lag + i * 24
        )
      );
      move(
        $1('.paper-fan'),
        [{ transform: 'translate3d(0,27%,0) rotate(10deg) scale(.88)' }, { transform: 'none' }],
        850,
        lag
      );
      rise(flipLabel, 13, lag + 300, 550);
      all('.farewell-copy>*').forEach((el, i) => rise(el, 44, lag + 61 * i));
      rise($1('.footer-inner'), 30, lag + 328);
    }
    // Match the 700 ms scroll and separate entrance tracks for each chapter.
    function enter(n, dir, t = 1) {
      if (stop() || gone) return;
      const step = dir * 54;
      if (n === 0) {
        move($1('.panorama'), [{ transform: 'translateY(-5%) scale(1.12)' }, { transform: 'none' }], 1000);
        copyIn(120 * t, dir);
        rise($1('.hero-bottom'), 26, 225 * t);
      } else if (n === 1) {
        rise($1('.show-head'), step, 135 * t);
        if (artMode) {
          launchArt(dir, t);
          rise(rackBase, step * 0.72, 225 * t);
          return;
        }
        move(
          rack,
          [
            { transform: 'translateY(' + step + 'px) scale(.83)', opacity: 0.25 },
            { transform: 'none', opacity: 1 },
          ],
          910,
          155 * t
        );
        rise(rackBase, step * 0.72, 355 * t);
        spinUp(dir);
      } else if (n === 2) {
        all('.choose > *:not([hidden])').forEach((e, i) => rise(e, step * 0.78, (100 + 56 * i) * t, 740));
        move(
          $1('.letter-stage'),
          [
            { opacity: 0.25, transform: 'translate3d(11%,' + step + 'px,0) rotate(16deg) scale(.69)' },
            { opacity: 1, transform: 'none' },
          ],
          960,
          165 * t
        );
      } else if (n === 3) {
        move(
          $1('.film-stage'),
          [{ transform: desktopEdition() ? 'scale(1.026)' : 'scale(1.17)' }, { transform: 'none' }],
          1100,
          20
        );
        rise($1('.film-in .kicker'), step * 0.6, 136 * t);
        rise($1('.film-text'), step, 206 * t);
        rise($1('.film-tools'), step * 0.74, 279 * t);
      } else if (n === 4) {
        if (desktopEdition()) {
          liftGift(dir, t);
          all('.album-copy>*').forEach((el, i) => rise(el, step * 0.65, (130 + 61 * i) * t));
          return;
        }
        book.open(490 * t);
        move(
          bookButton,
          [{ transform: 'translate3d(-5%,' + step + 'px,0) rotate(-9deg) scale(.87)' }, { transform: 'none' }],
          840,
          110 * t
        );
        all('.album-copy>*').forEach((e, i) => rise(e, step * 0.68, (165 + 64 * i) * t));
      } else if (n === 5) fan(220 * t);
    }
    function mark(n) {
      if (active === n) return;
      if (active === 3) {
        film.pause();
        film.muted = true;
        clearJoin();
        if (movie && !desktopEdition()) {
          movie = false;
          screen.classList.remove('watching');
          close.hidden = true;
          manualPause = false;
        }
      }
      if (active === 4) {
        book.stop();
        silenceFoil();
        if (desktopEdition()) requestBoxDepth();
      }
      active = n;
      head.dataset.section = n;
      all('[data-jump]', rail)
        .concat(all('[data-jump]', nav))
        .forEach((b) => {
          if (+b.dataset.jump === n) b.setAttribute('aria-current', 'location');
          else b.removeAttribute('aria-current');
        });
      const navSaved = $1('a[href*="wishlist.html"]', nav);
      if (n === 5) navSaved.setAttribute('aria-current', 'location');
      else navSaved.removeAttribute('aria-current');
      if (n === 3 && desktopEdition()) primeFeature();
      else if (n === 3 && !manualPause && film.readyState) {
        film.currentTime = 0;
        film.muted = true;
      }
      playHero();
      syncFilm();
    }

    let lastWheel = -Infinity,
      energy = 0,
      tail = false,
      prevDelta = 0,
      wheelTarget = null,
      watchScroll = 0,
      actionAfter = null;
    function stops() {
      const h = innerHeight,
        end = Math.max(0, root.scrollHeight - h);
      let list = [];
      scenes.forEach((p, n) => {
        const y = clamp(Math.round(p.getBoundingClientRect().top + scrollY), 0, end);
        const extra = Math.min(end - y, Math.round(p.getBoundingClientRect().height) - h);
        list.push({ n, y });
        if (extra > Math.max(56, h * 0.11)) {
          let length = Math.ceil(extra / (h * 0.8));
          for (let j = 1; j <= length; j++) list.push({ n, y: y + Math.round((extra * j) / length) });
        }
      });
      return list;
    }
    function locate(animate = true) {
      if (turning || gone) return;
      const y = innerHeight * 0.45;
      let n = 0;
      scenes.forEach((p, j) => {
        if (p.getBoundingClientRect().top <= y) n = j;
      });
      if (scrollY + innerHeight >= root.scrollHeight - 2) n = 5;
      if (n !== active) {
        const dir = n < active ? -1 : 1;
        mark(n);
        if (animate && ready && !opening) enter(n, dir, 0.37);
      }
    }
    function finish() {
      if (turning) {
        const old = turning;
        turning = null;
        old.onfinish = null;
        old.cancel();
      }
      body.classList.remove('book-turn');
      turnTo = -1;
      locate(false);
      if (desktopEdition() && active === 3) syncFilm();
      const done = actionAfter;
      actionAfter = null;
      if (done && !gone) done();
    }
    function turn(dest, complete) {
      if (!dest || gone) return;
      if (turning) finish();
      endIntro(false);
      const from = scrollY,
        dy = dest.y - from,
        dir = Math.sign(dy),
        source = active;
      actionAfter = complete;
      if (Math.abs(dy) < 2) {
        finish();
        return;
      }
      all('.quick-field[open]').forEach((d) => (d.open = false));
      if (
        document.activeElement.closest?.('.scene') &&
        !document.activeElement.closest?.('.scene')?.contains(scenes[dest.n])
      )
        document.activeElement.blur();
      const ms = Math.abs(dy) < innerHeight * 0.42 ? 440 : Math.abs(dy) > innerHeight * 1.45 ? 910 : 700;
      body.classList.add('book-turn');
      scrollTo({ top: dest.y, behavior: 'instant' });
      const offset = scrollY - from;
      if (stop()) {
        mark(dest.n);
        finish();
        return;
      }
      turnTo = dest.n;
      turning = strip.animate(
        [{ transform: 'translate3d(0,' + offset + 'px,0)' }, { transform: 'translate3d(0,0,0)' }],
        { duration: ms, easing: 'cubic-bezier(.25,.1,.25,1)', fill: 'both' }
      );
      turning.onfinish = finish;
      if (desktopEdition() && (source === 4 || dest.n === 4)) requestBoxDepth();
      if (artMode && (source === 1 || dest.n === 1)) queueDepth();
      mark(dest.n);
      if (source !== dest.n) enter(dest.n, dir);
      tail = true;
      energy = 0;
    }
    function step(dir) {
      if (turning) return;
      const s = stops();
      turn(dir > 0 ? s.find((p) => p.y > scrollY + 5) : s.reverse().find((p) => p.y < scrollY - 5));
    }
    const busy = () => !!$1('dialog[open]');
    function onWheel(e) {
      if (
        e.defaultPrevented ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        busy() ||
        !e.deltaY ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
        !e.cancelable
      )
        return;
      if (opening) endIntro(false);
      if (
        !wide.matches ||
        stop() ||
        e.target.closest('input[type=number],select,textarea,.quick-panel,.search-assist,[contenteditable=true]')
      )
        return;
      e.preventDefault();
      const now = performance.now(),
        gap = now - lastWheel,
        amount = e.deltaY * (e.deltaMode === 1 ? 22 : e.deltaMode === 2 ? innerHeight : 1);
      lastWheel = now;
      const flip = amount * prevDelta < 0,
        renewed = Math.abs(amount) > Math.abs(prevDelta) * 1.65 && Math.abs(amount) > 15;
      prevDelta = amount;
      if (turning) {
        tail = true;
        energy = 0;
        return;
      }
      if (gap > 142 || flip || renewed) {
        energy = 0;
        tail = false;
      }
      if (tail) return;
      energy += amount;
      if (Math.abs(energy) < 11) return;
      step(Math.sign(energy));
      energy = 0;
    }
    function onKeys(e) {
      if (e.defaultPrevented || busy() || e.metaKey || e.ctrlKey || e.altKey) return;
      if (opening) {
        endIntro(false);
        if (e.key === 'Escape') return;
      }
      if (e.key === 'Escape' && movie && active === 3) {
        if (desktopEdition()) {
          manualPause = true;
          film.pause();
          mediaUI();
        } else mode(false);
        return;
      }
      if (
        !wide.matches ||
        stop() ||
        e.target.closest('input,select,textarea,.quick-panel,.search-assist,[contenteditable=true]')
      )
        return;
      if (e.key === ' ' && e.target.closest('button,summary,a')) return;
      if (e.key === 'Tab' && turning) {
        finish();
        return;
      }
      if (!['PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', ' ', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      if (turning) return;
      if (e.key === 'Home' || e.key === 'End') {
        const s = stops();
        turn(s[e.key === 'Home' ? 0 : s.length - 1]);
        return;
      }
      step(e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey) ? -1 : 1);
    }
    function go(n, fn) {
      if (turning) finish();
      turn(
        stops().find((s) => s.n === n),
        fn
      );
    }
    live(
      document,
      'click',
      (e) => {
        if (e.button || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || busy()) return;
        const button = e.target.closest("[data-jump],.fine-print a[href='#top'],.site-header a.brand");
        if (!button) return;
        e.preventDefault();
        e.stopPropagation();
        go(
          Number(button.dataset.jump || 0),
          button.matches('.nav-search') ? () => $1('#gift-query').focus({ preventScroll: true }) : null
        );
      },
      true
    );
    live(window, 'wheel', onWheel, { passive: false });
    live(document, 'keydown', onKeys);
    live(
      window,
      'touchmove',
      () => {
        if (opening) endIntro(false);
      },
      { passive: true }
    );
    live(
      window,
      'scroll',
      () => {
        if (!turning && !watchScroll)
          watchScroll = requestAnimationFrame(() => {
            watchScroll = 0;
            locate();
          });
      },
      { passive: true }
    );
    live(
      window,
      'resize',
      () => {
        const returnTo = turnTo >= 0 ? turnTo : active;
        if (turning) finish();
        tail = false;
        energy = 0;
        if (desktopEdition() && wide.matches && ready && returnTo >= 0 && !busy() && !gone) {
          const point = stops().find((p) => p.n === returnTo);
          if (point && Math.abs(point.y - scrollY) > 1) scrollTo({ top: point.y, behavior: 'instant' });
        }
        locate(false);
      },
      { passive: true }
    );
    live(wide, 'change', () => root.classList.toggle('gift-paged', wide.matches));
    live(reduced, 'change', () => {
      manualMotion = false;
      if (stop()) {
        endIntro(false);
        finish();
        togglePlay(false);
        motion.forEach((a) => a.cancel());
      }
      offerMotion();
    });
    root.classList.toggle('gift-paged', wide.matches);
    function offerMotion() {
      $1('#motion-on')?.remove();
      if (!reduced.matches || manualMotion) return;
      const control = document.createElement('button');
      control.type = 'button';
      control.id = 'motion-on';
      control.textContent = '开启翻屏动效';
      control.onclick = () => {
        manualMotion = true;
        control.remove();
        if (active === 0) {
          togglePlay(true);
          intro();
        } else enter(active, 1, 0.5);
      };
      $1('.head-tools').prepend(control);
    }
    offerMotion();
    window.finishChapter = finish;
    onPageExit(() => {
      if (turning) turning.cancel();
      cancelAnimationFrame(watchScroll);
      delete window.finishChapter;
    });
    if (desktopEdition() && active === 4) requestBoxDepth();
    if (desktopEdition()) {
      const chapter = new URLSearchParams(location.search).get('section');
      if (chapter === 'birthday') {
        setSlide(2, true);
        first = false;
      }
      if (chapter === 'match' || chapter === 'story' || chapter === 'gifts' || chapter === 'box') {
        const point = stops().find(
          (p) => p.n === (chapter === 'match' ? 2 : chapter === 'gifts' ? 1 : chapter === 'box' ? 4 : 3)
        );
        if (point) scrollTo({ top: point.y, behavior: 'instant' });
      }
    }
    locate(false);
    ready = true;
    if (desktopEdition() && active === 4 && !previous && !stop()) liftGift(1, 0.55);
    if (first && active === 0 && !stop() && !previous) {
      intro();
    } else if (active === 0 && previous !== 'detail.html') copyIn(45);
    if (stop()) togglePlay(false);
    requestAnimationFrame(() => {
      if (!gone) locate(false);
    });
  }

  return bindLetters;
}
