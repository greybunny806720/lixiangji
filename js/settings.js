// 桌面与移动版资源、共享展示状态、页面名称及图片索引。
const __GIFT_FILM__ = './assets/gift-film.mp4';
const campaignMedia = {
  original: __GIFT_FILM__,
  spot: './assets/desktop/choose.mp4',
  preview: './assets/desktop/wall.mp4',
  poster: './assets/desktop/wall.webp',
  studio: './assets/gift-studio.webp',
  ribbon: './assets/desktop/ribbon.webp',
};

const largeScreen = matchMedia('(min-width: 801px)');
const handHeld =
  navigator.userAgentData?.mobile ||
  /Android|iPhone|iPod|iPad|Mobile/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const desktopEdition = () => largeScreen.matches && !handHeld;
const desktopSelections = new Set([
  'assets/images/G003.webp',
  'assets/images/G009.webp',
  'assets/images/G036.webp',
  'assets/images/G038.webp',
  'assets/images/G048.webp',
  'assets/images/G049.webp',
  'assets/images/G050.webp',
  'assets/images/G051.webp',
  'assets/images/G052.webp',
  'assets/images/G053.webp',
  'assets/images/G054.webp',
  'assets/images/G055.webp',
  'assets/images/G056.webp',
  'assets/images/G057.webp',
]);
function setCatalogPhoto(img, src) {
  if (!img.dataset.catalog) {
    img.dataset.catalog = src;
    if (img.classList.contains('framed-photo')) img.dataset.hadFrame = 'yes';
  }
  const large = desktopEdition();
  if (img.dataset.hadFrame) {
    img.classList.toggle('framed-photo', !large);
    img.classList.toggle('full-photo', large);
  }
  img.src = './' + (large ? src.replace('assets/images/', 'assets/desktop/') : src);
}
function updateEdition() {
  document.documentElement.classList.toggle('photo-edition', desktopEdition());
  document.querySelectorAll('img[data-catalog]').forEach((img) => setCatalogPhoto(img, img.dataset.catalog));
}
updateEdition();
largeScreen.addEventListener('change', updateEdition);

let galleryFloating = false,
  chosenGiftBox = 0;
const giftViews = {
  'index.html': { page: 'home', nav: 'home', title: '礼想集 · 挑一份刚好的礼物' },
  'browse.html': { page: 'browse', nav: 'browse', title: '挑礼物 | 礼想集' },
  'detail.html': { page: 'detail', nav: 'browse', title: '礼物详情 | 礼想集' },
  'search.html': { page: 'search', nav: 'browse', title: '搜索结果 | 礼想集' },
  'feedback.html': { page: 'feedback', nav: 'browse', title: '收礼反馈 | 礼想集' },
  'inspiration.html': { page: 'inspiration', nav: 'inspiration', title: '投稿灵感 | 礼想集' },
  'submit.html': { page: 'submit', nav: 'inspiration', title: '投稿表单 | 礼想集' },
  'wishlist.html': { page: 'wishlist', nav: 'wishlist', title: '候选清单 | 礼想集' },
  'compare.html': { page: 'compare', nav: 'wishlist', title: '候选对比 | 礼想集' },
};
const giftImages = {
  'assets/logo.png': './assets/logo.png',
  'assets/gift-studio.webp': './assets/gift-studio.webp',
  'assets/images/G001.webp': './assets/images/G001.webp',
  'assets/images/G002.webp': './assets/images/G002.webp',
  'assets/images/G003.webp': './assets/images/G003.webp',
  'assets/images/G004.webp': './assets/images/G004.webp',
  'assets/images/G005.webp': './assets/images/G005.webp',
  'assets/images/G006.webp': './assets/images/G006.webp',
  'assets/images/G007.webp': './assets/images/G007.webp',
  'assets/images/G008.webp': './assets/images/G008.webp',
  'assets/images/G009.webp': './assets/images/G009.webp',
  'assets/images/G010.webp': './assets/images/G010.webp',
  'assets/images/G011.webp': './assets/images/G011.webp',
  'assets/images/G012.webp': './assets/images/G012.webp',
  'assets/images/G013.webp': './assets/images/G013.webp',
  'assets/images/G014.webp': './assets/images/G014.webp',
  'assets/images/G015.webp': './assets/images/G015.webp',
  'assets/images/G016.webp': './assets/images/G016.webp',
  'assets/images/G017.webp': './assets/images/G017.webp',
  'assets/images/G018.webp': './assets/images/G018.webp',
  'assets/images/G019.webp': './assets/images/G019.webp',
  'assets/images/G020.webp': './assets/images/G020.webp',
  'assets/images/G021.webp': './assets/images/G021.webp',
  'assets/images/G022.webp': './assets/images/G022.webp',
  'assets/images/G023.webp': './assets/images/G023.webp',
  'assets/images/G024.webp': './assets/images/G024.webp',
  'assets/images/G025.webp': './assets/images/G025.webp',
  'assets/images/G026.webp': './assets/images/G026.webp',
  'assets/images/G027.webp': './assets/images/G027.webp',
  'assets/images/G028.webp': './assets/images/G028.webp',
  'assets/images/G029.webp': './assets/images/G029.webp',
  'assets/images/G030.webp': './assets/images/G030.webp',
  'assets/images/G031.webp': './assets/images/G031.webp',
  'assets/images/G032.webp': './assets/images/G032.webp',
  'assets/images/G033.webp': './assets/images/G033.webp',
  'assets/images/G034.webp': './assets/images/G034.webp',
  'assets/images/G035.webp': './assets/images/G035.webp',
  'assets/images/G036.webp': './assets/images/G036.webp',
  'assets/images/G037.webp': './assets/images/G037.webp',
  'assets/images/G038.webp': './assets/images/G038.webp',
  'assets/images/G039.webp': './assets/images/G039.webp',
  'assets/images/G040.webp': './assets/images/G040.webp',
  'assets/images/G041.webp': './assets/images/G041.webp',
  'assets/images/G042.webp': './assets/images/G042.webp',
  'assets/images/G043.webp': './assets/images/G043.webp',
  'assets/images/G044.webp': './assets/images/G044.webp',
  'assets/images/G045.webp': './assets/images/G045.webp',
  'assets/images/G046.webp': './assets/images/G046.webp',
  'assets/images/G047.webp': './assets/images/G047.webp',
  'assets/images/G048.webp': './assets/images/G048.webp',
  'assets/images/G049.webp': './assets/images/G049.webp',
  'assets/images/G050.webp': './assets/images/G050.webp',
  'assets/images/G051.webp': './assets/images/G051.webp',
  'assets/images/G052.webp': './assets/images/G052.webp',
  'assets/images/G053.webp': './assets/images/G053.webp',
  'assets/images/G054.webp': './assets/images/G054.webp',
  'assets/images/G055.webp': './assets/images/G055.webp',
  'assets/images/G056.webp': './assets/images/G056.webp',
  'assets/images/G057.webp': './assets/images/G057.webp',
  'assets/images/G058.webp': './assets/images/G058.webp',
  'assets/images/G059.webp': './assets/images/G059.webp',
};
