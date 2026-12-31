// 桌面导航和两种搜索模式共用的界面与条件同步逻辑。
function createCollectionUI({ icon, onPage, onPageExit }) {
  // The same deep links, count and selected filters travel between both ways to shop.
  function setupCollectionUI() {
    const page = document.body.dataset.page,
      home = page === 'home',
      header = document.getElementById('site-header');
    const find = (s, n = document) => n.querySelector(s);
    const nav = find('.nav', header),
      catalog = find('a[href*="browse.html"]', nav);
    const form = find('#discovery-form');
    if (!nav || !catalog) return;
    const random = find('#surprise', header);
    if (random && !random.hasAttribute('aria-label'))
      random.setAttribute('aria-label', random.textContent.trim() || '随机灵感');

    if (!home) {
      const links = [
        ['gifts', '精选礼物'],
        ['match', '帮我挑'],
        ['story', '礼物短片'],
        ['box', '灵感礼盒'],
      ];
      for (const [key, name] of links) {
        const a = document.createElement('a');
        a.className = 'catalog-only nav-scene';
        a.textContent = name;
        a.href = '#/index.html?section=' + key;
        if (key === 'story' || key === 'box') nav.insertBefore(a, find('a[href*="inspiration.html"]', nav));
        else nav.insertBefore(a, catalog);
      }
    }
    const magnifier = document.createElement('a');
    magnifier.className = 'nav-search catalog-only deep-search';
    magnifier.setAttribute('aria-label', '搜索礼物');
    magnifier.href = '#/search.html';
    magnifier.innerHTML = icon('search', 20);
    find('.head-tools', header).prepend(magnifier);

    const marker =
      '<svg class="ink-mark" viewBox="0 0 152 18" aria-hidden="true" preserveAspectRatio="none"><path d="M3 14 Q69 -2 149 6 Q97 4 28 16" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" fill="none"/></svg>';
    const naming = {
      wishlist: 'MY COLLECTION',
      inspiration: 'GIFT STORIES',
      submit: 'SHARE A STORY',
      feedback: 'GIFT NOTES',
      compare: 'SIDE BY SIDE',
    };
    if (form) {
      const row = find('.finder-head', form),
        searchBox = find('.finder-search', form);
      const choice = document.createElement('div');
      choice.className = 'catalog-only selection-brand';
      const title = page === 'browse' ? 'h1' : 'div';
      choice.innerHTML =
        '<div class="selection-heading"><p class="folio-kicker">GIFT FINDER</p><' +
        title +
        ' class="selection-title">挑<span>礼物' +
        marker +
        '</span></' +
        title +
        '></div>' +
        '<nav class="selection-path" aria-label="选礼方式"><a data-way="browse" href="#/browse.html" aria-label="按分类逛，探索式搜索">' +
        '<svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true" stroke="currentColor" stroke-width="1.6" fill="none"><rect x="2" y="2" width="6" height="6" rx="1.7"/><rect x="12" y="2" width="6" height="6" rx="1.7"/><rect x="2" y="12" width="6" height="6" rx="1.7"/><rect x="12" y="12" width="6" height="6" rx="1.7"/></svg>按分类逛</a><a data-way="search" href="#/search.html" aria-label="直接搜索，目的式搜索">' +
        icon('search', 18) +
        '直接搜索</a></nav>';
      row.insertBefore(choice, searchBox);
      find('[data-way="' + page + '"]', choice).setAttribute('aria-current', 'page');
      const query = find('input[name=q]', form);
      const previousPlaceholder = query.placeholder;
      const searchButton = find('.discover-search button', row),
        originalButton = searchButton.innerHTML;
      const inputNames = {
        recipient: '送给谁',
        occasion: '什么场合',
        budget: '预算（元）',
        tags: '兴趣爱好',
        category: '礼物分类',
      };
      const labels = [];
      for (const [key, title] of Object.entries(inputNames)) {
        const item = find('[data-key="' + key + '"]', form);
        const label = item && find('summary,strong', item);
        if (!label) continue;
        const source = [...label.childNodes].find((n) => n.nodeType === 3 && n.data.trim());
        if (!source) continue;
        if (label.matches('summary'))
          label.insertAdjacentHTML(
            'afterbegin',
            '<i class="catalog-only group-ico">' +
              (key === 'category' ? find('[data-way="browse"] svg', choice).outerHTML : icon(key, 18)) +
              '</i>'
          );
        labels.push([source, source.data, title]);
      }
      if (page === 'browse') {
        const group = find('.finder-library-heading');
        const title = find('h2', group);
        title.insertAdjacentHTML('beforebegin', '<span class="catalog-only folio-kicker">GIFT COLLECTION</span>');
        const shortcut = document.createElement('a');
        shortcut.className = 'catalog-only skip-categories';
        shortcut.href = '#library';
        shortcut.innerHTML = '浏览分类 ' + icon('down', 15);
        find('.finder-footer', form).prepend(shortcut);
      }
      const sync = () => {
        if (!desktopEdition()) return;
        const p = new URLSearchParams(new FormData(form));
        for (const k of [...p.keys()]) if (p.getAll(k).every((x) => !x)) p.delete(k);
        const suffix = p.size ? '?' + p.toString() : '';
        for (const a of choice.querySelectorAll('[data-way]')) a.href = '#/' + a.dataset.way + '.html' + suffix;
        magnifier.href = '#/search.html' + suffix;
        catalog.href = '#/browse.html' + suffix;
      };
      const setMode = () => {
        const desktop = desktopEdition();
        query.placeholder = desktop ? '搜礼物、兴趣或场合' : previousPlaceholder;
        searchButton.innerHTML = desktop ? icon('search', 20) : originalButton;
        for (const [node, original, title] of labels) node.data = desktop ? title : original;
        if (desktop) sync();
        else catalog.href = '#/browse.html';
      };
      setMode();
      onPage(largeScreen, 'change', setMode);
      form.addEventListener('change', sync);
      form.addEventListener('input', sync);
      form.addEventListener('click', (e) => {
        if (e.target.closest('#clear-category')) sync();
      });
      choice.addEventListener('click', (e) => {
        const a = e.target.closest('[data-way]');
        if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        sync();
        if (a.dataset.way === page || !form.reportValidity()) {
          e.preventDefault();
          e.stopPropagation();
          if (a.dataset.way === page && form.checkValidity()) {
            if (page === 'browse')
              find('#library').scrollIntoView({
                block: 'start',
                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
              });
            else query.focus();
          }
        }
      });
    }
    if (!home && naming[page]) {
      const pageRoot = find('#page-content');
      const decorateTitle = () => {
        if (!desktopEdition() || !pageRoot.isConnected) return;
        const heading = find('h1:not(.discover-visually-hidden)', pageRoot);
        if (!heading || heading.classList.contains('collection-h1')) return;
        if (heading.parentElement.matches('.ix-heading')) {
          const group = document.createElement('div');
          heading.before(group);
          group.append(heading);
        }
        heading.insertAdjacentHTML(
          'beforebegin',
          '<p class="catalog-only folio-kicker section-label">' + naming[page] + '</p>'
        );
        heading.classList.add('collection-h1');
      };
      decorateTitle();
      // Changing a list or saving a review replaces the page contents in place.
      const headings = new MutationObserver(decorateTitle);
      headings.observe(pageRoot, { childList: true, subtree: true });
      onPage(largeScreen, 'change', decorateTitle);
      onPageExit(() => headings.disconnect());
    }
    const originalName = catalog.textContent,
      anchor = catalog.nextSibling;
    const updateNav = () => {
      const desk = desktopEdition();
      if (desk) {
        catalog.textContent = '选礼库';
        catalog.classList.add('library-nav');
        if (home) nav.insertBefore(catalog, find('[data-jump="3"]', nav));
      } else {
        catalog.textContent = originalName;
        catalog.classList.remove('library-nav');
        if (home && anchor?.parentNode === nav) nav.insertBefore(catalog, anchor);
      }
    };
    updateNav();
    onPage(largeScreen, 'change', updateNav);
    const updateHomeLinks = () => {
      if (!home || !desktopEdition()) return;
      const pick = find('#quick-go'),
        target = find('.pick-actions a[href*="browse.html"]');
      if (!pick) return;
      const current = pick.getAttribute('href').replace(/^#\//, '');
      const browse = current.replace(/^search\.html/, 'browse.html');
      if (target) target.setAttribute('href', '#/' + browse);
      catalog.setAttribute('href', '#/' + browse);
      magnifier.setAttribute('href', '#/' + current);
    };
    if (home) {
      const pick = find('#quick-go');
      const obs = new MutationObserver(updateHomeLinks);
      if (pick) obs.observe(pick, { attributes: true, attributeFilter: ['href'] });
      updateHomeLinks();
      onPageExit(() => obs.disconnect());
      onPage(largeScreen, 'change', updateHomeLinks);
    }
    magnifier.addEventListener('click', (e) => {
      if (!desktopEdition() || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      if (form) {
        e.preventDefault();
        e.stopPropagation();
        const input = find('input[name=q]', form);
        scrollTo({ top: 0, behavior: 'instant' });
        input.focus({ preventScroll: true });
        input.select();
      } else focusCatalogInput = true;
    });
    if (form && focusCatalogInput) {
      focusCatalogInput = false;
      requestAnimationFrame(() => {
        if (form.isConnected && desktopEdition()) find('input[name=q]', form)?.focus({ preventScroll: true });
      });
    }
  }
  let focusCatalogInput = false;

  return setupCollectionUI;
}
