/**
 * 右键菜单样式：只列选择器与规则，注入由挂载侧统一负责。
 *
 * 不含交互逻辑。菜单是覆盖在网页与桌面内容之上的浮层，需要固定对比度，所以自带一套
 * 浅色调色盘、不读宿主 `--dsw-*` 变量：跟随主题会在深色背景上糊成一片，桌面渲染进程
 * 也不注入那组 token，两端看起来会不一样。
 * 必须始终成立：菜单配色只出现在本文件，调用方不得另行覆盖。
 * @module dsh-pet-dshwe/src/shared/menu/css
 */

const MENU_LIGHT_VARS =
  '--pm-fg:#1d1d1f;--pm-muted:rgba(60,60,67,.62);' +
  '--pm-bg:linear-gradient(155deg,rgba(255,255,255,.78),rgba(242,247,255,.66));' +
  '--pm-border:rgba(255,255,255,.72);' +
  '--pm-shadow:0 14px 36px rgba(15,23,42,.18),0 2px 8px rgba(15,23,42,.08),0 0 0 .5px rgba(15,23,42,.1),inset 0 1px 0 rgba(255,255,255,.92),inset 0 -1px 0 rgba(255,255,255,.32);' +
  '--pm-hover-bg:rgba(10,132,255,.15);--pm-hover-fg:#0a58ca;--pm-hover-muted:rgba(10,88,202,.76);' +
  '--pm-hover-shadow:inset 0 0 0 .5px rgba(10,132,255,.26),inset 0 1px 0 rgba(255,255,255,.55);' +
  '--pm-thumb-bg:rgba(0,0,0,.06);--pm-thumb-ring:rgba(0,0,0,.08);' +
  '--pm-scroll:rgba(0,0,0,.22);--pm-scroll-hover:rgba(10,132,255,.45)';

const MENU_DARK_VARS =
  '--pm-fg:rgba(245,247,252,.95);--pm-muted:rgba(235,235,245,.56);' +
  '--pm-bg:linear-gradient(155deg,rgba(36,42,58,.76),rgba(18,22,34,.68));' +
  '--pm-border:rgba(255,255,255,.22);' +
  '--pm-shadow:0 16px 42px rgba(0,0,0,.52),0 2px 10px rgba(0,0,0,.3),0 0 0 .5px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.24),inset 0 -1px 0 rgba(255,255,255,.07);' +
  '--pm-hover-bg:rgba(255,255,255,.15);--pm-hover-fg:#fff;--pm-hover-muted:rgba(255,255,255,.8);' +
  '--pm-hover-shadow:inset 0 0 0 .5px rgba(255,255,255,.24),inset 0 1px 0 rgba(255,255,255,.22);' +
  '--pm-thumb-bg:rgba(255,255,255,.08);--pm-thumb-ring:rgba(255,255,255,.14);' +
  '--pm-scroll:rgba(255,255,255,.24);--pm-scroll-hover:rgba(100,175,255,.55)';

/** 菜单样式 —— 两端注入同一份。每级面板是独立的绝对定位盒子，位置由 JS 内联写入，互不嵌套。 */
export const MENU_CSS = [
  // 自适应浅色/深色液态玻璃：支持网页宿主 body[data-ds-dark-theme] 与桌面/系统 prefers-color-scheme。
  '.dsh-pet-menu{position:fixed;left:0;top:0;z-index:2147483000;' + MENU_LIGHT_VARS + ';',
  'color:var(--pm-fg);font-size:13px;line-height:1.5;',
  "font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','PingFang SC','Microsoft YaHei UI','Segoe UI',sans-serif;",
  'user-select:none;pointer-events:auto}',
  'body[data-ds-dark-theme] .dsh-pet-menu{' + MENU_DARK_VARS + '}',
  '@media (prefers-color-scheme:dark){html:not([data-ds-theme-source="light"]) .dsh-pet-menu{' + MENU_DARK_VARS + '}}',
  '.dsh-pet-menu,.dsh-pet-menu *{box-sizing:border-box}',
  '.dsh-pet-menu-column{position:absolute;min-width:158px;max-width:300px;padding:6px;color:var(--pm-fg);',
  'background:var(--pm-bg);border:1px solid var(--pm-border);border-radius:14px;',
  'box-shadow:var(--pm-shadow);backdrop-filter:blur(24px) saturate(185%);-webkit-backdrop-filter:blur(24px) saturate(185%);',
  'max-height:min(62vh,460px);overflow-y:auto;',
  // 自定义滚动条：Chromium 系走 ::-webkit-scrollbar，Firefox 走 scrollbar-width/scrollbar-color；
  // thumb 用 border + background-clip 内缩留白，与液态玻璃底协调。
  'scrollbar-width:thin;scrollbar-color:var(--pm-scroll) transparent}',
  '.dsh-pet-menu-column::-webkit-scrollbar{width:8px;height:8px}',
  '.dsh-pet-menu-column::-webkit-scrollbar-track{background:transparent}',
  '.dsh-pet-menu-column::-webkit-scrollbar-thumb{background:var(--pm-scroll);border-radius:4px;',
  'border:2px solid transparent;background-clip:content-box}',
  '.dsh-pet-menu-column::-webkit-scrollbar-thumb:hover{background:var(--pm-scroll-hover);',
  'border:2px solid transparent;background-clip:content-box}',
  '.dsh-pet-menu-column::-webkit-scrollbar-corner{background:transparent}',
  '.dsh-pet-menu-item{position:relative;display:flex;align-items:center;justify-content:space-between;',
  'gap:14px;padding:6px 11px;border-radius:9px;white-space:nowrap;cursor:default;',
  'transition:background .14s ease,color .14s ease,box-shadow .14s ease}',
  '.dsh-pet-menu-item:hover{background:var(--pm-hover-bg);color:var(--pm-hover-fg);box-shadow:var(--pm-hover-shadow)}',
  '.dsh-pet-menu-item:hover .dsh-pet-menu-hint,.dsh-pet-menu-item:hover .dsh-pet-menu-arrow{color:var(--pm-hover-muted)}',
  // 文字占满剩余宽度：菜单项是 space-between 的 flex 行，label 吃掉弹性空间后，箭头与 hint 才会贴右。
  // 按类名选而不是 `>span:first-child`——带缩略图的项里第一个子节点是 img。
  '.dsh-pet-menu-label{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis}',
  // 配图缩略图：裁成方形小图，不参与拉伸；行高由它撑到 28+padding。
  '.dsh-pet-menu-thumb{width:28px;height:28px;border-radius:6px;object-fit:cover;flex:none;',
  'background:var(--pm-thumb-bg);box-shadow:0 0 0 .5px var(--pm-thumb-ring)}',
  // 带图的项：图与文字之间收窄（默认 14px 是给「文字 ↔ 箭头」的间距）
  '.dsh-pet-menu-item-pic{gap:8px}',
  // 右侧快捷键提示（菜单项 hint）：与 label 同一 flex 行，space-between 自动贴右
  '.dsh-pet-menu-hint{color:var(--pm-muted);font-size:12px;flex:none;white-space:nowrap;transition:color .14s ease}',
  '.dsh-pet-menu-arrow{color:var(--pm-muted);font-size:12px;flex:none;transition:color .14s ease}',
].join('');
