startGiftSite(
  giftViews,
  giftImages,
  function (location, history, localStorage, sessionStorage, __GIFT_TEMPORARY__, __GIFT_PORTABLE__) {
    // 应用入口。礼物数据见 data/gifts.js，各页面按内部模块注释分段。
    const localScriptUrl = document.currentScript.src;
    (() => {
      var __defProp = Object.defineProperty;
      var __getOwnPropNames = Object.getOwnPropertyNames;
      var __glob = (map) => (path) => {
        var fn = map[path];
        if (fn) return fn();
        throw new Error('Module not found in bundle: ' + path);
      };
      var __esm = (fn, res) =>
        function () {
          return (fn && (res = (0, fn[__getOwnPropNames(fn)[0]])((fn = 0))), res);
        };
      var __export = (target, all2) => {
        for (var name in all2) __defProp(target, name, { get: all2[name], enumerable: !0 });
      };

      // <define:__GIFT_DATA__>
      var define_GIFT_DATA_default,
        init_define_GIFT_DATA = __esm({
          '<define:__GIFT_DATA__>'() {
            define_GIFT_DATA_default = giftCatalogue;
          },
        });

      // js/icons.js
      var lines,
        icon,
        init_icons = __esm({
          'js/icons.js'() {
            init_define_GIFT_DATA();
            ((lines = {
              play: '<path fill="currentColor" d="M6 4q0-2 2-1l13 8q1.5 1 0 2L8 21q-2 1-2-1Z"/>',
              speaker: '<path d="M3 9h4l5-4v14l-5-4H3zM15.6 8.4a5 5 0 0 1 0 7.2M18.5 5.5a9 9 0 0 1 0 13"/>',
              speakerOff: '<path d="M3 9h4l5-4v14l-5-4H3zM16.5 9.5l5 5m0-5-5 5"/>',
              user: '<circle cx="12" cy="7.5" r="4"/><path d="M4 21v-1a8 6 0 0 1 16 0v1"/>',
              close: '<path d="M6 6l12 12M6 18 18 6"/>',
              heart:
                '<path d="M20.5 4.9a5.6 5.6 0 0 0-8 0l-.5.6-.6-.6A5.6 5.6 0 0 0 3.5 13l8.5 8.1 8.5-8.1a5.8 5.8 0 0 0 0-8.1Z"/>',
              dice: '<g transform="rotate(-14 12 12)"><rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3" d="M8 8h.01M16 16h.01M12 12h.01"/></g>',
              refresh: '<path d="M3 10a9 9 0 0 1 15-5l3 3M21 3v5h-5M21 14a9 9 0 0 1-15 5l-3-3M3 21v-5h5"/>',
              next: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
              down: '<path d="m6 9 6 6 6-6"/>',
              recipient:
                '<circle cx="9" cy="8" r="3.6"/><path d="M2 20a7 6 0 0 1 14 0M16 5a3.2 3.2 0 0 1 0 6.1M18 14a6 6 0 0 1 4 6"/>',
              occasion:
                '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 15h1m4 0h1"/>',
              tags: '<path d="M10.5 3c.5 6 2.4 8.6 8.5 9-6.1.6-8 3-8.5 9-.7-6-2.7-8.4-8.5-9 5.8-.5 7.8-3 8.5-9ZM19 1v6m-3-3h6M19 17v4m-2-2h4"/>',
              budget:
                '<path d="M19 9V6a1 1 0 0 0-1-1H6a3 3 0 0 0-3 3v10a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2M21 13h-4a1.7 1.7 0 1 0 0 3.4h4"/>',
              search: '<circle cx="10.5" cy="10.5" r="7.2"/><path d="m16 16 5 5"/>',
              check: '<path d="m5 12 5 5L20 6"/>',
              warn: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 3v.2"/>',
            }),
              (icon = (name, size = 20) =>
                `<svg aria-hidden="true" class="ico ico-${name}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${lines[name]}</svg>`));
          },
        });

      // js/routes.js
      function url(page, params2 = {}) {
        if (!Object.hasOwn(pages, page)) throw new Error('未知页面');
        let q = new URLSearchParams();
        for (let [k, v] of Object.entries(params2))
          for (let x of Array.isArray(v) ? v : [v]) x != null && x !== '' && q.append(k, String(x));
        return pages[page] + (q.size ? '?' + q : '');
      }
      function safeReturn(value, fallback2 = 'browse.html') {
        return typeof value != 'string' || !Object.values(pages).includes(value.split('?')[0]) || value.includes('#')
          ? fallback2
          : value;
      }
      var pages,
        params,
        init_routes = __esm({
          'js/routes.js'() {
            init_define_GIFT_DATA();
            pages = Object.freeze({
              home: 'index.html',
              browse: 'browse.html',
              detail: 'detail.html',
              search: 'search.html',
              feedback: 'feedback.html',
              inspiration: 'inspiration.html',
              submit: 'submit.html',
              wishlist: 'wishlist.html',
              compare: 'compare.html',
            });
            params = () => new URLSearchParams(location.search);
          },
        });

      // js/common.js
      function showToast(message) {
        document.querySelector('.toast')?.remove();
        let el = document.createElement('div');
        ((el.className = 'toast'),
          (el.role = 'status'),
          (el.textContent = message),
          document.body.append(el),
          setTimeout(() => el.remove(), 2600));
      }
      function initShell() {
        let active = document.body.dataset.nav,
          page = document.body.dataset.page,
          header = $('#site-header');
        ((header.className = 'site-header'),
          (header.innerHTML = `
    <a class="skip-content" href="#main">跳到主要内容</a>
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="礼想集首页"><span class="logo-art"><img data-local-src="assets/logo.png" alt=""></span><span class="wordmark">礼想集</span></a>
      <nav class="nav" aria-label="全站导航">${navItems.map(([p, t]) => `<a href="${url(p)}" ${p === active ? 'class="active" aria-current="' + (p === page ? 'page' : 'location') + '"' : ''}>${t}${p === 'wishlist' ? '<span id="saved-count" hidden></span>' : ''}</a>`).join('')}</nav>
      <div class="head-tools"><button type="button" id="surprise" aria-haspopup="dialog">${icon('dice', 19)}<span>随机灵感</span></button>
      <button type="button" id="my-account" aria-haspopup="dialog" aria-label="我的礼想集">${icon('user', 19)}<span>我的</span></button></div>
    </div><button type="button" id="connection-notice" hidden></button>`));
        const menu = header.querySelector('.nav');
        const more = document.createElement('button');
        more.type = 'button';
        more.className = 'mobile-more';
        more.textContent = '更多';
        const compact = matchMedia('(max-width: 615px)');
        function expand(value) {
          more.setAttribute('aria-expanded', String(value));
          menu.classList.toggle('expanded', value);
        }
        function updateMenu() {
          expand(false);
          if (compact.matches) menu.append(more);
          else more.remove();
        }
        updateMenu();
        onPage(compact, 'change', updateMenu);
        more.onclick = () => expand(!menu.classList.contains('expanded'));
        onPage(document, 'click', (event) => {
          if (event.target !== more && menu.classList.contains('expanded')) expand(false);
        }, true);
        onPage(header, 'keydown', (event) => {
          if (event.key === 'Escape' && menu.classList.contains('expanded')) {
            expand(false);
            more.focus({ preventScroll: true });
          }
        });
        onPage(header, 'focusout', (event) => {
          if (event.relatedTarget && !header.contains(event.relatedTarget)) expand(false);
        });
        let footer = $('#site-footer');
        ((footer.className = page === 'home' ? 'site-footer scene' : 'site-footer'),
          (footer.innerHTML =
            (page === 'home'
              ? `<div class="wrap farewell">
        <div class="farewell-copy">
          <p class="kicker">YOUR COLLECTION</p>
          <h2>我的礼想集<span>。</span></h2>
          <p>把心动的几件放进清单，慢慢选。</p>
          <div class="actions"><a class="action shine" href="wishlist.html">候选清单 ${icon('next', 18)}</a>
          <a class="action outline" href="submit.html">分享灵感 ${icon('next', 18)}</a></div>
          <div id="memory"></div>
        </div>
        <div class="paper-fan">
          <div class="slips" aria-hidden="true">${['#618793', '#90b6bc', '#c8d9cb', '#ffe2a7', '#c1dcec'].map((color, i) => '<i style="--tilt:' + (i * 5 - 22) + 'deg;--ink:' + color + '"></i>').join('')}</div>
          <button class="postcard" aria-pressed="false" aria-label="翻转礼物卡">
            <span class="postcard-front"><span class="logo-art"><img data-local-src="assets/logo.png" alt=""></span>
            <b>礼想集</b><em>Thoughtful gifts, gathered.</em><span class="silk"></span><span class="silk-cross"></span></span>
            <span class="postcard-back"><small>Dear you,</small><b>给平常的一天，<br>系个蝴蝶结。</b><em>礼想集</em></span>
          </button>
          <button class="reverse">${icon('refresh', 16)}<span>翻转礼物卡</span></button>
        </div>
      </div>`
              : '') +
            `<div class="container footer-inner">
      <a href="index.html" class="copyright"><img data-local-src="assets/logo.png" alt="礼想集 · Thoughtful gifts, gathered" width="108" height="81"></a>
      <div class="footer-group"><strong>探索礼物</strong><a href="browse.html">礼物分类</a><a href="inspiration.html">送礼故事</a></div>
      <div class="footer-group"><strong>我的礼想集</strong><a href="wishlist.html">候选清单</a><a href="submit.html">分享灵感</a></div>
      <div class="footer-group"><strong>使用帮助</strong><button type="button" id="how-to">如何选礼</button><button type="button" id="privacy">数据与隐私</button></div>
      <div class="fine-print"><span>© 2026 礼想集<span class="price-notice">价格仅供参考，购买前请确认具体款式。</span></span><a href="#top">返回顶部 ${icon('next', 16)}</a></div>
    </div>`));
      }
      function priceRange(g) {
        let { price_min: low, price_max: high } = g;
        return !Number.isFinite(low) || !Number.isFinite(high)
          ? g.price_note || '暂无参考价格'
          : (low === high ? String(low) : low + '–' + high) + ' 元';
      }
      function pictureClass(g) {
        return ['G009', 'G011', 'G049', 'G051', 'G052', 'G053', 'G054', 'G055', 'G056', 'G057'].includes(g.id)
          ? 'full-photo'
          : 'framed-photo';
      }
      function renderGiftCard(g, { returnTo, budgetNote = '', matchNote: matchNote2 = '' } = {}) {
        let href = esc(url('detail', { id: g.id, from: returnTo })),
          pic =
            typeof g.imagePath == 'string' && /^assets\/images\/[\w.-]+$/.test(g.imagePath)
              ? `<img class="${pictureClass(g)}" data-local-src="${esc(g.imagePath)}" alt="${esc(g.name)}" loading="lazy" decoding="async">`
              : '<span>暂无图片</span>',
          tags = [...(g.tags ?? [])];
        return (
          tags.includes('实用') && tags.unshift(...tags.splice(tags.indexOf('实用'), 1)),
          `<article class="gift-card">
        <a class="gift-image" href="${href}">${pic}</a>
        <button type="button" class="save-heart" data-add-gift="${esc(g.id)}" data-gift-name="${esc(g.name)}" aria-label="将${esc(g.name)}加入候选">加入候选</button>
        <div class="gift-body">
          <h3><a href="${href}">${esc(g.name)}</a></h3>
          <div class="price">${esc(priceRange(g))}${budgetNote ? `<small class="budget-note">${esc(budgetNote)}</small>` : ''}</div>
          <div class="tags">${tags
            .slice(0, 3)
            .map((t) => `<span class="tag">${esc(t)}</span>`)
            .join('')}</div>
          <p>${esc(g.reason || g.description)}</p>
          ${matchNote2 ? `<div class="gift-match-note"><strong>匹配信息</strong><span>${esc(matchNote2)}</span></div>` : ''}
          <div class="gift-card-actions"><a href="${href}">查看详情 ${icon('next', 16)}</a></div>
        </div>
    </article>`
        );
      }
      var $,
        esc,
        navItems,
        init_common = __esm({
          'js/common.js'() {
            init_define_GIFT_DATA();
            init_icons();
            init_routes();
            (($ = (s, base = document) => base.querySelector(s)),
              (esc = (v) =>
                String(v ?? '').replace(
                  /[&<>"']/g,
                  (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
                )));
            navItems = [
              ['home', '首页'],
              ['browse', '挑礼物'],
              ['inspiration', '投稿灵感'],
              ['wishlist', '候选清单'],
            ];
          },
        });

      // js/data.js
      function all() {
        return (
          cache ??
          (cache = Promise.all([load('gifts'), load('taxonomy'), load('gift-extra')]).catch((e) => {
            throw ((cache = void 0), e);
          }))
        );
      }
      async function getGifts() {
        let [g, , x] = await all();
        return structuredClone(
          g.map((item) => ({
            ...item,
            imagePath: x[item.id]?.imagePath ?? null,
            reason: x[item.id]?.reason ?? null,
            caution: x[item.id]?.caution ?? null,
          }))
        );
      }
      async function getTaxonomy() {
        let [, t] = await all();
        return structuredClone(t);
      }
      async function getGiftById(id) {
        return (await getGifts()).find((g) => g.id === id) ?? null;
      }
      async function getGiftView(id) {
        return getGiftById(id);
      }
      function budgetMatches(g, min, max = null) {
        return (
          typeof g.price_min == 'number' &&
          typeof g.price_max == 'number' &&
          g.price_max >= min &&
          (max === null || g.price_min < max)
        );
      }
      var load,
        cache,
        init_data = __esm({
          'js/data.js'() {
            init_define_GIFT_DATA();
            load =
              typeof define_GIFT_DATA_default < 'u'
                ? (name) => Promise.resolve(define_GIFT_DATA_default[name])
                : (name) =>
                    fetch(new URL('../data/' + name + '.json', localScriptUrl), { cache: 'no-store' }).then((r) => {
                      if (!r.ok) throw new Error('数据加载失败：' + name);
                      return r.json();
                    });
          },
        });

      // js/interaction-ui.js
      async function getPostFacets() {
        let t = await getTaxonomy();
        return {
          recipient: t.recipient,
          occasion: t.occasion,
          tags: t.tags.filter((x) => !attributes.includes(x)),
          attributes,
        };
      }
      function tagPicker(key2, label, options) {
        return (
          '<div class="ix-field"><span class="ix-label">' +
          esc(label) +
          '</span><details class="ix-select" data-picker="' +
          esc(key2) +
          '"><summary>选择标签</summary><div class="ix-options">' +
          options
            .map(
              (x) =>
                '<label><input type="checkbox" name="' + esc(key2) + '" value="' + esc(x) + '">' + esc(x) + '</label>'
            )
            .join('') +
          '</div></details><div class="ix-picker-preview" aria-live="polite"></div></div>'
        );
      }
      function selectedTags(root) {
        return Object.fromEntries(
          facets.map(([k]) => [k, [...root.querySelectorAll('input[name="' + k + '"]:checked')].map((x) => x.value)])
        );
      }
      function updatePicker(el) {
        let values = [...el.querySelectorAll('input:checked')].map((x) => x.value);
        ((el.querySelector('summary').textContent = values.length ? '已选 ' + values.length + ' 项' : '选择标签'),
          (el.parentElement.querySelector('.ix-picker-preview').innerHTML = values
            .map((x) => '<span>' + esc(x) + '</span>')
            .join('')));
      }
      function tagsHtml(values) {
        return (
          '<div class="ix-tags">' +
          [...new Set(values.filter(Boolean))].map((x) => '<span>' + esc(x) + '</span>').join('') +
          '</div>'
        );
      }
      function listTitle(list) {
        if (!list) return '';
        let name = list.name.trim(),
          recipient = list.recipient.trim();
        return name.startsWith(recipient + ' · ') || name.startsWith(recipient + '·') || name === recipient
          ? name
          : recipient + ' · ' + name;
      }
      function giftTags(g) {
        return [
          ...(g.tags ?? []),
          ...(g.custom === '是' ? ['可定制'] : g.custom === '部分款式' ? ['部分款式可定制'] : []),
        ];
      }
      function thumb(g) {
        let p = g?.imagePath;
        return (
          '<div class="ix-thumb">' +
          (typeof p == 'string' && /^assets\/images\/[\w.-]+$/.test(p)
            ? '<img data-local-src="' + esc(p) + '" alt="' + esc(g.name) + '" loading="lazy" decoding="async">'
            : '<span>暂无图片</span>') +
          '</div>'
        );
      }
      function breadcrumb(items) {
        return (
          '<nav class="ix-crumb" aria-label="当前位置"><a href="index.html">首页</a>' +
          items
            .map(
              ([name, href]) =>
                '<span aria-hidden="true">/</span>' +
                (href
                  ? '<a href="' + esc(href) + '">' + esc(name) + '</a>'
                  : '<span aria-current="page">' + esc(name) + '</span>')
            )
            .join('') +
          '</nav>'
        );
      }
      function emptyState(title, desc, href, label) {
        return (
          '<div class="ix-empty"><span class="ix-empty-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8H8a3 3 0 1 1 3-3zM12 8h4a3 3 0 1 0-3-3z"/></svg></span><h3>' +
          esc(title) +
          '</h3><p class="ix-sub">' +
          esc(desc) +
          '</p>' +
          (href ? '<a class="btn btn-primary" href="' + esc(href) + '">' + esc(label) + '</a>' : '') +
          '</div>'
        );
      }
      function dialog(title, body) {
        if (!document.querySelector('link[data-interaction-style]')) {
          let link = document.createElement('link');
          ((link.rel = 'stylesheet'),
            (link.href = new URL('../css/interaction.css', localScriptUrl).href),
            (link.dataset.interactionStyle = '1'),
            document.head.append(link));
        }
        let d = document.createElement('dialog');
        return (
          (d.className = 'ix-dialog'),
          d.setAttribute('aria-label', title),
          (d.innerHTML =
            '<div class="ix-stack"><div class="ix-dialog-heading"><h2>' +
            esc(title) +
            '</h2><button type="button" class="ix-dialog-close" data-close aria-label="关闭弹窗">×</button></div>' +
            body +
            '</div>'),
          document.body.append(d),
          d.addEventListener('close', () => d.remove(), { once: !0 }),
          d.querySelectorAll('[data-close]').forEach((b) => (b.onclick = () => d.close())),
          d.showModal(),
          d
        );
      }
      function setError(el, message) {
        el.textContent = message ?? '';
        let input = el.closest('.ix-field')?.querySelector('input,textarea');
        input &&
          (input.setAttribute('aria-invalid', String(!!message)),
          el.id && input.setAttribute('aria-describedby', el.id));
      }
      function formatDate(iso) {
        let d = new Date(iso);
        return Number.isNaN(d.valueOf()) ? '' : d.toLocaleDateString('zh-CN');
      }
      var facets,
        attributes,
        priceLabel,
        init_interaction_ui = __esm({
          'js/interaction-ui.js'() {
            init_define_GIFT_DATA();
            init_common();
            init_data();
            ((facets = [
              ['recipient', '收礼对象'],
              ['occasion', '适用场合'],
              ['tags', '兴趣爱好'],
              ['attributes', '通用属性'],
            ]),
              (attributes = ['实用', '定制', '便携', '创意', '纪念', '氛围感']));
            priceLabel = priceRange;
          },
        });

      // js/page-events.js
      function beginPage() {
        (controller?.abort(), typeof AbortController < 'u' && (controller = new AbortController()));
      }
      function onPage(target, type, listener, options = {}) {
        let opts = typeof options == 'boolean' ? { capture: options } : options;
        target.addEventListener(type, listener, controller ? { ...opts, signal: controller.signal } : opts);
      }
      function onPageExit(callback) {
        controller?.signal.addEventListener('abort', callback, { once: !0 });
      }
      var controller,
        init_page_events = __esm({
          'js/page-events.js'() {
            init_define_GIFT_DATA();
          },
        });

      // js/storage.js
      function scopedKey(key2) {
        return owner ? 'lixiangji:account:' + owner + ':' + key2 : key2;
      }
      function useAccount(id, adapter) {
        ((owner = id || ''), (listStore = adapter));
      }
      function get(key2) {
        try {
          return localStorage.getItem(key2);
        } catch {
          return ((temporary = !0), fallback.get(key2) ?? null);
        }
      }
      function set(key2, value) {
        try {
          localStorage.setItem(key2, value);
        } catch (error) {
          if (error.name === 'QuotaExceededError')
            throw new Error('浏览器存储空间已满，请先导出清单并清理不需要的数据。');
          if (error.name !== 'SecurityError') throw error;
          ((temporary = !0), fallback.set(key2, value));
        }
      }
      function read(key2, defaultValue) {
        if (listStore && key2 === 'lists') return listStore.read();
        let raw = get(scopedKey(prefix + key2));
        if (raw === null) return structuredClone(defaultValue);
        try {
          return JSON.parse(raw);
        } catch {
          throw new Error('本机记录格式异常，请在数据管理中检查记录。');
        }
      }
      function write(key2, value) {
        return (
          listStore && key2 === 'lists' ? listStore.write(value) : set(scopedKey(prefix + key2), JSON.stringify(value)),
          key2 === 'lists' &&
            typeof document < 'u' &&
            typeof CustomEvent < 'u' &&
            document.dispatchEvent(new CustomEvent('gift-lists')),
          value
        );
      }
      function newId(prefix3) {
        return (
          prefix3 +
          '-' +
          (globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + '-' + Math.random().toString(36).slice(2))
        );
      }
      function clearDevice() {
        for (let key2 of [
          'user',
          'recent-gifts',
          'posts',
          'feedbacks',
          'starter-seeded-v1',
          'likes',
          'reviews',
          ...(owner ? [] : ['lists']),
        ]) {
          let k = scopedKey(prefix + key2);
          fallback.delete(k);
          try {
            localStorage.removeItem(k);
          } catch {}
        }
        try {
          localStorage.removeItem(scopedKey('lixiangji:search-history:v1'));
        } catch {}
        try {
          for (let k of Object.keys(sessionStorage))
            k.startsWith(scopedKey('lixiangji:draft:v1:')) && sessionStorage.removeItem(k);
        } catch {}
      }
      var prefix,
        owner,
        listStore,
        temporary,
        fallback,
        isTemporary,
        init_storage = __esm({
          'js/storage.js'() {
            init_define_GIFT_DATA();
            ((prefix = 'lixiangji:v1:'), (owner = ''), (temporary = !1), (fallback = /* @__PURE__ */ new Map()));
            isTemporary = () => temporary || (typeof __GIFT_TEMPORARY__ < 'u' && __GIFT_TEMPORARY__);
          },
        });

      // js/online.js
      function state() {
        return {
          online: enabled && !failed,
          user: session.user,
          temporary: isTemporary(),
          syncState,
          failed,
          communityFailed,
          reviews,
        };
      }
      async function api(path, method = 'GET', data) {
        let options = { method, credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' } };
        data !== void 0 &&
          ((options.headers['Content-Type'] = 'application/json'),
          (options.headers['X-CSRF-Token'] = session.csrf),
          (options.body = JSON.stringify(data)),
          (options.keepalive = new TextEncoder().encode(options.body).length < 56e3));
        let ac = new AbortController(),
          timer = setTimeout(() => ac.abort(), 8500);
        try {
          let response = await fetch('/api/' + path, { ...options, signal: ac.signal }),
            body = await response.json();
          if (!response.ok) {
            let e = new Error(body.error || '服务暂不可用，请稍后重试。');
            throw ((e.status = response.status), e);
          }
          return body;
        } catch (e) {
          throw e.status ? e : new Error('暂时无法连接服务器，请检查网络后重试。');
        } finally {
          clearTimeout(timer);
        }
      }
      function notify() {
        document.dispatchEvent(new CustomEvent('gift-sync'));
      }
      function update(text) {
        ((syncState = text), notify());
      }
      function sameLists(a, b) {
        let normalize2 = (items) =>
          items.map((x) => [
            x.id,
            x.recipient,
            x.name,
            x.giftIds,
            x.selectedIds,
            x.chosenId ?? null,
            Object.entries(x.notes ?? {}).sort(),
          ]);
        return JSON.stringify(normalize2(a)) === JSON.stringify(normalize2(b));
      }
      function privateLists(snapshot) {
        let key2 = scopedKey('lixiangji:pending:lists'),
          revision = snapshot.revision,
          lists2 = snapshot.lists,
          inFlight,
          conflict = !1,
          dirty = !1;
        function pending() {
          try {
            return JSON.parse(localStorage.getItem(key2) || 'null');
          } catch {
            return null;
          }
        }
        function saveDraft() {
          try {
            localStorage.setItem(key2, JSON.stringify({ revision, lists: lists2 }));
          } catch {
            throw new Error('未能保存清单变更。请确认浏览器允许存储并留有足够空间。');
          }
        }
        function drop() {
          try {
            localStorage.removeItem(key2);
          } catch {}
        }
        let draft = pending();
        draft &&
          Array.isArray(draft.lists) &&
          (sameLists(draft.lists, lists2)
            ? drop()
            : ((lists2 = draft.lists), (dirty = !0), (conflict = draft.revision !== revision)));
        function status() {
          update(conflict ? '版本冲突' : dirty ? '等待同步' : '已同步');
        }
        async function flush() {
          if (conflict || !dirty) {
            status();
            return;
          }
          return (
            inFlight ||
            ((inFlight = (async () => {
              for (; dirty && !conflict; ) {
                update('同步中');
                let sent = lists2;
                try {
                  ((revision = (await api('lists', 'PUT', { revision, lists: sent })).revision),
                    (dirty = sent !== lists2));
                  let stored = pending();
                  dirty ? saveDraft() : stored && sameLists(stored.lists, sent) && drop();
                  try {
                    localStorage.setItem(scopedKey('lixiangji:list-revision'), String(revision));
                  } catch {}
                } catch (e) {
                  if (e.status === 409)
                    try {
                      let remote = await api('lists');
                      sameLists(remote.lists, lists2)
                        ? ((revision = remote.revision), (dirty = !1), drop())
                        : (conflict = !0);
                    } catch {
                      conflict = !0;
                    }
                  else {
                    update('未同步');
                    return;
                  }
                }
              }
              status();
            })().finally(() => {
              inFlight = null;
            })),
            inFlight)
          );
        }
        async function resolve(remoteWins) {
          inFlight && (await inFlight);
          let remote = await api('lists');
          if (((revision = remote.revision), remoteWins)) {
            (drop(), location.reload());
            return;
          }
          let result = remote.lists.slice();
          for (let local of lists2) {
            let same = result.find((item) => item.id === local.id);
            if (same && sameLists([same], [local])) continue;
            let name = local.name;
            for (let i = 1; result.some((item) => item.name === name && item.recipient === local.recipient); i++)
              name = local.name.slice(0, 88) + ' (副本 ' + i + ')';
            result.push({ ...local, id: same ? 'L-' + crypto.randomUUID() : local.id, name });
          }
          if (result.length > 100) throw new Error('合并后超过 100 组，请先导出清单。');
          if (((lists2 = result), (conflict = !1), (dirty = !0), saveDraft(), await flush(), dirty))
            throw new Error('同步尚未完成，已在本机保留更改。');
          location.reload();
        }
        async function refresh() {
          if (!(dirty || inFlight || document.hidden))
            try {
              let remote = await api('lists');
              !dirty &&
                remote.revision > revision &&
                ((lists2 = remote.lists),
                (revision = remote.revision),
                status(),
                document.dispatchEvent(new CustomEvent('gift-reload-lists')));
            } catch (e) {
              e.status === 401 && location.reload();
            }
        }
        return (
          window.addEventListener('storage', (e) => {
            e.key === scopedKey('lixiangji:list-revision') && refresh();
          }),
          window.addEventListener('online', flush),
          window.addEventListener('focus', refresh),
          status(),
          {
            read: () => structuredClone(lists2),
            write(next) {
              if (conflict) throw new Error('清单有不同版本，请点右上角账户处理后继续。');
              if (next.length > 100) throw new Error('最多保存 100 组清单。');
              let previous = lists2;
              lists2 = structuredClone(next);
              try {
                saveDraft();
              } catch (error) {
                throw ((lists2 = previous), error);
              }
              ((dirty = !0), flush());
            },
            resolve,
            flush,
            drop,
          }
        );
      }
      function sessionChanged() {
        try {
          localStorage.setItem('lixiangji:session-change', Date.now() + '');
        } catch {}
        location.reload();
      }
      function clearPending() {
        cloud?.drop();
      }
      async function connect() {
        if (!enabled) return;
        (window.addEventListener('storage', (e) => {
          e.key === 'lixiangji:session-change' && location.reload();
        }),
          window.addEventListener('pageshow', (e) => {
            e.persisted && location.reload();
          }));
        let fetchFeed = api('community')
          .then((result) => {
            feed = result;
          })
          .catch(() => {
            communityFailed = !0;
          });
        try {
          if (((session = await api('session')), session.user)) {
            useAccount(session.user.id);
            let [snapshot, mine] = await Promise.all([api('lists'), api('submissions')]);
            ((reviews = mine.items),
              (cloud = privateLists(snapshot)),
              useAccount(session.user.id, cloud),
              cloud.flush());
          }
        } catch (e) {
          ((failed = e.message),
            session.user &&
              useAccount(session.user.id, {
                read: () => [],
                write() {
                  throw new Error('无法连接账户，暂时不能修改清单。');
                },
              }));
        }
        await fetchFeed;
      }
      function visibleCommunity(kind, local) {
        let ids = new Set(local.map((x) => x.id)),
          own = new Set(reviews.filter((x) => ids.has(x.clientId)).map((x) => x.id));
        return (feed[kind] || []).filter((x) => !own.has(x.id)).map((x) => ({ ...x, community: !0 }));
      }
      async function submitForReview(kind, record) {
        if (!session.user) throw new Error('请先登录再提交。');
        let content = Object.fromEntries(
            (kind === 'post'
              ? ['name', 'author', 'reason', 'price', 'recipient', 'occasion', 'tags', 'attributes']
              : ['giftId', 'scores', 'text']
            ).map((k) => [k, record[k]])
          ),
          item = await api('submissions', 'POST', { kind, clientId: record.id, content });
        return ((reviews = [item, ...reviews.filter((x) => x.clientId !== item.clientId)]), item);
      }
      var enabled,
        session,
        feed,
        reviews,
        cloud,
        failed,
        syncState,
        communityFailed,
        syncLists,
        resolveConflict,
        reviewStatus,
        init_online = __esm({
          'js/online.js'() {
            init_define_GIFT_DATA();
            init_storage();
            ((enabled = typeof document < 'u' && document.querySelector('meta[name="gift-api"]')?.content === '/api'),
              (session = { user: null }),
              (feed = { posts: [], feedbacks: [] }),
              (reviews = []),
              (failed = ''),
              (syncState = ''),
              (communityFailed = !1));
            ((syncLists = () => cloud?.flush()), (resolveConflict = (useRemote) => cloud?.resolve(useRemote)));
            reviewStatus = (id) => reviews.find((x) => x.clientId === id)?.status || '';
          },
        });

      // js/account.js
      var account_exports = {};
      __export(account_exports, {
        accountState: () => state,
        bindAccount: () => bindAccount,
        openAccount: () => openAccount,
        openPrivacy: () => openPrivacy,
        reviewStatus: () => reviewStatus,
        submitForReview: () => submitForReview,
      });
      function fail(root, message) {
        let el = $('.account-error', root);
        ((el.textContent = message), (el.hidden = !1), el.scrollIntoView({ block: 'nearest' }));
      }
      function panel(title, html) {
        let d = dialog(title, '<div class="account-body">' + html + issue + '</div>');
        return (
          d.classList.add('account-dialog'),
          d.addEventListener('click', async (e) => {
            let button = e.target.closest('button[data-action]');
            if (button) {
              button.disabled = !0;
              try {
                switch (button.dataset.action) {
                  case 'close':
                    d.close();
                    break;
                  case 'login':
                    (d.close(), auth(!1));
                    break;
                  case 'register':
                    (d.close(), auth(!0));
                    break;
                  case 'privacy':
                    openPrivacy();
                    break;
                  case 'manage':
                    manage();
                    break;
                  case 'sync':
                    (await syncLists(), d.close(), openAccount());
                    break;
                  case 'merge':
                    await resolveConflict(!1);
                    break;
                  case 'remote':
                    confirmAction(
                      '改用云端版本',
                      '这会丢弃本机尚未同步的清单变更。需要保留时，请先导出清单。',
                      '使用云端版本',
                      () => resolveConflict(!0)
                    );
                    break;
                  case 'refresh':
                    location.reload();
                    break;
                  case 'withdraw':
                    confirmAction(
                      '撤回这条内容',
                      '已公开的内容会从公共区域移除，本机原稿仍会保留。',
                      '确认撤回',
                      async () => {
                        (await api('submissions/' + encodeURIComponent(button.dataset.id), 'DELETE', {}),
                          location.reload());
                      }
                    );
                    break;
                  case 'clear':
                    confirmAction(
                      '清除本机记录',
                      state().user
                        ? '删除当前账户在本机的浏览、点赞、搜索、草稿、投稿和反馈记录。云端清单和已送审的内容不受影响。'
                        : '删除本机的候选清单、浏览、点赞、搜索、草稿、投稿和反馈记录。需要保留的清单请先导出。',
                      '确认清除',
                      () => {
                        (clearDevice(), location.reload());
                      }
                    );
                    break;
                  case 'delete':
                    removeAccount();
                    break;
                  case 'logout':
                    (await syncLists(),
                      state().syncState && state().syncState !== '已同步'
                        ? confirmAction(
                            '还有更改未同步',
                            '退出后会清除这台设备上尚未同步的清单变更。建议先回到清单导出备份。',
                            '丢弃更改并退出',
                            logout
                          )
                        : await logout());
                    break;
                }
              } catch (error) {
                fail(d, error.message);
              } finally {
                button.disabled = !1;
              }
            }
          }),
          d
        );
      }
      async function logout() {
        (await api('logout', 'POST', {}), clearPending(), sessionChanged());
      }
      function confirmAction(title, message, action, run) {
        let d = panel(
          title,
          `<p>${esc(message)}</p><div class="ix-actions">
        <button type="button" class="btn btn-secondary" data-action="close">取消</button>
        <button type="button" class="btn btn-primary" data-accept>${esc(action)}</button></div>`
        );
        $('[data-accept]', d).onclick = async (e) => {
          let b = e.currentTarget;
          b.disabled = !0;
          try {
            (await run(), d.close());
          } catch (error) {
            (fail(d, error.message), (b.disabled = !1));
          }
        };
      }
      function auth(register) {
        let d = panel(
            register ? '创建账户' : '登录礼想集',
            `
        <p>在不同设备间同步私有清单和备注。访客清单保留在本机，可通过导出和导入转入账户。</p>
        <form id="account-form">
            <label>用户名<input name="username" class="input" required maxlength="32" minlength="2" autocomplete="username" placeholder="2–32 位中文、英文、数字或 . _ -"></label>
            <label>密码<input name="password" class="input" required type="password" minlength="8" maxlength="128" autocomplete="${register ? 'new-password' : 'current-password'}" placeholder="至少 8 位"></label>
            ${register ? '<label>确认密码<input name="repeat" class="input" type="password" autocomplete="new-password" required></label><p>请妥善保管密码，目前不提供自助找回。注册前请阅读<button type="button" class="inline-link" data-action="privacy">数据与隐私说明</button>。</p>' : ''}
            <button class="btn btn-primary" type="submit">${register ? '创建并登录' : '登录'}</button>
        </form>
        <button type="button" class="btn-text" data-action="${register ? 'login' : 'register'}">${register ? '已有账户，去登录' : '第一次使用？创建账户'}</button>`
          ),
          form = $('form', d);
        form.onsubmit = async (e) => {
          e.preventDefault();
          let submit = $('[type=submit]', form);
          if (submit.disabled) return;
          let { username, password, repeat } = Object.fromEntries(new FormData(form));
          if (register && password !== repeat) {
            fail(d, '两次密码不一致，请重新输入。');
            return;
          }
          submit.disabled = !0;
          try {
            let action = register ? 'register' : 'login',
              data = { username: username.trim(), password };
            try {
              await api(action, 'POST', data);
            } catch (error) {
              if (error.status !== 403) throw error;
              if ((await api('session')).user) {
                location.reload();
                return;
              }
              throw new Error('登录页面已过期，请刷新后重新登录。');
            }
            sessionChanged();
          } catch (error) {
            (fail(d, error.message), (submit.disabled = !1));
          }
        };
      }
      function removeAccount() {
        let d = panel(
          '注销账户',
          `<p>注销后将永久删除云端清单、送审记录、已公开内容以及本浏览器中该账户的记录。此操作无法撤销。</p>
        <form><label>输入当前密码确认<input class="input" name="password" type="password" required autocomplete="current-password"></label>
        <button class="btn btn-secondary danger-link" type="submit">永久注销账户</button></form>`
        );
        $('form', d).onsubmit = async (e) => {
          e.preventDefault();
          let password = new FormData(e.target).get('password');
          try {
            (await api('account', 'DELETE', { password }), clearDevice(), clearPending(), sessionChanged());
          } catch (error) {
            fail(d, error.message);
          }
        };
      }
      function manage() {
        let { reviews: reviews2 } = state();
        panel(
          '我的送审记录',
          `<p>仅审核通过的文字对其他访客可见。撤回可取消审核或移除已公开内容。</p>
        ${
          reviews2.length
            ? reviews2
                .map(
                  (row) => `<div class="account-row"><div><strong>${esc(row.title || '未命名')}</strong>
            <p>${row.kind === 'post' ? '投稿' : '收礼反馈'} · ${esc(labels[row.status] || '处理中')} · ${esc(row.createdAt.slice(0, 10))}</p></div>
            <button class="btn-text" type="button" data-action="withdraw" data-id="${esc(row.id)}">撤回</button></div>`
                )
                .join('')
            : '<p>还没有送审内容。</p>'
        }
        <button type="button" class="btn btn-secondary" data-action="refresh">刷新页面并查看最新状态</button>`
        );
      }
      function openPrivacy() {
        let { user, temporary: temporary2 } = state();
        panel(
          '数据与隐私',
          `
        <div><h3>保存在这台设备上</h3>
        <p>${temporary2 ? '当前环境限制存储。刷新或关闭页面后，临时记录会清空。' : '访客清单、点赞、搜索和浏览记录、反馈原稿与投稿图片保存在浏览器中。表单草稿只在当前标签页暂存。共享设备上请及时清理。'}</p></div>
        ${enabled ? '<div><h3>登录与公开范围</h3><p>登录用的会话 Cookie 最长保留 7 天。登录后，同步收礼人名称、清单、私人备注与选定结果，仅该账户可查看。公开投稿或反馈需主动送审，审核通过后展示署名与投稿文字，反馈仅展示评分和体验。请勿填写真实姓名、联系方式等隐私信息。</p></div><div><h3>管理数据</h3><p>可在账户中撤回送审内容或注销账户。退出时保留此浏览器中该账户的本机原稿。注销会删除该账户的服务端记录，其他设备上的本机记录需在相应设备清除。</p></div>' : '<p>当前版本不提供登录、跨设备同步或公开发布。</p>'}
        <button class="btn btn-secondary" data-action="clear" type="button">清除${user ? '此账户的' : ''}本机记录</button>`
        );
      }
      function openHelp() {
        panel(
          '怎样挑礼物',
          `<div><h3>先从对方的喜好出发</h3><p>选“挑礼物”组合对象、场合、预算和兴趣。同组多选满足任意一项即可。也可以直接搜索礼物名称。</p></div>
        <div><h3>核对预算</h3><p>标注的是参考价。有些礼物包含多个规格，只有部分款式符合预算。选定后请自行核对实际售价和配送时间。</p></div>
        <div><h3>留住候选，慢慢比较</h3><p>点击爱心加入清单，勾选两件或更多礼物，打开“只看差异”。选定后仍可更改。导出清单时可自行决定是否包含备注。</p></div>
        <a href="browse.html" class="btn btn-primary">开始挑礼物 ${icon('next', 16)}</a>`
        );
      }
      function openAccount() {
        let { user, temporary: temporary2, failed: failed2, syncState: syncState2, reviews: reviews2 } = state();
        if (failed2)
          panel(
            '暂时无法连接',
            `<p>${esc(failed2)} 请重新连接以查看账户清单。</p><button type="button" class="btn btn-primary" data-action="refresh">重新连接</button>`
          );
        else if (!enabled)
          panel(
            '我的礼想集',
            `
            <p>${temporary2 ? '当前预览只能临时保存，刷新或关闭后记录会清空。' : '当前为本机版。所有清单仅保存在当前浏览器，换设备前可导出。'}</p>
            <a class="account-row" href="wishlist.html">我的候选清单 ${icon('next', 17)}</a>
            <a class="account-row" href="inspiration.html?tab=mine">我的投稿 ${icon('next', 17)}</a>
            <a class="account-row" href="inspiration.html?tab=liked">我赞过的 ${icon('next', 17)}</a>
            <button class="btn-text" data-action="privacy">管理本机数据</button>`
          );
        else if (!user) auth(!1);
        else {
          let conflict = syncState2 === '版本冲突';
          panel(
            '我的账户',
            `
            <div class="account-intro">${icon('user', 28)}<div><strong>${esc(user.username)}</strong>
            <p>私人清单 · ${esc(syncState2)}</p></div></div>
            ${conflict ? '<p>另一台设备也修改了清单。合并将保留云端记录，并把不同的本机清单另存为副本。</p><button class="btn btn-primary" data-action="merge">保留两边的清单</button><button class="btn-text" data-action="remote">放弃本机变更</button>' : syncState2 !== '已同步' ? '<button class="btn btn-secondary" data-action="sync">重试同步</button>' : ''}
            <a class="account-row" href="wishlist.html">我的候选清单 ${icon('next', 17)}</a>
            <button class="account-row" data-action="manage">我的送审记录（${reviews2.length}） ${icon('next', 17)}</button>
            <button class="account-row" data-action="privacy">数据与隐私 ${icon('next', 17)}</button>
            <div class="ix-actions"><button class="btn-text danger-link" data-action="delete">注销账户</button>
            <button class="btn btn-secondary" data-action="logout">退出登录</button></div>`
          );
        }
      }
      function bindAccount() {
        let trigger = $('#my-account');
        if (!trigger) return;
        ((trigger.onclick = openAccount), ($('#privacy').onclick = openPrivacy), ($('#how-to').onclick = openHelp));
        function paint() {
          let { user, syncState: syncState2, failed: failed2, communityFailed: communityFailed2 } = state(),
            problem = failed2 || ['未同步', '版本冲突'].includes(syncState2);
          (trigger.classList.toggle('attention', !!problem),
            trigger.setAttribute(
              'aria-label',
              problem ? '查看账户同步问题' : user ? '我的账户' : enabled ? '登录或注册' : '我的礼想集'
            ),
            ($('span', trigger).textContent = user ? '我的' : enabled ? '登录' : '我的'));
          let listNote = $('#list-sync');
          listNote &&
            (listNote.textContent = problem
              ? '处理同步问题'
              : user
                ? '私有清单 · ' + syncState2
                : enabled
                  ? '登录后跨设备同步'
                  : '本机清单');
          let warn = $('#connection-notice'),
            message = failed2
              ? '账户连接失败，点击重试'
              : problem
                ? '清单' + syncState2 + '，查看详情'
                : communityFailed2
                  ? '未能载入公开内容，点击重试'
                  : '';
          ((warn.hidden = !message),
            (warn.textContent = message),
            (warn.onclick = problem ? openAccount : () => location.reload()));
        }
        function counts() {
          let badge = $('#saved-count');
          if (!badge) return;
          let n = new Set(read('lists', []).flatMap((l) => l.giftIds)).size;
          ((badge.textContent = n ? String(n) : ''), (badge.hidden = !n));
        }
        (onPage(document, 'gift-sync', paint),
          onPage(document, 'gift-lists', counts),
          onPage(document, 'gift-reload-lists', counts),
          onPage(window, 'storage', counts),
          onPage(document, 'click', (e) => {
            e.target.closest('#list-sync') && openAccount();
          }),
          paint(),
          counts());
      }
      var labels,
        issue,
        init_account = __esm({
          'js/account.js'() {
            init_define_GIFT_DATA();
            init_interaction_ui();
            init_page_events();
            init_icons();
            init_common();
            init_storage();
            init_online();
            init_online();
            ((labels = { pending: '待审核', approved: '已公开', rejected: '未通过' }),
              (issue = '<p class="error account-error" role="alert" hidden></p>'));
          },
        });

      // js/wishlist.js
      function getLists() {
        return read('lists', []);
      }
      function getList(id) {
        return getLists().find((x) => x.id === id) ?? null;
      }
      function watchLists(refresh) {
        let onStorage = (event) => {
          (event.key == null || event.key.endsWith(':lists')) && refresh();
        };
        return (
          onPage(window, 'storage', onStorage),
          onPage(document, 'gift-reload-lists', refresh),
          () => {
            (window.removeEventListener('storage', onStorage),
              document.removeEventListener('gift-reload-lists', refresh));
          }
        );
      }
      function save(list) {
        return (
          write(
            'lists',
            getLists().map((x) => (x.id === list.id ? list : x))
          ),
          list
        );
      }
      function requireList(id) {
        let list = getList(id);
        if (!list) throw new Error('清单不存在');
        return list;
      }
      function checkName(recipient, name, id) {
        if (
          ((recipient = String(recipient ?? '').trim()),
          (name = String(name ?? '').trim()),
          recipient.length > 100 || name.length > 100)
        )
          throw new Error('收礼人和清单名称各不超过 100 字。');
        if (!recipient || !name) throw new Error('请填写收礼人和清单名称。');
        if (getLists().some((x) => x.id !== id && x.recipient === recipient && x.name === name))
          throw new Error('同一收礼人下的清单名称不能重复。');
        return { recipient, name };
      }
      function createList(recipient, name) {
        let list = {
          id: newId('L'),
          ...checkName(recipient, name),
          giftIds: [],
          selectedIds: [],
          chosenId: null,
          notes: {},
        };
        return (write('lists', [...getLists(), list]), list);
      }
      function renameList(id, name, recipient) {
        let l = requireList(id);
        return save({ ...l, ...checkName(recipient ?? l.recipient, name, id) });
      }
      async function addToWishlist(listId, giftId) {
        if (!(await getGiftById(giftId))) return { ok: !1, code: 'UNKNOWN_GIFT' };
        let l = getList(listId);
        return l
          ? l.giftIds.includes(giftId)
            ? { ok: !1, code: 'DUPLICATE' }
            : (save({ ...l, giftIds: [...l.giftIds, giftId] }), { ok: !0, code: 'OK' })
          : { ok: !1, code: 'UNKNOWN_LIST' };
      }
      function setSelected(listId, ids) {
        let l = requireList(listId);
        return save({ ...l, selectedIds: [...new Set(ids)].filter((x) => l.giftIds.includes(x)) });
      }
      function canCompare(listId) {
        let l = getList(listId);
        return !!l && l.selectedIds.length >= 2;
      }
      function setChoice(listId, giftId) {
        let l = requireList(listId);
        if (giftId !== null && !l.giftIds.includes(giftId)) throw new Error('这件礼物已不在清单中。');
        return save({ ...l, chosenId: giftId });
      }
      function setNote(listId, giftId, text) {
        let l = requireList(listId);
        if (!l.giftIds.includes(giftId)) throw new Error('这件礼物已不在清单中。');
        let note = String(text ?? '').trim(),
          notes = { ...l.notes };
        if (note.length > NOTE_LIMIT) throw new Error('备注不能超过 ' + NOTE_LIMIT + ' 字。');
        return (note ? (notes[giftId] = note) : delete notes[giftId], save({ ...l, notes }));
      }
      function removeGift(listId, giftId) {
        let l = requireList(listId),
          notes = { ...l.notes };
        return (
          delete notes[giftId],
          save({
            ...l,
            notes,
            chosenId: l.chosenId === giftId ? null : l.chosenId,
            giftIds: l.giftIds.filter((x) => x !== giftId),
            selectedIds: l.selectedIds.filter((x) => x !== giftId),
          })
        );
      }
      async function restoreGift(listId, giftId, index2, selected, { chosen = !1, note = '' } = {}) {
        if (!(await getGiftById(giftId))) return { ok: !1, code: 'UNKNOWN_GIFT' };
        let l = getList(listId);
        if (!l) return { ok: !1, code: 'UNKNOWN_LIST' };
        if (l.giftIds.includes(giftId)) return { ok: !1, code: 'DUPLICATE' };
        let ids = [...l.giftIds],
          notes = { ...l.notes };
        return (
          ids.splice(Math.max(0, Math.min(index2, ids.length)), 0, giftId),
          note && (notes[giftId] = note),
          save({
            ...l,
            giftIds: ids,
            notes,
            chosenId: l.chosenId ?? (chosen ? giftId : null),
            selectedIds: selected ? [...l.selectedIds, giftId] : l.selectedIds,
          }),
          { ok: !0, code: 'OK' }
        );
      }
      async function previewList(data) {
        if (!data || typeof data.recipient != 'string' || typeof data.name != 'string' || !Array.isArray(data.giftIds))
          throw new Error('清单格式不正确。');
        let recipient = data.recipient.trim(),
          base = data.name.trim();
        if (!recipient || !base) throw new Error('清单缺少收礼人或名称。');
        let gifts = new Set((await getGifts()).map((g) => g.id)),
          giftIds = [...new Set(data.giftIds)];
        if (giftIds.some((id) => !gifts.has(id))) throw new Error('清单中有礼物不在当前礼物库中。');
        let chosenId = data.chosenId ?? null;
        if (chosenId !== null && !giftIds.includes(chosenId)) throw new Error('选定的礼物不在清单中。');
        let selected = data.selectedIds ?? [];
        if (!Array.isArray(selected) || selected.some((id) => !giftIds.includes(id)))
          throw new Error('对比项目不在清单中。');
        let notes = {};
        if (data.notes != null) {
          if (typeof data.notes != 'object' || Array.isArray(data.notes)) throw new Error('备注格式不正确。');
          for (let [id, value] of Object.entries(data.notes)) {
            if (!giftIds.includes(id) || typeof value != 'string' || value.trim().length > NOTE_LIMIT)
              throw new Error('请检查备注所属的礼物与字数，每条备注最多 ' + NOTE_LIMIT + ' 字。');
            value.trim() && (notes[id] = value.trim());
          }
        }
        let lists2 = getLists(),
          taken = new Set(lists2.filter((l) => l.recipient === recipient).map((l) => l.name)),
          name = base;
        for (let n = 2; taken.has(name); n++) name = base + ' (' + n + ')';
        return (
          checkName(recipient, name),
          { recipient, name, giftIds, chosenId, notes, selectedIds: [...new Set(selected)] }
        );
      }
      async function importList(data) {
        let fields3 = await previewList(data),
          list = { id: newId('L'), ...fields3 },
          lists2 = getLists();
        return (write('lists', [...lists2, list]), list);
      }
      function deleteList(snapshot) {
        let existing = requireList(snapshot.id);
        if (JSON.stringify(existing) !== JSON.stringify(snapshot)) throw new Error('这份清单刚有变化，请核对后再删除。');
        write(
          'lists',
          getLists().filter((x) => x.id !== snapshot.id)
        );
      }
      var NOTE_LIMIT,
        wishlistMessage,
        init_wishlist = __esm({
          'js/wishlist.js'() {
            init_define_GIFT_DATA();
            init_page_events();
            init_storage();
            init_data();
            NOTE_LIMIT = 160;
            wishlistMessage = (code) =>
              ({ DUPLICATE: '这件礼物已在清单中。', UNKNOWN_LIST: '未找到该清单。', UNKNOWN_GIFT: '未找到该礼物。' })[
                code
              ] ?? '操作未完成。';
          },
        });

      // js/wishlist-modal.js
      function editListDialog({ list = null, onSave } = {}) {
        let d = dialog(
            list ? '重命名清单' : '新建收礼人清单',
            '<form class="ix-stack" novalidate><div class="ix-field"><label>收礼人 *</label><input class="input" name="recipient" aria-label="收礼人" required value="' +
              esc(list?.recipient ?? '') +
              '"></div><div class="ix-field"><label>清单名称 *</label><input class="input" name="name" aria-label="清单名称" required value="' +
              esc(list?.name ?? '') +
              '"></div><p class="ix-sub">同一收礼人下的清单名称不能重复。</p><p class="ix-error" role="alert"></p><div class="ix-actions"><button type="button" class="btn btn-secondary" data-close>取消</button><button class="btn btn-primary" type="submit">保存清单</button></div></form>'
          ),
          f = $('form', d),
          error = $('.ix-error', d),
          b = $('button[type="submit"]', f);
        return (
          (f.onsubmit = async (e) => {
            if ((e.preventDefault(), !b.disabled)) {
              b.disabled = !0;
              try {
                let v = new FormData(f),
                  l = list
                    ? renameList(list.id, v.get('name'), v.get('recipient'))
                    : createList(v.get('recipient'), v.get('name'));
                (d.close(), await onSave?.(l));
              } catch (e2) {
                d.open ? setError(error, e2.message) : showToast(e2.message);
              } finally {
                b.disabled = !1;
              }
            }
          }),
          d
        );
      }
      async function openWishlistModal(id, { currentList = null, onAdded } = {}) {
        let gift = await getGiftView(id);
        if (!gift) {
          showToast('礼物不存在');
          return;
        }
        let initialLists = getLists();
        if (!initialLists.length) {
          let first = editListDialog({
            onSave: async (list) => {
              let added = await addToWishlist(list.id, id);
              if (!added.ok) {
                showToast(wishlistMessage(added.code));
                return;
              }
              (refreshWishlistButtons(),
                onAdded?.(list.id),
                dialog(
                  '已加入候选清单',
                  `<p>已将「${esc(gift.name)}」加入「${esc(listTitle(list))}」。</p>
                <div class="ix-actions"><button class="btn btn-secondary" type="button" data-close>继续挑选</button>
                <a class="btn btn-primary" href="${esc(url('wishlist', { list: list.id }))}">查看清单</a></div>`
                ));
            },
          });
          ((first.id = 'wishlist-modal'),
            ($('h2', first).textContent = '把「' + gift.name + '」加入新清单'),
            ($('input[name=recipient]', first).placeholder = '如 朋友、小林'),
            ($('input[name=name]', first).placeholder = '如 生日礼物'),
            ($('button[type=submit]', first).textContent = '创建并加入'));
          return;
        }
        document.querySelector('#wishlist-modal')?.close();
        let d = dialog(
          '加入候选',
          '<div class="ix-gift-context">' +
            thumb(gift) +
            '<div><h3>' +
            esc(gift.name) +
            '</h3><p class="ix-sub">' +
            esc(priceLabel(gift)) +
            '</p></div></div><p class="ix-sub" id="ix-save-hint" aria-live="polite"></p><form class="ix-stack"><div class="ix-stack" id="ix-list-options"></div><button type="button" class="btn btn-secondary" id="ix-new-list">＋ 新建收礼人清单</button><p class="ix-sub">同一清单中，勾选两件或更多礼物即可对比。</p><p class="ix-error" role="alert"></p><div class="ix-actions"><button type="button" class="btn btn-secondary" data-close>取消</button><button type="submit" class="btn btn-primary" id="ix-confirm">确认加入</button></div></form>'
        );
        d.id = 'wishlist-modal';
        let f = $('form', d),
          confirm = $('#ix-confirm', d),
          error = $('.ix-error', d);
        function options(lists2) {
          let previous = new FormData(f).get('list'),
            available = lists2.filter((l) => !l.giftIds.includes(id)),
            selected =
              available.find((l) => l.id === previous) ?? available.find((l) => l.id !== currentList) ?? available[0];
          (($('#ix-save-hint', d).textContent = selected
            ? '选择要保存到的清单。'
            : lists2.length
              ? '所有清单都已收藏这件礼物。你可以查看已有清单，或新建一份。'
              : '先新建一份收礼人清单。'),
            ($('#ix-list-options', d).innerHTML = lists2
              .map((l) => {
                let title = esc(listTitle(l)),
                  count = l.giftIds.length;
                return l.giftIds.includes(id)
                  ? `<a class="ix-list-option" href="${esc(url('wishlist', { list: l.id }))}" aria-label="查看清单 · ${title}">
                    <span><strong>${title}</strong><br><span class="ix-sub">${count} 件 · 已在清单中</span></span>
                    <strong class="btn-text">查看清单</strong></a>`
                  : `<label class="ix-list-option"><input type="radio" name="list" value="${esc(l.id)}" ${l.id === selected?.id ? 'checked' : ''}>
                <span><strong>${title}</strong><br><span class="ix-sub">${count} 件 · 加入后 ${count + 1} 件</span></span></label>`;
              })
              .join('')),
            ($('#ix-list-options', d).hidden = !lists2.length),
            (confirm.disabled = confirm.hidden = !selected));
        }
        options(initialLists);
        let stop = watchLists(() => options(getLists()));
        (d.addEventListener('close', stop, { once: !0 }),
          (f.onchange = () => {
            ((confirm.disabled = !f.querySelector('input[name="list"]:checked')), setError(error, ''));
          }));
        async function join(listId) {
          let r = await addToWishlist(listId, id);
          if (!r.ok) {
            (options(getLists()), setError(error, wishlistMessage(r.code)));
            return;
          }
          (d.close(), refreshWishlistButtons(), onAdded?.(listId));
          let l = getLists().find((x) => x.id === listId);
          dialog(
            '已加入候选清单',
            '<div class="ix-gift-context">' +
              thumb(gift) +
              '<div><h3>' +
              esc(gift.name) +
              '</h3><p class="ix-sub">已保存至 ' +
              esc(listTitle(l)) +
              '</p></div></div><div class="ix-actions"><button type="button" class="btn btn-secondary" data-close>继续挑选</button><a class="btn btn-primary" href="' +
              esc(url('wishlist', { list: listId, added: id })) +
              '">查看清单</a></div>'
          );
        }
        ((f.onsubmit = async (e) => {
          e.preventDefault();
          let listId = new FormData(f).get('list');
          if (!(!listId || confirm.disabled)) {
            confirm.disabled = !0;
            try {
              await join(listId);
            } catch (e2) {
              setError(error, e2.message);
            } finally {
              confirm.disabled = confirm.hidden;
            }
          }
        }),
          ($('#ix-new-list', d).onclick = () =>
            editListDialog({
              onSave: async (l) => {
                await join(l.id);
              },
            })));
      }
      function refreshWishlistButtons() {
        let lists2;
        try {
          lists2 = getLists();
        } catch (e) {
          console.warn(e);
          return;
        }
        let ids = new Set(lists2.flatMap((l) => l.giftIds));
        document.querySelectorAll('[data-add-gift]').forEach((b) => {
          b.dataset.originalLabel || (b.dataset.originalLabel = b.textContent.trim());
          let saved = ids.has(b.dataset.addGift),
            label = saved ? '已加入候选' : b.dataset.originalLabel;
          (b.textContent.trim() !== label && (b.textContent = label),
            b.classList.toggle('is-saved-gift', saved),
            (b.title = saved ? '已收藏；点击可加入其他清单' : '加入候选清单'),
            b.setAttribute(
              'aria-label',
              (b.dataset.giftName ? b.dataset.giftName + '，' : '') +
                (saved ? '已加入候选，可加入其他清单' : b.dataset.originalLabel)
            ));
        });
      }
      function bindWishlistButtons() {
        onPage(document, 'click', (e) => {
          let b = e.target.closest('[data-add-gift]');
          b &&
            !b.disabled &&
            ((b.disabled = !0),
            b.setAttribute('aria-busy', 'true'),
            openWishlistModal(b.dataset.addGift)
              .catch((e2) => showToast(e2.message))
              .finally(() => {
                ((b.disabled = !1), b.removeAttribute('aria-busy'));
              }));
        });
        let root = document.querySelector('#page-content');
        if (root && 'MutationObserver' in window) {
          let observer = new MutationObserver(refreshWishlistButtons);
          (observer.observe(root, { childList: !0, subtree: !0 }), onPageExit(() => observer.disconnect()));
        }
        (onPage(document, 'gift-reload-lists', refreshWishlistButtons),
          onPage(window, 'pageshow', refreshWishlistButtons),
          onPage(window, 'storage', refreshWishlistButtons),
          refreshWishlistButtons());
      }
      var init_wishlist_modal = __esm({
        'js/wishlist-modal.js'() {
          init_define_GIFT_DATA();
          init_page_events();
          init_common();
          init_data();
          init_wishlist();
          init_routes();
          init_interaction_ui();
        },
      });

      // js/recent.js
      function getRecentIds() {
        try {
          let ids = read('recent-gifts', []);
          return Array.isArray(ids)
            ? [...new Set(ids.filter((x) => typeof x == 'string' && /^G\d{3}$/.test(x)))].slice(0, 4)
            : [];
        } catch {
          return [];
        }
      }
      function rememberGift(id) {
        if (!(typeof id != 'string' || !/^G\d{3}$/.test(id)))
          try {
            write('recent-gifts', [id, ...getRecentIds().filter((x) => x !== id)].slice(0, 4));
          } catch (e) {
            console.warn('浏览记录未保存', e);
          }
      }
      function clearRecent() {
        try {
          return (write('recent-gifts', []), !0);
        } catch {
          return !1;
        }
      }
      var init_recent = __esm({
        'js/recent.js'() {
          init_define_GIFT_DATA();
          init_storage();
        },
      });

      // js/search-terms.js
      function expansions(word) {
        return [...new Set((index.get(normalizeSearch(word)) ?? []).map((r) => r.term))];
      }
      function fieldValues(g, field) {
        return field === 'name' ? [g.name] : field === 'category' ? [g.parent, g.path] : (g[field] ?? []);
      }
      function termMatch(g, word, hay) {
        return hay.includes(word)
          ? !0
          : (index.get(word) ?? []).some((r) => {
              let values = fieldValues(g, r.field).map(normalizeSearch);
              return [r.term, ...r.variants]
                .map(normalizeSearch)
                .some((t) =>
                  values.some((v) => (r.field === 'name' || r.field === 'category' ? v.includes(t) : v === t))
                );
            });
      }
      function keywordMatches(g, query) {
        let hay = normalizeSearch(
          [
            g.name,
            g.description,
            g.reason,
            g.parent,
            g.path,
            ...(g.recipient ?? []),
            ...(g.occasion ?? []),
            ...(g.tags ?? []),
            g.custom === '是' ? '可定制' : '',
          ]
            .filter(Boolean)
            .join(' ')
        );
        return normalizeSearch(query)
          .split(/\s+/)
          .filter(Boolean)
          .every((w) => {
            if (termMatch(g, w, hay)) return !0;
            let short = w.endsWith('礼物') ? w.slice(0, -2) : '';
            return !!(
              short &&
              (index.has(short) ||
                [...(g.recipient ?? []), ...(g.occasion ?? []), ...(g.tags ?? [])]
                  .map(normalizeSearch)
                  .includes(short)) &&
              termMatch(g, short, hay)
            );
          });
      }
      function searchSuggestions(query, gifts, t) {
        let key2 = normalizeSearch(query);
        if (!key2) return [];
        let terms = [
            ...t.recipient,
            ...t.occasion,
            ...t.tags,
            ...t.categories.map((c) => c.name),
            ...vocabulary.flatMap((r) => [r.term, ...r.variants]),
          ],
          names = gifts
            .filter((g) => normalizeSearch(g.name).includes(key2) || keywordMatches(g, key2))
            .sort((a, b) => +!normalizeSearch(a.name).includes(key2) - +!normalizeSearch(b.name).includes(key2))
            .slice(0, 4)
            .map((g) => ({ value: g.name, type: '礼物' })),
          options = [...new Set(terms.filter((x) => normalizeSearch(x).includes(key2) || expansions(key2).includes(x)))]
            .filter((x) => !names.some((n) => n.value === x))
            .slice(0, 4)
            .map((value) => ({ value, type: '关键词' }));
        return [...names, ...options];
      }
      var vocabulary,
        normalizeSearch,
        index,
        init_search_terms = __esm({
          'js/search-terms.js'() {
            init_define_GIFT_DATA();
            ((vocabulary = [
              {
                field: 'category',
                term: '实物礼物',
                variants: ['实体礼物'],
              },
              {
                field: 'category',
                term: '数字权益',
                variants: ['数字类礼物', '虚拟权益'],
              },
              {
                field: 'category',
                term: '体验服务',
                variants: ['体验类礼物', '体验型礼物'],
              },
              {
                field: 'category',
                term: '数码科技',
                variants: ['数码产品', '科技数码类礼物'],
              },
              {
                field: 'category',
                term: '家居个护',
                variants: ['家居用品', '个人护理'],
              },
              {
                field: 'category',
                term: '文创娱乐',
                variants: ['文创', '休闲娱乐'],
              },
              {
                field: 'category',
                term: '运动户外',
                variants: ['运动', '户外用品'],
              },
              {
                field: 'category',
                term: '美食饮品',
                variants: ['食品', '饮料'],
              },
              {
                field: 'category',
                term: '影音游戏',
                variants: ['影音娱乐', '游戏'],
              },
              {
                field: 'category',
                term: '消费礼卡',
                variants: ['消费礼品卡'],
              },
              {
                field: 'category',
                term: '展演写真',
                variants: ['展览演出', '写真'],
              },
              {
                field: 'category',
                term: '手作烘焙',
                variants: ['手工制作', '烘焙'],
              },
              {
                field: 'category',
                term: '聚会娱乐',
                variants: ['聚会', '娱乐活动'],
              },
              {
                field: 'recipient',
                term: '朋友',
                variants: ['好友'],
              },
              {
                field: 'recipient',
                term: '恋人/伴侣',
                variants: ['恋人', '情侣', '对象', '另一半', '爱人'],
              },
              {
                field: 'recipient',
                term: '家人/亲戚',
                variants: ['亲属'],
              },
              {
                field: 'recipient',
                term: '老师/长辈',
                variants: ['师长'],
              },
              {
                field: 'recipient',
                term: '室友',
                variants: ['舍友'],
              },
              {
                field: 'occasion',
                term: '乔迁',
                variants: ['搬新家', '乔迁新居'],
              },
              {
                field: 'occasion',
                term: '健身入门',
                variants: ['刚开始健身', '健身新手'],
              },
              {
                field: 'occasion',
                term: '入职',
                variants: ['新入职', '刚入职'],
              },
              {
                field: 'occasion',
                term: '冬季',
                variants: ['冬天'],
              },
              {
                field: 'occasion',
                term: '开学',
                variants: ['开学季', '新学期开学'],
              },
              {
                field: 'occasion',
                term: '感谢',
                variants: ['答谢', '表达谢意'],
              },
              {
                field: 'occasion',
                term: '成人礼',
                variants: ['成年礼'],
              },
              {
                field: 'occasion',
                term: '探望',
                variants: ['看望', '探访'],
              },
              {
                field: 'occasion',
                term: '旅行',
                variants: ['旅游', '出游'],
              },
              {
                field: 'occasion',
                term: '日常赠礼',
                variants: ['日常礼物', '日常惊喜', '平时送礼'],
              },
              {
                field: 'occasion',
                term: '毕业',
                variants: ['毕业季', '毕业典礼'],
              },
              {
                field: 'occasion',
                term: '生日',
                variants: ['过生日', '生日庆祝'],
              },
              {
                field: 'occasion',
                term: '离别',
                variants: ['送别', '告别'],
              },
              {
                field: 'occasion',
                term: '约会',
                variants: ['约会见面'],
              },
              {
                field: 'occasion',
                term: '纪念日',
                variants: ['纪念日庆祝'],
              },
              {
                field: 'occasion',
                term: '聚会',
                variants: ['聚餐聚会', '相聚'],
              },
              {
                field: 'occasion',
                term: '节日',
                variants: ['过节', '节庆'],
              },
              {
                field: 'tags',
                term: 'DIY',
                variants: ['自己动手做', '自己动手制作'],
              },
              {
                field: 'tags',
                term: 'IP周边',
                variants: ['IP衍生品', '角色周边'],
              },
              {
                field: 'tags',
                term: '个人护理',
                variants: ['个护', '日常个护'],
              },
              {
                field: 'tags',
                term: '人体工学',
                variants: ['人机工学'],
              },
              {
                field: 'tags',
                term: '传统文化',
                variants: ['中华传统文化', '中国传统文化'],
              },
              {
                field: 'tags',
                term: '体验活动',
                variants: ['体验'],
              },
              {
                field: 'tags',
                term: '便携',
                variants: ['方便携带', '易携带'],
              },
              {
                field: 'tags',
                term: '保暖',
                variants: ['御寒', '防寒'],
              },
              {
                field: 'tags',
                term: '健身',
                variants: ['健身锻炼', '锻炼身体'],
              },
              {
                field: 'tags',
                term: '养猫',
                variants: ['养猫咪'],
              },
              {
                field: 'tags',
                term: '养生',
                variants: ['健康养生'],
              },
              {
                field: 'tags',
                term: '写真',
                variants: ['写真拍摄'],
              },
              {
                field: 'tags',
                term: '出行',
                variants: ['外出'],
              },
              {
                field: 'tags',
                term: '创意',
                variants: ['有创意', '有新意'],
              },
              {
                field: 'tags',
                term: '刻字定制',
                variants: ['刻字', '定制刻字'],
              },
              {
                field: 'tags',
                term: '剧本杀',
                variants: ['剧本杀游戏'],
              },
              {
                field: 'tags',
                term: '办公',
                variants: ['办公生活'],
              },
              {
                field: 'tags',
                term: '动漫',
                variants: ['动画与漫画'],
              },
              {
                field: 'tags',
                term: '卡通',
                variants: ['卡通风格'],
              },
              {
                field: 'tags',
                term: '压花',
                variants: ['压花制作'],
              },
              {
                field: 'tags',
                term: '咖啡',
                variants: ['喝咖啡'],
              },
              {
                field: 'tags',
                term: '品牌周边',
                variants: ['品牌衍生品'],
              },
              {
                field: 'tags',
                term: '品茶',
                variants: ['喝茶', '品茗'],
              },
              {
                field: 'tags',
                term: '唱片',
                variants: ['音乐唱片'],
              },
              {
                field: 'tags',
                term: '园艺',
                variants: ['养花种草', '花草种植'],
              },
              {
                field: 'tags',
                term: '声音纪念',
                variants: ['录音留念', '语音纪念'],
              },
              {
                field: 'tags',
                term: '学习',
                variants: ['读书学习'],
              },
              {
                field: 'tags',
                term: '定制',
                variants: ['个性化定制', '专属定制'],
              },
              {
                field: 'tags',
                term: '定制相框',
                variants: ['个性化相框', '定做相框'],
              },
              {
                field: 'tags',
                term: '实用',
                variants: ['实用性强'],
              },
              {
                field: 'tags',
                term: '宠物',
                variants: ['宠物爱好'],
              },
              {
                field: 'tags',
                term: '密室逃脱',
                variants: ['密室', '密室游戏'],
              },
              {
                field: 'tags',
                term: '居家生活',
                variants: ['居家', '家居生活'],
              },
              {
                field: 'tags',
                term: '居家运动',
                variants: ['在家锻炼', '居家健身'],
              },
              {
                field: 'tags',
                term: '巧克力',
                variants: ['巧克力食品'],
              },
              {
                field: 'tags',
                term: '干花',
                variants: ['干燥花', '干燥花材'],
              },
              {
                field: 'tags',
                term: '影视',
                variants: ['电影电视', '影视作品'],
              },
              {
                field: 'tags',
                term: '徒步',
                variants: ['徒步旅行'],
              },
              {
                field: 'tags',
                term: '户外活动',
                variants: ['户外', '户外休闲'],
              },
              {
                field: 'tags',
                term: '手作',
                variants: ['手工', '手工制作'],
              },
              {
                field: 'tags',
                term: '手作体验',
                variants: ['手工体验', '手工制作体验'],
              },
              {
                field: 'tags',
                term: '手游',
                variants: ['手机游戏', '移动游戏'],
              },
              {
                field: 'tags',
                term: '手账',
                variants: ['手帐'],
              },
              {
                field: 'tags',
                term: '打银',
                variants: ['手工打银', '打银饰'],
              },
              {
                field: 'tags',
                term: '护眼',
                variants: ['眼部保护', '用眼保护'],
              },
              {
                field: 'tags',
                term: '护肤',
                variants: ['皮肤护理'],
              },
              {
                field: 'tags',
                term: '拼装',
                variants: ['拼搭', '动手拼装'],
              },
              {
                field: 'tags',
                term: '摄影',
                variants: ['拍照', '摄影爱好'],
              },
              {
                field: 'tags',
                term: '收藏',
                variants: ['收藏爱好'],
              },
              {
                field: 'tags',
                term: '效率',
                variants: ['提高效率', '提升效率'],
              },
              {
                field: 'tags',
                term: '数字礼物',
                variants: ['数字礼品', '虚拟礼品'],
              },
              {
                field: 'tags',
                term: '数码',
                variants: ['数码产品'],
              },
              {
                field: 'tags',
                term: '文创',
                variants: ['文创产品', '文化创意产品'],
              },
              {
                field: 'tags',
                term: '文学',
                variants: ['文学作品'],
              },
              {
                field: 'tags',
                term: '旅行',
                variants: ['旅游', '出游'],
              },
              {
                field: 'tags',
                term: '日历',
                variants: ['台历日历'],
              },
              {
                field: 'tags',
                term: '日常陪伴',
                variants: ['日常相伴', '陪伴'],
              },
              {
                field: 'tags',
                term: '星空',
                variants: ['星空主题'],
              },
              {
                field: 'tags',
                term: '智能家居',
                variants: ['智慧家居'],
              },
              {
                field: 'tags',
                term: '智能设备',
                variants: ['智能电子设备'],
              },
              {
                field: 'tags',
                term: '杯子',
                variants: ['杯具'],
              },
              {
                field: 'tags',
                term: '桌面布置',
                variants: ['桌搭', '桌面搭配'],
              },
              {
                field: 'tags',
                term: '桌游',
                variants: ['桌面游戏', '桌上游戏'],
              },
              {
                field: 'tags',
                term: '植物',
                variants: ['花草植物'],
              },
              {
                field: 'tags',
                term: '毛绒玩具',
                variants: ['毛绒公仔', '毛绒玩偶'],
              },
              {
                field: 'tags',
                term: '氛围布置',
                variants: ['氛围营造', '场景布置'],
              },
              {
                field: 'tags',
                term: '氛围感',
                variants: ['氛围'],
              },
              {
                field: 'tags',
                term: '清洁',
                variants: ['日常清洁'],
              },
              {
                field: 'tags',
                term: '游戏皮肤',
                variants: ['游戏角色皮肤', '角色皮肤'],
              },
              {
                field: 'tags',
                term: '游泳',
                variants: ['游泳运动'],
              },
              {
                field: 'tags',
                term: '滋补食品',
                variants: ['滋补类食品'],
              },
              {
                field: 'tags',
                term: '演出',
                variants: ['现场演出', '文艺演出'],
              },
              {
                field: 'tags',
                term: '烘焙',
                variants: ['做烘焙', '烘焙制作'],
              },
              {
                field: 'tags',
                term: '照片定制',
                variants: ['定制照片制品'],
              },
              {
                field: 'tags',
                term: '王者荣耀',
                variants: ['王者荣耀游戏'],
              },
              {
                field: 'tags',
                term: '玩偶',
                variants: ['公仔'],
              },
              {
                field: 'tags',
                term: '瑜伽',
                variants: ['瑜伽练习'],
              },
              {
                field: 'tags',
                term: '甜品',
                variants: ['甜点', '甜食'],
              },
              {
                field: 'tags',
                term: '相册',
                variants: ['照片相册', '相簿'],
              },
              {
                field: 'tags',
                term: '社交',
                variants: ['社交活动', '人际交往'],
              },
              {
                field: 'tags',
                term: '积木',
                variants: ['积木玩具'],
              },
              {
                field: 'tags',
                term: '穿搭',
                variants: ['服装搭配', '衣着搭配'],
              },
              {
                field: 'tags',
                term: '纪念',
                variants: ['留念', '纪念意义'],
              },
              {
                field: 'tags',
                term: '线下体验',
                variants: ['到店体验', '现场体验'],
              },
              {
                field: 'tags',
                term: '线下娱乐',
                variants: ['线下娱乐活动', '现场娱乐'],
              },
              {
                field: 'tags',
                term: '绘画',
                variants: ['画画', '绘画创作'],
              },
              {
                field: 'tags',
                term: '美食体验',
                variants: ['美食体验活动'],
              },
              {
                field: 'tags',
                term: '聚会',
                variants: ['聚会活动', '相聚'],
              },
              {
                field: 'tags',
                term: '艺术',
                variants: ['艺术活动'],
              },
              {
                field: 'tags',
                term: '茶文化',
                variants: ['饮茶文化'],
              },
              {
                field: 'tags',
                term: '蓝牙',
                variants: ['蓝牙技术'],
              },
              {
                field: 'tags',
                term: '解压',
                variants: ['减压', '缓解压力'],
              },
              {
                field: 'tags',
                term: '语言学习',
                variants: ['学语言', '外语学习'],
              },
              {
                field: 'tags',
                term: '跑步',
                variants: ['跑步运动'],
              },
              {
                field: 'tags',
                term: '运动',
                variants: ['体育运动', '体育锻炼'],
              },
              {
                field: 'tags',
                term: '追剧',
                variants: ['看剧', '追电视剧'],
              },
              {
                field: 'tags',
                term: '通勤',
                variants: ['上下班通勤', '日常通勤'],
              },
              {
                field: 'tags',
                term: '野餐',
                variants: ['户外野餐'],
              },
              {
                field: 'tags',
                term: '银饰',
                variants: ['银首饰', '银饰品'],
              },
              {
                field: 'tags',
                term: '阅读',
                variants: ['读书', '看书'],
              },
              {
                field: 'tags',
                term: '陶艺',
                variants: ['陶瓷手作', '陶艺制作'],
              },
              {
                field: 'tags',
                term: '零食',
                variants: ['休闲零食', '小零嘴'],
              },
              {
                field: 'tags',
                term: '露营',
                variants: ['野外露营'],
              },
              {
                field: 'tags',
                term: '音乐',
                variants: ['听音乐', '音乐欣赏'],
              },
              {
                field: 'tags',
                term: '音频',
                variants: ['音频内容'],
              },
              {
                field: 'tags',
                term: '饮品',
                variants: ['饮料'],
              },
              {
                field: 'name',
                term: '挂饰',
                variants: ['装饰挂件', '挂件'],
              },
              {
                field: 'name',
                term: '蓝牙音箱',
                variants: ['蓝牙音响'],
              },
              {
                field: 'name',
                term: '拍立得',
                variants: ['即时成像相机', '即拍即得相机'],
              },
              {
                field: 'name',
                term: '毛绒玩偶',
                variants: ['毛绒玩具', '毛绒公仔'],
              },
              {
                field: 'name',
                term: '手工礼物',
                variants: ['手作礼物'],
              },
              {
                field: 'name',
                term: '枕头',
                variants: ['睡枕'],
              },
              {
                field: 'name',
                term: '按摩仪',
                variants: ['按摩器'],
              },
              {
                field: 'name',
                term: '办公椅',
                variants: ['办公座椅'],
              },
              {
                field: 'name',
                term: '杯子',
                variants: ['杯具'],
              },
              {
                field: 'name',
                term: '保温杯',
                variants: ['保温水杯'],
              },
              {
                field: 'name',
                term: '香薰',
                variants: ['室内香薰'],
              },
              {
                field: 'name',
                term: '视频会员',
                variants: ['视频网站会员', '视频平台会员'],
              },
              {
                field: 'name',
                term: '运动手表',
                variants: ['运动腕表'],
              },
              {
                field: 'name',
                term: '游戏皮肤',
                variants: ['游戏角色皮肤'],
              },
              {
                field: 'name',
                term: '充电宝',
                variants: ['移动电源'],
              },
              {
                field: 'name',
                term: '氛围灯',
                variants: ['气氛灯'],
              },
              {
                field: 'name',
                term: '夜灯',
                variants: ['小夜灯'],
              },
              {
                field: 'name',
                term: '照片打印机',
                variants: ['相片打印机'],
              },
              {
                field: 'name',
                term: '蓝牙耳机',
                variants: ['蓝牙无线耳机'],
              },
              {
                field: 'name',
                term: '桌面充电站',
                variants: ['桌面充电座'],
              },
              {
                field: 'name',
                term: '徒步背包',
                variants: ['徒步双肩包'],
              },
              {
                field: 'name',
                term: '运动弹力带',
                variants: ['健身弹力带', '阻力带'],
              },
              {
                field: 'name',
                term: '野餐垫',
                variants: ['野餐毯'],
              },
              {
                field: 'name',
                term: '露营灯',
                variants: ['户外露营灯'],
              },
              {
                field: 'name',
                term: '运动毛巾',
                variants: ['健身毛巾'],
              },
              {
                field: 'name',
                term: '电子阅读器',
                variants: ['电纸书', '电子书阅读器'],
              },
              {
                field: 'name',
                term: '台灯',
                variants: ['桌灯'],
              },
              {
                field: 'name',
                term: '积木',
                variants: ['拼搭积木', '积木玩具'],
              },
              {
                field: 'name',
                term: '桌游',
                variants: ['桌面游戏', '桌上游戏'],
              },
              {
                field: 'name',
                term: '文创',
                variants: ['文创产品', '文化创意产品'],
              },
              {
                field: 'name',
                term: '书籍',
                variants: ['图书'],
              },
              {
                field: 'name',
                term: '围巾',
                variants: ['围脖'],
              },
              {
                field: 'name',
                term: '暖手宝',
                variants: ['暖手器'],
              },
              {
                field: 'name',
                term: '护手霜',
                variants: ['护手乳', '润手霜'],
              },
              {
                field: 'name',
                term: '门票',
                variants: ['入场券'],
              },
              {
                field: 'name',
                term: '腰靠',
                variants: ['腰枕', '腰部靠垫'],
              },
              {
                field: 'name',
                term: '猫爬架',
                variants: ['猫咪爬架'],
              },
              {
                field: 'name',
                term: '礼品卡',
                variants: ['礼卡'],
              },
              {
                field: 'name',
                term: '抹茶零食',
                variants: ['抹茶味零食'],
              },
              {
                field: 'name',
                term: '写真拍摄',
                variants: ['写真', '写真摄影'],
              },
              {
                field: 'name',
                term: '手作体验',
                variants: ['手工体验', 'DIY'],
              },
              {
                field: 'name',
                term: '照片书',
                variants: ['相片书', '照片画册'],
              },
              {
                field: 'name',
                term: '绘画体验',
                variants: ['绘画课', '绘画体验课'],
              },
              {
                field: 'name',
                term: '密室逃脱',
                variants: ['密室游戏'],
              },
              {
                field: 'name',
                term: '剧本杀',
                variants: ['剧本推理游戏'],
              },
              {
                field: 'name',
                term: '相框',
                variants: ['照片框'],
              },
              {
                field: 'name',
                term: '烘焙体验',
                variants: ['烘焙课', '烘焙体验课'],
              },
              {
                field: 'name',
                term: '日历',
                variants: ['年月历'],
              },
              {
                field: 'name',
                term: '盲盒',
                variants: ['惊喜盲盒', '潮玩盲盒'],
              },
            ]),
              (normalizeSearch = (s) =>
                String(s ?? '')
                  .normalize('NFKC')
                  .toLowerCase()
                  .trim()),
              (index = /* @__PURE__ */ new Map()));
            for (let row of vocabulary)
              for (let word of [row.term, ...row.variants]) {
                let k = normalizeSearch(word);
                (index.has(k) || index.set(k, []), index.get(k).push(row));
              }
          },
        });

      // js/discovery.js
      function ceiling(value) {
        let raw = normalizeSearch(value)
          .replace(/^[¥￥]\s*/, '')
          .replace(/\s*元$/, '');
        return !/^\d+(?:\.\d{1,2})?$/.test(raw) || !Number.isSafeInteger(Math.ceil(Number(raw)) * 100)
          ? ''
          : String(Number(raw));
      }
      function activeBudget(q, t) {
        let max = ceiling(q.max);
        return max !== '' ? { min: 0, max: Number(max), inclusive: !0 } : t.budgets.find((b) => b.id === q.budget);
      }
      function budgetLabel(b) {
        return b.inclusive
          ? b.max + ' 元以内'
          : b.max === null
            ? b.min + ' 元及以上'
            : b.min === 0
              ? b.max + ' 元以下'
              : b.min + '–' + (b.max - 1) + ' 元';
      }
      function withinBudget(g, b) {
        return !b || (b.inclusive ? budgetMatches(g, 0) && g.price_min <= b.max : budgetMatches(g, b.min, b.max));
      }
      function partialBudget(g, b) {
        return (
          !!b &&
          withinBudget(g, b) &&
          (g.price_min < b.min || (b.max !== null && (b.inclusive ? g.price_max > b.max : g.price_max >= b.max)))
        );
      }
      function budgetIntersection(g, b) {
        if (!b || !withinBudget(g, b)) return '';
        let price_min = Math.max(g.price_min, b.min),
          price_max = b.max === null ? g.price_max : Math.min(g.price_max, b.inclusive ? b.max : b.max - 1);
        return priceRange({ price_min, price_max });
      }
      function batches(total, value) {
        let requested = /^[1-9]\d*$/.test(value) ? Number(value) : 1,
          batch = Math.min(requested, Math.max(1, Math.ceil(total / 12))),
          shown = Math.min(total, batch * 12);
        return { batch, shown, next: Math.min(12, total - shown) };
      }
      function readQuery(p, t) {
        let q = {
          q: (p.get('q') ?? '').trim(),
          sort: ['price', 'practicality', 'rating'].includes(p.get('sort')) ? p.get('sort') : '',
        };
        for (let k of multi) q[k] = [...new Set(p.getAll(k).filter((v) => t[k].includes(v)))];
        return (
          (q.max = ceiling(p.get('max'))),
          (q.budget = !q.max && t.budgets.some((b) => b.id === p.get('budget')) ? p.get('budget') : ''),
          (q.budget || q.max) && p.get('full') === '1' && (q.full = '1'),
          (q.category = t.categories.some((c) => c.code === p.get('category') || c.parent === p.get('category'))
            ? p.get('category')
            : ''),
          q
        );
      }
      function formQuery(form, t) {
        return readQuery(new URLSearchParams(new FormData(form)), t);
      }
      function rememberPath(path, replace = !1) {
        if (path !== location.pathname.split('/').pop() + location.search)
          try {
            replace ? history.replaceState(null, '', path) : history.pushState(null, '', path);
          } catch (error) {
            if (error.name !== 'SecurityError') throw error;
          }
      }
      function filterGifts(gifts, q, t) {
        let b = activeBudget(q, t);
        return gifts.filter(
          (g) =>
            (!q.category || g.code === q.category || g.parent === q.category) &&
            withinBudget(g, b) &&
            (!q.full || !partialBudget(g, b)) &&
            multi.every((k) => !q[k]?.length || q[k].some((v) => (g[k] ?? []).includes(v))) &&
            (!q.q || keywordMatches(g, q.q))
        );
      }
      function sortGifts(gifts, sort, ratings = /* @__PURE__ */ new Map()) {
        let price = (g) => (Number.isFinite(g.price_min) ? g.price_min : 1 / 0),
          practical = (g) => Number(g.tags?.includes('实用') ?? !1),
          result = [...gifts];
        return (
          sort === 'price' && result.sort((a, b) => price(a) - price(b)),
          sort === 'practicality' && result.sort((a, b) => practical(b) - practical(a)),
          sort === 'rating' &&
            result.sort((a, b) => {
              let aScore = ratings.get(a.id),
                bScore = ratings.get(b.id);
              return (bScore?.average ?? 0) - (aScore?.average ?? 0) || (bScore?.count ?? 0) - (aScore?.count ?? 0);
            }),
          result
        );
      }
      function relatedGifts(g, all2, budget) {
        return all2
          .filter((x) => x.id !== g.id)
          .map((x) => ({
            x,
            score: (x.code === g.code ? 3 : 0) + (x.tags ?? []).filter((v) => (g.tags ?? []).includes(v)).length,
            inBudget: withinBudget(x, budget),
          }))
          .filter((x) => x.score > 0)
          .sort((a, b) => Number(b.inBudget) - Number(a.inBudget) || b.score - a.score)
          .slice(0, 2)
          .map((x) => x.x);
      }
      function recoveryOptions(gifts, q, t) {
        let rules = [
            ['允许部分价格符合预算', { full: '' }, q.full],
            ['不限预算', { max: '', budget: '', full: '' }, activeBudget(q, t)],
            ['不限分类', { category: '' }, q.category],
            ['不限场合', { occasion: [] }, q.occasion?.length],
            ['不限对象', { recipient: [] }, q.recipient?.length],
            ['不限兴趣', { tags: [] }, q.tags?.length],
            ['去掉关键词', { q: '' }, q.q],
          ].filter(([, , on]) => on),
          suggestions = [],
          queue = [{ next: q, labels: [], start: 0 }];
        for (; queue.length && !suggestions.length; ) {
          let following = [];
          for (let { next, labels: labels3, start } of queue)
            for (let i = start; i < rules.length; i++) {
              let [label, changes] = rules[i],
                relaxed = { ...next, ...changes },
                names = [...labels3, label],
                count = filterGifts(gifts, relaxed, t).length;
              count
                ? suggestions.push({ label: names.join('、'), next: relaxed, count })
                : following.push({ next: relaxed, labels: names, start: i + 1 });
            }
          queue = following;
        }
        return suggestions.slice(0, 3);
      }
      function searchBox(
        q = '',
        id = 'gift-query',
        { placeholder = '搜索礼物、兴趣或场合', button = '搜索', iconOnly = !1 } = {}
      ) {
        let glyph = icon('search', 20);
        return `<div class="discover-search">
        <label class="discover-visually-hidden" for="${esc(id)}">搜索礼物</label>
        ${iconOnly ? '' : '<span class="discover-search-icon">' + glyph + '</span>'}
        <input type="search" class="input" id="${esc(id)}" name="q" value="${esc(q)}" placeholder="${esc(placeholder)}">
        <button class="btn btn-primary" type="submit" aria-label="${esc(button)}">${iconOnly ? glyph : esc(button)}</button>
    </div>`;
      }
      function optionsFor(k, t) {
        if (k === 'budget') return [['', '不限'], ...t.budgets.map((b) => [b.id, budgetLabel(b)])];
        if (k === 'category')
          return [
            ['', '不限'],
            ...families.flatMap((name) => [
              [name, name],
              ...t.categories.filter((c) => c.parent === name).map((c) => [c.code, c.name]),
            ]),
          ];
        let priority = (preferred[k] ?? []).filter((v) => t[k].includes(v));
        return [.../* @__PURE__ */ new Set([...priority, ...t[k]])].map((v) => [v, v]);
      }
      function filterOptions(k, t, q, vertical) {
        let choices = optionsFor(k, t),
          single = !multi.includes(k),
          shown = preferred[k]?.length ?? choices.length,
          hasMore = shown < choices.length,
          buttons = choices
            .map(([v, label], i) => {
              let selected = single ? q[k] === v && !(k === 'budget' && q.max) : q[k].includes(v);
              return `<label class="finder-option"${i >= shown ? ' data-extra' : ''}${k === 'category' && families.includes(v) ? ' data-family' : ''}>
            <input type="${single ? 'radio' : 'checkbox'}" name="${k}" value="${esc(v)}" ${selected ? 'checked' : ''}>
            <span>${esc(label)}</span>
        </label>`;
            })
            .join(''),
          cap =
            k === 'budget'
              ? `<label class="finder-limit">
        <span>上限</span><input name="max" type="text" inputmode="decimal" value="${esc(q.max)}" placeholder="自定义" aria-label="预算上限（元，含该金额）" autocomplete="off"><span>元</span>
    </label>`
              : '',
          expanded = vertical && k === 'tags' && q.tags.some((v) => !preferred.tags.includes(v));
        return `<div class="finder-choices" data-expanded="${expanded}">
        ${k === 'tags' ? '<input type="search" data-filter-tags aria-label="查找兴趣标签" autocomplete="off" placeholder="查找兴趣，如拍照、桌游">' : ''}
        <div class="discover-options" id="options-${k}">${buttons}${cap}</div>
        ${hasMore ? `<button type="button" class="finder-more" aria-expanded="${expanded}" aria-controls="options-${k}">${expanded ? '收起' : '更多'}</button>` : ''}
        ${k === 'tags' ? '<p class="finder-tags-empty" hidden>没有这个标签，请换个词试试。</p>' : ''}
        ${k === 'budget' ? '<p class="finder-limit-error" role="alert" hidden>请输入非负金额，最多两位小数。</p>' : ''}
        ${
          k === 'budget'
            ? `<label class="finder-entire" ${q.budget || q.max ? '' : 'hidden'}>
            <input type="checkbox" name="full" value="1" ${q.full ? 'checked' : ''}>只看参考价全部在预算内的礼物
        </label>`
            : ''
        }
    </div>`;
      }
      function filterPanel(t, q, { category = !1, selectedMarkup = '' } = {}) {
        let filters = groups
          .filter(([k]) => category || k !== 'category')
          .map(([k, label]) => {
            let options = filterOptions(k, t, q, category);
            if (!category)
              return `<div class="discover-filter" data-key="${k}" role="group" aria-labelledby="group-${k}"><strong id="group-${k}">${icon(k, 19)}${label}</strong>${options}</div>`;
            let open = k === 'recipient' || q[k]?.length || (k === 'budget' && q.max);
            return `<details class="discover-filter" data-key="${k}" ${open ? 'open' : ''}><summary>${label}<span></span></summary>${options}</details>`;
          })
          .join('');
        return `<aside class="discover-side" data-block="1.0-C02" aria-label="筛选条件">
        ${category ? '<button type="button" class="finder-toggle" aria-expanded="false" aria-controls="finder-filters">筛选条件 <span></span></button>' : ''}
        <div id="finder-filters">
            ${category ? '<div class="discover-side-heading"><h2>筛选条件</h2><a class="discover-clear" href="search.html">清空</a></div>' : ''}
            ${selectedMarkup}${filters}
            <div class="finder-footer">
                <p class="finder-hint">同组多选时，符合任一项即可。</p>
                <div class="finder-actions">
                    <a class="discover-clear" href="${category ? 'search' : 'browse'}.html">清空条件</a>
                    <button type="submit" class="btn btn-primary discover-apply"><span class="discover-match" aria-live="polite">查看匹配礼物</span>${icon('next', 18)}</button>
                </div>
            </div>
        </div>
    </aside>`;
      }
      function bindFilters(form) {
        let cap = form.elements.namedItem('max'),
          error = form.querySelector('.finder-limit-error'),
          entire = form.querySelector('.finder-entire');
        function syncBudget() {
          let hasBudget = !!ceiling(cap.value) || !!form.elements.namedItem('budget').value;
          ((entire.hidden = !hasBudget),
            !hasBudget && !cap.value.trim() && (entire.querySelector('input').checked = !1));
        }
        let resetCap = () => {
          (cap.setCustomValidity(''), cap.removeAttribute('aria-invalid'), (error.hidden = !0));
        };
        (cap.addEventListener('invalid', () => {
          let section = cap.closest('details');
          (section && (section.open = !0), form.querySelector('.finder-toggle')?.setAttribute('aria-expanded', 'true'));
        }),
          cap.addEventListener('input', (e) => {
            !e.isComposing && /元\s*$/.test(cap.value) && ceiling(cap.value) !== '' && (cap.value = ceiling(cap.value));
            let invalid = cap.value.trim() !== '' && ceiling(cap.value) === '';
            (resetCap(),
              invalid &&
                (cap.setCustomValidity(error.textContent),
                cap.setAttribute('aria-invalid', 'true'),
                (error.hidden = !1)),
              form.querySelectorAll('[name="budget"]').forEach((input) => {
                input.checked = !cap.value.trim() && !input.value;
              }),
              syncBudget());
          }),
          form.querySelectorAll('[name="budget"]').forEach((radio) =>
            radio.addEventListener('change', () => {
              ((cap.value = ''), resetCap(), syncBudget());
            })
          ),
          form.querySelectorAll('.finder-more').forEach((button) => {
            button.addEventListener('click', () => {
              let container = button.closest('.finder-choices'),
                open = button.getAttribute('aria-expanded') === 'false';
              (button.setAttribute('aria-expanded', String(open)),
                (container.dataset.expanded = String(open)),
                (button.textContent = open ? '收起' : '更多'));
              let search = container.querySelector('[data-filter-tags]');
              search && !open && ((search.value = ''), search.dispatchEvent(new Event('input')));
            });
          }));
        let tags = form.querySelector('[data-filter-tags]');
        if (tags) {
          let container = tags.closest('.finder-choices');
          (tags.addEventListener('input', () => {
            let key2 = normalizeSearch(tags.value),
              words = [key2, ...expansions(key2).map(normalizeSearch)],
              count = 0;
            for (let option of container.querySelectorAll('.finder-option')) {
              let value = normalizeSearch(option.querySelector('input').value);
              ((option.hidden = !words.some((w) => value.includes(w))), option.hidden || count++);
            }
            container.querySelector('.finder-tags-empty').hidden = count > 0;
          }),
            tags.addEventListener('keydown', (e) => {
              if (e.key !== 'Enter' || e.isComposing) return;
              e.preventDefault();
              let visible = container.querySelectorAll('.finder-option:not([hidden]) input');
              visible.length === 1 && !visible[0].checked ? visible[0].click() : visible[0]?.focus();
            }));
        }
        let toggle = form.querySelector('.finder-toggle');
        (toggle?.addEventListener('click', () =>
          toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'))
        ),
          form.addEventListener('keydown', (event) => {
            event.key === 'Escape' &&
              !event.defaultPrevented &&
              toggle?.getAttribute('aria-expanded') === 'true' &&
              toggle.offsetHeight &&
              (toggle.setAttribute('aria-expanded', 'false'), toggle.focus());
          }));
      }
      function chips(t, q) {
        let label = (k, v) =>
          k === 'budget' || k === 'max'
            ? budgetLabel(activeBudget(q, t))
            : k === 'category'
              ? categoryName(t, v)
              : k === 'full'
                ? '全部价格符合预算'
                : v;
        return ['q', 'recipient', 'occasion', 'budget', 'max', 'full', 'tags', 'category']
          .flatMap((k) =>
            (Array.isArray(q[k]) ? q[k] : [q[k]]).filter(Boolean).map((v) => {
              let next = { ...q, [k]: Array.isArray(q[k]) ? q[k].filter((x) => x !== v) : '' };
              (k === 'budget' || k === 'max') && delete next.full;
              let title = esc(label(k, v));
              return `<a class="discover-chip" href="${esc(url('search', next))}" aria-label="移除 ${title}">${title}<span aria-hidden="true">×</span></a>`;
            })
          )
          .join('');
      }
      function updateFilterCounts(form, count) {
        let total = 0,
          cap = form.elements.namedItem('max');
        form.querySelectorAll('.discover-filter').forEach((d) => {
          let n =
            [...d.querySelectorAll('input:checked')].filter((x) => x.value !== '').length +
            Number(d.contains(cap) && !!ceiling(cap.value));
          total += n;
          let badge = d.querySelector('summary span');
          badge && (badge.textContent = n ? String(n) : '');
        });
        let toggle = form.querySelector('.finder-toggle span');
        toggle && (toggle.textContent = total ? String(total) : '');
        let note = form.querySelector('.discover-match');
        note && (note.textContent = count ? '查看 ' + count + ' 件礼物' : '查看调整建议');
      }
      var groups,
        families,
        categoryName,
        multi,
        preferred,
        init_discovery = __esm({
          'js/discovery.js'() {
            init_define_GIFT_DATA();
            init_data();
            init_common();
            init_icons();
            init_routes();
            init_search_terms();
            ((groups = [
              ['recipient', '收礼对象'],
              ['occasion', '送礼场合'],
              ['budget', '礼物预算'],
              ['tags', '兴趣偏好'],
              ['category', '礼物分类'],
            ]),
              (families = ['实物礼物', '数字权益', '体验服务']),
              (categoryName = (t, value) => t.categories.find((c) => c.code === value)?.name ?? value),
              (multi = ['recipient', 'occasion', 'tags']),
              (preferred = {
                occasion: ['生日', '纪念日', '节日', '毕业', '乔迁', '感谢', '日常赠礼'],
                tags: ['摄影', '咖啡', '手作', '音乐', '阅读', '运动', '旅行', '宠物', '数码', '实用'],
              }));
          },
        });

      // js/pages/browse.js
      var browse_exports = {};
      __export(browse_exports, {
        init: () => init,
      });
      function categoryGroups(t, matches, q) {
        return families
          .map((parent) => {
            let group = matches.filter((x) => x.parent === parent),
              cards = t.categories
                .filter((c) => c.parent === parent)
                .map((c) => {
                  let items = group.filter((x) => x.code === c.code);
                  if (!items.length) return '';
                  let cover = items.find((x) => x.id === covers[c.code]) ?? items.find((x) => x.imagePath);
                  return `<a class="discover-category" data-category="${esc(c.code)}" href="${esc(url('search', { ...q, category: c.code }))}">
                <div class="discover-category-image">${cover ? '<img data-local-src="' + esc(cover.imagePath) + '" class="' + pictureClass(cover) + '" alt="" decoding="async">' : ''}</div>
                <div><strong>${esc(c.name)}</strong><span>${items.length} 件</span></div>
            </a>`;
                })
                .filter(Boolean),
              title =
                q.category && !families.includes(q.category)
                  ? esc(parent)
                  : `<a href="${esc(url('search', { ...q, category: parent }))}">${esc(parent)} <span>${group.length} 件</span>${icon('next', 16)}</a>`;
            return cards.length
              ? `<section class="discover-category-group" style="--items:${cards.length}"><h3>${title}</h3><div class="discover-category-grid">${cards.join('')}</div></section>`
              : '';
          })
          .join('');
      }
      async function init() {
        let [all2, t] = await Promise.all([getGifts(), getTaxonomy()]),
          initial = readQuery(params(), t);
        $('#page-content').innerHTML = `
        <form id="discovery-form" class="discover-layout">
            <div class="finder-head">
                <div class="finder-title"><h1>挑礼物</h1><a href="#library">按分类浏览 ${icon('down', 16)}</a></div>
                <div class="finder-search" data-block="1.0-C03">${searchBox(initial.q)}</div>
            </div>
            ${initial.sort ? `<input type="hidden" name="sort" value="${esc(initial.sort)}">` : ''}
            ${filterPanel(t, initial, {
              selectedMarkup: initial.category
                ? `<div class="finder-category-scope">
                <input type="hidden" name="category" value="${esc(initial.category)}">
                当前分类 <button type="button" id="clear-category" aria-label="移除分类 ${esc(categoryName(t, initial.category))}">${esc(categoryName(t, initial.category))} ×</button>
            </div>`
                : '',
            })}
            <section class="finder-library" id="library" tabindex="-1" data-block="1.0-C01">
                <div class="finder-library-heading"><h2>按分类浏览</h2><a id="finder-all" href="search.html"></a></div>
                <div class="finder-categories" id="finder-categories"></div>
            </section>
        </form>`;
        let form = $('#discovery-form'),
          categories = $('#finder-categories'),
          allLink = $('#finder-all');
        (bindFilters(form),
          $('#clear-category')?.addEventListener('click', () => {
            ($('.finder-category-scope').remove(), preview(), $('.finder-option input').focus({ preventScroll: !0 }));
          }));
        function preview(record = !0) {
          let q = formQuery(form, t),
            matched = filterGifts(all2, q, t);
          (record && form.checkValidity() && rememberPath(url('browse', q), !0),
            updateFilterCounts(form, matched.length));
          let filtered = matched.length < all2.length;
          ((allLink.hidden = !matched.length),
            (allLink.href = url('search', q)),
            (allLink.textContent = filtered
              ? '查看匹配的 ' + matched.length + ' 件礼物 →'
              : '查看全部 ' + all2.length + ' 件 →'),
            (categories.innerHTML = matched.length
              ? categoryGroups(t, matched, q)
              : `
            <div class="finder-no-category">
                <p>没有同时符合这些条件的礼物，试试放宽条件。</p>
                ${recoveryOptions(all2, q, t)
                  .map(
                    ({ label, next, count }) =>
                      `<a class="btn btn-secondary" href="${esc(url('search', next))}">${label}（${count} 件）</a>`
                  )
                  .join('')}
            </div>`));
        }
        (form.addEventListener('input', (e) => {
          ['max', 'q'].includes(e.target.name) && preview();
        }),
          form.addEventListener('change', (e) => {
            ['radio', 'checkbox'].includes(e.target.type) && preview();
          }),
          form.addEventListener('click', (e) => {
            e.target.closest('.finder-library a') && !form.reportValidity() && e.preventDefault();
          }),
          (form.onsubmit = (e) => {
            (e.preventDefault(), (location.href = url('search', formQuery(form, t))));
          }),
          preview(!1),
          location.hash === '#library' && $('#library').scrollIntoView({ block: 'start' }));
      }
      var covers,
        init_browse = __esm({
          'js/pages/browse.js'() {
            init_define_GIFT_DATA();
            init_common();
            init_data();
            init_routes();
            init_icons();
            init_discovery();
            covers = {
              P01: 'G003',
              P02: 'G008',
              P03: 'G054',
              P04: 'G023',
              P05: 'G045',
              D01: 'G009',
              D02: 'G046',
              E01: 'G048',
              E02: 'G049',
              E03: 'G055',
            };
          },
        });

      // js/quick-compare.js
      function quickIds(ids, byId) {
        return Array.isArray(ids) ? [...new Set(ids.filter((id) => byId.has(id)))].slice(0, limit) : [];
      }
      function quickReturn(path) {
        let back = safeReturn(path, 'search.html');
        return back.split('?')[0] === 'search.html' ? back : 'search.html';
      }
      function readQuick(byId) {
        try {
          return quickIds(JSON.parse(sessionStorage.getItem(storageKey())), byId);
        } catch {
          return [];
        }
      }
      function saveQuick(ids) {
        try {
          ids.length
            ? sessionStorage.setItem(storageKey(), JSON.stringify(ids))
            : sessionStorage.removeItem(storageKey());
        } catch {}
      }
      function bindQuickCompare(results, tray, all2) {
        let byId = new Map(all2.map((g) => [g.id, g])),
          selected = readQuick(byId),
          back = 'search.html',
          link = () => url('compare', { quick: selected, from: back });
        function paint() {
          for (let b of results.querySelectorAll('[data-quick-pick]'))
            b.setAttribute('aria-pressed', selected.includes(b.dataset.quickPick));
          if (((tray.hidden = !selected.length), tray.hidden)) {
            tray.replaceChildren();
            return;
          }
          let items = selected
            .map((id) => {
              let g = byId.get(id),
                name = esc(g.name);
              return `<button type="button" data-quick-remove="${esc(id)}" title="移除${name}" aria-label="移除对比 · ${name}">
                ${thumb(g)}<span>${name}</span>${icon('close', 16)}</button>`;
            })
            .join('');
          tray.innerHTML = `<div class="quick-picks">${items}</div>
            <button type="button" class="btn-text" data-quick-clear aria-label="清空对比">清空</button>
            ${selected.length === 1 ? '<span class="quick-guide">再选 1 件即可对比</span>' : `<a class="btn btn-primary" href="${esc(link())}">对比 ${selected.length} 件 ${icon('next', 16)}</a>`}`;
        }
        function toggle(id) {
          if (selected.includes(id)) selected = selected.filter((x) => x !== id);
          else if (selected.length >= limit) {
            showToast('最多对比 3 件，请先移除一件。');
            return;
          } else selected.push(id);
          (saveQuick(selected), paint());
        }
        return (
          results.addEventListener('click', (e) => {
            let button = e.target.closest('[data-quick-pick]');
            button &&
              (toggle(button.dataset.quickPick),
              !tray.hidden &&
                button.getBoundingClientRect().bottom > tray.getBoundingClientRect().top &&
                button.scrollIntoView({ block: 'center' }));
          }),
          tray.addEventListener('click', (e) => {
            let remove = e.target.closest('[data-quick-remove]');
            if (remove) toggle(remove.dataset.quickRemove);
            else if (e.target.closest('[data-quick-clear]')) ((selected = []), saveQuick(selected), paint());
            else return;
            (tray.querySelector('[data-quick-remove]') ?? results.closest('#finder-results')).focus({
              preventScroll: !0,
            });
          }),
          onPage(window, 'pageshow', (e) => {
            e.persisted && ((selected = readQuick(byId)), paint());
          }),
          paint(),
          function (path) {
            back = path;
            let compare = tray.querySelector('a');
            compare && compare.setAttribute('href', link());
            for (let card of results.querySelectorAll('.gift-card')) {
              let actions = card.querySelector('.gift-card-actions');
              if (!actions || actions.querySelector('[data-quick-pick]')) continue;
              let id = card.querySelector('[data-add-gift]').dataset.addGift;
              actions.insertAdjacentHTML(
                'beforeend',
                `<button type="button" data-quick-pick="${esc(id)}"
                aria-label="对比 · ${esc(byId.get(id).name)}" aria-pressed="${selected.includes(id)}">
                ${icon('check', 16)}对比</button>`
              );
            }
          }
        );
      }
      var limit,
        storageKey,
        init_quick_compare = __esm({
          'js/quick-compare.js'() {
            init_define_GIFT_DATA();
            init_common();
            init_storage();
            init_routes();
            init_page_events();
            init_icons();
            init_interaction_ui();
            ((limit = 3), (storageKey = () => scopedKey('lixiangji:draft:v1:quick-compare')));
          },
        });

      // js/decision.js
      function icon2(key2) {
        return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key2]}"/></svg>`;
      }
      function choiceButton(gift, list) {
        let active = gift.id === list.chosenId,
          label = active ? '取消选定' : '就选这件';
        return `<button class="btn btn-secondary ix-choose" type="button" aria-pressed="${active}" data-choose="${esc(gift.id)}"
        aria-label="${label} · ${esc(gift.name)}">${active ? icon2('tick') : ''}${label}</button>`;
      }
      function noteButton(gift, list) {
        let label = list.notes?.[gift.id] ? '编辑备注' : '写备注';
        return `<button type="button" class="btn-text ix-edit-note" data-note="${esc(gift.id)}" aria-haspopup="dialog"
        aria-label="${label} · ${esc(gift.name)}">${icon2('note')}${label}</button>`;
      }
      function differentTags(columns) {
        let shared = new Set((columns[0] ?? []).filter((tag) => columns.every((values) => values.includes(tag))));
        return columns.map((values) => values.filter((tag) => !shared.has(tag)));
      }
      function toggleChoice(listId, gift) {
        let next = setChoice(listId, getList(listId)?.chosenId === gift.id ? null : gift.id);
        return (showToast(next.chosenId ? '已选定「' + gift.name + '」' : '已取消选定'), next);
      }
      function editNote(listId, gift, onSave) {
        let list = getList(listId),
          note = list?.notes?.[gift.id] ?? '';
        if (!list) throw new Error('清单不存在');
        let panel2 = dialog(
            note ? '编辑备注' : '写备注',
            `<form class="ix-stack">
        <div><strong>${esc(gift.name)}</strong><p class="ix-sub">${esc(listTitle(list))}</p></div>
        <div class="ix-field">
            <label for="gift-note">选礼备注</label>
            <textarea class="input" id="gift-note" rows="4" maxlength="${NOTE_LIMIT}" autofocus
                placeholder="记下对方的偏好，或购买前要确认的细节。" aria-describedby="note-help">${esc(note)}</textarea>
            <div class="ix-heading"><span class="ix-sub" id="note-help">仅保存在此浏览器，清空后保存可删除。</span>
                <span class="ix-sub" id="note-length"></span></div>
            <p class="ix-error" role="alert"></p>
        </div>
        <div class="ix-actions"><button class="btn btn-secondary" type="button" data-close>取消</button>
            <button class="btn btn-primary" type="submit">保存备注</button></div>
    </form>`
          ),
          area = $('#gift-note', panel2);
        ((area.oninput = () => {
          $('#note-length', panel2).textContent = area.value.length + ' / ' + NOTE_LIMIT;
        }),
          area.oninput(),
          area.focus(),
          ($('form', panel2).onsubmit = (e) => {
            e.preventDefault();
            try {
              let updated = setNote(listId, gift.id, area.value);
              (panel2.close(), onSave(updated), showToast(updated.notes[gift.id] ? '已保存备注' : '已清空备注'));
            } catch (e2) {
              setError($('.ix-error', panel2), e2.message);
            }
          }));
      }
      var paths,
        init_decision = __esm({
          'js/decision.js'() {
            init_define_GIFT_DATA();
            init_common();
            init_interaction_ui();
            init_wishlist();
            paths = {
              tick: 'M4 12.5l5 5L20 6.5',
              note: 'M15 5l4 4M4 20l4.5-1 12-12a1.5 1.5 0 0 0 0-2L19 3.5a1.5 1.5 0 0 0-2 0l-12 12L4 20Z',
              plus: 'M12 5v14M5 12h14',
              left: 'M14 6l-6 6 6 6',
              right: 'M10 6l6 6-6 6',
              search: 'M17 17l4 4M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
            };
          },
        });

      // js/pages/compare.js
      var compare_exports = {};
      __export(compare_exports, {
        init: () => init2,
      });
      function comparisonRows(gifts, differences) {
        return fields
          .map(([name, read3]) => {
            let cells = gifts.map(read3);
            if (cells.every(Array.isArray)) {
              let distinct = differentTags(cells);
              if (differences && !distinct.some((col) => col.length)) return '';
              cells = cells.map((col, i) =>
                (differences ? distinct[i] : col)
                  .map(
                    (value) =>
                      `<span class="ix-term ${distinct[i].includes(value) ? 'ix-distinct' : ''}">${esc(value)}</span>`
                  )
                  .join('')
              );
            } else {
              if (differences && cells.every((value) => value === cells[0])) return '';
              cells = cells.map(esc);
            }
            return `<tr><th scope="row">${name}</th>${cells.map((content) => `<td>${content || (differences ? '<span class="ix-missing">—</span>' : '暂无信息')}</td>`).join('')}</tr>`;
          })
          .join('');
      }
      async function init2() {
        let p = params(),
          id = p.get('list'),
          root = $('#page-content'),
          byId = new Map((await getGifts()).map((g) => [g.id, g])),
          quick = !id && p.has('quick'),
          state2 = quick
            ? { quick: quickIds(p.getAll('quick'), byId), from: quickReturn(p.get('from')) }
            : { list: id, pending: p.get('pending'), q: p.get('q'), order: p.get('order') },
          back = quick ? state2.from : url('wishlist', state2),
          backLabel = quick ? '继续挑选' : '返回候选清单',
          title = quick ? '快捷对比' : '候选对比';
        if (quick) {
          document.title = '快捷对比 | 礼想集';
          for (let a of document.querySelectorAll('.nav a')) {
            let active = a.getAttribute('href').endsWith('browse.html');
            (a.classList.toggle('active', active),
              active ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
          }
        }
        let differences = p.get('diff') === '1',
          list,
          gifts,
          observer;
        onPageExit(() => observer?.disconnect());
        let current = () => url('compare', { ...state2, diff: differences ? '1' : null });
        function header(gift) {
          let detail = esc(url('detail', { id: gift.id, from: current() }));
          return `<th scope="col" data-column="${gift.id}">
            <div class="ix-column-top">
                <a class="ix-item-ident" href="${detail}" data-compare-link="${gift.id}">${thumb(gift)}<span>${esc(gift.name)}</span></a>
                ${
                  quick
                    ? `<button type="button" class="btn btn-primary ix-save-quick" data-add-gift="${gift.id}"
                    data-gift-name="${esc(gift.name)}">加入候选</button>`
                    : choiceButton(gift, list)
                }
                <div class="ix-column-actions">
                    <a class="ix-compare-detail" href="${detail}" data-compare-link="${gift.id}">查看详情</a>
                    ${
                      quick || gifts.length > 2
                        ? `<button type="button" class="btn-text ix-remove-comparison" data-remove-comparison="${gift.id}"
                        aria-label="取消对比 · ${esc(gift.name)}">取消对比</button>`
                        : ''
                    }
                </div>
            </div>
        </th>`;
        }
        function body() {
          if (quick) return comparisonRows(gifts, differences);
          let notes = gifts
            .map(
              (g) =>
                `<td>${list.notes?.[g.id] ? `<p class="ix-note">${esc(list.notes[g.id])}</p>` : ''}${noteButton(g, list)}</td>`
            )
            .join('');
          return (
            comparisonRows(gifts, differences) +
            `<tr class="ix-compare-notes"><th scope="row">我的备注</th>${notes}</tr>`
          );
        }
        function render() {
          ((list = quick ? null : getList(id)), (root.className = 'ix-page'));
          let heading = quick
            ? breadcrumb([['搜索结果', back], [title]])
            : breadcrumb([['候选清单', 'wishlist.html'], ...(list ? [[listTitle(list), back]] : []), [title]]);
          if (
            ((gifts = (quick ? state2.quick : (list?.giftIds.filter((x2) => list.selectedIds.includes(x2)) ?? [])).map(
              (x2) => byId.get(x2)
            )),
            observer?.disconnect(),
            gifts.length < 2 || gifts.some((g) => !g))
          ) {
            root.innerHTML =
              heading +
              '<section class="ix-panel">' +
              emptyState(
                gifts.length < 2 ? '请至少选择2件礼物' : '有礼物记录缺失',
                quick ? '回到搜索结果，选择 2 至 3 件礼物。' : '返回清单调整勾选，候选记录会保留。',
                back,
                backLabel
              ) +
              '</section>';
            return;
          }
          let x = $('.ix-table-scroll')?.scrollLeft ?? 0,
            choice2 = byId.get(list?.chosenId);
          root.innerHTML =
            heading +
            `
            <div class="ix-heading ix-compare-title"><div><h1 class="ix-title">${title}</h1>
                <p class="ix-sub">${quick ? '搜索结果' : esc(listTitle(list))} · ${gifts.length} 件礼物</p></div>
                <a class="btn btn-secondary" href="${esc(back)}">${backLabel}</a>
            </div>
            <div class="ix-comparison">
                <div class="ix-heading ix-diff-tools">
                    <label><input type="checkbox" id="only-different" ${differences ? 'checked' : ''}>只看差异</label>
                    <p class="ix-sub" id="difference-hint" aria-live="polite"></p>
                    <div class="ix-scroll-buttons" hidden>
                        <button class="btn btn-secondary" data-scroll="-1" aria-label="上一件">${icon2('left')}</button>
                        <button class="btn btn-secondary" data-scroll="1" aria-label="下一件">${icon2('right')}</button>
                    </div>
                </div>
                <p class="ix-sub" id="compare-scroll-hint" hidden>左右滑动可查看其他礼物</p>
                <div class="table-wrap ix-table-scroll" tabindex="0" role="region" aria-label="礼物对比表，可横向滚动">
                    <table class="ix-table" style="--ix-count:${gifts.length}" aria-label="候选礼物对比">
                        <colgroup><col class="ix-project-col">${gifts.map((g) => `<col class="${list?.chosenId === g.id ? 'ix-chosen-column' : ''}">`).join('')}</colgroup>
                        <thead><tr><th class="ix-project-head" scope="col">对比项目</th>${gifts.map(header).join('')}</tr></thead>
                        <tbody>${body()}</tbody>
                    </table>
                </div>
                <div class="ix-heading ix-compare-bottom">
                    <a class="btn btn-secondary" href="${esc(back)}">${backLabel}</a>
                    ${quick ? '<button type="button" class="btn-text" data-quick-reset>清空对比并返回</button>' : `<p class="ix-sub">${choice2 ? '最终选定 · ' + esc(choice2.name) : '每份清单可选定一件礼物，其他候选会保留。'}</p>`}
                </div>
            </div>`;
          let wrap = $('.ix-table-scroll'),
            arrows = $('.ix-scroll-buttons'),
            measure = () => {
              if (!wrap.isConnected) return;
              let limit2 = wrap.scrollWidth - wrap.clientWidth;
              ((arrows.hidden = $('#compare-scroll-hint').hidden = limit2 <= 1),
                (arrows.firstElementChild.disabled = wrap.scrollLeft < 1),
                (arrows.lastElementChild.disabled = wrap.scrollLeft >= limit2 - 1));
            };
          ((wrap.scrollLeft = x),
            (wrap.onscroll = measure),
            measure(),
            'ResizeObserver' in window && ((observer = new ResizeObserver(measure)), observer.observe(wrap)),
            updateHint());
        }
        function updateHint() {
          $('#difference-hint').textContent = differences ? '已隐藏相同项目与共同标签' : '蓝色标签表示礼物之间的差异';
        }
        function recover(key2, gid) {
          [...root.querySelectorAll('button')].find((el) => el.dataset[key2] === gid)?.focus({ preventScroll: !0 });
        }
        ((root.onchange = (e) => {
          e.target.id === 'only-different' &&
            ((differences = e.target.checked),
            rememberPath(current(), !0),
            root
              .querySelectorAll('[data-compare-link]')
              .forEach((a) => (a.href = url('detail', { id: a.dataset.compareLink, from: current() }))),
            ($('.ix-table tbody').innerHTML = body()),
            updateHint());
        }),
          (root.onclick = (e) => {
            let b = e.target.closest('button');
            if (!(!b || b.disabled))
              try {
                if (quick && (b.hasAttribute('data-quick-reset') || b.dataset.removeComparison)) {
                  if (
                    ((state2.quick = b.dataset.removeComparison
                      ? state2.quick.filter((x) => x !== b.dataset.removeComparison)
                      : []),
                    saveQuick(state2.quick),
                    state2.quick.length < 2)
                  ) {
                    location.replace(back);
                    return;
                  }
                  (rememberPath(current(), !0), render(), $('.ix-table-scroll')?.focus({ preventScroll: !0 }));
                } else if (b.dataset.choose)
                  (toggleChoice(id, byId.get(b.dataset.choose)), render(), recover('choose', b.dataset.choose));
                else if (b.dataset.note)
                  editNote(id, byId.get(b.dataset.note), () => {
                    (render(), recover('note', b.dataset.note));
                  });
                else if (b.dataset.removeComparison) {
                  let active = getList(id);
                  if (
                    !active ||
                    active.selectedIds.length <= 2 ||
                    !active.selectedIds.includes(b.dataset.removeComparison)
                  ) {
                    (render(), showToast('清单已更新，请重新查看对比项。'));
                    return;
                  }
                  (setSelected(
                    id,
                    active.selectedIds.filter((x) => x !== b.dataset.removeComparison)
                  ),
                    render(),
                    $('.ix-table-scroll')?.focus({ preventScroll: !0 }),
                    showToast('已取消对比，礼物仍在清单中。'));
                } else if (b.dataset.scroll) {
                  let step = $('[data-column]').getBoundingClientRect().width;
                  $('.ix-table-scroll').scrollBy({
                    left: step * Number(b.dataset.scroll),
                    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                  });
                }
              } catch (err) {
                showToast(err.message);
              }
          }),
          quick || watchLists(render),
          onPage(window, 'pageshow', (e) => {
            e.persisted && render();
          }),
          render());
      }
      var fields,
        init_compare = __esm({
          'js/pages/compare.js'() {
            init_define_GIFT_DATA();
            init_page_events();
            init_discovery();
            init_common();
            init_quick_compare();
            init_wishlist();
            init_data();
            init_routes();
            init_interaction_ui();
            init_decision();
            fields = [
              ['参考价格', priceLabel],
              ['兴趣标签', (g) => g.tags],
              ['适用场合', (g) => g.occasion],
              ['适用对象', (g) => g.recipient],
              ['类别', (g) => g.path?.replace(' > ', ' / ')],
              ['可否定制', (g) => g.custom],
              ['推荐理由', (g) => g.reason],
              ['避雷提醒', (g) => g.caution],
            ];
          },
        });

      // js/feedback.js
      function getFeedbacks(giftId) {
        let local = read('feedbacks', []);
        return [...local, ...visibleCommunity('feedbacks', local)]
          .filter((x) => x.giftId === giftId)
          .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      }
      function getFeedbackSummary(giftId) {
        let rows = getFeedbacks(giftId);
        return rows.length
          ? {
              count: rows.length,
              ...Object.fromEntries(scoreKeys.map((k) => [k, rows.reduce((s, x) => s + x.scores[k], 0) / rows.length])),
            }
          : null;
      }
      async function submitFeedback({ giftId, scores, text = '', publicConsent }) {
        if (!(await getGiftById(giftId))) throw new Error('礼物不存在');
        if (!scoreKeys.every((k) => Number.isInteger(scores?.[k]) && scores[k] >= 1 && scores[k] <= 5))
          throw new Error('三项评分须为1–5的整数');
        if (typeof text != 'string' || [...text].length > 300) throw new Error('反馈文字最多300字');
        if (typeof publicConsent != 'boolean') throw new Error('请明确选择反馈的可见范围。');
        let row = {
          id: newId('F'),
          giftId,
          scores: Object.fromEntries(scoreKeys.map((k) => [k, scores[k]])),
          text: text.trim(),
          publicConsent,
          createdAt: /* @__PURE__ */ new Date().toISOString(),
        };
        return (write('feedbacks', [...read('feedbacks', []), row]), row);
      }
      var scoreKeys,
        init_feedback = __esm({
          'js/feedback.js'() {
            init_define_GIFT_DATA();
            init_online();
            init_storage();
            init_data();
            scoreKeys = ['practicality', 'thoughtfulness', 'value'];
          },
        });

      // js/pages/detail.js
      var detail_exports = {};
      __export(detail_exports, {
        init: () => init3,
      });
      function priceDetails(g) {
        let note = g.price_note || '',
          lines2 = [];
        return (
          g.id === 'G050'
            ? (lines2 = ['示例款 129 元'])
            : note.includes('；')
              ? (lines2 = note.split('；'))
              : note.includes('（') && (lines2 = [note.slice(note.indexOf('（') + 1).replace(/）$/, '')]),
          lines2.map((line) => '<span class="detail-price-option">' + esc(line) + '</span>').join('')
        );
      }
      function budgetDetail(g, b) {
        if (!b) return '';
        let overlap = budgetIntersection(g, b);
        return overlap
          ? partialBudget(g, b)
            ? '参考价中，' + overlap + ' 符合所选预算。请核实具体款式的价格。'
            : '参考价全部符合所选预算（' + budgetLabel(b) + '）。'
          : '参考价与所选预算（' + budgetLabel(b) + '）没有交集。';
      }
      function copyTarget(g) {
        return typeof __GIFT_PORTABLE__ == 'function' || !/^https?:$/.test(location.protocol)
          ? { label: '名称', value: g.name }
          : { label: '链接', value: new URL(url('detail', { id: g.id }), location.href).href };
      }
      async function copyGift({ label, value }) {
        try {
          (await navigator.clipboard.writeText(value), showToast('礼物' + label + '已复制'));
        } catch {
          let d = dialog(
              '复制礼物' + label,
              `<p>浏览器未允许自动复制，请手动复制下方内容。</p>
            <input class="input" readonly aria-label="礼物${label}" value="${esc(value)}">
            <button class="btn btn-primary" type="button" data-close>完成</button>`
            ),
            field = $('input', d);
          (field.focus(), field.select());
        }
      }
      function feedbackBlock(rows, summary2, feedbackLink) {
        let labels3 = [
            ['实用性', 'practicality'],
            ['心意表达', 'thoughtfulness'],
            ['性价比', 'value'],
          ],
          scores = summary2
            ? `<div class="discover-rating-summary" aria-label="收礼评分">
        ${labels3.map(([label, key2]) => `<div><span>${label}</span><strong>${summary2[key2].toFixed(1)} / 5</strong></div>`).join('')}
    </div>`
            : '',
          cards = rows
            .slice(0, 2)
            .map(
              (r) => `<article class="detail-feedback-record">
        <div class="detail-feedback-meta"><strong>收礼体验</strong><time>${esc(formatDate(r.createdAt))}</time></div>
        <p class="detail-feedback-scores">${labels3.map(([label, key2]) => label + ' ' + esc(r.scores[key2]) + '/5').join(' · ')}</p>
        ${r.text ? `<p class="detail-feedback-text">${esc(r.text)}</p>` : ''}
    </article>`
            )
            .join('');
        return `<section class="discover-panel detail-feedback" data-block="1.1-C04">
        <div class="detail-feedback-heading"><h2>收礼反馈</h2><span>${rows.length} 条反馈</span></div>
        ${scores}
        <div class="detail-feedback-list">${cards || '<p class="detail-feedback-empty">还没有反馈。收到过这份礼物吗？</p>'}</div>
        <div class="detail-feedback-links">
            ${rows.length > 2 ? `<a href="${feedbackLink('view')}">查看全部反馈 →</a>` : ''}
            <a href="${feedbackLink('write')}">分享体验 →</a>
        </div>
    </section>`;
      }
      async function init3() {
        let p = params(),
          g = await getGiftView(p.get('id')),
          root = $('#page-content'),
          back = safeReturn(p.get('from'), 'browse.html');
        if (!g) {
          root.innerHTML =
            '<section class="discover-panel discover-empty"><h1>未找到礼物</h1><a class="btn btn-primary" href="browse.html">返回挑礼物</a></section>';
          return;
        }
        let [all2, t] = await Promise.all([getGifts(), getTaxonomy()]),
          backName =
            {
              'search.html': '搜索结果',
              'wishlist.html': '候选清单',
              'compare.html': new URLSearchParams(back.split('?')[1]).has('quick') ? '快捷对比' : '候选对比',
              'index.html': '首页',
              'inspiration.html': '投稿灵感',
              'browse.html': '挑礼物',
            }[back.split('?')[0]] ?? '挑礼物',
          budget = activeBudget(readQuery(new URLSearchParams(back.split('?')[1]), t), t),
          note = budgetDetail(g, budget),
          related = relatedGifts(g, all2, budget),
          target = copyTarget(g),
          tagLink = (field, value, label = value) =>
            '<a class="tag detail-filter-link" href="' +
            esc(url('search', { [field]: value })) +
            '">' +
            esc(label) +
            '</a>',
          tags = giftTags(g)
            .map((x) => (t.tags.includes(x) ? tagLink('tags', x) : '<span class="tag">' + esc(x) + '</span>'))
            .join(''),
          facetLinks = (field, values) =>
            values?.length
              ? values
                  .map((x) => (t[field].includes(x) ? tagLink(field, x) : '<span class="tag">' + esc(x) + '</span>'))
                  .join('')
              : '暂无',
          category = t.categories.find((x) => x.code === g.code),
          categoryLink = category
            ? `<a class="detail-category-link" href="${esc(url('search', { category: category.parent }))}">${esc(category.parent)}</a> /
        <a class="detail-category-link" href="${esc(url('search', { category: g.code }))}">${esc(category.name)}</a>`
            : esc(g.path),
          rows = getFeedbacks(g.id).slice().reverse(),
          s = getFeedbackSummary(g.id),
          feedbackLink = (mode) => esc(url('feedback', { id: g.id, from: back, mode }));
        ((document.title = g.name + ' | 礼想集'),
          (root.innerHTML = `
      <div class="trail">
        <nav aria-label="当前位置"><a href="index.html">首页</a>
          ${backName === '首页' ? '' : '<span>/</span><a href="' + esc(back) + '">' + esc(backName) + '</a>'}
          <span>/</span><span aria-current="page">礼物详情</span>
        </nav>
        <a class="return-link" href="${esc(back)}">${icon('next', 16)} 返回${backName}</a>
      </div>
      <section class="discover-product" data-block="1.1-C01">
        <button type="button" class="detail-photo gift-image" id="zoom-photo" aria-label="查看完整图片" aria-haspopup="dialog">
          <img class="${pictureClass(g)}" alt="${esc(g.name)}" data-local-src="${esc(g.imagePath)}">
          <span>${icon('search', 18)}</span>
        </button>
        <div class="detail-copy" data-block="1.1-C02">
          <div class="detail-tools">
            <div class="detail-path">${categoryLink}</div>
            <button class="btn-text" type="button" id="copy-gift">
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2h10a1 1 0 0 1 1 1v1"/></svg>
              复制${target.label}
            </button>
          </div>
          <h1>${esc(g.name)}</h1>
          <p>${esc(g.description)}</p>
          <div class="estimate"><strong>${esc(priceLabel(g))}</strong>参考价格 ${priceDetails(g)}</div>
          ${note ? '<p class="budget-caution">' + icon(budgetIntersection(g, budget) ? 'check' : 'warn', 17) + esc(note) + '</p>' : ''}
          <dl>
            <dt>适合送给</dt><dd>${facetLinks('recipient', g.recipient)}</dd>
            <dt>适用场合</dt><dd>${facetLinks('occasion', g.occasion)}</dd>
            <dt>兴趣偏好</dt><dd>${tags}</dd>
          </dl>
          <div class="detail-buttons" data-block="1.1-C05"><button type="button" class="btn btn-primary" data-add-gift="${esc(g.id)}">加入候选清单</button>
          <a class="btn btn-secondary" href="#feedback">收礼反馈（${rows.length}）</a></div>
        </div>
      </section>
      <section class="tips" data-block="1.1-C03">
        <div><h2>${icon('tags', 22)}推荐理由</h2><p>${esc(g.reason || '暂无推荐理由。')}</p></div>
        <div><h2>${icon('warn', 21)}送礼前须知</h2><p>${esc(g.caution || '暂无特别提醒。')}</p></div>
      </section>
      <div id="feedback" tabindex="-1">${feedbackBlock(rows, s, feedbackLink)}</div>
      <section class="related" data-block="1.1-C06">
        <h2>相似礼物</h2><div class="related-grid">
        ${related
          .map(
            (x) => `<a class="related-link" href="${esc(url('detail', { id: x.id, from: back }))}">
          <div class="gift-image"><img loading="lazy" data-local-src="${esc(x.imagePath)}" class="${pictureClass(x)}" alt=""></div>
          <div><h3>${esc(x.name)}</h3><div class="price">${esc(priceLabel(x))}</div>
           <p>${esc(x.description)}</p>
           ${budget ? `<small>${budgetIntersection(x, budget) ? (partialBudget(x, budget) ? '部分价格符合预算' : '参考价符合预算') : '超出所选预算范围'}</small>` : ''}</div>
        </a>`
          )
          .join('')}</div>
      </section>
      <aside class="share-gift"><span>还有别的送礼故事？</span><a href="${esc(url('submit', { id: g.id }))}">为这件礼物投稿 ${icon('next', 17)}</a></aside>`),
          ($('#zoom-photo').onclick = () => {
            dialog(
              g.name,
              `<img data-local-src="${esc(g.imagePath)}" class="original-image" alt="${esc(g.name)}">`
            ).classList.add('photo-viewer');
          }),
          ($('#copy-gift').onclick = () => copyGift(target)));
      }
      var init_detail = __esm({
        'js/pages/detail.js'() {
          init_define_GIFT_DATA();
          init_common();
          init_data();
          init_feedback();
          init_routes();
          init_icons();
          init_discovery();
          init_interaction_ui();
        },
      });

      // js/post-query.js
      function hotScore(post, now = Date.now()) {
        let age = Math.max(0, (now - Date.parse(post.createdAt)) / 864e5);
        return (1 + post.likedBy.length) / (1 + (Number.isFinite(age) ? age : 0));
      }
      function filterPosts(posts2, filters, sort = 'hot', now = Date.now()) {
        return posts2
          .filter((p) => Object.entries(filters).every(([k, v]) => !v.length || v.some((x) => (p[k] ?? []).includes(x))))
          .sort(
            (a, b) =>
              (sort === 'hot' ? hotScore(b, now) - hotScore(a, now) : 0) ||
              b.createdAt.localeCompare(a.createdAt) ||
              a.id.localeCompare(b.id)
          );
      }
      function postTopics(post) {
        return [
          ...new Set(
            topicKeys
              .flatMap((k) => (Array.isArray(post[k]) ? post[k] : []))
              .filter((x) => typeof x == 'string' && x.trim())
          ),
        ];
      }
      function filterTopicPosts(posts2, topic = '', sort = 'hot', now = Date.now()) {
        return filterPosts(topic ? posts2.filter((p) => postTopics(p).includes(topic)) : posts2, {}, sort, now);
      }
      function linkedGift(post, gifts) {
        let key2 = canonicalName(post?.name);
        if (!key2) return null;
        let matches = gifts.filter((g) => canonicalName(g.name) === key2);
        return matches.length === 1 ? matches[0] : null;
      }
      function isPublicStory(row, uid, reviewStatus2) {
        return (
          row.editorial === !0 ||
          row.community === !0 ||
          (!!uid && row.authorId === uid && reviewStatus2(row.id) === 'approved')
        );
      }
      function storyScope(posts2, tab, uid, reviewStatus2, query = '') {
        let words = canonicalName(query);
        return posts2.filter((post) => {
          let mine = !!uid && post.authorId === uid && !post.community && !post.editorial,
            visible = isPublicStory(post, uid, reviewStatus2);
          return (tab === 'mine' ? mine : tab === 'liked' ? (mine || visible) && post.likedBy.includes(uid) : visible)
            ? words
              ? [post.name, post.author, post.reason, ...postTopics(post)].some((v) => canonicalName(v).includes(words))
              : !0
            : !1;
        });
      }
      function validateStory(values) {
        let errors = {};
        for (let [key2, limit2] of Object.entries(storyLimits)) {
          let text = String(values[key2] ?? '').trim();
          (!text && key2 !== 'price' && (errors[key2] = '请填写' + storyLabels[key2] + '。'),
            Array.from(text).length > limit2 && (errors[key2] = storyLabels[key2] + '最多 ' + limit2 + ' 字。'));
        }
        return errors;
      }
      function reviewLabel(state2) {
        return { pending: '审核中', approved: '已公开', rejected: '未通过审核' }[state2] ?? '仅自己可见';
      }
      var topicKeys,
        MAIN_TOPICS,
        canonicalName,
        storyLimits,
        storyLabels,
        init_post_query = __esm({
          'js/post-query.js'() {
            init_define_GIFT_DATA();
            ((topicKeys = ['recipient', 'occasion', 'tags', 'attributes']),
              (MAIN_TOPICS = Object.freeze(['生日', '节日', '实用', '创意', '纪念', '手作'])));
            canonicalName = (s) =>
              String(s ?? '')
                .normalize('NFKC')
                .replace(/\s+/g, '')
                .toLowerCase();
            ((storyLimits = Object.freeze({ name: 100, author: 40, price: 80, reason: 2e3 })),
              (storyLabels = Object.freeze({
                name: '礼物名称',
                author: '投稿署名',
                price: '参考价格',
                reason: '推荐理由',
              })));
          },
        });

      // js/post-draft.js
      function revealError(input, message) {
        (input.focus({ preventScroll: !0 }),
          (input.closest('.ix-field,.ix-rating-row,.ix-checkbox') ?? input).scrollIntoView({
            block: 'center',
            inline: 'nearest',
          }),
          showToast(message));
      }
      function draftFields(form, fields3) {
        return Array.from(form.elements).filter(
          (el) => fields3.includes(el.name) && el.name !== 'consent' && el.type !== 'file'
        );
      }
      function choice(el) {
        return el.type === 'radio' || el.type === 'checkbox';
      }
      function serializeDraft(inputs) {
        var _a;
        let data = {};
        for (let el of inputs)
          choice(el)
            ? el.checked && (data[(_a = el.name)] ?? (data[_a] = [])).push(el.value)
            : el.value && (data[el.name] = el.value);
        return data;
      }
      function restoreDraft(inputs, data) {
        if (!data || typeof data != 'object' || Array.isArray(data)) return !1;
        let restored = !1;
        for (let el of inputs) {
          let value = data[el.name];
          choice(el)
            ? Array.isArray(value) && value.includes(el.value) && ((el.checked = !0), (restored = !0))
            : typeof value == 'string' && ((el.value = value), (restored = !0));
        }
        return restored;
      }
      function bindDraft(form, scope, fields3, onReset) {
        let key2 = scopedKey(prefix2 + scope),
          inputs = draftFields(form, fields3),
          status = form.querySelector('[data-draft-state]'),
          discard = form.querySelector('[data-discard]'),
          hint = status.textContent,
          failed2 = () => {
            status.textContent = '当前浏览器无法保存草稿，请在离开前提交。';
          };
        function clear() {
          try {
            sessionStorage.removeItem(key2);
          } catch {
            failed2();
            return;
          }
          ((discard.hidden = !0), (status.textContent = hint));
        }
        function save2() {
          let data = serializeDraft(inputs);
          if (!Object.keys(data).length) {
            clear();
            return;
          }
          discard.hidden = !1;
          try {
            (sessionStorage.setItem(key2, JSON.stringify(data)),
              status.textContent !== '草稿已保存到当前标签页' && (status.textContent = '草稿已保存到当前标签页'));
          } catch {
            failed2();
          }
        }
        let restored = !1;
        function hydrate() {
          try {
            ((restored = restoreDraft(inputs, JSON.parse(sessionStorage.getItem(key2)))),
              (discard.hidden = !restored),
              (status.textContent = restored ? '已恢复此标签页的草稿' : hint));
          } catch {
            failed2();
          }
        }
        return (
          hydrate(),
          onPage(document, 'gift-account', () => {
            let next = scopedKey(prefix2 + scope);
            key2 === next || !form.isConnected || ((key2 = next), form.reset(), hydrate(), onReset());
          }),
          form.addEventListener('input', (e) => {
            inputs.includes(e.target) && save2();
          }),
          (discard.onclick = () => {
            let confirm = dialog(
              '清空草稿？',
              `
            <p>当前表单中尚未提交的内容将被清空。此操作无法撤销。</p>
            <div class="ix-actions">
                <button type="button" class="btn btn-secondary" data-close>继续编辑</button>
                <button type="button" class="btn btn-primary" data-confirm-discard>确认清空</button>
            </div>`
            );
            confirm.querySelector('[data-confirm-discard]').onclick = () => {
              (confirm.close(), form.reset(), clear(), onReset(), showToast('已清空当前表单'));
            };
          }),
          { restored, clear }
        );
      }
      function bindPublication(form, kind, api2) {
        let panel2 = form.querySelector('[data-publication]'),
          submit = form.querySelector('button[type="submit"]'),
          label = submit.textContent,
          lead = kind === 'post' ? form.querySelector('#basic') : form;
        lead.insertAdjacentHTML(
          'afterbegin',
          `
        <p class="ix-sub review-guest" hidden>想公开分享？请先<button type="button" class="btn-text">登录</button>。访客草稿和账户草稿分开保存。</p>`
        );
        let guest = lead.querySelector('.review-guest');
        ((guest.querySelector('button').onclick = () => api2.openAccount()),
          (panel2.innerHTML = `
        <label class="review-toggle">
            <input type="checkbox" data-review-toggle>
            <span>提交文字供审核</span>
        </label>
        <div data-review-detail hidden>
            <div data-review-guest>
                <p class="ix-sub">登录后会切换到账户草稿。退出登录可在本标签页找回访客草稿。</p>
                <button type="button" class="btn-text" data-review-login>去登录</button>
            </div>
            <label class="review-consent">
                <input type="checkbox" name="consent" aria-describedby="err-consent">
                <span>${disclosure(kind)}</span>
            </label>
            <p class="ix-error" id="err-consent" role="alert"></p>
        </div>`));
        let toggle = panel2.querySelector('[data-review-toggle]'),
          consent = panel2.querySelector('[name="consent"]'),
          login = panel2.querySelector('[data-review-login]'),
          detail = panel2.querySelector('[data-review-detail]'),
          error = panel2.querySelector('#err-consent'),
          owner2 = null;
        function refresh() {
          if (!form.isConnected) return;
          let { online, user } = api2.accountState();
          ((panel2.hidden = !online),
            (guest.hidden = !online || !!user),
            online || (toggle.checked = !1),
            (!toggle.checked || owner2 !== user?.id) && (consent.checked = !1),
            (owner2 = user?.id),
            (login.parentElement.hidden = !!user),
            (detail.hidden = !toggle.checked),
            (consent.closest('label').hidden = !user),
            (consent.disabled = !toggle.checked || !user),
            (consent.required = !consent.disabled),
            (error.textContent = ''),
            submit.disabled || (submit.textContent = toggle.checked ? (user ? '保存并提交审核' : '登录后送审') : label));
        }
        return (
          (toggle.onchange = refresh),
          (login.onclick = () => api2.openAccount()),
          (consent.onchange = () => {
            error.textContent = '';
          }),
          onPage(document, 'gift-account', refresh),
          form.addEventListener('reset', () => queueMicrotask(refresh)),
          refresh(),
          {
            requested: () => toggle.checked,
            valid() {
              if (!toggle.checked) return !0;
              let { online, user } = api2.accountState();
              return !online || !user || owner2 !== user.id
                ? (refresh(),
                  online
                    ? ((error.textContent = '请先登录，或取消送审以仅保存在本机。'), api2.openAccount())
                    : showToast('服务暂未连接，可重新选择保存到本机。'),
                  !1)
                : consent.checked
                  ? !0
                  : ((error.textContent = '送审前，请确认同意公开。'), revealError(consent, error.textContent), !1);
            },
            refresh,
          }
        );
      }
      function storedReviewAction(api2, record) {
        let { online, user } = api2.accountState();
        return !online || !user || record.community || record.editorial || api2.reviewStatus(record.id)
          ? ''
          : `<button type="button" class="btn-text review-action" data-review-id="${esc(record.id)}">提交文字供审核</button>`;
      }
      function reviewStored(api2, kind, record, onSaved) {
        let { online, user } = api2.accountState();
        if (!online) {
          showToast('暂时无法连接审核服务，请稍后重试。');
          return;
        }
        if (!user) {
          api2.openAccount();
          return;
        }
        if (!record || record.community || record.editorial || api2.reviewStatus(record.id)) return;
        let text = kind === 'post' ? record.name : record.text || '仅提交三项评分',
          d = dialog(
            '提交文字供审核',
            `
        <p class="ix-sub" style="overflow-wrap:anywhere">${esc(text)}</p>
        <label class="review-consent">
            <input type="checkbox" name="consent">
            <span>${disclosure(kind)}</span>
        </label>
        <p class="ix-error" role="alert"></p>
        <div class="ix-actions">
            <button type="button" class="btn btn-secondary" data-close>取消</button>
            <button type="button" class="btn btn-primary" data-send-review>确认提交</button>
        </div>`
          ),
          confirm = d.querySelector('[data-send-review]'),
          agreed = d.querySelector('input'),
          error = d.querySelector('[role="alert"]');
        ((agreed.onchange = () => {
          error.textContent = '';
        }),
          (confirm.onclick = async () => {
            if (!confirm.disabled) {
              if (!agreed.checked) {
                ((error.textContent = '请先确认同意公开。'), agreed.focus());
                return;
              }
              if (user.id !== api2.accountState().user?.id) {
                (d.close(), showToast('当前账号已切换，请重新打开记录。'));
                return;
              }
              ((confirm.disabled = !0), (confirm.textContent = '正在提交…'));
              try {
                (await api2.submitForReview(kind, record),
                  d.close(),
                  onSaved(),
                  showToast('已送审，可在账户中查看进度。'));
              } catch (e) {
                ((error.textContent = e.message || '送审失败，稍后可重试。'),
                  (confirm.disabled = !1),
                  (confirm.textContent = '重新提交'));
              }
            }
          }));
      }
      var prefix2,
        disclosure,
        init_post_draft = __esm({
          'js/post-draft.js'() {
            init_define_GIFT_DATA();
            init_interaction_ui();
            init_page_events();
            init_storage();
            init_common();
            prefix2 = 'lixiangji:draft:v1:';
            disclosure = (kind) =>
              kind === 'post'
                ? '我同意审核通过后公开礼物名称、署名、参考价格、标签和推荐理由。上传的图片仅留在本机。'
                : '我同意审核通过后公开评分和体验文字，内容不含个人敏感信息。';
          },
        });

      // js/pages/feedback.js
      var feedback_exports = {};
      __export(feedback_exports, {
        init: () => init4,
      });
      function recordMarkup(row) {
        let own = !row.community,
          state2 = own ? reviewStatus(row.id) : 'approved';
        return `<article class="ix-feedback-item">
        <div class="ix-heading">
            <strong>${own ? '我的反馈' : esc(row.author || '社区用户')}</strong>
            <time class="ix-sub">${esc(formatDate(row.createdAt))}</time>
        </div>
        <div class="ix-record-scores">${scoreMarkup(row)}</div>
        ${row.text ? `<p>${esc(row.text)}</p>` : ''}
        ${
          own
            ? `<div class="feedback-visibility">
            <span class="feedback-state" data-status="${esc(state2)}">${reviewLabel(state2)}</span>
            ${storedReviewAction(account_exports, row)}
        </div>`
            : ''
        }
    </article>`;
      }
      function summaryMarkup(id) {
        let rows = getFeedbacks(id).slice().reverse(),
          avg = getFeedbackSummary(id),
          personal = rows.filter((row) => !row.community),
          community = rows.filter((row) => row.community),
          caption =
            community.length && personal.length
              ? '包含本机和社区反馈，同一条记录只计一次。'
              : community.length
                ? '根据已通过审核的社区反馈计算。'
                : '根据本机保存的反馈计算。',
          section = (title, items) =>
            items.length
              ? `<div class="feedback-group">
        <h3>${title}<span>${items.length}</span></h3>
        ${items.map(recordMarkup).join('')}
    </div>`
              : '';
        return `<section class="ix-panel ix-stack ix-feedback-summary-panel" id="feedback-summary" tabindex="-1">
        <div class="ix-heading">
            <h2 class="ix-section-title">收礼体验</h2>
            <span class="ix-sub">${rows.length} 条反馈</span>
        </div>
        <a class="btn-text switch-panel" href="#feedback-write">分享体验 ${icon('down', 16)}</a>
        ${state().communityFailed ? '<p class="ix-sub" role="status">社区反馈暂时无法加载，当前只显示本机记录。</p>' : ''}
        ${
          avg
            ? `<div class="score-overview">${scoreKeys
                .map(
                  (k, i) => `<div class="ix-rating-summary">
            <span>${labels2[i]}</span><strong>${esc(avg[k].toFixed(1))} / 5</strong>
            <div class="ix-rating-track" aria-hidden="true"><span style="width:${Math.min(100, avg[k] * 20)}%"></span></div>
        </div>`
                )
                .join('')}<p class="ix-sub">${caption}</p></div>
        ${section('本机记录', personal)}
        ${section('社区反馈', community)}`
            : `<div class="ix-empty">
            <span class="ix-empty-mark">${icon('tags', 26)}</span>
            <h3>暂无评分</h3><p class="ix-sub">记下收到礼物时的反应，下次挑礼物时再来看看。</p>
        </div>`
        }
    </section>`;
      }
      function ratingControl(k, i) {
        return `<div>
        <div class="ix-rating-row">
            <span class="ix-label" id="label-${k}">${labels2[i]} *</span>
            <span class="ix-rating-value" id="value-${k}" aria-live="polite"></span>
            <div class="ix-ratings" role="radiogroup" aria-required="true" aria-describedby="err-${k}" aria-labelledby="label-${k}">
                ${[1, 2, 3, 4, 5]
                  .map(
                    (n) => `<label>
                    <input type="radio" name="${k}" value="${n}" aria-label="${n}分，${ratingWords[n]}">
                    <span aria-hidden="true">
                        <span class="ix-rating-star"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.9 6 6.7 1-4.8 4.7 1.1 6.6-5.9-3.1-5.9 3.1 1.1-6.6-4.8-4.7 6.7-1z"/></svg></span>
                        <span class="ix-rating-number">${n}</span>
                    </span>
                </label>`
                  )
                  .join('')}
            </div>
        </div>
        <p class="ix-error" id="err-${k}" role="alert"></p>
    </div>`;
      }
      function writeMarkup(back) {
        return `<section class="ix-panel ix-stack ix-feedback-form-panel" id="feedback-write" tabindex="-1">
        <h2 class="ix-section-title">分享送礼或收礼体验</h2>
        <form id="feedback-form" class="ix-stack" autocomplete="off" novalidate>
            ${scoreKeys.map(ratingControl).join('')}
            <div class="ix-field">
                <div class="ix-heading"><label class="ix-label" for="experience">体验描述（选填）</label><span class="ix-sub" id="char-count">0 / 300</span></div>
                <textarea id="experience" class="input" name="text" placeholder="礼物送给了谁？多久会用一次？有什么需要注意的？"></textarea>
                <p class="ix-error" id="err-text" role="alert"></p>
            </div>
            <div>
                <div class="review-panel" data-publication hidden></div>
                <p class="ix-sub feedback-note">${state().temporary ? '反馈仅保留在当前预览中，关闭后清除。' : state().online ? '默认保存在当前浏览器，公开分享需要单独授权。' : '反馈仅保存在当前浏览器。'}</p>
            </div>
            <div class="draft-tools">
                <span data-draft-state role="status">当前标签页自动保存草稿</span>
                <button type="button" class="btn-text" data-discard hidden>清空草稿</button>
            </div>
            <p class="ix-error" id="err-submit" role="alert"></p>
            <div class="ix-actions">
                <a class="btn btn-secondary" href="${esc(back)}">取消</a>
                <button class="btn btn-primary" type="submit">保存反馈</button>
            </div>
        </form>
    </section>`;
      }
      function bindFeedback(id, success) {
        let form = $('#feedback-form'),
          area = $('#experience'),
          submit = $('button[type="submit"]', form);
        function paint(group, n) {
          group.querySelectorAll('label').forEach((label, i) => label.classList.toggle('ix-star-filled', i < n));
        }
        function updateRating(k) {
          let n = Number(form.elements.namedItem(k).value);
          (paint($('input[name="' + k + '"]', form).closest('.ix-ratings'), n),
            ($('#value-' + k).textContent = n ? n + ' / 5 分 · ' + ratingWords[n] : '请选择评分'));
        }
        function updateLength() {
          let n = Array.from(area.value).length;
          return (
            ($('#char-count').textContent = n + ' / 300'),
            $('#char-count').classList.toggle('over', n > 300),
            setError($('#err-text'), n > 300 ? '最多 300 字，请删去 ' + (n - 300) + ' 字。' : ''),
            n <= 300
          );
        }
        function refresh() {
          (form.querySelectorAll('.ix-error').forEach((el) => setError(el, '')),
            scoreKeys.forEach(updateRating),
            updateLength());
        }
        let draft = bindDraft(form, 'feedback:' + id, [...scoreKeys, 'text'], refresh),
          publication = bindPublication(form, 'feedback', account_exports);
        (refresh(),
          form.querySelectorAll('.ix-ratings').forEach((group) => {
            ((group.onpointerover = (e) => {
              let label = e.target.closest('label');
              e.pointerType !== 'touch' && label && paint(group, Number(label.querySelector('input').value));
            }),
              (group.onpointerleave = () => paint(group, Number(group.querySelector('input:checked')?.value ?? 0))));
          }),
          (area.oninput = updateLength),
          (form.onchange = (e) => {
            let key2 = e.target.name;
            scoreKeys.includes(key2) && (updateRating(key2), setError($('#err-' + key2), ''));
          }),
          (form.onsubmit = async (e) => {
            if ((e.preventDefault(), submit.disabled)) return;
            let values = new FormData(form),
              scores = Object.fromEntries(scoreKeys.map((k) => [k, Number(values.get(k))])),
              validText = updateLength(),
              missing = scoreKeys.filter((k, i) => {
                let valid = Number.isInteger(scores[k]) && scores[k] >= 1 && scores[k] <= 5;
                return (setError($('#err-' + k), valid ? '' : '请为' + labels2[i] + '评分。'), !valid);
              });
            if (missing.length || !validText) {
              let first = missing.length ? $('input[name="' + missing[0] + '"]', form) : area;
              revealError(first, $('#err-' + first.name, form).textContent);
              return;
            }
            if (!publication.valid()) return;
            let send = publication.requested();
            ((submit.disabled = !0),
              (submit.textContent = '正在保存…'),
              (form.inert = !0),
              setError($('#err-submit', form), ''));
            let row;
            try {
              row = await submitFeedback({ giftId: id, scores, text: values.get('text'), publicConsent: send });
            } catch (e2) {
              (setError(
                $('#err-submit', form),
                e2.name === 'QuotaExceededError' ? '本地空间不足，暂时无法保存。' : e2.message
              ),
                (form.inert = !1),
                (submit.disabled = !1),
                publication.refresh());
              return;
            }
            draft.clear();
            let result = 'private';
            if (send) {
              submit.textContent = '已保存，正在送审…';
              try {
                (await submitForReview('feedback', row), (result = 'review'));
              } catch {
                result = 'failed';
              }
            }
            form.isConnected && success(row, result);
          }));
      }
      async function init4() {
        let p = params(),
          id = p.get('id'),
          gift = await getGiftView(id),
          root = $('#page-content');
        if (((root.className = 'ix-page feedback-page'), !gift)) {
          root.innerHTML =
            '<section class="ix-panel"><h1>未找到礼物</h1><a class="btn btn-secondary" href="browse.html">返回挑礼物</a></section>';
          return;
        }
        let origin = safeReturn(p.get('from')),
          back = url('detail', { id, from: origin }),
          mode = p.get('mode'),
          originName = originLabels[origin.split('?')[0]] ?? '挑礼物';
        function crumbs(sent = !1) {
          return breadcrumb([
            ...(originName === '首页' ? [] : [[originName, origin]]),
            ['礼物详情', back],
            ['收礼反馈', sent ? url('feedback', { id, from: origin, mode: 'view' }) : null],
            ...(sent ? [['反馈已保存']] : []),
          ]);
        }
        function render(writeFirst = !1) {
          let summary2 = summaryMarkup(id),
            write2 = writeMarkup(back);
          ((root.innerHTML =
            crumbs() +
            `
            <div class="ix-heading">
                <h1 class="ix-title">收礼反馈</h1>
                <a class="btn-text" href="${esc(origin)}">返回${esc(originName)}</a>
            </div>
            <section class="ix-panel ix-gift-context">
                ${thumb(gift)}
                <div><h2 class="ix-section-title">${esc(gift.name)}</h2><p class="ix-sub">${esc(priceLabel(gift))}</p></div>
                <a class="btn-text" href="${esc(back)}">返回礼物详情 ${icon('next', 16)}</a>
            </section>
            <div class="ix-feedback-layout">${writeFirst ? write2 + summary2 : summary2 + write2}</div>`),
            bindFeedback(id, success));
        }
        function updateSummary() {
          let summary2 = $('#feedback-summary', root);
          summary2 && root.isConnected && (summary2.outerHTML = summaryMarkup(id));
        }
        (onPage(document, 'gift-account', updateSummary),
          root.addEventListener('click', (e) => {
            let button = e.target.closest('[data-review-id]');
            if (!button) return;
            let row = getFeedbacks(id).find((item) => item.id === button.dataset.reviewId && !item.community);
            reviewStored(account_exports, 'feedback', row, updateSummary);
          }));
        function success(row, result) {
          let visibility =
            result === 'review'
              ? '已提交审核，可在账户中查看进度。'
              : result === 'failed'
                ? '送审未成功。可返回反馈页，在本机记录下重新提交审核。'
                : state().temporary
                  ? '关闭本次预览后，这条记录会被清除。'
                  : '仅保存在当前浏览器，尚未公开。';
          ((root.innerHTML =
            crumbs(!0) +
            `
            <section class="ix-panel ix-stack ix-success">
                <span class="ix-success-mark" aria-hidden="true">${icon('check', 26)}</span>
                <h1 class="ix-title" tabindex="-1">反馈已保存</h1>
                <p>「${esc(gift.name)}」的平均分已更新。${visibility}</p>
                <div class="ix-status">
                    <div class="ix-record-scores">${scoreMarkup(row)}</div>
                    ${row.text ? `<p>${esc(row.text)}</p>` : ''}
                </div>
                <div class="ix-actions">
                    <button type="button" class="btn btn-secondary" id="back-feedback">返回反馈页</button>
                    <a class="btn btn-primary" href="${esc(back)}">返回礼物详情</a>
                </div>
            </section>`),
            ($('#back-feedback').onclick = () => {
              (render(), window.scrollTo(0, 0));
            }),
            window.scrollTo(0, 0),
            root.querySelector('h1').focus({ preventScroll: !0 }));
        }
        (render(mode === 'write'),
          (mode === 'write' || mode === 'view') &&
            $(mode === 'write' ? '#feedback-write' : '#feedback-summary').focus({ preventScroll: !0 }));
      }
      var labels2,
        ratingWords,
        originLabels,
        scoreMarkup,
        init_feedback2 = __esm({
          'js/pages/feedback.js'() {
            init_define_GIFT_DATA();
            init_common();
            init_account();
            init_page_events();
            init_post_query();
            init_data();
            init_feedback();
            init_routes();
            init_interaction_ui();
            init_post_draft();
            init_icons();
            ((labels2 = ['实用性', '心意表达', '性价比']),
              (ratingWords = ['', '很低', '较低', '一般', '较高', '很高']),
              (originLabels = {
                'search.html': '搜索结果',
                'wishlist.html': '候选清单',
                'compare.html': '候选对比',
                'index.html': '首页',
                'inspiration.html': '投稿灵感',
                'browse.html': '挑礼物',
              }),
              (scoreMarkup = (row) =>
                scoreKeys
                  .map((k, i) => `<span>${labels2[i]} <strong>${esc(row.scores[k])}/5</strong></span>`)
                  .join('')));
          },
        });

      // js/film.js
      // The short film is hosted by the fourth chapter.
      var init_film = __esm({
        'js/film.js'() {
          init_define_GIFT_DATA();
          init_page_events();
          init_common();
          init_icons();
        },
      });

      // js/home-selection.js
      function homeState(p, t) {
        let q = readQuery(p, t),
          previousScene = scenes[Number(p.get('theme'))] || '';
        return {
          q: q.q,
          recipient: q.recipient[0] || '',
          occasion: q.occasion[0] || previousScene,
          tags: q.tags[0] || '',
          max: q.max,
          budget: q.budget,
          full: q.full || '',
        };
      }
      function asQuery(state2, t) {
        return readQuery(new URLSearchParams(url('search', state2).split('?')[1] || ''), t);
      }

      function homeMatches(gifts, state2, t, batch = 0) {
        let query = asQuery(state2, t),
          budget = activeBudget(query, t),
          picks =
            desktopEdition() && galleryFloating
              ? [
                  ...new Set([
                    ...(state2.occasion === '生日'
                      ? ['G057', 'G054', 'G049', 'G038', 'G023', 'G031', 'G052']
                      : ['G049', 'G057', 'G023', 'G031', 'G052', 'G008', 'G038', 'G054']),
                    ...(state2.occasion === '生日' ? birthdays : featured),
                  ]),
                ]
              : state2.occasion === '生日'
                ? birthdays
                : featured,
          order = new Map(picks.map((id, i) => [id, i])),
          all2 = filterGifts(gifts, query, t).sort(
            (a, b) =>
              Number(partialBudget(a, budget)) - Number(partialBudget(b, budget)) ||
              (order.get(a.id) ?? 999) - (order.get(b.id) ?? 999)
          ),
          pages2 = Math.ceil(all2.length / 8),
          page = Number.isSafeInteger(batch) && batch >= 0 && batch < pages2 ? batch : 0;
        return {
          total: all2.length,
          budget,
          pages: pages2,
          page,
          items: all2.slice(page * 8, page * 8 + 8),
          alternatives: all2.length ? [] : recoveryOptions(gifts, query, t),
        };
      }
      var scenes,
        featured,
        birthdays,
        init_home_selection = __esm({
          'js/home-selection.js'() {
            init_define_GIFT_DATA();
            init_discovery();
            init_routes();
            ((scenes = ['', '生日', '纪念日', '毕业', '乔迁', '感谢', '日常赠礼']),
              (featured = [
                'G031',
                'G049',
                'G003',
                'G008',
                'G051',
                'G054',
                'G028',
                'G050',
                'G057',
                'G026',
                'G052',
                'G056',
                'G037',
                'G038',
                'G034',
                'G053',
                'G032',
              ]),
              (birthdays = ['G057', 'G054', 'G001', 'G016', 'G049', 'G008', 'G026', 'G036']));
          },
        });

      // js/pages/home.js
      var home_exports = {};
      __export(home_exports, {
        init: () => init5,
      });
      function quickField([key2, label, hint], t, q) {
        let options = key2 === 'budget' ? t.budgets.map((b) => [b.id, budgetLabel(b)]) : t[key2].map((x) => [x, x]),
          selected = key2 === 'budget' ? q.budget : q[key2][0],
          choice2 = (value2, text) =>
            `<button type="button" data-value="${esc(value2)}" aria-pressed="${!q.max || key2 !== 'budget' ? (selected || '') === value2 : !1}">${esc(text)}</button>`,
          value = key2 === 'budget' && q.max ? q.max + ' 元以内' : options.find((o) => o[0] === selected)?.[1];
        return `<details class="quick-field" data-key="${key2}">
      <summary><span class="quick-icon">${icon(key2, 23)}</span>
        <span><strong>${label}</strong><span class="quick-value">${esc(value || hint)}</span></span>${icon('down', 16)}</summary>
      <div class="quick-panel">
        ${key2 === 'tags' ? '<input type="search" class="input" aria-label="查找兴趣" placeholder="查找兴趣"><p class="quick-no-match" role="status" hidden>未找到这个兴趣，试试其他词。</p>' : ''}
        ${key2 === 'budget' ? `<form class="quick-amount"><input type="number" min="0" max="99999999" step=".01" class="input" inputmode="decimal" required aria-label="最高预算（元）" value="${esc(q.max)}" placeholder="最高预算（元）"><button class="btn btn-primary">确定</button></form>` : ''}
        <div class="quick-choices">${choice2('', hint)}${options.map((o) => choice2(...o)).join('')}</div>
      </div></details>`;
      }
      async function init5() {
        let [g, t] = await Promise.all([getGifts(), getTaxonomy()]),
          recent = getRecentIds()
            .map((id) => g.find((x) => x.id === id))
            .filter(Boolean),
          params2 = new URLSearchParams(location.search),
          state2 = homeState(params2, t),
          q = asQuery(state2, t),
          view = homeMatches(g, state2, t, Number(params2.get('batch'))),
          curatedLinks = [
            ['G053', '香氛', '给忙碌的日子一点香气'],
            ['G054', '定制', '把共同回忆做成礼物'],
            ['G052', '手作', '约一次双人手作'],
          ]
            .map(([id, tag, title2]) => {
              let total = g.filter((item) => item.tags.includes(tag)).length,
                pic = g.find((item) => item.id === id);
              return pic && total
                ? `<a href="${esc(url('search', { tags: tag }))}">
            <img data-local-src="${esc(pic.imagePath)}" alt="" loading="lazy" width="370" height="230">
            <div><span>${tag} · ${total} 件</span><h3>${title2}</h3>${icon('next', 20)}</div>
        </a>`
                : '';
            })
            .join(''),
          homeURL = () => url('home', { ...state2, batch: view.page || '' }),
          goLabel = () => (view.total ? '查看 ' + view.total + ' 件礼物' : '查看调整建议'),
          bookLink = () => (desktopEdition() ? url('browse', state2) : url('detail', { id: 'G031', from: homeURL() })),
          searchFields = () =>
            Object.entries(state2)
              .filter(([k, v]) => k !== 'q' && v)
              .map(([k, v]) => `<input type="hidden" name="${k}" value="${esc(v)}">`)
              .join(''),
          cards = (items, budget) =>
            items
              .map((x) =>
                renderGiftCard(x, {
                  returnTo: homeURL(),
                  budgetNote: partialBudget(x, budget) ? '部分价格符合预算' : '',
                })
              )
              .join(''),
          sceneName = (x) => (x === '日常赠礼' ? '日常' : x || '全部'),
          selectedScene = () => scenes.indexOf(state2.occasion),
          title = () => (Object.values(state2).some(Boolean) ? '匹配礼物' : '精选礼物');
        function collection() {
          return view.total
            ? cards(view.items, view.budget)
            : `<div class="home-empty"><h3>暂时没有匹配的礼物</h3><p>选择下方建议，保留其他条件。</p>
            <div>${view.alternatives.map((x, i) => `<button type="button" data-relax="${i}">${esc(x.label)} · ${x.count} 件</button>`).join('')}</div></div>`;
        }
        $('#page-content').innerHTML = `
      <dialog id="story" class="opening-film" aria-label="礼想集开场短片">
        <div class="opening-strip">
          <span class="opening-wordmark"><span class="logo-art"><img src="./assets/logo.png" alt=""></span>礼想集</span>
          <button id="skip-film" type="button" autofocus>跳过 ${icon('next', 16)}</button>
        </div>
        <video id="opening-video" playsinline webkit-playsinline preload="auto" tabindex="-1" aria-label="这次，送什么？" aria-describedby="film-description"></video>
        <p id="film-description" class="discover-visually-hidden">给什么都不缺的人，送什么？礼物从一张张卡片中浮现，最后汇成礼想集的礼盒标志。</p>
        <div class="opening-tools">
          <button id="film-pause" type="button" aria-label="播放短片">${icon('play', 17)}</button>
          <span class="film-timer">00:00</span>
          <input id="story-time" type="range" min="0" max="10" step="0.01" value="0" aria-label="短片进度">
          <span>00:10</span>
          <button id="opening-sound" type="button" aria-label="静音">${icon('speaker', 20)}静音</button>
        </div>
      </dialog>
      <section class="scene poster" id="welcome" aria-label="首页轮播">
        <div class="panorama" aria-hidden="true">
          <div class="vision still live"><img fetchpriority="high" src="./assets/desktop/ribbon.webp" alt=""></div>
          <div class="vision instants"><div class="instant-pair" aria-hidden="true"><i></i><i></i></div><div class="prints">
            <div><img data-local-src="assets/images/G048.webp" alt=""></div>
            <div><img data-local-src="assets/images/G003.webp" alt=""></div>
          </div></div>
          <div class="vision field"><img src="./assets/desktop/wall.webp" alt=""><video id="teaser" preload="none" playsinline webkit-playsinline muted></video></div>
        </div>
        <div class="wrap poster-in">
          <div class="hero-text">
            <p class="kicker" id="kicker">礼想集　/　日常赠礼</p>
            <h1><span>挑一份</span><span>刚好的礼物。</span></h1>
            <p id="intro-copy">记住 TA 的小爱好，<br>挑一份藏着心意的礼物。</p>
            <div class="actions"><button type="button" class="action shine" id="slide-sound" hidden></button><button class="action shine" id="first-link" data-jump="1"><span>浏览精选</span>${icon('next', 19)}</button><button class="action outline" data-jump="2">${icon('tags', 18)}帮我挑礼物</button></div>
          </div>
          <div class="hero-bottom">
            <div class="ticks"><button class="ring" id="cycle" aria-label="暂停轮播">${pauseMark}</button>
              <div id="shots">${['日常礼物', '拍立得', '这次，送什么？'].map((label, i) => '<button aria-label="' + label + '" aria-pressed="' + (i === 0) + '">0' + (i + 1) + '</button>').join('')}</div>
            </div>
            <button class="down-hint" data-jump="1"><i></i>向下探索</button>
            <div class="arrows"><span id="shot-title">日常礼物　/　心意之选</span>${arrows('slide', '幅')}</div>
          </div>
        </div>
      </section>
      <section class="scene showcase" id="exhibit" aria-labelledby="selection-title">
       <div class="wrap showcase-body">
         <div class="show-head"><div><p class="kicker">GIFT COLLECTION</p>
           <h2 id="selection-title">${title()}</h2>
         </div>
         <div class="shelf-switch" role="group" aria-label="按场合筛选礼物">${[0, 6, 1, 2, 3, 4].map((i) => `<button type="button" data-theme="${i}" aria-pressed="${selectedScene() === i}">${sceneName(scenes[i])}</button>`).join('')}</div>
         <div class="all-tools"><div class="art-switch" role="group" aria-label="礼物展示方式"><button type="button" data-art-view="classic" aria-pressed="true" title="卡片轮播">轮播</button><button type="button" data-art-view="float" aria-pressed="false" title="悬浮展示">悬浮</button></div><button type="button" id="another" class="btn-text" ${view.pages <= 1 ? 'hidden' : ''}>${icon('refresh', 16)}换一批</button><a class="action" href="browse.html">全部礼物 ${icon('next', 17)}</a></div></div>
         <div id="rack" aria-label="礼物展台，左右滑动或按方向键切换" tabindex="0" role="region" aria-roledescription="轮播">
           <div class="grid" id="selection" aria-labelledby="selection-title">${collection()}</div>
         </div>
         <div class="rack-base" id="rack-base">
           <div class="rack-arrows">${arrows('spin', '件礼物')}</div>
           <div class="rack-info" aria-live="polite"><div class="art-caption" aria-hidden="true"><span></span><i></i><em></em></div><a href="#" id="inspect"><h3></h3></a><p></p><div class="art-desc"></div><div class="art-action"><a class="text-link" href="#" id="details">查看礼物详情 ${icon('next', 17)}</a><span class="art-heart"></span></div></div>
           <div id="g-dots" aria-label="选择礼物"></div>
         </div>
       </div>
      </section>
      <section class="scene match" id="match" aria-labelledby="finder-name">
        <div class="wrap pick-layout">
         <div class="choose">
          <p class="kicker">GIFT FINDER</p><h2 id="finder-name">帮我挑礼物</h2>
          <p class="about">想想 TA 喜欢什么，或者拆开信封，看看今天的推荐。</p>
          <form id="home-search" action="search.html" role="search"><span hidden id="home-fields">${searchFields()}</span>${searchBox(state2.q, 'gift-query', { placeholder: '搜索礼物、兴趣或场合', iconOnly: !0 })}</form>
                    <div class="cover-links"><a id="story-book" href="${esc(bookLink())}">去挑礼物 ${icon('next', 14)}</a>
            <a href="${esc(url('search', { tags: '阅读' }))}">阅读</a>${['拍立得', '咖啡', '手作'].map((q2) => `<a href="${esc(url('search', { q: q2 }))}">${q2}</a>`).join('')}</div>
          <section aria-label="快捷筛选" class="quick-row" data-block="0.0-C01">
             ${fields2.map((field) => quickField(field, t, q)).join('')}
          </section>
          <div id="quick-summary" hidden><div></div><label id="strict-label" hidden><input type="checkbox" id="strict-budget">全部价格都在预算内</label><button class="btn-text" type="button" id="clear-facets">清空条件</button></div>
          <div class="pick-actions"><a id="quick-go" class="btn btn-primary" href="${esc(url('search', state2))}"><span aria-live="polite">${goLabel()}</span>${icon('next', 18)}</a> <a href="browse.html" class="text-link">按分类浏览 ${icon('next', 16)}</a></div>
         </div>
         <div class="letter-stage"><div class="mail-keepsakes" aria-hidden="true"><i></i><i></i></div>
          <div class="envelope">
             <div class="lining"></div>
             <div class="flap"></div>
             <a id="pick-card" class="drawn-card" href="#" tabindex="-1" aria-hidden="true"><div></div><span></span><small class="mail-price"></small><i class="mail-inspect" aria-hidden="true">${icon('next', 19)}</i></a>
             <div class="pocket"></div>
             <button type="button" id="seal" aria-label="拆开信封，随机抽一份匹配的礼物"><span class="logo-art"><img data-local-src="assets/logo.png" alt=""></span></button>
             <span class="letter-note">Just for you.</span>
          </div>
          <div class="letter-action"><button type="button" id="open-gift" class="text-link">拆开看看 ${icon('next', 17)}</button></div>
         </div>
        </div>
      </section>
      <section class="scene album" id="album" aria-labelledby="curated-heading">
        <div class="wrap album-in">
         <div class="box-stage" role="group" aria-label="灵感礼盒">
          <div class="gift-housing">
          <div class="case-shadow" aria-hidden="true"></div>
          <div class="case-inside" aria-hidden="true"></div>
          <div class="box-radiance" aria-hidden="true"></div>
          <canvas class="paper-fleck" width="1" height="1" aria-hidden="true"></canvas>
          <div class="case-gifts"></div>
          <div class="case-trim trim-flower" aria-hidden="true"></div>
          <div class="case-trim trim-ribbon" aria-hidden="true"></div>
          <button type="button" class="case-front" aria-label="切换下一个礼盒主题">
           <span class="foil-sign" aria-hidden="true"><span class="foil-icon"><img data-local-src="assets/logo.png" alt="" draggable="false"></span><b>礼想集</b><small>LI XIANG JI</small></span>
          </button>
          <button type="button" class="case-lid" aria-label="重新打开礼盒" title="重新打开礼盒" tabindex="-1"></button>
          </div>
          <button type="button" class="unbox-again"><span class="turn-icon" aria-hidden="true">↻</span>重新开盒</button>
         </div>

         <button type="button" class="sector-photos" aria-label="翻到下一页">
          <span class="sample-book"><span class="book-block"></span>
           ${['G053', 'G054', 'G052'].map((id, i) => '<span class="book-page ' + (i === 0 ? 'selected' : '') + '"><img draggable="false" alt="" data-local-src="assets/images/' + id + '.webp"></span>').join('')}
           <span class="book-shade"></span><span class="page-rig"></span><span class="wire"></span>
          </span>
         </button>
         <div class="album-copy"><p class="kicker">THE GIFT EDIT</p><h2 id="curated-heading">灵感手册</h2>
          <div class="edition-tabs">${['香氛', '定制', '手作'].map((x, i) => '<button type="button" aria-pressed="' + (i === 0) + '">' + x + '</button>').join('')}</div>
          <div class="editions">${curatedLinks}</div>
          <a href="inspiration.html" class="text-link more-stories">看看大家的送礼故事 ${icon('next', 17)}</a>
         </div>
        </div>
      </section>`;
        $('#album').ideaFor = (id) => {
          const x = g.find((item) => item.id === id);
          return { name: x.name, href: url('detail', { id: id, from: homeURL() }) };
        };
        window.giftPool = () =>
          filterGifts(g, asQuery(state2, t), t).map((x) => ({
            id: x.id,
            name: x.name,
            price: priceRange(x),
            src: x.imagePath,
            href: url('detail', { id: x.id, from: homeURL() }),
          }));
        onPageExit(() => {
          delete window.giftPool;
        });
        if (recent.length)
          $('#memory').innerHTML =
            `<section id="recent-gifts"><div class="shelf-head"><h2>最近浏览</h2><button type="button" class="btn-text" id="clear-recent">清除记录</button></div><div class="grid">${cards(recent)}</div></section>`;
        let queryInput = $('#gift-query');
        // Keep the existing form and its query state as the single source of truth.
        const popular = {
          recipient: [
            ['朋友', '朋友'],
            ['恋人/伴侣', '恋人'],
            ['家人/亲戚', '家人'],
            ['同事', '同事'],
          ],
          occasion: [
            ['生日', '生日'],
            ['纪念日', '纪念日'],
            ['毕业', '毕业'],
            ['乔迁', '乔迁'],
          ],
          budget: [
            ['0', '50 以下'],
            ['50', '50–99'],
            ['100', '100–199'],
            ['200', '200–499'],
          ],
          tags: [
            ['定制', '定制'],
            ['手作', '手作'],
            ['阅读', '阅读'],
            ['咖啡', '咖啡'],
          ],
        };
        const fields = [...document.querySelectorAll('#match .quick-field')];
        const introLine = $('#match .about'),
          oldIntro = introLine.textContent;
        const giftTitle = $('#finder-name'),
          oldTitle = giftTitle.innerHTML;
        const inputBox = $('#gift-query'),
          oldPlaceholder = inputBox.placeholder;
        function buildFinder() {
          const active = desktopEdition();
          introLine.textContent = active ? '选几个关键词，或直接拆开信封，看看会抽到什么。' : oldIntro;
          giftTitle.innerHTML = active
            ? '帮我挑<span>礼物<svg aria-hidden="true" viewBox="0 0 158 19" preserveAspectRatio="none"><path d="M3 14 Q65 -2 155 7 Q91 6 26 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
            : oldTitle;
          inputBox.placeholder = active ? '搜礼物、兴趣或场合' : oldPlaceholder;
          fields.forEach((field, i) => {
            const key = field.dataset.key,
              summary = $('summary', field);
            let presets = field.previousElementSibling;
            if (!presets?.matches('.mail-options')) presets = null;
            field.open = false;
            if (!active) {
              presets?.remove();
              summary.removeAttribute('aria-label');
              $('.mail-more', field)?.remove();
              return;
            }
            if (presets) return;
            const options = document.createElement('div');
            options.className = 'mail-options';
            options.dataset.facet = key;
            options.setAttribute('role', 'group');
            const label = ['送给谁', '什么场合', '预算（元）', '兴趣爱好'][i];
            options.setAttribute('aria-label', label);
            options.innerHTML =
              '<span class="mail-label">' +
              $('summary .quick-icon', field).innerHTML +
              '<strong>' +
              label +
              '</strong></span><div class="mail-picks"></div>';
            field.before(options);
            summary.setAttribute('aria-label', '更多' + label + '选项');
            summary.insertAdjacentHTML('afterbegin', '<span class="mail-more">更多</span>');
            const buttons = $('.mail-picks', options);
            for (let j = 0; j < 4; j++) buttons.append(document.createElement('button'));
            buttons.onclick = (e) => {
              const el = e.target.closest('button');
              if (!el) return;
              const value = el.getAttribute('aria-pressed') === 'true' ? '' : el.dataset.preset;
              const target = [...field.querySelectorAll('[data-value]')].find((b) => b.dataset.value === value);
              if (target) {
                target.click();
                el.focus({ preventScroll: true });
              }
            };
          });
          syncFinder();
        }
        function syncFinder() {
          if (!desktopEdition()) return;
          fields.forEach((field, i) => {
            const key = field.dataset.key,
              options = field.previousElementSibling;
            if (!options?.matches('.mail-options')) return;
            const items = popular[key].slice();
            const exact = key === 'budget' && state2.max;
            const chosen = exact ? 'custom' : state2[key];
            const label = exact ? '≤ ' + state2.max : $('.quick-value', field).textContent;
            const native = items.findIndex(([v]) => v === chosen);
            let limit = innerWidth < 890 ? 2 : innerWidth <= 1210 ? 3 : 4;
            if (exact && String(state2.max).length >= 6) limit = Math.max(1, limit - 1);
            if (chosen && (native < 0 || native >= limit)) {
              if (native !== -1) items.splice(native, 1);
              items.splice(
                limit - 1,
                0,
                native !== -1 ? popular[key][native] : [chosen, label.replace(/ 元及以上$/, '+')]
              );
            }
            const bs = [...options.querySelectorAll('button')];
            bs.forEach((b, j) => {
              const [v, name] = items[j];
              const original = [...field.querySelectorAll('[data-value]')].find((opt) => opt.dataset.value === v);
              const fullLabel = original?.textContent || label;
              b.type = 'button';
              b.dataset.preset = v;
              b.textContent = name;
              b.title = fullLabel;
              b.setAttribute('aria-label', fullLabel);
              b.setAttribute('aria-pressed', String(chosen === v));
              b.hidden = j >= limit;
            });
          });
        }
        buildFinder();
        onPage(largeScreen, 'change', buildFinder);
        onPage(window, 'resize', syncFinder);

        onPage(largeScreen, 'change', () => {
          for (const item of document.querySelectorAll('#story-book'))
            item.setAttribute('href', '#/' + bookLink());
        });
        function summarize() {
          syncFinder();

          let area = $('#quick-summary');
          if (!area?.querySelector?.('div')?.replaceChildren) return;
          let selected = fields2.filter(([key2]) => state2[key2] || (key2 === 'budget' && state2.max));
          (state2.q && selected.unshift(['q']),
            (area.hidden = !selected.length),
            ($('#strict-label').hidden = !view.budget),
            ($('#strict-budget').checked = state2.full === '1'),
            ($('div', area).innerHTML = selected
              .map(([key2]) => {
                let label =
                  key2 === 'q' ? state2.q : $('.quick-field[data-key="' + key2 + '"] .quick-value').textContent;
                return `<button type="button" aria-label="移除${esc(label)}" data-erase="${key2}">${esc(label)} ${icon('close', 15)}</button>`;
              })
              .join('')));
        }
        (summarize(),
          ($('#strict-budget').onchange = (e) => {
            ((state2.full = e.target.checked ? '1' : ''), change());
          }));
        function resetControls() {
          queryInput.value = state2.q;
          for (let [key2, , hint] of fields2) {
            let field = $('.quick-field[data-key="' + key2 + '"]'),
              custom = key2 === 'budget' && state2.max;
            key2 === 'budget' && ($('input', field).value = state2.max);
            let caption = custom ? state2.max + ' 元以内' : hint;
            (field.querySelectorAll('[data-value]').forEach((b) => {
              let active = !custom && b.dataset.value === state2[key2];
              (b.setAttribute('aria-pressed', active), active && (caption = b.textContent));
            }),
              ($('.quick-value', field).textContent = caption));
          }
        }
        $('#quick-summary').onclick = (e) => {
          let button = e.target.closest('button');
          if (!button) return;
          let erase = button.dataset.erase;
          (erase
            ? ((state2[erase] = ''), erase === 'budget' && ((state2.max = ''), (state2.full = '')))
            : Object.assign(state2, homeState(new URLSearchParams(), t)),
            resetControls(),
            change(),
            $('#quick-go').focus({ preventScroll: !0 }));
        };

        function setDisplay(floating, refresh = true) {
          galleryFloating = floating;
          for (const button of document.querySelectorAll('[data-art-view]')) {
            button.setAttribute('aria-pressed', String((button.dataset.artView === 'float') === floating));
          }
          if (refresh) change();
        }
        if (!desktopEdition()) galleryFloating = false;
        if (desktopEdition() && params2.get('display') === 'float') setDisplay(true, !galleryFloating);
        else setDisplay(galleryFloating, false);
        onPage(largeScreen, 'change', () => {
          if (!desktopEdition() && galleryFloating) setDisplay(false);
        });
        for (const button of document.querySelectorAll('[data-art-view]')) {
          button.onclick = () => {
            if (button.getAttribute('aria-pressed') !== 'true') setDisplay(button.dataset.artView === 'float');
          };
        }
        function change(batch = 0) {
          const editing = desktopEdition() && document.activeElement?.closest?.('#match');
          const holdFinder =
            editing && editing.offsetHeight <= innerHeight + 1 && !document.body.classList.contains('book-turn');

          ((view = homeMatches(g, state2, t, batch)),
            summarize(),
            rememberPath(homeURL(), !0),
            ($('#home-fields').innerHTML = searchFields()),
            ($('#story-book').href = bookLink()),
            ($('#quick-go').href = url('search', state2)),
            ($('#quick-go span').textContent = goLabel()),
            ($('#selection-title').textContent = title()),
            ($('#selection').innerHTML = collection()),
            ($('#another').hidden = view.pages <= 1),
            document
              .querySelectorAll('[data-theme]')
              .forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.theme) === selectedScene())),
            recent.length && $('#recent-gifts .grid') && ($('#recent-gifts .grid').innerHTML = cards(recent)));

          if (holdFinder)
            requestAnimationFrame(() => {
              if (
                !editing.isConnected ||
                !desktopEdition() ||
                document.body.classList.contains('book-turn') ||
                !editing.contains(document.activeElement)
              )
                return;
              const displacement = editing.getBoundingClientRect().top;
              if (Math.abs(displacement) > 1 && Math.abs(displacement) < innerHeight)
                scrollTo({ top: Math.round(scrollY + displacement), behavior: 'instant' });
            });
        }
        function searchChanged(e) {
          e.isComposing || state2.q === queryInput.value.trim() || ((state2.q = queryInput.value.trim()), change());
        }
        (queryInput.addEventListener('input', searchChanged),
          queryInput.addEventListener('compositionend', searchChanged),
          $('#selection').addEventListener('click', (e) => {
            let b = e.target.closest('[data-relax]');
            if (!b) return;
            let next = view.alternatives[Number(b.dataset.relax)].next;
            (Object.assign(state2, homeState(new URLSearchParams(url('home', next).split('?')[1] || ''), t)),
              resetControls(),
              change(),
              $('#selection .gift-image')?.focus({ preventScroll: !0 }));
          }));
        let closeOthers = (except) =>
          document.querySelectorAll('.quick-field[open]').forEach((d) => {
            d !== except && (d.open = !1);
          });
        (onPage(document, 'pointerdown', (e) => closeOthers(e.target.closest('.quick-field'))),
          onPage(document, 'focusin', (e) => closeOthers(e.target.closest('.quick-field'))),
          document.querySelectorAll('.quick-field').forEach((d) => {
            let key2 = d.dataset.key,
              opener = $('summary', d),
              amount = $('.quick-amount', d),
              finder = $('input[type=search]', d);
            ((d.ontoggle = () => {
              if (!d.open) return;
              (closeOthers(d),
                d.querySelectorAll('[data-value]').forEach((b) => {
                  let next = { ...state2, [key2]: b.dataset.value };
                  key2 === 'budget' && ((next.max = ''), next.budget || (next.full = ''));
                  let count = filterGifts(g, asQuery(next, t), t).length;
                  ((b.dataset.count = count), b.setAttribute('aria-label', b.textContent + '，' + count + ' 件'));
                }));
              const box = $('.quick-panel', d),
                rect = opener.getBoundingClientRect(),
                available = (window.visualViewport?.height || window.innerHeight) - rect.bottom - 16;
              d.classList.toggle(
                'up',
                available < Math.min(285, box.offsetHeight) && rect.top - $('#site-header').offsetHeight > available
              );
              const room = d.classList.contains('up') ? rect.top - $('#site-header').offsetHeight - 18 : available;
              box.style.maxHeight = Math.max(135, room) + 'px';
            }),
              (d.onkeydown = (e) => {
                e.key === 'Escape' && ((d.open = !1), opener.focus({ preventScroll: desktopEdition() }));
              }));
            function choose(value, label, max = '') {
              ((state2[key2] = value),
                key2 === 'budget' &&
                  ((state2.max = max), !max && !value && (state2.full = ''), ($('input', amount).value = max)),
                ($('.quick-value', d).textContent = label),
                d
                  .querySelectorAll('[data-value]')
                  .forEach((b) => b.setAttribute('aria-pressed', !max && b.dataset.value === value)),
                finder && ((finder.value = ''), finder.oninput()),
                (d.open = !1),
                opener.focus({ preventScroll: desktopEdition() }),
                change());
            }
            if (
              (d.addEventListener('click', (e) => {
                let b = e.target.closest('[data-value]');
                b && choose(b.dataset.value, b.textContent);
              }),
              amount &&
                (amount.onsubmit = (e) => {
                  e.preventDefault();
                  let max = ceiling($('input', amount).valueAsNumber);
                  max !== '' && choose('', max + ' 元以内', max);
                }),
              finder)
            ) {
              let items = [...d.querySelectorAll('[data-value]:not([data-value=""])')];
              ((finder.oninput = () => {
                let key3 = normalizeSearch(finder.value),
                  words = [key3, ...expansions(key3).map(normalizeSearch)];
                (items.forEach((b) => {
                  b.hidden = !words.some((w) => normalizeSearch(b.dataset.value).includes(w));
                }),
                  ($('.quick-no-match', d).hidden = items.some((b) => !b.hidden)),
                  ($('.quick-choices', d).scrollTop = 0));
              }),
                (finder.onkeydown = (e) => {
                  if (e.isComposing || !['Enter', 'ArrowDown'].includes(e.key)) return;
                  e.preventDefault();
                  let visible = items.filter((b) => !b.hidden),
                    exact = visible.find((b) => normalizeSearch(b.dataset.value) === normalizeSearch(finder.value));
                  e.key === 'Enter' && (exact || visible.length === 1)
                    ? (exact ?? visible[0]).click()
                    : visible[0]?.focus();
                }));
            }
          }),
          $('.shelf-switch').addEventListener('click', (e) => {
            let button = e.target.closest('[data-theme]');
            if (!button) return;
            let scene = scenes[Number(button.dataset.theme)];
            if (state2.occasion === scene && view.page === 0) {
              showToast('当前已显示' + (scene || '全部场合') + '的匹配结果');
              return;
            }
            ((state2.occasion = scene), resetControls(), change());
          }),
          ($('#another').onclick = () => {
            view.pages > 1 && change((view.page + 1) % view.pages);
          }),
          $('#clear-recent')?.addEventListener('click', () => {
            clearRecent() ? $('#recent-gifts')?.remove() : showToast('未能清除浏览记录，请检查浏览器存储设置。');
          }));
      }
      var fields2,
        init_home = __esm({
          'js/pages/home.js'() {
            init_define_GIFT_DATA();
            init_film();
            init_page_events();
            init_common();
            init_data();
            init_routes();
            init_discovery();
            init_recent();
            init_icons();
            init_search_terms();
            init_home_selection();
            fields2 = [
              ['recipient', '送给谁', '不限对象'],
              ['occasion', '什么场合', '不限场合'],
              ['budget', '预算多少', '不限预算'],
              ['tags', 'TA 的兴趣', '不限兴趣'],
            ];
          },
        });

      // js/posts.js
      function getLocalUser() {
        let id = read('user', null);
        return (id || ((id = newId('U')), write('user', id)), id);
      }
      function getPosts({ mine = !1 } = {}) {
        let local = read('posts', []);
        if (mine) return local.filter((x) => x.authorId === getLocalUser());
        let likes = read('likes', []);
        return [
          ...local,
          ...visibleCommunity('posts', local).map((post) => ({
            ...post,
            likedBy: likes.includes(post.id) ? [getLocalUser()] : [],
            imageData: '',
            authorId: null,
          })),
        ];
      }
      function submitPost({
        name,
        author,
        reason,
        price = '',
        imageData = '',
        recipient = [],
        occasion = [],
        tags = [],
        attributes: attributes2 = [],
      }) {
        if (![name, author, reason].every((x) => typeof x == 'string' && x.trim()))
          throw new Error('名称、署名、推荐理由必填');
        if (
          imageData &&
          (!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(imageData) || imageData.length > 7e5)
        )
          throw new Error('图片格式或大小不合适');
        if (
          ![recipient, occasion, tags, attributes2].every(
            (a) => Array.isArray(a) && a.every((x) => typeof x == 'string')
          )
        )
          throw new Error('标签须为字符串数组');
        let row = {
          id: newId('P'),
          authorId: getLocalUser(),
          name: name.trim(),
          author: author.trim(),
          reason: reason.trim(),
          price: String(price),
          imageData,
          recipient,
          occasion,
          tags,
          attributes: attributes2,
          createdAt: /* @__PURE__ */ new Date().toISOString(),
          likedBy: [],
        };
        return (write('posts', [...read('posts', []), row]), row);
      }
      function toggleLike(id) {
        let all2 = getPosts(),
          post = all2.find((x) => x.id === id);
        if (!post) throw new Error('投稿不存在');
        let u = getLocalUser(),
          liked = !post.likedBy.includes(u);
        if (((post.likedBy = liked ? [...post.likedBy, u] : post.likedBy.filter((x) => x !== u)), post.community)) {
          let saved = read('likes', []).filter((x) => x !== id);
          write('likes', liked ? [...saved, id] : saved);
        } else
          write(
            'posts',
            all2.filter((x) => !x.community)
          );
        return { liked, count: post.likedBy.length };
      }
      var init_posts = __esm({
        'js/posts.js'() {
          init_define_GIFT_DATA();
          init_online();
          init_storage();
        },
      });

      // js/pages/inspiration.js
      var inspiration_exports = {};
      __export(inspiration_exports, {
        init: () => init6,
      });
      function tagMarkup(tags) {
        let span = (t) => `<span>#${esc(t)}</span>`;
        return tags.length
          ? tags.length <= 3
            ? `<div class="story-tags">${tags.map(span).join('')}</div>`
            : `<details class="story-tags">
        <summary>${tags.slice(0, 3).map(span).join('')}<b>+${tags.length - 3}</b></summary>
        ${tags.slice(3).map(span).join('')}
    </details>`
          : '';
      }
      function postCard(post, related, uid, from, tab) {
        let personal = post.authorId === uid && !post.community && !post.editorial && tab !== 'public',
          upload = personal && validUpload(post.imageData),
          state2 = personal ? reviewStatus(post.id) : '',
          provenance = personal ? reviewLabel(state2) : post.editorial ? '编辑精选' : '社区投稿',
          source = upload
            ? post.imageData
            : post.editorial && validPicture(post.imagePath)
              ? post.imagePath
              : related?.imagePath,
          photo =
            upload || validPicture(source)
              ? `<img data-local-src="${esc(source)}" alt="${esc(post.name)}" loading="lazy" decoding="async">`
              : `<div class="story-placeholder" aria-hidden="true">${pen}<span>${esc(Array.from(post.name).slice(0, 24).join(''))}</span></div>`,
          detail = related ? esc(url('detail', { id: related.id, from })) : '',
          name = esc(post.name),
          liked = post.likedBy.includes(uid),
          tags = postTopics(post),
          reason = Array.from(post.reason ?? ''),
          price = String(post.price ?? '').trim() || (related ? priceLabel(related) : ''),
          text =
            reason.length > 100
              ? `<details class="story-expand"><summary><span>${esc(reason.slice(0, 100).join(''))}…</span><b>展开全文</b></summary><p>${esc(post.reason)}</p></details>`
              : `<p>${esc(post.reason)}</p>`;
        return `<article class="ix-post story-card">
        <div class="story-photo ${!upload && related ? 'story-library' : ''}" data-photo="${esc(related?.id)}">
            ${related ? `<a class="ix-post-image-link" href="${detail}" aria-label="查看${name}详情">${photo}</a>` : photo}
            <span class="story-source" data-status="${esc(state2)}">${provenance}</span>
            <button type="button" class="story-like" data-like="${esc(post.id)}" aria-pressed="${liked}" aria-label="点赞${name}" title="${liked ? '取消点赞' : '点赞'}">${likeIcon}${post.likedBy.length ? `<span>${post.likedBy.length}</span>` : ''}</button>
        </div>
        <div class="ix-post-body">
            <div class="story-byline"><span>${esc(post.author)}</span><time>${esc(formatDate(post.createdAt))}</time></div>
            <h3>${related ? `<a href="${detail}">${name}</a>` : name}</h3>
            ${price ? `<strong class="ix-post-price">${esc(price)}</strong>` : ''}
            <div class="story-reason">${text}</div>
            ${tagMarkup(tags)}
            ${personal ? storedReviewAction(account_exports, post) : ''}
        </div>
        ${related ? `<div class="ix-post-foot"><a class="ix-related-link" href="${detail}">详细信息 ${arrow}</a><button type="button" class="btn btn-secondary" data-gift-name="${name}" data-add-gift="${esc(related.id)}">加入候选</button></div>` : ''}
    </article>`;
      }
      async function init6() {
        let p = params(),
          root = $('#page-content'),
          uid = getLocalUser(),
          query = (p.get('q') ?? '').slice(0, 80),
          { online, temporary: temporary2, communityFailed: communityFailed2 } = state(),
          sent = {
            1: temporary2 ? '已保存到当前预览，关闭后会清除。' : '已保存到「我的投稿」，尚未公开。',
            review: '文字已送审。可在账户中查看进度，上传图片仅保留在本机。',
            failed: '已保存到「我的投稿」，送审未成功。可在投稿下方重试。',
          }[p.get('posted')],
          gifts = [];
        try {
          gifts = await getGifts();
        } catch (e) {
          console.warn('礼物库暂不可用', e);
        }
        let tab = ['mine', 'liked'].includes(p.get('tab')) ? p.get('tab') : 'public',
          sort = p.get('sort') === 'latest' ? 'latest' : 'hot',
          topic = p.get('topic') ?? '',
          limit2 = Math.min(1e4, Math.max(4, Number.parseInt(p.get('limit'), 10) || 4));
        ((root.className = 'ix-page story-page'),
          (root.innerHTML =
            breadcrumb([['投稿灵感']]) +
            `
        <div class="ix-heading story-heading">
            <div><h1 class="ix-title">投稿灵感</h1>
            <p class="ix-sub">看看别人为什么选它，也写下你的送礼故事。</p></div>
            <a class="btn btn-primary" href="submit.html">${pen} 我要投稿</a>
        </div>
        ${typeof sent == 'string' ? `<div class="ix-status" id="posted" role="status">${esc(sent)}</div>` : ''}
        ${communityFailed2 ? '<p class="ix-sub" role="status">暂时无法加载社区投稿，仍可浏览编辑精选和个人记录。</p>' : ''}
        <section class="ix-stack story-feed" aria-label="浏览投稿">
            <h2 class="discover-visually-hidden">灵感列表</h2>
            <div class="story-toolbar">
                <div class="ix-inspiration-tabs" role="group" aria-label="投稿范围">
                    <button type="button" id="public-tab" data-tab="public">大家的投稿</button>
                    <button type="button" id="mine-tab" data-tab="mine">我的投稿</button>
                    <button type="button" id="liked-tab" data-tab="liked">我赞过的</button>
                </div>
                <div class="ix-sort" role="group" aria-label="投稿排序">
                    <button type="button" data-sort="hot">热度</button>
                    <button type="button" data-sort="latest">最新</button>
                </div>
            </div>
            <div class="story-filter">
                <div id="post-topics" role="group" aria-label="灵感标签">
                    ${['', ...MAIN_TOPICS].map((t) => `<button type="button" class="ix-topic-chip" data-topic="${esc(t)}">${esc(t || '全部')}</button>`).join('')}
                </div>
                <label class="story-search">
                    ${icon3('<circle cx="10.5" cy="10.5" r="6.75"/><path d="m16 16 5 5"/>')}
                    <input type="search" placeholder="搜索礼物、标签或作者" aria-label="搜索灵感" id="story-search" maxlength="80" value="${esc(query)}">
                </label>
            </div>
            <div class="story-caption">
                <p id="wall-count" class="ix-sub" aria-live="polite"></p>
                <p class="ix-sub" id="wall-hint"></p>
            </div>
            <div class="ix-post-grid" id="post-list"></div>
            <button type="button" class="btn btn-secondary" id="more-posts" hidden>查看更多</button>
        </section>`));
        let list = $('#post-list'),
          more = $('#more-posts');
        function currentUrl() {
          return url('inspiration', {
            tab: tab === 'public' ? null : tab,
            sort: sort === 'latest' ? sort : null,
            topic,
            q: query,
            limit: limit2 > 4 ? limit2 : null,
          });
        }
        function sync() {
          rememberPath(currentUrl(), !0);
        }
        function empty() {
          return query
            ? emptyState(
                '没有找到相符的灵感',
                '试试礼物名称或兴趣标签。',
                url('inspiration', { tab, topic, sort }),
                '清除搜索'
              )
            : topic
              ? emptyState(
                  '这个主题还没有投稿',
                  '切换主题，或看看全部灵感。',
                  url('inspiration', { tab: tab === 'public' ? null : tab, sort }),
                  '清除主题'
                )
              : tab === 'liked'
                ? emptyState(
                    '还没有赞过的灵感',
                    '喜欢哪条灵感，点一下图片右上角的赞，就能在这里找到。',
                    'inspiration.html',
                    '浏览大家的投稿'
                  )
                : emptyState(
                    tab === 'mine' ? '还没有个人投稿' : '还没有投稿',
                    '写写你送过或收到过的礼物吧。',
                    'submit.html',
                    '我要投稿'
                  );
        }
        function update2(animate = !1) {
          let all2 = storyScope(getPosts(), tab, uid, reviewStatus, query);
          topic && !MAIN_TOPICS.includes(topic) && ((topic = ''), sync());
          let posts2 = filterTopicPosts(all2, topic, sort),
            hint = '个人投稿仅保存在当前浏览器。';
          (tab === 'public'
            ? (hint = online ? '编辑精选与已通过审核的社区投稿' : '编辑精选')
            : tab === 'liked'
              ? (hint = '点赞记录仅在当前浏览器可见')
              : temporary2
                ? (hint = '当前预览关闭后，个人记录会被清除。')
                : online &&
                  (hint = state().user
                    ? '仅审核通过的文字会公开，上传的图片仅留在本机。'
                    : '访客投稿仅留在本机。想公开分享，请先登录再投稿。'),
            ($('#wall-hint').textContent = hint),
            ($('#wall-count').textContent = posts2.length + ' 条灵感'));
          for (let [key2, value] of Object.entries({ tab, sort, topic }))
            root.querySelectorAll('[data-' + key2 + ']').forEach((b) => {
              let on = b.dataset[key2] === value;
              (b.classList.toggle('active', on), b.setAttribute('aria-pressed', on));
            });
          let from = currentUrl();
          ((list.innerHTML = posts2.length
            ? posts2
                .slice(0, limit2)
                .map((post) => postCard(post, linkedGift(post, gifts), uid, from, tab))
                .join('')
            : `<div class="ix-full">${empty()}</div>`),
            (more.hidden = posts2.length <= limit2),
            animate &&
              list.animate &&
              !matchMedia('(prefers-reduced-motion: reduce)').matches &&
              list.animate(
                [
                  { opacity: 0.55, transform: 'translateY(5px)' },
                  { opacity: 1, transform: 'none' },
                ],
                { duration: 180, easing: 'ease-out' }
              ));
        }
        (root.addEventListener('click', (e) => {
          let b = e.target.closest('[data-tab],[data-topic],[data-sort]');
          b &&
            ($('#posted')?.remove(),
            'tab' in b.dataset && ((tab = b.dataset.tab), (topic = ''), (query = ''), ($('#story-search').value = '')),
            'sort' in b.dataset && (sort = b.dataset.sort),
            'topic' in b.dataset && (topic = b.dataset.topic),
            (limit2 = 4),
            sync(),
            update2(!0));
        }),
          ($('#story-search').oninput = (e) => {
            e.isComposing || ((query = e.target.value.trim().slice(0, 80)), (limit2 = 4), sync(), update2());
          }),
          ($('#story-search').oncompositionend = (e) => $('#story-search').oninput(e)),
          (more.onclick = () => {
            let firstNew = limit2;
            ((limit2 += 4), sync(), update2(), list.children[firstNew]?.querySelector('a,button')?.focus());
          }),
          (list.onclick = (e) => {
            let review = e.target.closest('[data-review-id]');
            if (review) {
              let row = getPosts({ mine: !0 }).find((post) => post.id === review.dataset.reviewId);
              reviewStored(account_exports, 'post', row, () => {
                root.isConnected && update2();
              });
              return;
            }
            let button = e.target.closest('[data-like]');
            if (!button) return;
            let prev = [...list.querySelectorAll('[data-like]')].indexOf(button);
            try {
              let id = button.dataset.like,
                { liked, count } = toggleLike(id);
              if (tab === 'liked' && !liked) {
                update2();
                let next = [...list.querySelectorAll('[data-like]')];
                (next[prev] ?? next.at(-1) ?? $('#liked-tab')).focus({ preventScroll: !0 });
              } else
                (button.setAttribute('aria-pressed', liked),
                  (button.title = liked ? '取消点赞' : '点赞'),
                  (button.innerHTML = likeIcon + (count ? '<span>' + count + '</span>' : '')));
              showToast(liked ? '已点赞，可在「我赞过的」查看' : '已取消点赞');
            } catch (e2) {
              showToast(e2.message);
            }
          }),
          p.has('posted') && sync(),
          update2(),
          onPage(document, 'gift-account', () => {
            ((uid = getLocalUser()), update2());
          }),
          onPage(window, 'pageshow', (event) => {
            event.persisted && update2();
          }));
      }
      var icon3,
        likeIcon,
        pen,
        arrow,
        validPicture,
        validUpload,
        init_inspiration = __esm({
          'js/pages/inspiration.js'() {
            init_define_GIFT_DATA();
            init_account();
            init_post_draft();
            init_page_events();
            init_discovery();
            init_common();
            init_posts();
            init_routes();
            init_interaction_ui();
            init_data();
            init_post_query();
            ((icon3 = (path) =>
              `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`),
              (likeIcon = icon3(
                '<path d="M7 10 11 3a2 2 0 0 1 3 2l-1 4h6a2 2 0 0 1 2 2.4l-1.8 7.8A2 2 0 0 1 17.3 21H7Zm-4 0h4v11H3z"/>'
              )),
              (pen = icon3('<path d="m4 16 12-12a2.83 2.83 0 0 1 4 4L8 20l-5 1 1-5Zm10-10 4 4M13 20h8"/>')),
              (arrow = icon3('<path d="M4 12h15m-6-6 6 6-6 6"/>')),
              (validPicture = (path) => /^assets\/images\/G\d{3}\.webp$/.test(path ?? '')),
              (validUpload = (value) => /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(value ?? '')));
          },
        });

      // js/pages/search.js
      var search_exports = {};
      __export(search_exports, {
        init: () => init7,
      });
      function matchNote(g, q, t, b) {
        let values = ['recipient', 'occasion', 'tags'].flatMap((k) =>
          (q[k] ?? []).filter((x) => (g[k] ?? []).includes(x))
        );
        (q.category && values.push(categoryName(t, q.category)),
          b && values.push(partialBudget(g, b) ? '预算内参考价 ' + budgetIntersection(g, b) : '参考价符合预算'));
        for (let word of q.q.split(/\s+/).filter(Boolean)) {
          let synonym = expansions(word).find(
            (x) => normalizeSearch(x) !== normalizeSearch(word) && keywordMatches(g, x)
          );
          values.push(synonym ?? word);
        }
        return [...new Set(values.filter(Boolean))].join(' · ');
      }
      function sortMarkup(value) {
        return `<label class="search-sort" data-block="1.2-C02">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 20V4L3 8m4-4 4 4m6-4v16l4-4m-4 4-4-4"/></svg>
        <select name="sort" aria-label="排序">${sortOptions.map(([v, label]) => `<option value="${v}" ${value === v ? 'selected' : ''}>${label}</option>`).join('')}</select>
    </label>`;
      }
      function giftRatings(gifts) {
        let scores = /* @__PURE__ */ new Map();
        for (let g of gifts) {
          let summary2 = getFeedbackSummary(g.id);
          summary2 &&
            scores.set(g.id, {
              count: summary2.count,
              average: scoreKeys.reduce((s, k) => s + summary2[k], 0) / scoreKeys.length,
            });
        }
        return scores;
      }
      function emptyMarkup(q, all2, t) {
        let relaxed = recoveryOptions(all2, q, t),
          suggested = searchSuggestions(q.q, all2, t)
            .filter((x) => x.value !== q.q && filterGifts(all2, { ...q, q: x.value }, t).length > 0)
            .slice(0, 3);
        return `<section class="discover-empty">
        <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="20" cy="20" r="15"/><path d="m31 31 12 12M14 20h12"/></svg>
        <h2>暂时没有匹配的礼物</h2>
        <p>${relaxed.length ? '选一种调整方式，其他条件会保留。' : '换个关键词，或稍后再来看看。'}</p>
        <div class="search-alternatives">
            ${relaxed.map(({ label, next, count }, i) => `<a class="btn ${i ? 'btn-secondary' : 'btn-primary'}" href="${esc(url('search', next))}">${label}（${count} 件）</a>`).join('')}
            ${suggested.map((x) => `<a class="btn btn-secondary" href="${esc(url('search', { ...q, q: x.value }))}">改搜「${esc(x.value)}」</a>`).join('')}
        </div>
        <a class="finder-reset" href="search.html">查看全部礼物</a>
    </section>`;
      }
      async function init7() {
        let [all2, t] = await Promise.all([getGifts(), getTaxonomy()]),
          initial = readQuery(params(), t);
        $('#page-content').innerHTML = `
        <form class="discover-layout search-layout" id="discovery-form">
            <div class="finder-head">
                <nav class="discover-crumb" aria-label="当前位置"><a href="index.html">首页</a> / <a id="finder-back" href="browse.html">挑礼物</a> / <span aria-current="page">搜索结果</span></nav>
                <div class="finder-search">${searchBox(initial.q)}</div>
            </div>
            ${filterPanel(t, initial, { category: !0 })}
            <section class="search-results-section" data-block="1.2-C01" id="finder-results" tabindex="-1">
                <div class="discover-result-head"><h1 aria-live="polite">找到 <span id="match-count">0</span> 件礼物</h1>${sortMarkup(initial.sort)}</div>
                <div class="discover-selected" id="selected-conditions"></div>
                <p class="discover-sort-note" id="budget-info" hidden></p>
                <p class="discover-sort-note" id="sort-note" hidden></p>
                <p class="discover-sort-note" id="vocab-note" hidden></p>
                <div id="result-cards"></div>
                <div class="search-more" hidden>
                    <span role="status" id="shown-count"></span>
                    <button class="btn btn-secondary" type="button" id="load-more" aria-controls="result-cards"></button>
                    <button class="btn-text" type="button" id="results-top">回到结果顶部</button>
                </div>
                <aside class="quick-bar" aria-label="快捷对比" aria-live="polite" hidden></aside>
            </section>
        </form>`;
        let form = $('#discovery-form'),
          results = $('#result-cards'),
          toggle = $('.finder-toggle'),
          syncCompare = bindQuickCompare(results, $('.quick-bar'), all2);
        bindFilters(form);
        let header = $('#site-header');
        if (header && typeof ResizeObserver < 'u') {
          let observer = new ResizeObserver(() => {
            form.style.setProperty('--finder-top', header.offsetHeight + 'px');
          });
          (observer.observe(header), onPageExit(() => observer.disconnect()));
        }
        let lastApplied, currentSearch;
        function render(q, { record = !1, animate = !1, batch = 1 } = {}) {
          let matched = filterGifts(all2, q, t),
            selected = chips(t, q),
            b = activeBudget(q, t);
          ((lastApplied = q),
            ($('#finder-back').href = url('browse', q)),
            ($('#selected-conditions').innerHTML = selected
              ? selected + '<a class="finder-reset" href="search.html">清空条件</a>'
              : ''),
            ($('#match-count').textContent = matched.length));
          let budgetInfo = $('#budget-info');
          ((budgetInfo.hidden = !b || !matched.length),
            (budgetInfo.textContent = q.full
              ? '只显示参考价全部符合预算的礼物。'
              : '部分参考价符合预算也会列出，请核对具体款式。'));
          let words = q.q.split(/\s+/).filter(Boolean),
            terms = [
              ...new Set(
                words.flatMap((word) => expansions(word).filter((x) => normalizeSearch(x) !== normalizeSearch(word)))
              ),
            ],
            vocab = $('#vocab-note');
          ((vocab.hidden = !terms.length),
            (vocab.textContent = terms.length ? '同时检索了「' + terms.join('」「') + '」' : ''));
          let ratings,
            sortNote = '';
          if ((q.sort === 'practicality' && (sortNote = '带有「实用」标签的礼物排在前面。'), q.sort === 'rating'))
            try {
              ((ratings = giftRatings(matched)),
                (sortNote = ratings.size
                  ? '按三项收礼评分的平均分排序。同分时反馈多的优先，未评分的排在最后。'
                  : '这些礼物还没有收礼评分，按默认顺序展示。'));
            } catch {
              sortNote = '无法读取收礼评分，按默认顺序展示。';
            }
          let note = $('#sort-note');
          ((note.hidden = !sortNote || !matched.length), (note.textContent = sortNote));
          let sorted = sortGifts(matched, q.sort, ratings);
          function card(g, back) {
            let score = ratings?.get(g.id),
              scoreText = ratings?.size
                ? score
                  ? `收礼评分 ${score.average.toFixed(1)} / 5（${score.count} 条）`
                  : '暂无收礼评分'
                : '',
              match = matchNote(g, q, t, b);
            return renderGiftCard(g, {
              returnTo: back,
              budgetNote: partialBudget(g, b) ? '部分价格符合预算' : '',
              matchNote: [match, scoreText].filter(Boolean).join(' · '),
            });
          }
          results.innerHTML = sorted.length ? '<div class="grid discover-results"></div>' : emptyMarkup(q, all2, t);
          let grid = results.querySelector('.discover-results'),
            more = $('#load-more'),
            first = batches(sorted.length, 1);
          $('.search-more').hidden = !first.next;
          let shown = 0;
          function display(requested) {
            let state2 = batches(sorted.length, requested),
              back = url('search', { ...q, batch: state2.batch > 1 ? state2.batch : '' });
            if (
              ((record || shown) && rememberPath(back, !!shown || record === 'replace'),
              (currentSearch = location.search),
              !grid)
            ) {
              syncCompare(back);
              return;
            }
            for (let i = 0; i < shown; i++) {
              let href = url('detail', { id: sorted[i].id, from: back });
              for (let a of grid.children[i].querySelectorAll('a')) a.setAttribute('href', href);
            }
            (grid.insertAdjacentHTML(
              'beforeend',
              sorted
                .slice(shown, state2.shown)
                .map((g) => card(g, back))
                .join('')
            ),
              syncCompare(back),
              shown && grid.children[shown].querySelector('a').focus({ preventScroll: !0 }),
              (shown = state2.shown),
              ($('#shown-count').textContent = `已显示 ${shown} / ${sorted.length} 件礼物`),
              (more.hidden = !state2.next),
              (more.innerHTML = `再看 ${state2.next} 件 ${icon('down', 16)}`),
              (more.onclick = () => display(state2.batch + 1)));
          }
          (display(batch),
            updateFilterCounts(form, matched.length),
            animate &&
              results.animate &&
              !matchMedia('(prefers-reduced-motion: reduce)').matches &&
              results.animate(
                [
                  { opacity: 0.65, transform: 'translateY(3px)' },
                  { opacity: 1, transform: 'none' },
                ],
                { duration: 180, easing: 'ease-out' }
              ));
        }
        function apply(record = !0) {
          form.checkValidity() &&
            (render(formQuery(form, t), { record, animate: !0 }),
            !toggle.offsetHeight &&
              $('#finder-results').getBoundingClientRect().top < header.offsetHeight &&
              scrollResults());
        }
        function scrollResults() {
          $('#finder-results').scrollIntoView({ block: 'start' });
        }
        (($('#results-top').onclick = () => {
          ($('#finder-results').focus({ preventScroll: !0 }), scrollResults());
        }),
          toggle.addEventListener('click', () => {
            toggle.getAttribute('aria-expanded') === 'false' && scrollResults();
          }),
          $('#gift-query').addEventListener('input', (e) => {
            !e.isComposing && !e.target.value && lastApplied?.q && apply();
          }));
        let cap = form.elements.namedItem('max'),
          editing = !1;
        (cap.addEventListener('input', () => {
          cap.validity.valid && (apply(editing ? 'replace' : !0), (editing = !0));
        }),
          cap.addEventListener('blur', () => {
            editing = !1;
          }),
          (form.onsubmit = (e) => {
            e.preventDefault();
            let unchanged = url('search', formQuery(form, t)) === url('search', lastApplied);
            if (unchanged && toggle.getAttribute('aria-expanded') !== 'true') {
              let count = Number($('#match-count').textContent);
              showToast(count ? '当前条件匹配 ' + count + ' 件礼物。' : '暂无匹配，试试下方的调整建议。');
            } else unchanged || apply();
            toggle.setAttribute('aria-expanded', 'false');
            let target = $('#finder-results');
            (target.focus({ preventScroll: !0 }),
              target.getBoundingClientRect().top < header.offsetHeight + (toggle.offsetHeight || 0) && scrollResults());
          }),
          form.addEventListener('change', (e) => {
            (e.target.name === 'sort' || ['checkbox', 'radio'].includes(e.target.type)) && apply();
          }),
          typeof __GIFT_PORTABLE__ != 'function' &&
            onPage(window, 'popstate', () => {
              currentSearch !== location.search && location.reload();
            }),
          render(initial, { record: 'replace', batch: params().get('batch') }));
      }
      var sortOptions,
        init_search = __esm({
          'js/pages/search.js'() {
            init_define_GIFT_DATA();
            init_page_events();
            init_common();
            init_data();
            init_routes();
            init_discovery();
            init_icons();
            init_search_terms();
            init_quick_compare();
            init_feedback();
            sortOptions = [
              ['', '默认顺序'],
              ['price', '起价从低到高'],
              ['practicality', '实用标签优先'],
              ['rating', '收礼评分优先'],
            ];
          },
        });

      // js/pages/submit.js
      var submit_exports = {};
      __export(submit_exports, {
        init: () => init8,
      });
      function formMarkup(vocab) {
        return (
          breadcrumb([['投稿灵感', 'inspiration.html'], ['我要投稿']]) +
          `
        <form id="post-form" class="ix-stack" autocomplete="off" novalidate>
            <div class="ix-heading">
                <h1 class="ix-title">分享礼物灵感</h1>
                <div class="draft-tools">
                    <span data-draft-state role="status">当前标签页自动保存草稿</span>
                    <button class="btn-text" type="button" data-discard hidden>清空草稿</button>
                </div>
            </div>
            <div class="post-layout">
                <div class="ix-stack">
                    <section class="ix-panel ix-stack ix-form-section" id="basic">
                        <h2 class="ix-section-title">这份礼物适合谁？</h2>
                        <div class="ix-form-grid">
                            <div class="ix-field ix-full">
                                <label for="gift-name">礼物名称 *</label>
                                <input class="input" id="gift-name" name="name" required placeholder="输入名称，如照片书，或写下全新的礼物">
                                <p class="ix-error" id="err-name" role="alert"></p>
                                <div id="gift-suggestions" aria-label="礼物库推荐"></div>
                            </div>
                            <div class="ix-field">
                                <label for="post-author">投稿署名 *</label>
                                <input class="input" id="post-author" name="author" required placeholder="你的昵称">
                                <p class="ix-error" id="err-author" role="alert"></p>
                            </div>
                            <div class="ix-field">
                                <label for="post-price">参考价格（选填）</label>
                                <input class="input" id="post-price" name="price" placeholder="如 100–200 元">
                                <p class="ix-error" id="err-price" role="alert"></p>
                            </div>
                            <div class="ix-field ix-full">
                                <div class="ix-heading">
                                    <label class="ix-label" for="post-reason">推荐理由 *</label>
                                    <span id="reason-count" class="ix-sub"></span>
                                </div>
                                <textarea class="input" id="post-reason" name="reason" required placeholder="你把它送给了谁？对方收到时，最喜欢哪一点？"></textarea>
                                <p class="ix-error" id="err-reason" role="alert"></p>
                            </div>
                            <div class="ix-field ix-full">
                                <label for="post-image">礼物图片（选填）</label>
                                <div class="ix-upload">
                                    <div class="ix-preview" id="image-preview"></div>
                                    <div>
                                        <label class="btn btn-secondary file-pick">选择图片<input type="file" id="post-image" accept="image/png,image/jpeg,image/webp"></label>
                                        <p class="ix-sub">PNG、JPEG 或 WebP，最大 500 KB。图片只保留在本机，草稿不含图片。</p>
                                        <p class="ix-upload-state" id="upload-state" aria-live="polite"></p>
                                        <button class="btn-text" type="button" id="remove-image" hidden>移除图片</button>
                                    </div>
                                </div>
                                <p class="ix-error" id="err-image" role="alert"></p>
                            </div>
                        </div>
                    </section>
                    <section class="ix-panel ix-stack ix-form-section" id="labels">
                        <h2 class="ix-section-title">添加标签 <small>选填，可多选</small></h2>
                        <div class="ix-label-grid">${facets.map(([k, label]) => tagPicker(k, label, vocab[k])).join('')}</div>
                    </section>
                </div>
                <section class="ix-panel ix-stack" id="submit-actions">
                    <h2 class="ix-section-title">投稿预览</h2>
                    <div id="post-preview"></div>
                    <div>
                        <p class="ix-sub" id="post-progress" aria-live="polite"></p>
                        <div class="ix-form-meter" aria-hidden="true"><i></i><i></i><i></i></div>
                    </div>
                    <div class="review-panel" data-publication hidden></div>
                    <p class="ix-error" id="err-submit" role="alert"></p>
                    <div class="ix-actions">
                        <button class="btn btn-primary" type="submit">${state().temporary ? '保存到当前预览' : '保存到我的投稿'}</button>
                        <a class="btn-text" href="inspiration.html">返回投稿灵感</a>
                    </div>
                    <p class="ix-sub">${state().temporary ? '预览关闭后，临时保存的内容会被清除。' : state().online ? '默认保存在当前浏览器，只有通过审核的文字才会公开。' : '投稿仅保存在当前浏览器。'}</p>
                </section>
            </div>
        </form>`
        );
      }
      function setupPickers(form) {
        let interests = $('[data-picker="tags"]', form),
          options = $('.ix-options', interests);
        options.insertAdjacentHTML(
          'beforebegin',
          `
        <input type="search" id="tag-filter" class="input" placeholder="查找兴趣，如摄影" aria-label="查找兴趣标签">
        <p id="no-tags" class="ix-sub" hidden>没有相符标签，试试其他关键词。</p>`
        );
        let filter = $('#tag-filter');
        return (
          (filter.oninput = () => {
            let q = normalizeSearch(filter.value),
              rows = [...options.querySelectorAll('label')];
            (rows.forEach((label) => {
              label.hidden = !normalizeSearch(label.textContent).includes(q);
            }),
              (options.scrollTop = 0),
              ($('#no-tags').hidden = rows.some((label) => !label.hidden)));
          }),
          (filter.onkeydown = (e) => {
            e.key === 'Enter' && e.preventDefault();
          }),
          form.querySelectorAll('[data-picker]').forEach((picker) => {
            picker.addEventListener('change', () => updatePicker(picker));
          }),
          () => {
            (filter.oninput(),
              form.querySelectorAll('[data-picker]').forEach((picker) => {
                ((picker.open = !1), updatePicker(picker));
              }));
          }
        );
      }
      async function init8() {
        let [gifts, vocab] = await Promise.all([getGifts(), getPostFacets()]),
          root = $('#page-content'),
          requested = gifts.find((g) => g.id === params().get('id'));
        ((root.className = 'ix-page submit-page'), (root.innerHTML = formMarkup(vocab)));
        let form = $('#post-form'),
          name = $('#gift-name'),
          author = $('#post-author'),
          reason = $('#post-reason'),
          price = $('#post-price'),
          suggestions = $('#gift-suggestions'),
          submit = $('button[type="submit"]', form),
          resetPickers = setupPickers(form),
          file = $('#post-image'),
          preview = $('#image-preview'),
          remove = $('#remove-image'),
          uploadState = $('#upload-state'),
          publication = bindPublication(form, 'post', account_exports),
          imageData = '',
          imageError = '',
          reading = !1,
          version2 = 0,
          match = null,
          errorFor = (k) => $('#err-' + k, form);
        function updatePreview() {
          let n = required.filter(([k]) => form.elements.namedItem(k).value.trim()).length;
          (($('#post-progress', form).textContent = '必填项完成 ' + n + ' / 3'),
            form.querySelectorAll('.ix-form-meter i').forEach((el, i) => el.classList.toggle('filled', i < n)));
          let count = Array.from(reason.value.trim()).length;
          (($('#reason-count', form).textContent = count + ' / ' + storyLimits.reason),
            $('#reason-count', form).classList.toggle('over', count > storyLimits.reason));
          let img = imageData || match?.imagePath,
            priceText = price.value.trim() || (match ? priceLabel(match) : ''),
            tags = [...new Set(Object.values(selectedTags(form)).flat())],
            panel2 = $('#post-preview', form);
          (panel2.childElementCount ||
            (panel2.innerHTML = '<div class="preview-cover"></div><div class="preview-copy"></div>'),
            (panel2.previewSource !== img || !panel2.firstElementChild.childElementCount) &&
              ((panel2.previewSource = img),
              (panel2.firstElementChild.innerHTML = img
                ? `<img data-local-src="${esc(img)}" alt="投稿封面预览">`
                : `
                <svg viewBox="0 0 128 92" width="140" height="100" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M36 42h56v39H36z" fill="white"/><path d="M30 29h68v13H30z" fill="white"/>
                    <path d="M58 29h12v52H58z" fill="currentColor"/><path d="M64 28C29 33 31-2 50 9c6 3 10 13 14 19Zm0 0C99 33 97-2 78 9c-6 3-10 13-14 19ZM15 20v10m-5-5h10m90 29v14m-7-7h14"/>
                </svg>`)),
            (panel2.lastElementChild.innerHTML = `<small>${esc(author.value.trim() || '你的昵称')}</small>
            <h3>${esc(name.value.trim() || '礼物名称')}</h3>
            ${priceText ? `<strong>${esc(priceText)}</strong>` : ''}
            <p>${esc(reason.value.trim() || '在这里预览你的推荐理由。')}</p>
            ${tags.length ? `<small>${tags.map((t) => '#' + esc(t)).join(' ')}</small>` : ''}`));
        }
        function updateMatch() {
          match = linkedGift({ name: name.value }, gifts);
          let q = normalizeSearch(name.value);
          if (!q) {
            suggestions.innerHTML = '';
            return;
          }
          if (match) {
            suggestions.innerHTML = `<div class="matched-gift">${thumb(match)}
                <div><strong>已关联礼物库 · ${esc(priceLabel(match))}</strong>
                <p>未填写价格或上传图片时，将使用礼物库中的对应信息。</p></div>
            </div>`;
            return;
          }
          let choices = gifts
            .filter((g) => keywordMatches(g, q))
            .sort((a, b) => Number(normalizeSearch(b.name).includes(q)) - Number(normalizeSearch(a.name).includes(q)))
            .slice(0, 4);
          suggestions.innerHTML = choices.length
            ? `<p class="ix-sub">选择同名礼物可关联详情，也可以保留自己的名称。</p>
            <div class="suggestion-row">${choices.map((g) => `<button type="button" data-suggest="${esc(g.id)}">${thumb(g)}${esc(g.name)}</button>`).join('')}</div>`
            : '<p class="ix-sub">礼物库暂无匹配，可直接作为新灵感投稿。</p>';
        }
        let draft = bindDraft(
          form,
          'post:' + (requested?.id ?? 'new'),
          ['name', 'author', 'price', 'reason', ...facets.map(([k]) => k)],
          () => {
            (form.querySelectorAll('.ix-error').forEach((el) => setError(el, '')),
              clearImage(),
              resetPickers(),
              updateMatch(),
              updatePreview(),
              name.focus());
          }
        );
        (requested && !draft.restored && (name.value = requested.name),
          resetPickers(),
          updateMatch(),
          updatePreview(),
          (suggestions.onclick = (e) => {
            let b = e.target.closest('button[data-suggest]');
            if (!b) return;
            let gift = gifts.find((g) => g.id === b.dataset.suggest);
            gift && ((name.value = gift.name), name.dispatchEvent(new Event('input', { bubbles: !0 })), name.focus());
          }),
          form.addEventListener('input', (e) => {
            if ((e.target === name && !e.isComposing && updateMatch(), e.target.name)) {
              let key2 = e.target.name;
              if (Object.hasOwn(storyLimits, key2)) {
                let error =
                  Array.from(e.target.value.trim()).length > storyLimits[key2]
                    ? validateStory({ [key2]: e.target.value })[key2]
                    : '';
                setError(errorFor(key2), error);
              }
              updatePreview();
            }
          }),
          name.addEventListener('compositionend', () => {
            (updateMatch(), updatePreview());
          }));
        function clearImage() {
          (version2++,
            (file.value = ''),
            (imageData = ''),
            (imageError = ''),
            (reading = !1),
            (preview.innerHTML = ''),
            (remove.hidden = !0),
            (submit.disabled = !1),
            (uploadState.textContent = ''),
            setError($('#err-image'), ''));
        }
        ((remove.onclick = () => {
          (clearImage(), (uploadState.textContent = '图片已移除'), updatePreview(), file.focus());
        }),
          (file.onchange = async () => {
            let img = file.files[0];
            if (!img) {
              (clearImage(), updatePreview());
              return;
            }
            let token = ++version2;
            ((imageData = ''),
              (imageError = ''),
              (preview.innerHTML = ''),
              (remove.hidden = !1),
              (reading = !0),
              (submit.disabled = !0),
              setError($('#err-image'), ''),
              (uploadState.textContent = '正在读取图片…'));
            try {
              if (!['image/png', 'image/jpeg', 'image/webp'].includes(img.type))
                throw new Error('请选择 PNG、JPEG 或 WebP 图片。');
              if (img.size > 500 * 1024) throw new Error('图片不能超过 500 KB。');
              let value = await readImage(img);
              if (!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(value))
                throw new Error('图片格式不正确。');
              let decoded = new Image();
              decoded.src = value;
              try {
                await decoded.decode();
              } catch {
                throw new Error('无法解码图片，请更换文件。');
              }
              if (token !== version2 || !form.isConnected) return;
              ((imageData = value),
                (uploadState.textContent = '图片已就绪 · ' + Math.ceil(img.size / 1024) + ' KB'),
                (preview.innerHTML = `<img data-local-src="${esc(value)}" alt="投稿图片预览">`));
            } catch (e) {
              token === version2 &&
                form.isConnected &&
                ((uploadState.textContent = ''), (imageError = e.message), setError($('#err-image'), imageError));
            } finally {
              token === version2 && form.isConnected && ((reading = !1), (submit.disabled = !1), updatePreview());
            }
          }),
          (form.onsubmit = async (e) => {
            if ((e.preventDefault(), reading || submit.disabled)) return;
            let data = new FormData(form),
              values = Object.fromEntries(
                Object.keys(storyLimits).map((key2) => [key2, String(data.get(key2) ?? '').trim()])
              ),
              errors = validateStory(values);
            for (let key2 of Object.keys(storyLimits)) setError(errorFor(key2), errors[key2]);
            setError(errorFor('image'), imageError);
            let invalid = form.querySelector('.ix-field .ix-error:not(:empty)');
            if (invalid) {
              revealError(invalid.closest('.ix-field').querySelector('input,textarea'), invalid.textContent);
              return;
            }
            if (!publication.valid()) return;
            let send = publication.requested();
            ((submit.disabled = !0), (submit.textContent = '正在保存…'), setError(errorFor('submit'), ''));
            let record;
            try {
              record = submitPost({ ...values, imageData, ...selectedTags(form) });
            } catch (error) {
              (setError(
                errorFor('submit'),
                error.name === 'QuotaExceededError' ? '本地空间不足，请移除图片或换用较小的文件后重试。' : error.message
              ),
                (submit.disabled = !1),
                publication.refresh());
              return;
            }
            draft.clear();
            let posted = '1';
            if (send) {
              ((form.inert = !0), (submit.textContent = '已保存，正在送审…'));
              try {
                (await submitForReview('post', record), (posted = 'review'));
              } catch {
                posted = 'failed';
              }
            }
            form.isConnected && location.replace(url('inspiration', { tab: 'mine', sort: 'latest', posted }));
          }));
      }
      var required,
        readImage,
        init_submit = __esm({
          'js/pages/submit.js'() {
            init_define_GIFT_DATA();
            init_common();
            init_account();
            init_posts();
            init_data();
            init_routes();
            init_interaction_ui();
            init_post_query();
            init_search_terms();
            init_post_draft();
            ((required = [
              ['name', '礼物名称'],
              ['author', '投稿署名'],
              ['reason', '推荐理由'],
            ]),
              (readImage = (file) =>
                new Promise((resolve, reject) => {
                  let r = new FileReader();
                  ((r.onload = () => resolve(r.result)),
                    (r.onerror = () => reject(new Error('图片读取失败。'))),
                    r.readAsDataURL(file));
                })));
          },
        });

      // js/pages/wishlist.js
      var wishlist_exports = {};
      __export(wishlist_exports, {
        init: () => init9,
      });
      async function init9() {
        let p = params(),
          root = $('#page-content'),
          byId = new Map((await getGifts()).map((g) => [g.id, g])),
          id = getList(p.get('list'))?.id ?? getLists()[0]?.id ?? null,
          pending = p.get('pending'),
          undo = null,
          busy = !1,
          query = p.get('q') ?? '',
          order = orders.find(([k]) => k === p.get('order'))?.[0] ?? '';
        pending && !byId.has(pending) && ((pending = null), showToast('未找到待加入的礼物。'));
        let context = () => ({ list: id, pending, q: query, order }),
          currentUrl = () => url('wishlist', context());
        function sync() {
          rememberPath(currentUrl(), !0);
        }
        function focusButton(key2, value) {
          [...root.querySelectorAll('button')].find((b) => b.dataset[key2] === value)?.focus({ preventScroll: !0 });
        }
        function groupNav(lists2) {
          return `<aside class="ix-side" aria-label="收礼人清单">
            <h2 class="ix-section-title">清单分组</h2>
            <div class="ix-nav">${lists2
              .map(
                (l) => `<button class="ix-nav-item ${l.id === id ? 'active' : ''}" type="button" data-list="${esc(l.id)}"
                aria-pressed="${l.id === id}"><span>${esc(listTitle(l))}</span><span>${l.giftIds.length} 件</span></button>`
              )
              .join('')}</div>
            <button class="btn btn-secondary" id="new-list">${icon2('plus')}新建收礼人清单</button>
            <div id="list-transfer" data-list-id="${esc(id)}"></div>
        </aside>`;
        }
        function toolbar(l) {
          return `<div class="ix-wishlist-tools">
            <label>${icon2('search')}<input type="search" aria-label="清单内搜索" class="input" id="wishlist-query"
                placeholder="搜名称、标签或备注" value="${esc(query)}"></label>
            <select class="input" aria-label="排序" id="wishlist-order">${orders.map(([k, t]) => `<option value="${k}" ${order === k ? 'selected' : ''}>${t}</option>`).join('')}</select>
        </div>
        ${compareBar(l.giftIds.length)}
        <div id="wishlist-no-match" hidden>
            <p>没有匹配的收藏</p><button class="btn-text" id="clear-query">清除关键词</button>
        </div>
        <div id="wishlist-rows">${l.giftIds.map((gid, i) => giftRow(l, gid, i)).join('')}</div>`;
        }
        function giftRow(l, gid, index2) {
          let g = byId.get(gid),
            note = l.notes?.[gid],
            chosen = l.chosenId === gid,
            name = esc(g?.name ?? '礼物记录缺失'),
            tags = g ? giftTags(g) : [],
            search = normalize([g?.name, g?.description, ...tags, note].join(' '));
          return `<article class="ix-gift-row ${chosen ? 'is-chosen' : ''}" data-gift-row="${esc(gid)}" data-index="${index2}"
                data-price="${Number.isFinite(g?.price_min) ? g.price_min : ''}" data-name="${name}" data-search="${esc(search)}">
            <label class="ix-mark"><input class="ix-check ix-collection-check" type="checkbox" data-select="${esc(gid)}"
                aria-label="选择${name}参与对比" ${l.selectedIds.includes(gid) ? 'checked' : ''}></label>
            ${g ? `<a class="ix-wishlist-thumb-link" data-detail-link aria-label="查看${name}详情">${thumb(g)}</a>` : thumb(g)}
            <div class="ix-gift-main">
                ${chosen ? `<span class="ix-decided">${icon2('tick')}最终选定</span>` : ''}
                <h3>${g ? `<a data-detail-link>${name}</a>` : name}</h3>
                <strong class="ix-row-price">${esc(g ? priceLabel(g) : '暂无参考价格')}</strong>
                ${tagsHtml(tags)}
                ${note ? `<p class="ix-note">${esc(note)}</p>` : ''}
            </div>
            <div class="ix-gift-end">
                ${g ? `<div class="ix-wishlist-row-actions">${noteButton(g, l)}${choiceButton(g, l)}</div>` : ''}
                <div class="ix-wishlist-row-actions ix-secondary-actions">
                    ${
                      g
                        ? `<a class="btn-text ix-view-detail" data-detail-link>查看详情</a>
                        <a class="btn-text ix-share-experience" data-feedback-link>分享体验</a>`
                        : ''
                    }
                    <button type="button" class="btn-text" data-remove="${esc(gid)}" aria-label="移除${name}">移除</button>
                </div>
            </div>
        </article>`;
        }
        function pendingStatus(l) {
          if (!pending) return '';
          let duplicate = l?.giftIds.includes(pending);
          return `<div class="ix-status"><strong>${esc(duplicate ? '已在这份清单中' : '待加入 · ' + byId.get(pending).name)}</strong>
            <div class="ix-actions"><button class="btn btn-secondary" id="other-list">选择其他清单</button>
            <button class="btn btn-primary" id="confirm-pending" ${!l || duplicate ? 'disabled' : ''}>确认加入此清单</button>
            <button class="btn-text" id="cancel-pending">取消</button></div></div>`;
        }
        function compareBar(count) {
          return !count && !undo
            ? ''
            : `<div class="ix-compare-action" id="compare-bar">
            ${
              undo
                ? `<div class="ix-undo" role="status"><span>已移除「${esc(undo.name)}」</span>
                <button class="btn-text" id="undo-remove">撤销</button></div>`
                : ''
            }
            ${
              count
                ? `<div class="ix-heading ix-select-actions"><div class="ix-heading ix-wishlist-selection">
            <span class="ix-sub" id="wishlist-visible" aria-live="polite"></span>
            <div><button type="button" class="btn-text" id="select-all">全选当前结果</button>
            <button type="button" class="btn-text" id="select-none">取消全选</button></div>
        </div><div class="ix-tally" aria-live="polite">
                <h2 class="ix-section-title"></h2><p class="ix-sub"></p>
            </div><button class="btn btn-primary" id="compare" disabled>开始对比</button></div>`
                : ''
            }
        </div>`;
        }
        function render() {
          let lists2 = getLists(),
            l = lists2.find((x) => x.id === id),
            count = l?.giftIds.length ?? 0,
            chosen = byId.get(l?.chosenId);
          ((root.className = 'ix-page'),
            (root.innerHTML =
              breadcrumb([['候选清单', l ? 'wishlist.html' : null], ...(l ? [[listTitle(l)]] : [])]) +
              `
            <div class="ix-heading ix-wishlist-title"><div><h1 class="ix-title">候选清单</h1><button type="button" id="list-sync" class="inline-link">我的清单</button></div>
                <a class="btn btn-secondary" href="browse.html">${icon2('plus')}继续挑礼物</a>
            </div>
            <div class="ix-layout">${groupNav(lists2)}
                <div class="ix-stack">${pendingStatus(l)}
                    <section class="ix-panel ix-collection-items">
                        ${
                          l
                            ? `<div class="ix-heading ix-list-title"><h2 class="ix-section-title">${esc(listTitle(l))}</h2>
                            <div class="list-actions"><button class="btn-text" id="rename-list">${icon2('note')}重命名</button>
                            <button class="btn-text" id="remove-list">删除清单</button></div></div>`
                            : ''
                        }
                        ${
                          chosen
                            ? `<div class="ix-outcome" role="status">${icon2('tick')}<span>最终选定
                            <a href="${esc(url('detail', { id: chosen.id, from: currentUrl() }))}" data-chosen-link="${chosen.id}">${esc(chosen.name)}</a></span>
                            <button class="btn-text" id="cancel-choice">取消选定</button></div>`
                            : ''
                        }
                        ${
                          count
                            ? toolbar(l)
                            : compareBar(0) +
                              emptyState(
                                l ? '这份清单还没有礼物' : '还没有候选清单',
                                l ? '找到喜欢的礼物后，点「加入候选」保存在这里。' : '先为收礼人创建一份清单。',
                                l ? 'browse.html' : null,
                                '去挑礼物'
                              )
                        }
                    </section>
                </div>
            </div>`));
          let session2 = state();
          (($('#list-sync').textContent = session2.user
            ? '私有清单 · ' + session2.syncState
            : session2.online
              ? '登录后跨设备同步'
              : '本机清单'),
            applyView());
          let nav = $('.ix-side .ix-nav'),
            active = $('.ix-nav-item.active');
          if (active) {
            let target = active.getBoundingClientRect(),
              area = nav.getBoundingClientRect();
            nav.scrollWidth > nav.clientWidth &&
              (nav.scrollLeft += target.left - area.left - (area.width - target.width) / 2);
            let side = $('.ix-side');
            side.scrollHeight > side.clientHeight &&
              (side.scrollTop +=
                target.top - side.getBoundingClientRect().top - (side.clientHeight - target.height) / 2);
          }
        }
        function updateSelection() {
          let boxes = [...root.querySelectorAll('[data-select]')];
          if (!boxes.length) return;
          let visible = boxes.filter((x) => !x.closest('[data-gift-row]').hidden),
            n = boxes.filter((x) => x.checked).length,
            hidden = n - visible.filter((x) => x.checked).length;
          (($('#select-all').disabled = visible.every((x) => x.checked)),
            ($('#select-none').disabled = n === 0),
            ($('#compare').disabled = n < 2),
            ($('#compare-bar h2').textContent = '已勾选 ' + n + ' 件'),
            ($('#compare-bar p').textContent = hidden
              ? '含未显示的 ' + hidden + ' 件'
              : n >= 2
                ? '可并排查看差异'
                : n === 1
                  ? '再勾选 1 件即可对比'
                  : '勾选至少 2 件即可对比'));
        }
        function applyView() {
          let rows = $('#wishlist-rows');
          if (!rows) return;
          let words = normalize(query).split(/\s+/).filter(Boolean),
            items = [...rows.children];
          items.sort((a, b) => {
            let ap = a.dataset.price,
              bp = b.dataset.price,
              original = a.dataset.index - b.dataset.index;
            return order === 'price-asc' || order === 'price-desc'
              ? !ap || !bp
                ? ap === bp
                  ? original
                  : ap
                    ? -1
                    : 1
                : (order === 'price-asc' ? ap - bp : bp - ap) || original
              : (order === 'name' && a.dataset.name.localeCompare(b.dataset.name, 'zh-CN')) || original;
          });
          let visible = 0,
            from = currentUrl(),
            outcome = $('[data-chosen-link]');
          outcome && (outcome.href = url('detail', { id: outcome.dataset.chosenLink, from }));
          for (let [i, row] of items.entries()) {
            ((row.hidden = !words.every((w) => row.dataset.search.includes(w))),
              row.hidden || visible++,
              row !== rows.children[i] && rows.insertBefore(row, rows.children[i]));
            let gid = row.dataset.giftRow;
            (row.querySelectorAll('[data-detail-link]').forEach((a) => (a.href = url('detail', { id: gid, from }))),
              row
                .querySelectorAll('[data-feedback-link]')
                .forEach((a) => (a.href = url('feedback', { id: gid, from, mode: 'write' }))));
          }
          (($('#wishlist-visible').textContent = words.length
            ? '找到 ' + visible + ' / ' + items.length + ' 件'
            : '共 ' + items.length + ' 件'),
            ($('#wishlist-no-match').hidden = visible !== 0),
            updateSelection());
        }
        function updateView() {
          (sync(), applyView());
        }
        function selectMany(all2) {
          let visible = [...root.querySelectorAll('[data-gift-row]:not([hidden])')].map((x) => x.dataset.giftRow),
            l = setSelected(id, all2 ? [...getList(id).selectedIds, ...visible] : []);
          (root.querySelectorAll('[data-select]').forEach((x) => (x.checked = l.selectedIds.includes(x.dataset.select))),
            updateSelection());
        }
        function openList(nextId) {
          (id !== nextId && ((query = ''), (order = ''), (undo = null)),
            (id = nextId),
            sync(),
            render(),
            focusButton('list', id));
        }
        ((root.onclick = async (e) => {
          let b = e.target.closest('button');
          if (!(!b || b.disabled || busy)) {
            busy = !0;
            try {
              if (b.dataset.list) openList(b.dataset.list);
              else if (b.id === 'remove-list') {
                let snapshot = getList(id),
                  d = dialog(
                    '删除清单',
                    `<p>确定删除「${esc(listTitle(snapshot))}」吗？这份清单中的 ${snapshot.giftIds.length} 件候选和备注会一并删除，其他清单不受影响。</p>
                    <p class="error" role="alert"></p>
                    <div class="ix-actions"><button class="btn btn-secondary" type="button" data-close>取消</button>
                    <button class="btn btn-primary" type="button" id="confirm-list-delete">确认删除</button></div>`
                  );
                $('#confirm-list-delete', d).onclick = () => {
                  try {
                    (deleteList(snapshot), d.close(), openList(getLists()[0]?.id ?? null), showToast('清单已删除'));
                  } catch (error) {
                    $('.error', d).textContent = error.message;
                  }
                };
              } else if (b.id === 'new-list' || b.id === 'rename-list')
                editListDialog({
                  list: b.id === 'rename-list' ? getList(id) : null,
                  onSave: (l) => {
                    (openList(l.id), showToast(b.id === 'new-list' ? '已创建清单' : '已重命名'));
                  },
                });
              else if (b.dataset.note) {
                let gid = b.dataset.note;
                editNote(id, byId.get(gid), () => {
                  (render(),
                    root.querySelector('[data-gift-row="' + gid + '"]')?.hidden
                      ? $('#wishlist-query')?.focus()
                      : focusButton('note', gid));
                });
              } else if (b.dataset.choose || b.id === 'cancel-choice') {
                let gid = b.dataset.choose || getList(id).chosenId;
                (toggleChoice(id, byId.get(gid)),
                  render(),
                  b.id === 'cancel-choice'
                    ? $('#wishlist-query')?.focus({ preventScroll: !0 })
                    : focusButton('choose', gid));
              } else if (b.id === 'other-list')
                await openWishlistModal(pending, {
                  currentList: id,
                  onAdded: (nextId) => {
                    ((pending = null), (query = ''), (undo = null), openList(nextId));
                  },
                });
              else if (b.id === 'cancel-pending') ((pending = null), sync(), render());
              else if (b.dataset.remove) {
                let l = getList(id),
                  gid = b.dataset.remove;
                (removeGift(id, gid),
                  (undo = {
                    listId: id,
                    gid,
                    index: l.giftIds.indexOf(gid),
                    selected: l.selectedIds.includes(gid),
                    name: byId.get(gid)?.name ?? gid,
                    note: l.notes?.[gid],
                    chosen: l.chosenId === gid,
                  }),
                  render(),
                  $('#undo-remove').focus({ preventScroll: !0 }));
              } else if (b.id === 'undo-remove' && undo) {
                let r = await restoreGift(undo.listId, undo.gid, undo.index, undo.selected, undo);
                if (r.ok) {
                  let gid = undo.gid;
                  ((undo = null), render(), focusButton('remove', gid), showToast('已恢复收藏'));
                } else showToast(wishlistMessage(r.code));
              } else if (b.id === 'confirm-pending') {
                let r = await addToWishlist(id, pending);
                r.ok
                  ? ((pending = null), (undo = null), (query = ''), sync(), render(), showToast('已加入候选清单。'))
                  : showToast(wishlistMessage(r.code));
              } else
                b.id === 'clear-query'
                  ? (($('#wishlist-query').value = query = ''), updateView(), $('#wishlist-query').focus())
                  : b.id === 'select-all' || b.id === 'select-none'
                    ? selectMany(b.id === 'select-all')
                    : b.id === 'compare' &&
                      (canCompare(id)
                        ? (location.href = url('compare', context()))
                        : (render(), showToast('清单已更新，请勾选至少两件礼物。')));
            } catch (e2) {
              showToast(e2.message);
            } finally {
              busy = !1;
            }
          }
        }),
          (root.oninput = (e) => {
            e.target.id === 'wishlist-query' && ((query = e.target.value), updateView());
          }),
          (root.onchange = (e) => {
            if (e.target.id === 'wishlist-order') {
              ((order = e.target.value), updateView());
              return;
            }
            if (e.target.matches('[data-select]'))
              try {
                (setSelected(
                  id,
                  [...root.querySelectorAll('[data-select]:checked')].map((x) => x.dataset.select)
                ),
                  updateSelection());
              } catch (err) {
                ((e.target.checked = !e.target.checked), showToast(err.message));
              }
          }));
        function refreshList() {
          let search = $('#wishlist-query'),
            editing = search && document.activeElement === search;
          if (
            (getList(id) || ((id = getLists()[0]?.id ?? null), (query = ''), (order = ''), (undo = null), sync()),
            render(),
            editing)
          ) {
            let input = $('#wishlist-query');
            (input?.focus({ preventScroll: !0 }), input?.setSelectionRange(search.selectionStart, search.selectionEnd));
          }
        }
        (watchLists(refreshList),
          onPage(window, 'pageshow', (e) => {
            e.persisted && refreshList();
          }),
          sync(),
          render(),
          p.get('added') && showToast('已加入候选清单。'));
      }
      var normalize,
        orders,
        init_wishlist2 = __esm({
          'js/pages/wishlist.js'() {
            init_define_GIFT_DATA();
            init_online();
            init_page_events();
            init_discovery();
            init_common();
            init_wishlist();
            init_wishlist_modal();
            init_data();
            init_routes();
            init_interaction_ui();
            init_decision();
            ((normalize = (value) => value.normalize('NFKC').toLowerCase().trim()),
              (orders = [
                ['', '收藏顺序'],
                ['price-asc', '价格下限从低到高'],
                ['price-desc', '价格下限从高到低'],
                ['name', '按名称'],
              ]));
          },
        });

      // js/app.js
      init_define_GIFT_DATA();
      init_account();
      init_online();

      // js/transfer.js
      init_define_GIFT_DATA();
      init_page_events();
      init_common();
      init_interaction_ui();
      init_wishlist();
      init_data();
      init_routes();
      var format = 'lixiangji-list',
        version = 1;
      function encodeList(list, includeNotes = !1) {
        let { recipient, name, giftIds, selectedIds, chosenId = null } = list,
          data = { recipient, name, giftIds, selectedIds, chosenId };
        return (
          includeNotes &&
            (data.notes = Object.fromEntries(
              giftIds.filter((id) => list.notes?.[id]).map((id) => [id, list.notes[id]])
            )),
          JSON.stringify({ format, version, list: data }, null, 2)
        );
      }
      function decodeList(text) {
        let value;
        try {
          value = JSON.parse(text.replace(/^\uFEFF/, ''));
        } catch {
          throw new Error('无法读取 JSON，请选择从礼想集导出的清单文件。');
        }
        if (value?.format !== format || !value.list) throw new Error('请选择从礼想集导出的清单文件。');
        if (value.version !== version) throw new Error('暂不支持这个清单版本。');
        return value.list;
      }
      function download(list, includeNotes) {
        let blob = new Blob([encodeList(list, includeNotes)], { type: 'application/json;charset=utf-8' }),
          address = URL.createObjectURL(blob),
          link = document.createElement('a');
        ((link.href = address),
          (link.download = '礼想集-候选清单-' + /* @__PURE__ */ new Date().toISOString().slice(0, 10) + '.json'),
          document.body.append(link),
          link.click(),
          link.remove(),
          setTimeout(() => URL.revokeObjectURL(address), 3e4));
      }
      function summary(list) {
        return `<div class="ix-transfer-summary"><strong>${esc(listTitle(list))}</strong>
        <p class="ix-sub">共 ${list.giftIds.length} 件，勾选对比 ${list.selectedIds.length} 件${list.chosenId ? '，已选定 1 件' : ''}</p></div>`;
      }
      function openExport(listId) {
        let list = getList(listId);
        if (!list) throw new Error('当前清单不存在。');
        let count = Object.keys(list.notes ?? {}).length,
          panel2 = dialog(
            '导出候选清单',
            `<form class="ix-stack">${summary(list)}
        <p class="ix-sub">JSON 文件会包含收礼人、清单名称、候选礼物、对比勾选和最终选择。分享前请检查个人信息。</p>
        ${count ? `<label class="ix-checkbox"><input type="checkbox" id="include-notes">同时导出个人备注（${count} 条）</label>` : ''}
        <p class="ix-error" role="alert"></p>
        <div class="ix-actions"><button type="button" class="btn btn-secondary" data-close>取消</button>
            <button type="submit" id="confirm-export" class="btn btn-primary">下载 JSON</button></div>
    </form>`
          );
        $('form', panel2).onsubmit = (e) => {
          e.preventDefault();
          try {
            (download(list, $('#include-notes', panel2)?.checked),
              panel2.close(),
              showToast('已请求下载 JSON 文件，请查看浏览器下载记录。'));
          } catch {
            setError($('.ix-error', panel2), '导出失败，请检查浏览器是否允许下载。');
          }
        };
      }
      async function openImport(file) {
        let source = decodeList(await file.text()),
          preview = await previewList(source),
          names = new Map((await getGifts()).map((g) => [g.id, g.name])),
          panel2 = dialog(
            '预览导入清单',
            `<form class="ix-stack">${summary(preview)}
        <p class="ix-sub">${preview.name === source.name.trim() ? '将创建一份独立的新清单，保存在当前浏览器中。' : '清单已重名，新清单将使用上方的名称，原清单会保留。'}</p>
        ${
          preview.giftIds.length
            ? `<ul class="ix-transfer-preview" tabindex="0" aria-label="导入的礼物与备注">
            ${preview.giftIds
              .map(
                (id) => `<li><span>${esc(names.get(id))}</span>
                ${preview.chosenId === id ? '<strong>最终选定</strong>' : ''}
                ${preview.selectedIds.includes(id) ? '<small>勾选对比</small>' : ''}
                ${preview.notes[id] ? `<p class="ix-sub">${esc(preview.notes[id])}</p>` : ''}</li>`
              )
              .join('')}
        </ul>`
            : ''
        }
        <p class="ix-error" role="alert"></p>
        <div class="ix-actions"><button type="button" class="btn btn-secondary" data-close>取消</button>
            <button type="submit" class="btn btn-primary" id="confirm-import">确认导入</button></div>
    </form>`
          ),
          button = $('#confirm-import', panel2);
        $('form', panel2).onsubmit = async (e) => {
          if ((e.preventDefault(), !button.disabled)) {
            button.disabled = !0;
            try {
              let saved = await importList(source);
              (panel2.close(), (location.href = url('wishlist', { list: saved.id })));
            } catch (error) {
              (setError(
                $('.ix-error', panel2),
                error.name === 'QuotaExceededError' ? '浏览器存储空间不足，请清理后重试。' : error.message
              ),
                (button.disabled = !1));
            }
          }
        };
      }
      var transferIcon = (out) =>
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 15v5h16v-5M12 3v12${out ? 'M7 8l5-5 5 5' : 'M7 10l5 5 5-5'}"/></svg>`;
      function bindTransfer() {
        let root = $('#page-content');
        if (!root || root.dataset.transferBound) return;
        root.dataset.transferBound = '1';
        function mount2() {
          let box = $('#list-transfer', root);
          if (!box || box.childElementCount) return;
          box.innerHTML = `<button type="button" class="btn-text" id="import-list">${transferIcon(!1)}导入清单</button>
            <button type="button" class="btn-text" id="export-list" ${box.dataset.listId ? '' : 'disabled'}>${transferIcon(!0)}导出清单</button>
            <input type="file" id="list-file" accept=".json,application/json" hidden aria-label="选择 JSON 清单文件">`;
          let input = $('#list-file', box);
          (($('#export-list', box).onclick = () => {
            try {
              openExport(box.dataset.listId);
            } catch (err) {
              showToast(err.message);
            }
          }),
            ($('#import-list', box).onclick = () => input.click()),
            (input.onchange = async () => {
              let file = input.files[0];
              if (((input.value = ''), !!file))
                try {
                  await openImport(file);
                } catch (err) {
                  dialog(
                    '无法导入清单',
                    `<p class="ix-sub">${esc(err.message)}</p>
                    <div class="ix-actions"><button type="button" class="btn btn-primary" data-close>知道了</button></div>`
                  );
                }
            }));
        }
        mount2();
        let observer = new MutationObserver(mount2);
        (observer.observe(root, { childList: !0 }), onPageExit(() => observer.disconnect()));
      }

      // js/surprise.js
      init_define_GIFT_DATA();
      init_common();
      init_data();
      init_interaction_ui();
      init_routes();
      init_icons();
      function bindSurprise() {
        $('#surprise').addEventListener('click', async () => {
          try {
            let draw = function () {
                pool.length || pool.push(...gifts.filter((g2) => g2 !== previous));
                let [g] = pool.splice(Math.floor(Math.random() * pool.length), 1);
                previous = g;
                let current = safeReturn(location.pathname.split('/').pop() + location.search, 'index.html'),
                  from =
                    document.body.dataset.page === 'detail'
                      ? safeReturn(new URLSearchParams(location.search).get('from'))
                      : current,
                  link = url('detail', { id: g.id, from });
                (($('.lucky-gift', d).innerHTML =
                  `<a href="${esc(link)}"><div class="gift-image"><img class="${pictureClass(g)}" alt="" data-local-src="${esc(g.imagePath)}"></div>
                    <h3>${esc(g.name)}</h3></a><strong>${esc(priceRange(g))}</strong><p>${esc(g.reason || g.description)}</p>`),
                  ($('#lucky-open', d).href = link));
              },
              gifts = await getGifts(),
              d = dialog(
                '随机灵感',
                `<div class="lucky-gift" aria-live="polite"></div>
                <div class="ix-actions"><button type="button" class="btn btn-secondary" id="redraw">${icon('dice')}再抽一件</button>
                <a href="browse.html" class="btn btn-primary" id="lucky-open">查看详情 ${icon('next', 17)}</a></div>`
              ),
              pool = [],
              previous;
            (($('#redraw', d).onclick = draw), draw());
          } catch (error) {
            showToast(error.message);
          }
        });
      }

      // js/app.js
      init_common();
      init_wishlist_modal();

      // js/starter-data.js
      init_define_GIFT_DATA();
      init_storage();
      var posts = [
          {
            id: 'EDITOR-P1',
            authorId: 'EDITOR',
            author: '礼想集编辑',
            name: '陶艺DIY手作体验',
            reason:
              '周末一起做陶艺，适合想送朋友一次共同体验的人。可以一起挑选杯子或小碗的造型，完成后还能留下亲手制作的纪念品。提前确认烧制和取件时间。',
            price: '100–300元',
            imagePath: 'assets/images/G049.webp',
            imageData: '',
            recipient: ['朋友', '同学', '恋人/伴侣'],
            occasion: ['生日', '节日', '约会'],
            tags: ['陶艺', '手作', 'DIY', '线下体验'],
            attributes: [],
            editorial: !0,
            createdAt: '2026-12-13T12:00:00+08:00',
            likedBy: [],
          },
          {
            id: 'EDITOR-P2',
            authorId: 'EDITOR',
            author: '礼想集编辑',
            name: '定制照片书（纪念相册）',
            reason:
              '将旅行、毕业或日常合照整理成一本照片书，搭配简短寄语，适合生日或纪念日。制作前记得检查照片清晰度，并预留制作时间。',
            price: '10–250元',
            imagePath: 'assets/images/G050.webp',
            imageData: '',
            recipient: ['朋友', '同学', '恋人/伴侣'],
            occasion: ['毕业', '生日', '纪念日'],
            tags: ['照片定制', '相册', '文创'],
            attributes: ['纪念'],
            editorial: !0,
            createdAt: '2026-12-13T12:00:00+08:00',
            likedBy: [],
          },
          {
            id: 'EDITOR-P3',
            authorId: 'EDITOR',
            author: '礼想集编辑',
            name: '香薰蜡烛',
            reason:
              '香薰蜡烛适合喜欢布置房间的人，能为日常休息增添氛围，预算也比较容易控制。挑选前可以先了解对方喜欢的香型。',
            price: '30–50元',
            imagePath: 'assets/images/G037.webp',
            imageData: '',
            recipient: ['恋人/伴侣', '朋友', '同学', '同事'],
            occasion: ['生日', '节日'],
            tags: ['香氛', '居家生活'],
            attributes: [],
            editorial: !0,
            createdAt: '2026-12-13T12:00:00+08:00',
            likedBy: [],
          },
          {
            id: 'EDITOR-P4',
            authorId: 'EDITOR',
            author: '礼想集编辑',
            name: '不锈钢保温运动水杯',
            reason: '保温运动水杯适合健身、跑步和通勤，日常使用频率较高。挑选时注意容量、密封性和清洗是否方便。',
            price: '50–200元',
            imagePath: 'assets/images/G019.webp',
            imageData: '',
            recipient: ['朋友', '同学', '家人/亲戚'],
            occasion: ['生日', '开学', '节日'],
            tags: ['健身', '户外活动'],
            attributes: ['实用'],
            editorial: !0,
            createdAt: '2026-12-13T12:00:00+08:00',
            likedBy: [],
          },
        ],
        lists = [
          {
            id: 'START-L1',
            recipient: '朋友',
            name: '生日礼物',
            giftIds: ['G050', 'G049', 'G029'],
            selectedIds: ['G050', 'G049'],
          },
          {
            id: 'START-L2',
            recipient: '家人',
            name: '日常关怀',
            giftIds: ['G041', 'G034'],
            selectedIds: [],
          },
        ];
      function initStarterData(demo = !0) {
        if (read('starter-seeded-v1', !1)) return;
        let existingPosts = read('posts', []),
          existingLists = read('lists', []);
        (write('posts', [...existingPosts, ...posts.filter((p) => !existingPosts.some((x) => x.id === p.id))]),
          demo && !existingLists.length && write('lists', lists),
          write('starter-seeded-v1', !0));
      }

      // js/app.js
      init_recent();
      init_data();

      // js/search-assist.js
      init_define_GIFT_DATA();
      init_page_events();
      init_common();
      init_search_terms();
      init_discovery();
      init_storage();
      var key = () => scopedKey('lixiangji:search-history:v1');
      function recentSearches() {
        try {
          let items = JSON.parse(localStorage.getItem(key()) || '[]');
          return Array.isArray(items) ? items.filter((x) => typeof x == 'string').slice(0, 6) : [];
        } catch {
          return [];
        }
      }
      function recordSearch(q) {
        if (((q = String(q ?? '').trim()), !!q))
          try {
            localStorage.setItem(key(), JSON.stringify([q, ...recentSearches().filter((x) => x !== q)].slice(0, 6)));
          } catch {}
      }
      function bindSearchAssist(gifts, t) {
        let input = document.querySelector('.discover-search input[name=q]');
        if (!input) return;
        let host = input.closest('.discover-search'),
          form = input.form,
          wrap = document.createElement('div');
        ((wrap.className = 'search-assist-wrap'), host.after(wrap));
        let panel2 = document.createElement('div');
        ((panel2.className = 'search-assist'),
          (panel2.hidden = !0),
          wrap.append(panel2),
          (input.autocomplete = 'off'),
          input.setAttribute('aria-controls', 'search-assist-list'),
          input.setAttribute('aria-expanded', 'false'),
          (panel2.id = 'search-assist-list'));
        let close = () => {
          ((panel2.hidden = !0), input.setAttribute('aria-expanded', 'false'));
        };
        function render() {
          let q = input.value.trim(),
            recent = recentSearches(),
            filters = ['discovery-form', 'home-search'].includes(form.id) ? formQuery(form, t) : {};
          function buttons(items) {
            return items
              .map((x) => ({ ...x, count: filterGifts(gifts, { ...filters, q: x.value }, t).length }))
              .sort((a, b) => +!a.count - +!b.count)
              .map(
                (x) => `
                <button type="button" data-query="${esc(x.value)}">
                    <span>${esc(x.value)}</span>
                    <small style="white-space:nowrap">${x.type ? x.type + ' · ' : ''}${x.count} 件</small>
                </button>`
              )
              .join('');
          }
          if (q) {
            let suggestions = searchSuggestions(q, gifts, t);
            panel2.innerHTML = suggestions.length
              ? '<p>搜索建议</p>' + buttons(suggestions)
              : '<p>暂无联想词，可直接搜索。</p>';
          } else {
            let history2 = recent.length
              ? '<div class="search-assist-head"><p>最近搜索</p><button type="button" data-clear-history>清除</button></div>' +
                buttons(recent.map((value) => ({ value })))
              : '';
            panel2.innerHTML =
              history2 + '<p>快捷搜索</p>' + buttons(['生日', '摄影', '手作', '实用'].map((value) => ({ value })));
          }
          ((panel2.hidden = !1), input.setAttribute('aria-expanded', 'true'));
        }
        (input.addEventListener('focus', render),
          input.addEventListener('click', () => {
            panel2.hidden && render();
          }),
          input.addEventListener('input', render),
          input.addEventListener('keydown', (e) => {
            e.isComposing ||
              (e.key === 'Escape' && !panel2.hidden && (e.preventDefault(), close()),
              e.key === 'ArrowDown' &&
                (e.preventDefault(), panel2.hidden && render(), panel2.querySelector('[data-query]')?.focus()));
          }),
          panel2.addEventListener('keydown', (e) => {
            let buttons = [...panel2.querySelectorAll('[data-query]')],
              i = buttons.indexOf(document.activeElement);
            (e.key === 'Escape' && (input.focus(), close()),
              buttons.length &&
                ['ArrowDown', 'ArrowUp'].includes(e.key) &&
                (e.preventDefault(),
                i === 0 && e.key === 'ArrowUp'
                  ? input.focus()
                  : buttons[(i + (e.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length]?.focus()));
          }),
          panel2.addEventListener('click', (e) => {
            let button = e.target.closest('[data-query]');
            if (button)
              ((input.value = button.dataset.query), close(), host.querySelector('button[type="submit"]').click());
            else if (e.target.closest('[data-clear-history]')) {
              try {
                localStorage.removeItem(key());
              } catch {}
              (input.focus(), render());
            }
          }),
          form.addEventListener('submit', () => {
            (recordSearch(input.value), close());
          }));
        let checkOutside = (e) => {
          !host.contains(e.target) && !panel2.contains(e.target) && close();
        };
        (onPage(document, 'pointerdown', checkOutside),
          onPage(document, 'focusin', checkOutside),
          document.body.dataset.page === 'search' && recordSearch(input.value));
      }

      // js/navigation-state.js
      init_define_GIFT_DATA();
      var KEY = 'lixiangji:navigation:v1',
        browsePages = /* @__PURE__ */ new Set([
          'index.html',
          'browse.html',
          'search.html',
          'wishlist.html',
          'compare.html',
          'inspiration.html',
        ]),
        pathName = (u) => u.pathname.split('/').pop() || 'index.html',
        keyOf = (u) => u.pathname + u.search,
        returning = ['detail.html', 'feedback.html', 'compare.html'];
      function read2() {
        try {
          let v = JSON.parse(sessionStorage.getItem(KEY) || '{}');
          return v && typeof v == 'object' ? v : {};
        } catch {
          return {};
        }
      }
      function saveNavigationState() {
        let u = new URL(location.href);
        if (browsePages.has(pathName(u)))
          try {
            let state2 = read2();
            ((state2[keyOf(u)] = {
              y: window.scrollY,
              x: document.querySelector('.ix-table-scroll')?.scrollLeft ?? 0,
              at: Date.now(),
            }),
              sessionStorage.setItem(
                KEY,
                JSON.stringify(
                  Object.fromEntries(
                    Object.entries(state2)
                      .sort((a, b) => b[1].at - a[1].at)
                      .slice(0, 30)
                  )
                )
              ));
          } catch {}
      }
      function bindNavigationState() {
        (document.addEventListener(
          'click',
          (e) => {
            let a = e.target.closest('a[href]');
            if (!(!a || a.target === '_blank'))
              try {
                let u = new URL(a.href, location.href);
                u.origin === location.origin &&
                  returning.includes(u.searchParams.get('view') || pathName(u)) &&
                  saveNavigationState();
              } catch {}
          },
          !0
        ),
          window.addEventListener('pagehide', () => {
            saveNavigationState();
            try {
              sessionStorage.setItem(KEY + ':previous', pathName(new URL(location.href)));
            } catch {}
          }));
      }
      function restoreNavigationState(fromPage) {
        try {
          let u = new URL(location.href);
          if (!browsePages.has(pathName(u))) return;
          let origin = !fromPage && document.referrer && new URL(document.referrer);
          if (origin && origin.origin !== u.origin) return;
          let previous = fromPage || (origin ? pathName(origin) : sessionStorage.getItem(KEY + ':previous'));
          if (!returning.includes(previous)) return;
          let pos = read2()[keyOf(u)];
          if (!pos || !Number.isFinite(pos.y)) return;
          requestAnimationFrame(() => {
            if (location.href !== u.href) return;
            window.scrollTo({ top: pos.y, behavior: 'instant' });
            let table = document.querySelector('.ix-table-scroll');
            table && Number.isFinite(pos.x) && (table.scrollLeft = pos.x);
          });
        } catch {}
      }

      // js/app.js
      init_page_events();

      // import("./pages/**/*.js") in js/app.js
      var globImport_pages_js = __glob({
        './pages/browse.js': () => Promise.resolve().then(() => (init_browse(), browse_exports)),
        './pages/compare.js': () => Promise.resolve().then(() => (init_compare(), compare_exports)),
        './pages/detail.js': () => Promise.resolve().then(() => (init_detail(), detail_exports)),
        './pages/feedback.js': () => Promise.resolve().then(() => (init_feedback2(), feedback_exports)),
        './pages/home.js': () => Promise.resolve().then(() => (init_home(), home_exports)),
        './pages/inspiration.js': () => Promise.resolve().then(() => (init_inspiration(), inspiration_exports)),
        './pages/search.js': () => Promise.resolve().then(() => (init_search(), search_exports)),
        './pages/submit.js': () => Promise.resolve().then(() => (init_submit(), submit_exports)),
        './pages/wishlist.js': () => Promise.resolve().then(() => (init_wishlist2(), wishlist_exports)),
      });

      // js/app.js
      var ready = connect().then(() => {
        try {
          initStarterData(!1);
        } catch (error) {
          console.warn('暂时无法读取初始内容。', error);
        }
      });
      bindNavigationState();

      const pauseMark =
        '<svg class="ico" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>';
      const arrows = (name, unit) =>
        [-1, 1]
          .map(
            (d) =>
              '<button type="button" class="ring" data-' +
              name +
              '="' +
              d +
              '" aria-label="' +
              (d < 0 ? '上一' : '下一') +
              unit +
              '">' +
              icon('next', 20) +
              '</button>'
          )
          .join('');

      const bindLetters = createGiftHome({
        location,
        esc,
        icon,
        onPage,
        onPageExit,
        pictureClass,
        showToast,
        pauseMark,
        arrows,
      });
      const setupCollectionUI = createCollectionUI({ icon, onPage, onPageExit });
      async function openPage(previous) {
        (await ready, beginPage(), initShell(), bindSurprise(), bindWishlistButtons());
        let name = document.body.dataset.page;
        if (
          (await (await globImport_pages_js(`./pages/${name}.js`)).init(),
          name === 'wishlist' && bindTransfer(),
          ['home', 'browse', 'search'].includes(name))
        ) {
          let [gifts, taxonomy] = await Promise.all([getGifts(), getTaxonomy()]);
          bindSearchAssist(gifts, taxonomy);
        }
        (name === 'detail' &&
          document.querySelector('.discover-product') &&
          rememberGift(new URLSearchParams(location.search).get('id')),
          document.getElementById && bindAccount(),
          restoreNavigationState(previous));
        try {
          bindLetters(previous);
        } catch (e) {
          console.error('礼物转场', e);
        }
        setupCollectionUI();
      }
      function mount(previous) {
        return openPage(previous).catch((error) => {
          (console.error(error), showToast(error.message));
          let root = document.querySelector('#page-content');
          (!root.childElementCount || root.querySelector('.loading-shell')) &&
            (root.innerHTML =
              '<h1>此页未能打开</h1><p>请在浏览器中刷新页面，或返回首页重试。</p><a class="btn btn-primary" href="index.html">回到首页</a>');
        });
      }
      typeof __GIFT_PORTABLE__ == 'function' ? __GIFT_PORTABLE__(mount, saveNavigationState) : mount();
    })();
  }
);
