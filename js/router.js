// 用地址栏的 #/ 路径切换页面，支持双击本地文件与浏览器前进、后退。
function startGiftSite(views, images, run) {
  const owns = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const pageOf = (path) => path.split('?')[0];
  const valid = (path) => typeof path === 'string' && owns(views, pageOf(path)) && !path.includes('#');
  const hashPath = () => window.location.hash.slice(2);
  function initialPath() {
    const hash = hashPath();
    if (valid(hash)) return hash;
    // 兼容旧版单文件的 ?view=... 链接，但不改写预览器自带的参数。
    const query = new URLSearchParams(window.location.search);
    const name = query.get('view');
    if (!owns(views, name)) return 'index.html';
    query.delete('view');
    return name + (query.toString() ? '?' + query : '');
  }
  const stores = {};
  let temporary = false;
  for (const key of ['localStorage', 'sessionStorage']) {
    try {
      const store = window[key];
      store.getItem('lixiangji:v1:starter-seeded-v1');
      stores[key] = store;
    } catch {
      // sandbox 可禁止读取 Storage。内存数据在同一预览内跨页面保留。
      const map = new Map();
      stores[key] = {
        getItem: (k) => map.get(k) ?? null,
        setItem: (k, v) => map.set(k, String(v)),
        removeItem: (k) => map.delete(k),
      };
      if (key === 'localStorage') temporary = true;
    }
  }
  let current = initialPath(),
    mount,
    savePage;
  // 仅用于 URL 解析，about:srcdoc 与 blob: 地址都不能当相对路径的基址。
  const base = 'https://lixiangji.invalid/';
  const location = {
    get href() {
      return base + current;
    },
    set href(path) {
      navigate(path);
    },
    get pathname() {
      return '/' + pageOf(current);
    },
    get search() {
      return current.slice(pageOf(current).length);
    },
    get origin() {
      return base.slice(0, -1);
    },
    replace(path) {
      navigate(path, 'replaceState');
    },
    reload() {
      navigate(current, 'restore');
    },
  };
  function record(path, method) {
    if (!valid(path)) return;
    current = path;
    if (method === 'restore' || window.location.hash === '#/' + path) return;
    try {
      // 写历史记录只影响片段。即使宿主禁止写入也能继续选礼。
      window.history[method](null, '', '#/' + path);
    } catch {}
  }
  const history = {
    replaceState: (_s, _t, p) => record(p, 'replaceState'),
    pushState: (_s, _t, p) => record(p, 'pushState'),
  };
  function draw(previous) {
    const view = views[pageOf(current)];
    document.title = view.title;
    Object.assign(document.body.dataset, { nav: view.nav, page: view.page });
    const css = ['discovery', 'theme', 'common', 'interaction'];
    if (view.page === 'search') css.push('browse');
    css.push(view.page);
    for (const link of document.querySelectorAll('link[data-page-css]')) {
      link.media = css.includes(link.dataset.pageCss) ? 'all' : 'not all';
    }
    document.querySelectorAll('dialog,.toast').forEach((el) => el.remove());
    const main = document.querySelector('#main');
    main.innerHTML = '<div id="page-content"></div>';
    const notice = document.querySelector('#storage-notice');
    notice.hidden = !temporary || !['wishlist', 'compare', 'inspiration', 'submit', 'feedback'].includes(view.page);
    if (previous) {
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
    mount(previous);
  }
  function navigate(path, method = 'pushState') {
    if (!valid(path)) return;
    if (typeof window.finishChapter === 'function') window.finishChapter();
    const previous = pageOf(current);
    savePage();
    record(path, method);
    draw(previous);
  }
  // 让链接在复制和新标签打开时仍有意义。普通点击不依赖地址栏或文件请求。
  function resolveNode(el) {
    if (el.matches('a[href]')) {
      const link = el.getAttribute('href');
      if (valid(link)) el.setAttribute('href', '#/' + link);
    }
    if (el.matches('img[data-local-src]')) {
      const src = el.getAttribute('data-local-src');
      if (desktopSelections.has(src)) setCatalogPhoto(el, src);
      else if (owns(images, src)) el.src = images[src];
      else if (/^data:image\/(?:png|webp|jpeg);base64,/i.test(src)) el.src = src;
      el.removeAttribute('data-local-src');
    }
  }
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'attributes') resolveNode(record.target);
      for (const node of record.addedNodes)
        if (node.nodeType === 1) {
          resolveNode(node);
          node.querySelectorAll('a[href],img[data-local-src]').forEach(resolveNode);
        }
    }
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  // 这些表单只更新当前页面的数据，不向服务器提交。预览框可能完全停用
  // 原生表单导航，故保留原校验和 submit 处理器，用页面事件完成交互。
  function submitLocal(button) {
    const form = button.form;
    if (!form || button.disabled || (!form.noValidate && !form.reportValidity())) return;
    form.dispatchEvent(new SubmitEvent('submit', { bubbles: true, cancelable: true, submitter: button }));
  }
  document.addEventListener('keydown', (event) => {
    const input = event.target;
    if (
      event.key !== 'Enter' ||
      event.defaultPrevented ||
      event.isComposing ||
      !input.matches('input') ||
      !input.form ||
      !['text', 'number', 'search', 'email', 'url', 'tel'].includes(input.type)
    )
      return;
    const button = input.form.querySelector('button[type="submit"],button:not([type])');
    if (button) {
      event.preventDefault();
      submitLocal(button);
    }
  });
  document.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button?.form && button.type === 'submit' && !event.defaultPrevented) {
      event.preventDefault();
      submitLocal(button);
      return;
    }
    const link = event.target.closest('a[href]');
    if (
      !link ||
      link.hasAttribute('download') ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    )
      return;
    const href = link.getAttribute('href');
    const path = href.startsWith('#/') ? href.slice(2) : href;
    if (valid(path)) {
      event.preventDefault();
      if (link.closest('.finder-library') && !link.closest('form').reportValidity()) return;
      navigate(path);
    } else if (href.startsWith('#')) {
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      event.preventDefault();
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }
  });
  document.addEventListener('submit', (event) => {
    if (event.target.getAttribute('action') === 'search.html') {
      event.preventDefault();
      navigate('search.html?' + new URLSearchParams(new FormData(event.target)));
    }
  });
  function restore() {
    const path = initialPath();
    if (path !== current) navigate(path, 'restore');
  }
  window.addEventListener('popstate', restore);
  window.addEventListener('hashchange', restore);
  run(location, history, stores.localStorage, stores.sessionStorage, temporary, (open, save) => {
    mount = open;
    savePage = save;
    draw();
  });
}
