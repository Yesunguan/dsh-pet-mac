/**
 * 对话弹窗的样式与尺寸参数：两端注入同一份 CSS。
 * 只放静态字符串与常量，不建 DOM、不读运行时状态。
 * @module dsh-pet-dshwe/src/shared/chat/styles
 */

/** 弹窗样式。
 *  一条自适应输入框（无标题）+ 一行图标按钮（上传 / 截屏）+ 可选的图片预览；
 *  初始 160px，随输入增宽、封顶 340px 后折行增高；回车发送，Esc 或点外关闭。
 *  宽度由 JS 按文本测量覆盖根元素宽度。 */
const CHAT_LIGHT_VARS =
  '--pc-fg:#1d1d1f;--pc-muted:rgba(60,60,67,.56);--pc-placeholder:rgba(60,60,67,.44);' +
  '--pc-bg:linear-gradient(155deg,rgba(255,255,255,.8),rgba(242,247,255,.68));' +
  '--pc-border:rgba(255,255,255,.72);' +
  '--pc-shadow:0 14px 36px rgba(15,23,42,.18),0 2px 8px rgba(15,23,42,.08),0 0 0 .5px rgba(15,23,42,.1),inset 0 1px 0 rgba(255,255,255,.92),inset 0 -1px 0 rgba(255,255,255,.32);' +
  '--pc-btn-fg:rgba(43,43,43,.65);--pc-btn-hover-bg:rgba(0,0,0,.07);--pc-btn-hover-fg:#1d1d1f;' +
  '--pc-thumb-border:rgba(0,0,0,.1);--pc-thumb-bg:rgba(0,0,0,.06);--pc-err:#d94f3d';

const CHAT_DARK_VARS =
  '--pc-fg:rgba(245,247,252,.95);--pc-muted:rgba(235,235,245,.58);--pc-placeholder:rgba(235,235,245,.42);' +
  '--pc-bg:linear-gradient(155deg,rgba(36,42,58,.78),rgba(18,22,34,.7));' +
  '--pc-border:rgba(255,255,255,.22);' +
  '--pc-shadow:0 16px 42px rgba(0,0,0,.52),0 2px 10px rgba(0,0,0,.3),0 0 0 .5px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.24),inset 0 -1px 0 rgba(255,255,255,.07);' +
  '--pc-btn-fg:rgba(235,235,245,.72);--pc-btn-hover-bg:rgba(255,255,255,.14);--pc-btn-hover-fg:#fff;' +
  '--pc-thumb-border:rgba(255,255,255,.18);--pc-thumb-bg:rgba(255,255,255,.08);--pc-err:#ff6b60';

export const CHAT_CSS = [
  '.dsh-pet-chat{position:fixed;z-index:2147483001;width:160px;max-width:80vw;' + CHAT_LIGHT_VARS + ';',
  'background:var(--pc-bg);border:1px solid var(--pc-border);border-radius:14px;',
  'box-shadow:var(--pc-shadow);backdrop-filter:blur(24px) saturate(185%);-webkit-backdrop-filter:blur(24px) saturate(185%);',
  'color:var(--pc-fg);font-size:14px;line-height:1.5;',
  // 字体与桌宠气泡同款（上首软糖体，两端均已注入 @font-face），风格一致不显正式。
  // 字体族走全局配置变量 --dsh-pet-font-family：弹窗挂在 body 下、继承不到宠物根容器，由两端注入在 documentElement。
  // 字号保持固定 14px：配置里的 font.size 只作用于气泡与悬浮提示。
  "font-family:var(--dsh-pet-font-family,'ShangshouSoftCandy','Yuanti SC','YouYuan','幼圆','Comic Sans MS','PingFang SC','Microsoft YaHei',sans-serif);",
  'user-select:none}',
  'body[data-ds-dark-theme] .dsh-pet-chat{' + CHAT_DARK_VARS + '}',
  '@media (prefers-color-scheme:dark){html:not([data-ds-theme-source="light"]) .dsh-pet-chat{' + CHAT_DARK_VARS + '}}',
  '.dsh-pet-chat *{box-sizing:border-box}',
  '.dsh-pet-chat-input{display:block;width:100%;border:none;outline:none;background:transparent;',
  'padding:8px 11px 9px;font-size:14px;line-height:1.45;color:var(--pc-fg);font-family:inherit;',
  'resize:none;overflow:hidden;white-space:pre-wrap;overflow-wrap:anywhere}',
  '.dsh-pet-chat-input::placeholder{color:var(--pc-placeholder)}',
  '.dsh-pet-chat-input:disabled{opacity:.55}',
  // 操作行：上传 / 截屏两枚图标按钮（无边框、悬停才显底）
  '.dsh-pet-chat-actions{display:flex;align-items:center;gap:6px;padding:0 8px 7px}',
  '.dsh-pet-chat-btn{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;',
  'border:none;border-radius:7px;background:transparent;color:var(--pc-btn-fg);font-size:14px;line-height:1;',
  'cursor:pointer;transition:background .15s,color .15s}',
  '.dsh-pet-chat-btn:hover{background:var(--pc-btn-hover-bg);color:var(--pc-btn-hover-fg)}',
  '.dsh-pet-chat-btn:disabled{opacity:.45;cursor:default}',
  '.dsh-pet-chat-btn svg{display:block}',
  // 已选图片：跟在两枚按钮右侧的一枚小图，不占额外一行
  '.dsh-pet-chat-attach{display:none;align-items:center;gap:4px;margin-left:2px}',
  '.dsh-pet-chat-attach[data-on="1"]{display:inline-flex}',
  '.dsh-pet-chat-thumb{width:24px;height:24px;object-fit:cover;border-radius:5px;',
  'border:1px solid var(--pc-thumb-border);flex:0 0 auto;background:var(--pc-thumb-bg)}',
  '.dsh-pet-chat-attach-x{border:none;background:transparent;color:var(--pc-muted);cursor:pointer;',
  'font-size:12px;line-height:1;padding:2px 3px;border-radius:4px}',
  '.dsh-pet-chat-attach-x:hover{background:var(--pc-btn-hover-bg);color:var(--pc-btn-hover-fg)}',
  '.dsh-pet-chat-hint{display:none;color:var(--pc-muted);font-size:12px;padding:0 12px 8px}',
  '.dsh-pet-chat-err{color:var(--pc-err);font-size:12px;padding:0 12px 8px;white-space:pre-wrap;overflow-wrap:anywhere}',
].join('');

/** 输入框宽度自适应参数：初始小宽，随文本增宽，封顶后折行增高。 */
export const CHAT_MIN_W = 160;
export const CHAT_MAX_W = 340;
/** 输入框水平 padding 补偿（11×2） */
export const CHAT_H_PAD = 22;

let chatCssInjected = false;

/** 把弹窗样式注入文档一次；重复挂载不会重复插入。 */
export function injectChatCss(): void {
  if (chatCssInjected || typeof document === 'undefined') return;
  chatCssInjected = true;
  const tag = document.createElement('style');
  tag.dataset.plugin = 'dsh-pet-dshwe';
  tag.dataset.pluginCss = 'dsh-pet-dshwe/chat';
  tag.textContent = CHAT_CSS;
  document.head.appendChild(tag);
}
