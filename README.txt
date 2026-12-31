礼想集 · 网站前端源码

打开首页
1. 将 ZIP 完整解压到一个文件夹，保留各目录的相对位置。
2. 双击 index.html，用新版 Chrome、Edge 或 Safari 打开。直接在压缩包中双击可能只会解出首页文件。
3. 日常浏览无需安装 Node.js、启动服务器或联网。转发时请发送整个 ZIP。

体验流程
首页的品牌动画可以跳过，也可在页尾重播。滚动鼠标或点击导航切换章节。
选礼库可按分类浏览，也能直接搜索。点击礼物进入详情，点击返回可继续浏览。
桌面端进入「礼物短片」后会自动静音播放完整的 10 秒视频。点击扬声器可开启声音。
系统启用减少动态效果时，开场等动效会暂停，可点击页面上的按钮手动播放。

主要文件
index.html               首页入口和资源加载顺序
css/site.css             首页的基础样式与响应式布局
css/photos.css           首页影像礼物的照片与轮播样式
css/opening.css          品牌开场与跳过按钮
css/stage.css            精选礼物陈列
css/finder.css           帮我挑与信封抽签
css/player.css           短片与播放控件
css/surprise.css         灵感礼盒
css/collection.css       桌面导航、筛选、搜索和内页
css/inner.css            候选清单、投稿、礼物对比及收礼反馈
css/ 其余样式文件         各页面基础样式
data/gifts.js            59 条礼物、分类、价格和图片映射
js/settings.js           版本判断、页面配置和资源路径
js/router.js             本地页面跳转及前进、后退
js/app.js                页面模板、选礼逻辑、候选清单和本地存储
js/home.js               首页轮播、滚轮转场、互动和短片播放逻辑
js/collection.js         两种选礼方式的切换、导航和条件同步
js/brand.js              可编辑的内嵌 SVG 品牌动画
assets/desktop/          桌面端图片及视频。choose.mp4 是完整短片，wall.mp4 用作首页轮播背景
assets/images/           礼物图片，文件名对应礼物编号
assets/logo.png          品牌图形
assets/gift-film.mp4     移动版原有短片

继续编辑
全部网页文件使用 UTF-8 编码。可用代码编辑器打开文件夹，保存修改后刷新浏览器即可。
内页共用 index.html。地址栏的 #/ 后面是当前页面。例如 index.html#/browse.html、index.html#/search.html 和 index.html#/detail.html?id=G003。
视频已导出为 MP4。替换时建议沿用文件名和画面比例，调整片长时请同步修改 js/home.js 中的播放时长和片尾过渡时间。

使用范围
这是本地前端版本。候选清单、投稿和反馈使用浏览器本地存储，浏览器禁用存储时可能只保留在当前会话中。
未接入线上账号、跨设备同步或远程投稿服务。商品来源等外部链接需要联网，实际价格和供应情况以商家信息为准。
