window.__ModuleLoader__.load({
  id: '@local/dsh-image-annotator',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement
    const { useCallback, useEffect, useMemo, useRef, useState } = React

    const NS = 'dsh-image-annotator'
    const MAX_IMAGE_EDGE = 4096
    const MAX_IMAGE_PIXELS = 4194304
    const STAGE_PADDING = 32
    const UPLOAD_TIMEOUT_MS = 120000

    const COLORS = [
      { value: '#e5484d', label: 'color.red' },
      { value: '#f08c00', label: 'color.orange' },
      { value: '#f2c94c', label: 'color.yellow' },
      { value: '#27ae60', label: 'color.green' },
      { value: '#2f80ed', label: 'color.blue' },
      { value: '#111827', label: 'color.black' },
      { value: '#ffffff', label: 'color.white' },
    ]

    const TOOLS = ['pen', 'marker', 'rect', 'ellipse', 'arrow', 'text']

    const MESSAGES = {
      en: {
        'trigger': 'Edit image',
        'triggerCount': 'Edit {count} images',
        'dialog.title': 'Edit image',
        'dialog.subtitle': 'Annotate before sending',
        'dialog.close': 'Close',
        'imageCount': '{count} image(s)',
        'imageCountOne': '{count} image',
        'imageCountMany': '{count} images',
        'tools.label': 'Annotation tools',
        'tools.pen': 'Pen',
        'tools.marker': 'Highlighter',
        'tools.rect': 'Rectangle',
        'tools.ellipse': 'Ellipse',
        'tools.arrow': 'Arrow',
        'tools.text': 'Text',
        'undo': 'Undo',
        'redo': 'Redo',
        'clear': 'Clear',
        'width': 'Width',
        'color': 'Color',
        'color.red': 'Red',
        'color.orange': 'Orange',
        'color.yellow': 'Yellow',
        'color.green': 'Green',
        'color.blue': 'Blue',
        'color.black': 'Black',
        'color.white': 'White',
        'cancel': 'Cancel',
        'save': 'Save',
        'saveCount': 'Save {count}',
        'saveCountOne': 'Save {count}',
        'saveCountMany': 'Save {count}',
        'saving': 'Saving…',
        'saved': 'Updated {count} image(s)',
        'savedOne': 'Updated {count} image',
        'savedMany': 'Updated {count} images',
        'discardConfirm': 'Discard unsaved annotations?',
        'keepEditing': 'Keep editing',
        'discard': 'Discard',
        'loading': 'Loading image…',
        'loadError': 'Some images could not be loaded and were skipped.',
        'noImages': 'No editable images were found.',
        'noChanges': 'Add an annotation before saving.',
        'hint.pen': 'Drag to draw. Circle the important part.',
        'hint.marker': 'Drag over text or an area to highlight it.',
        'hint.rect': 'Drag to draw a rectangle.',
        'hint.ellipse': 'Drag to draw an ellipse.',
        'hint.arrow': 'Drag from the start to the end to draw an arrow.',
        'hint.text': 'Click the image, type, then press Enter.',
        'textPlaceholder': 'Type text…',
        'canvasLabel': 'Image annotation canvas; draw with a pointer',
        'thumbnails': 'Images in this draft',
        'error.noConversation': 'The composer service is not available. Try again in a moment.',
        'error.unavailable': 'Image editing is unavailable in this build.',
        'error.busy': 'The draft is busy. Try again after the current message is handled.',
        'error.load': 'The image could not be loaded.',
        'error.export': 'The annotated image could not be encoded.',
        'error.upload': 'The annotated image could not be uploaded.',
        'error.save': 'Could not save the annotated image: {message}',
      },
      zh: {
        'trigger': '编辑图片',
        'triggerCount': '编辑 {count} 张图片',
        'dialog.title': '编辑图片',
        'dialog.subtitle': '标注后再发送',
        'dialog.close': '关闭',
        'imageCount': '共 {count} 张',
        'imageCountOne': '共 {count} 张',
        'imageCountMany': '共 {count} 张',
        'tools.label': '标注工具',
        'tools.pen': '画笔',
        'tools.marker': '荧光笔',
        'tools.rect': '矩形',
        'tools.ellipse': '椭圆',
        'tools.arrow': '箭头',
        'tools.text': '文字',
        'undo': '撤销',
        'redo': '重做',
        'clear': '清空',
        'width': '粗细',
        'color': '颜色',
        'color.red': '红色',
        'color.orange': '橙色',
        'color.yellow': '黄色',
        'color.green': '绿色',
        'color.blue': '蓝色',
        'color.black': '黑色',
        'color.white': '白色',
        'cancel': '取消',
        'save': '保存标注',
        'saveCount': '保存 {count} 张',
        'saveCountOne': '保存 {count} 张',
        'saveCountMany': '保存 {count} 张',
        'saving': '正在保存…',
        'saved': '已更新 {count} 张图片',
        'savedOne': '已更新 {count} 张图片',
        'savedMany': '已更新 {count} 张图片',
        'discardConfirm': '放弃未保存的标注？',
        'keepEditing': '继续编辑',
        'discard': '放弃',
        'loading': '正在加载图片…',
        'loadError': '有图片无法加载，已跳过。',
        'noImages': '没有可编辑的图片。',
        'noChanges': '先添加标注再保存。',
        'hint.pen': '按住并拖动，圈出要强调的部分。',
        'hint.marker': '拖过文字或区域即可高亮。',
        'hint.rect': '拖动画出矩形框。',
        'hint.ellipse': '拖动画出椭圆圈注。',
        'hint.arrow': '从起点拖到终点画出箭头。',
        'hint.text': '点击图片位置后输入文字，按回车确认。',
        'textPlaceholder': '输入文字…',
        'canvasLabel': '图片标注画布，使用指针绘制',
        'thumbnails': '草稿中的图片',
        'error.noConversation': '输入框服务尚未就绪，请稍后再试。',
        'error.unavailable': '当前版本暂不支持图片编辑。',
        'error.busy': '输入框正忙，请在当前消息处理完成后再试。',
        'error.load': '图片加载失败。',
        'error.export': '标注图片编码失败。',
        'error.upload': '标注图片上传失败。',
        'error.save': '保存标注图片失败：{message}',
      },
    }

    const CSS = `
.dsh-ia-trigger{position:relative;display:flex;align-items:center;justify-content:center;gap:5px;flex:none;width:auto;height:28px;padding:0 8px;border:none;border-radius:8px;background:transparent;color:var(--dsw-alias-brand-primary);font-size:12px;font-weight:500;line-height:18px;cursor:pointer}
.dsh-ia-trigger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-solid,var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-label-primary)}
.dsh-ia-trigger:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.dsh-ia-trigger:disabled{opacity:.45;cursor:default}
.dsh-ia-triggerIcon{display:grid;place-items:center}
.dsh-ia-badge{position:absolute;right:-2px;bottom:-2px;min-width:14px;height:14px;padding:0 3px;border-radius:8px;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-inverted,#fff);font-size:9px;font-weight:700;line-height:14px;text-align:center;pointer-events:none}
.dsh-ia-backdrop{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;overscroll-behavior:contain;background:var(--dsw-alias-bg-mask-3,transparent)}
.dsh-ia-dialog{display:flex;flex-direction:column;width:min(960px,94vw);height:min(800px,90vh);overflow:hidden;border:1px solid var(--dsw-alias-border-l1);border-radius:16px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-prominent,none);font:inherit}
.dsh-ia-dialog button{font-family:inherit}
.dsh-ia-header{display:flex;align-items:center;gap:12px;flex:none;padding:14px 18px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.dsh-ia-heading{display:flex;align-items:center;gap:10px;min-width:0;flex:1}
.dsh-ia-headingIcon{display:grid;place-items:center;flex:none;color:var(--dsw-alias-brand-primary)}
.dsh-ia-titles{min-width:0}
.dsh-ia-title{overflow:hidden;font-size:15px;font-weight:600;line-height:20px;text-overflow:ellipsis;white-space:nowrap}
.dsh-ia-subtitle{overflow:hidden;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:17px;text-overflow:ellipsis;white-space:nowrap}
.dsh-ia-close{display:grid;place-items:center;flex:none;width:30px;height:30px;padding:0;border:none;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
.dsh-ia-close:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.dsh-ia-body{display:flex;flex:1;min-height:0}
.dsh-ia-thumbs{display:flex;flex:none;flex-direction:column;gap:8px;width:84px;padding:10px;overflow-x:hidden;overflow-y:auto;border-right:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.dsh-ia-thumb{position:relative;flex:none;width:62px;height:62px;padding:0;overflow:hidden;border:2px solid transparent;border-radius:10px;background:var(--dsw-alias-bg-layer-2);cursor:pointer}
.dsh-ia-thumb[data-active=true]{border-color:var(--dsw-alias-brand-primary)}
.dsh-ia-thumb img{display:block;width:100%;height:100%;object-fit:cover}
.dsh-ia-thumbDot{position:absolute;right:4px;bottom:4px;width:8px;height:8px;border:1.5px solid var(--dsw-alias-bg-layer-1);border-radius:50%;background:var(--dsw-alias-brand-primary)}
.dsh-ia-stage{position:relative;display:flex;flex:1;align-items:center;justify-content:center;min-width:0;min-height:0;padding:16px;overflow:hidden;background:var(--dsw-alias-bg-layer-2)}
.dsh-ia-stageEmpty{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;padding:24px;color:var(--dsw-alias-label-secondary);font-size:13px}
.dsh-ia-canvasBox{position:relative;flex:none;box-sizing:border-box;max-width:100%;max-height:100%;overflow:hidden;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:repeating-conic-gradient(var(--dsw-alias-bg-layer-1) 0% 25%,var(--dsw-alias-bg-layer-2) 0% 50%) 50%/20px 20px;box-shadow:var(--dsw-elevation-soft,none)}
.dsh-ia-canvasBase,.dsh-ia-canvasOverlay{display:block;width:100%;height:100%}
.dsh-ia-canvasBase{pointer-events:none}
.dsh-ia-canvasOverlay{position:absolute;inset:0;cursor:crosshair;touch-action:none}
.dsh-ia-canvasOverlay[data-tool=text]{cursor:text}
.dsh-ia-textInput{position:absolute;z-index:2;min-width:120px;max-width:220px;height:34px;padding:4px 8px;border:1.5px solid currentColor;border-radius:6px;outline:none;background:var(--dsw-alias-bg-overlay);font-family:inherit;font-size:16px;line-height:22px;box-shadow:0 4px 14px color-mix(in srgb,var(--dsw-alias-label-primary) 18%,transparent)}
.dsh-ia-textInput::placeholder{color:var(--dsw-alias-label-secondary);opacity:1}
.dsh-ia-toolbar{display:flex;flex:none;flex-wrap:wrap;align-items:center;gap:10px;padding:9px 14px;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.dsh-ia-toolGroup{display:flex;align-items:center;gap:2px}
.dsh-ia-tool{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:54px;height:50px;padding:0;border:none;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:14px;cursor:pointer}
.dsh-ia-tool:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.dsh-ia-tool[data-active=true]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);color:var(--dsw-alias-brand-primary)}
.dsh-ia-tool:disabled{opacity:.42;cursor:default}
.dsh-ia-tool:focus-visible,.dsh-ia-iconBtn:focus-visible,.dsh-ia-swatch:focus-visible,.dsh-ia-btn:focus-visible,.dsh-ia-close:focus-visible,.dsh-ia-thumb:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.dsh-ia-divider{flex:none;width:1px;height:28px;margin:0 2px;background:var(--dsw-alias-border-l1)}
.dsh-ia-iconBtn{display:grid;place-items:center;width:30px;height:30px;padding:0;border:none;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
.dsh-ia-iconBtn:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.dsh-ia-iconBtn:disabled{opacity:.35;cursor:default}
.dsh-ia-colors{display:flex;align-items:center;gap:6px}
.dsh-ia-swatch{width:22px;height:22px;padding:0;border:2px solid var(--dsw-alias-bg-layer-1);border-radius:50%;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--dsw-alias-label-primary) 22%,transparent);cursor:pointer}
.dsh-ia-swatch[data-active=true]{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 1px var(--dsw-alias-brand-primary)}
.dsh-ia-width{display:flex;align-items:center;gap:6px;color:var(--dsw-alias-label-secondary);font-size:11px;white-space:nowrap}
.dsh-ia-width input{width:84px;accent-color:var(--dsw-alias-brand-primary);cursor:pointer}
.dsh-ia-widthValue{min-width:16px;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;text-align:right}
.dsh-ia-footer{display:flex;align-items:center;gap:12px;flex:none;flex-wrap:wrap;padding:12px 16px;border-top:1px solid var(--dsw-alias-border-l1)}
.dsh-ia-hint{flex:1;min-width:180px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
.dsh-ia-hint[data-error=true]{color:var(--dsw-alias-state-error-primary)}
.dsh-ia-actions{display:flex;align-items:center;gap:8px;margin-left:auto}
.dsh-ia-btn{height:34px;padding:0 16px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;cursor:pointer}
.dsh-ia-btn:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2)}
.dsh-ia-btn[data-primary=true]{border-color:transparent;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-inverted,#fff)}
.dsh-ia-btn[data-primary=true]:hover:not(:disabled){filter:brightness(1.06)}
.dsh-ia-btn[data-danger=true]{border-color:transparent;background:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-label-primary-inverted,#fff)}
.dsh-ia-btn[data-danger=true]:hover:not(:disabled){filter:brightness(1.06)}
.dsh-ia-btn:disabled{opacity:.42;cursor:default}
.dsh-ia-spinner{display:inline-block;width:12px;height:12px;margin-right:6px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;opacity:.9;vertical-align:-2px;animation:dsh-ia-spin .8s linear infinite}
@keyframes dsh-ia-spin{to{transform:rotate(360deg)}}
.dsh-ia-toast{position:fixed;left:50%;bottom:96px;z-index:2147483001;transform:translateX(-50%);padding:8px 14px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-panel,none);font-size:13px;line-height:18px;white-space:nowrap}
@media (max-width:720px){
  .dsh-ia-backdrop{padding:0}
  .dsh-ia-dialog{width:100vw;height:100dvh;max-height:none;border:none;border-radius:0}
  .dsh-ia-body{flex-direction:column}
  .dsh-ia-thumbs{flex-direction:row;width:100%;height:82px;padding:8px 10px;overflow-x:auto;overflow-y:hidden;border-right:none;border-bottom:1px solid var(--dsw-alias-border-l1)}
  .dsh-ia-thumb{width:60px;height:60px}
  .dsh-ia-toolbar{gap:6px;padding:8px 10px}
  .dsh-ia-tool{width:48px;height:46px}
  .dsh-ia-footer{padding:10px 12px}
  .dsh-ia-hint{min-width:100%;flex-basis:100%}
  .dsh-ia-actions{width:100%;justify-content:flex-end}
}
@media (prefers-reduced-motion:reduce){
  .dsh-ia-spinner{animation:none}
}
`

    function cx(...parts) {
      return parts.filter(Boolean).join(' ')
    }

    function countText(t, count, oneKey, manyKey) {
      return t(count === 1 ? oneKey : manyKey, { count })
    }

    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value))
    }

    function distance(a, b) {
      const dx = b.x - a.x
      const dy = b.y - a.y
      return Math.sqrt(dx * dx + dy * dy)
    }

    function icon(name, size) {
      const common = {
        width: size || 20,
        height: size || 20,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
      }
      switch (name) {
        case 'imageEdit':
          return h('svg', common,
            h('rect', { x: 3, y: 4, width: 17, height: 15, rx: 2.5 }),
            h('circle', { cx: 8, cy: 9, r: 1.3 }),
            h('path', { d: 'M4 16.5l4.2-4.1 2.7 2.7 2.3-2.8 3.5 3.9' }),
            h('path', { d: 'M15.2 3.2l5.6 5.6-7.1 7.1-3.9.7.7-3.9 4.7-9.5z', fill: 'currentColor', stroke: 'none' }),
          )
        case 'pen':
          return h('svg', common,
            h('path', { d: 'M4 20l4.3-1 10.4-10.4a2.1 2.1 0 0 0-3-3L5.3 16 4 20z' }),
            h('path', { d: 'M13.9 5.3l3 3' }),
          )
        case 'marker':
          return h('svg', common,
            h('path', { d: 'M9.2 14.2L7 19l4.8-2.2 8.1-8.1-2.6-2.6-8.1 8.1z' }),
            h('path', { d: 'M7 19h10' }),
          )
        case 'rect':
          return h('svg', common, h('rect', { x: 4, y: 5.5, width: 16, height: 13, rx: 2 }))
        case 'ellipse':
          return h('svg', common, h('ellipse', { cx: 12, cy: 12, rx: 8.2, ry: 6.8 }))
        case 'arrow':
          return h('svg', common,
            h('path', { d: 'M4.5 18.5L19 5' }),
            h('path', { d: 'M12.5 5H19v6.5' }),
          )
        case 'text':
          return h('svg', common,
            h('path', { d: 'M5 5h14' }),
            h('path', { d: 'M12 5v14' }),
            h('path', { d: 'M9 19h6' }),
          )
        case 'undo':
          return h('svg', common,
            h('path', { d: 'M9 7l-5 5 5 5' }),
            h('path', { d: 'M4 12h9a6 6 0 0 1 6 6' }),
          )
        case 'redo':
          return h('svg', common,
            h('path', { d: 'M15 7l5 5-5 5' }),
            h('path', { d: 'M20 12h-9a6 6 0 0 0-6 6' }),
          )
        case 'trash':
          return h('svg', common,
            h('path', { d: 'M4 7h16' }),
            h('path', { d: 'M9 7V4h6v3' }),
            h('path', { d: 'M7 7l1 13h8l1-13' }),
            h('path', { d: 'M10 11v5M14 11v5' }),
          )
        case 'close':
          return h('svg', common, h('path', { d: 'M6 6l12 12M18 6L6 18' }))
        default:
          return null
      }
    }

    function isImageAttachment(attachment) {
      return attachment !== undefined
        && attachment !== null
        && attachment.kind === 'image'
        && typeof attachment.previewUrl === 'string'
        && attachment.file instanceof File
    }

    function loadImageElement(url) {
      return new Promise((resolve, reject) => {
        const image = new Image()
        image.onload = () => { resolve(image) }
        image.onerror = () => { reject(new Error('image load failed')) }
        image.src = url
      })
    }

    function workingSize(width, height) {
      const longest = Math.max(width, height)
      const edgeScale = longest > MAX_IMAGE_EDGE ? MAX_IMAGE_EDGE / longest : 1
      const pixelScale = Math.sqrt(MAX_IMAGE_PIXELS / Math.max(1, width * height))
      const scale = Math.min(1, edgeScale, pixelScale)
      return {
        width: Math.max(1, Math.round(width * scale)),
        height: Math.max(1, Math.round(height * scale)),
      }
    }

    function releaseDrafts(conversation, drafts) {
      try {
        if (typeof conversation.releaseDraftAttachments === 'function') {
          conversation.releaseDraftAttachments(drafts)
          return
        }
        if (typeof conversation.releaseDraftAttachment === 'function') {
          for (const draft of drafts) conversation.releaseDraftAttachment(draft.id)
        }
      } catch (releaseError) {
        console.error('[dsh-image-annotator] failed to release draft attachments:', releaseError)
      }
    }

    function waitForDraftUploads(conversation, ids) {
      if (ids.length === 0) return Promise.resolve()
      const store = conversation.fileUploads
      if (store === undefined || store === null
        || typeof store.getSnapshot !== 'function' || typeof store.subscribe !== 'function') {
        return Promise.reject(new Error('image upload state is unavailable'))
      }
      return new Promise((resolve, reject) => {
        let settled = false
        let unsubscribe = () => {}
        const timer = window.setTimeout(() => {
          finish(new Error('image upload timed out'))
        }, UPLOAD_TIMEOUT_MS)
        function finish(error) {
          if (settled) return
          settled = true
          window.clearTimeout(timer)
          unsubscribe()
          if (error === undefined) resolve()
          else reject(error)
        }
        function check() {
          if (settled) return
          const states = store.getSnapshot()
          for (const id of ids) {
            const state = states[id]
            if (state === undefined || state.status === 'uploading') return
            if (state.status === 'error') {
              finish(new Error(state.message || 'image upload failed'))
              return
            }
          }
          finish()
        }
        const currentUnsubscribe = store.subscribe(check)
        unsubscribe = currentUnsubscribe
        if (settled) {
          currentUnsubscribe()
          return
        }
        check()
      })
    }

    function pointFromEvent(event, canvas, item) {
      const rect = canvas.getBoundingClientRect()
      return {
        x: clamp((event.clientX - rect.left) * item.width / Math.max(1, rect.width), 0, item.width),
        y: clamp((event.clientY - rect.top) * item.height / Math.max(1, rect.height), 0, item.height),
      }
    }

    function constrainPoint(start, point, shiftKey) {
      if (!shiftKey) return point
      const dx = point.x - start.x
      const dy = point.y - start.y
      const size = Math.max(Math.abs(dx), Math.abs(dy))
      return {
        x: start.x + (dx < 0 ? -size : size),
        y: start.y + (dy < 0 ? -size : size),
      }
    }

    function shapesOf(item) {
      return item.history[item.index] || []
    }

    function appendShape(item, shape) {
      const current = shapesOf(item)
      const next = [...current, shape]
      return {
        ...item,
        history: [...item.history.slice(0, item.index + 1), next],
        index: item.index + 1,
      }
    }

    function drawShape(ctx, shape) {
      if (ctx === null || shape === undefined || shape === null) return
      const width = Math.max(0.5, shape.width || 1)
      ctx.save()
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.strokeStyle = shape.color
      ctx.fillStyle = shape.color
      if (shape.type === 'marker') {
        ctx.globalAlpha = 0.34
      }
      if (shape.type === 'pen' || shape.type === 'marker') {
        const points = shape.points || []
        if (points.length === 0) {
          ctx.restore()
          return
        }
        const strokeWidth = shape.type === 'marker' ? width * 2.4 : width
        ctx.lineWidth = strokeWidth
        if (points.length === 1) {
          ctx.beginPath()
          ctx.arc(points[0].x, points[0].y, strokeWidth / 2, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.moveTo(points[0].x, points[0].y)
          for (let index = 1; index < points.length; index += 1) {
            ctx.lineTo(points[index].x, points[index].y)
          }
          ctx.stroke()
        }
      } else if (shape.type === 'rect') {
        const x = Math.min(shape.start.x, shape.end.x)
        const y = Math.min(shape.start.y, shape.end.y)
        ctx.lineWidth = width
        ctx.strokeRect(x, y, Math.abs(shape.end.x - shape.start.x), Math.abs(shape.end.y - shape.start.y))
      } else if (shape.type === 'ellipse') {
        const cx = (shape.start.x + shape.end.x) / 2
        const cy = (shape.start.y + shape.end.y) / 2
        const rx = Math.abs(shape.end.x - shape.start.x) / 2
        const ry = Math.abs(shape.end.y - shape.start.y) / 2
        if (rx > 0 && ry > 0) {
          ctx.lineWidth = width
          ctx.beginPath()
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
          ctx.stroke()
        }
      } else if (shape.type === 'arrow') {
        const angle = Math.atan2(shape.end.y - shape.start.y, shape.end.x - shape.start.x)
        const head = Math.max(12, width * 4.2)
        ctx.lineWidth = width
        ctx.beginPath()
        ctx.moveTo(shape.start.x, shape.start.y)
        ctx.lineTo(shape.end.x, shape.end.y)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(shape.end.x, shape.end.y)
        ctx.lineTo(shape.end.x - head * Math.cos(angle - Math.PI / 6), shape.end.y - head * Math.sin(angle - Math.PI / 6))
        ctx.moveTo(shape.end.x, shape.end.y)
        ctx.lineTo(shape.end.x - head * Math.cos(angle + Math.PI / 6), shape.end.y - head * Math.sin(angle + Math.PI / 6))
        ctx.stroke()
      } else if (shape.type === 'text') {
        const fontSize = Math.max(12, shape.fontSize || 24)
        ctx.font = `600 ${fontSize}px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`
        ctx.textBaseline = 'top'
        ctx.textAlign = 'left'
        ctx.lineWidth = Math.max(2, fontSize * 0.16)
        ctx.strokeStyle = 'rgba(255,255,255,0.92)'
        ctx.strokeText(shape.text, shape.x, shape.y)
        ctx.fillStyle = shape.color
        ctx.fillText(shape.text, shape.x, shape.y)
      }
      ctx.restore()
    }

    function renderShapes(ctx, shapes, draft, clear = true) {
      if (ctx === null) return
      if (clear) ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
      for (const shape of shapes) drawShape(ctx, shape)
      if (draft !== null) drawShape(ctx, draft)
    }

    function ToolButton({ tool, active, t, onClick, disabled }) {
      return h('button', {
        type: 'button',
        className: 'dsh-ia-tool',
        'data-active': active,
        'aria-pressed': active,
        title: t('tools.' + tool),
        onClick: () => onClick(tool),
        disabled,
      }, icon(tool, 20), h('span', null, t('tools.' + tool)))
    }

    function ImageAnnotatorDialog({ attachments, sessionId, ordinary, phase, getConversation, inputActions, t, onClose, onSaved }) {
      const [items, setItems] = useState([])
      const [activeId, setActiveId] = useState(null)
      const [loading, setLoading] = useState(true)
      const [loadWarning, setLoadWarning] = useState(false)
      const [tool, setTool] = useState('pen')
      const [color, setColor] = useState(COLORS[0].value)
      const [brushSize, setBrushSize] = useState(4)
      const [draft, setDraft] = useState(null)
      const [textEditor, setTextEditor] = useState(null)
      const [stageSize, setStageSize] = useState({ width: 0, height: 0 })
      const [saving, setSaving] = useState(false)
      const [error, setError] = useState(null)
      const [confirmDiscard, setConfirmDiscard] = useState(false)

      const stageRef = useRef(null)
      const baseRef = useRef(null)
      const overlayRef = useRef(null)
      const dialogRef = useRef(null)
      const textInputRef = useRef(null)
      const textEditorRef = useRef(null)
      const textEditorWasOpenRef = useRef(false)
      const draftRef = useRef(null)
      const previousFocusRef = useRef(null)
      const keepEditingRef = useRef(null)
      const tRef = useRef(t)
      tRef.current = t

      const setDraftValue = useCallback((next) => {
        draftRef.current = next
        setDraft(next)
      }, [])

      const setTextEditorValue = useCallback((next) => {
        textEditorRef.current = typeof next === 'function' ? next(textEditorRef.current) : next
        setTextEditor(textEditorRef.current)
      }, [])

      useEffect(() => {
        let cancelled = false
        setLoading(true)
        setLoadWarning(false)
        setError(null)
        ;(async () => {
          const loaded = []
          // Decode in input order, one at a time, so a large batch does not
          // allocate every canvas-sized bitmap at the same instant.
          for (let index = 0; index < attachments.length; index += 1) {
            const attachment = attachments[index]
            try {
              const image = await loadImageElement(attachment.previewUrl)
              const size = workingSize(image.naturalWidth, image.naturalHeight)
              loaded.push({
                id: attachment.id,
                attachment,
                image,
                width: size.width,
                height: size.height,
                name: attachment.file.name || `image-${index + 1}`,
                history: [[]],
                index: 0,
              })
            } catch (loadError) {
              console.error('[dsh-image-annotator] image load failed:', loadError)
            }
            if (cancelled) return
          }
          if (cancelled) return
          setItems(loaded)
          setActiveId(loaded.length > 0 ? loaded[0].id : null)
          setLoadWarning(loaded.length !== attachments.length)
          setLoading(false)
          if (loaded.length === 0) setError(tRef.current('error.load'))
        })().catch((loadError) => {
          if (cancelled) return
          console.error('[dsh-image-annotator] image loading failed:', loadError)
          setItems([])
          setLoading(false)
          setError(tRef.current('error.load'))
        })
        return () => { cancelled = true }
      }, [attachments])

      const active = useMemo(() => items.find(item => item.id === activeId) || null, [items, activeId])
      const activeShapes = active ? shapesOf(active) : []
      const pendingText = textEditor !== null && textEditor.value.trim() !== ''
      const editedCount = items.filter(item => shapesOf(item).length > 0).length
        + (pendingText && active !== null && shapesOf(active).length === 0 ? 1 : 0)

      const requestClose = useCallback(() => {
        if (saving) return
        if (editedCount > 0) {
          setConfirmDiscard(true)
          return
        }
        onClose()
      }, [editedCount, onClose, saving])

      useEffect(() => {
        if (!loading && items.length > 0 && activeId === null) setActiveId(items[0].id)
      }, [loading, items, activeId])

      useEffect(() => {
        const stage = stageRef.current
        if (stage === null) return undefined
        const measure = () => {
          const rect = stage.getBoundingClientRect()
          setStageSize({ width: Math.max(0, rect.width), height: Math.max(0, rect.height) })
        }
        measure()
        if (typeof ResizeObserver === 'undefined') {
          window.addEventListener('resize', measure)
          return () => { window.removeEventListener('resize', measure) }
        }
        const observer = new ResizeObserver(measure)
        observer.observe(stage)
        return () => { observer.disconnect() }
      }, [loading, activeId, items.length])

      useEffect(() => {
        const base = baseRef.current
        if (base === null || active === null) return
        base.width = active.width
        base.height = active.height
        const ctx = base.getContext('2d')
        if (ctx === null) return
        ctx.clearRect(0, 0, active.width, active.height)
        if (active.attachment.file.type === 'image/jpeg') {
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, active.width, active.height)
        }
        ctx.drawImage(active.image, 0, 0, active.width, active.height)
      }, [active ? active.id : null])

      useEffect(() => {
        const overlay = overlayRef.current
        if (overlay === null || active === null) return
        overlay.width = active.width
        overlay.height = active.height
        renderShapes(overlay.getContext('2d'), activeShapes, draft)
      }, [active ? active.id : null, activeShapes, draft])

      useEffect(() => {
        previousFocusRef.current = document.activeElement
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        const dialog = dialogRef.current
        const target = dialog === null ? null : dialog.querySelector('button, input, [tabindex="0"]')
        if (target !== null) target.focus()
        return () => {
          document.body.style.overflow = previousOverflow
          const previous = previousFocusRef.current
          if (previous !== null && typeof previous.focus === 'function') previous.focus()
        }
      }, [])

      useEffect(() => {
        if (textEditor !== null) {
          textEditorWasOpenRef.current = true
          const input = textInputRef.current
          if (input !== null) {
            input.focus()
            input.select()
          }
          return
        }
        if (textEditorWasOpenRef.current) {
          textEditorWasOpenRef.current = false
          const canvas = overlayRef.current
          if (canvas !== null) canvas.focus()
        }
      }, [textEditor !== null])

      useEffect(() => {
        if (confirmDiscard) {
          const button = keepEditingRef.current
          if (button !== null) button.focus()
          return
        }
        const activeElement = document.activeElement
        if (activeElement === null || activeElement === document.body) {
          const dialog = dialogRef.current
          const first = dialog === null ? null : dialog.querySelector('button, input, [tabindex="0"]')
          if (first !== null) first.focus()
        }
      }, [confirmDiscard])

      const displayScale = active === null || stageSize.width <= 0 || stageSize.height <= 0
        ? 1
        : Math.max(0.02, Math.min(
          (stageSize.width - STAGE_PADDING) / active.width,
          (stageSize.height - STAGE_PADDING) / active.height,
          3,
        ))

      const commitShape = useCallback((shape) => {
        if (shape === null || activeId === null) return
        setItems(current => current.map(item => item.id === activeId ? appendShape(item, shape) : item))
      }, [activeId])

      const makeTextShape = useCallback((editor) => {
        if (editor === null || editor.value.trim() === '') return null
        return {
          type: 'text',
          color,
          width: brushSize / displayScale,
          fontSize: 22 / displayScale,
          x: editor.x,
          y: editor.y,
          text: editor.value.trim(),
        }
      }, [color, brushSize, displayScale])

      const commitText = useCallback(() => {
        const editor = textEditorRef.current
        if (editor === null) return
        textEditorRef.current = null
        setTextEditor(null)
        const shape = makeTextShape(editor)
        if (shape !== null) commitShape(shape)
      }, [makeTextShape, commitShape])

      const undo = useCallback(() => {
        if (textEditorRef.current !== null) {
          textEditorRef.current = null
          setTextEditor(null)
          return
        }
        if (activeId === null) return
        setItems(current => current.map(item => {
          if (item.id !== activeId || item.index <= 0) return item
          return { ...item, index: item.index - 1 }
        }))
      }, [activeId])

      const redo = useCallback(() => {
        if (activeId === null) return
        setItems(current => current.map(item => {
          if (item.id !== activeId || item.index >= item.history.length - 1) return item
          return { ...item, index: item.index + 1 }
        }))
      }, [activeId])

      const clear = useCallback(() => {
        if (activeId === null) return
        if (textEditorRef.current !== null) setTextEditorValue(null)
        setDraftValue(null)
        setItems(current => current.map(item => {
          if (item.id !== activeId) return item
          const next = { ...item, history: [...item.history.slice(0, item.index + 1), []], index: item.index + 1 }
          return next
        }))
      }, [activeId, setDraftValue, setTextEditorValue])

      const selectTool = useCallback((nextTool) => {
        if (textEditorRef.current !== null) commitText()
        setDraftValue(null)
        setTool(nextTool)
      }, [commitText, setDraftValue])

      const handlePointerDown = useCallback((event) => {
        if (event.button !== 0 || saving || active === null) return
        event.preventDefault()
        if (textEditorRef.current !== null) commitText()
        const point = pointFromEvent(event, event.currentTarget, active)
        if (tool === 'text') {
          setTextEditorValue({ x: point.x, y: point.y, value: '' })
          return
        }
        if (typeof event.currentTarget.setPointerCapture === 'function') {
          event.currentTarget.setPointerCapture(event.pointerId)
        }
        const width = Math.max(0.5, brushSize / displayScale)
        const shape = tool === 'pen' || tool === 'marker'
          ? { type: tool, color, width, points: [point] }
          : { type: tool, color, width, start: point, end: point }
        setDraftValue(shape)
      }, [active, brushSize, color, commitText, displayScale, saving, setDraftValue, setTextEditorValue, tool])

      const handlePointerMove = useCallback((event) => {
        if (draftRef.current === null) return
        if (active === null) return
        event.preventDefault()
        const current = draftRef.current
        const rawPoint = pointFromEvent(event, event.currentTarget, active)
        const point = current.type === 'pen' || current.type === 'marker'
          ? rawPoint
          : constrainPoint(current.start, rawPoint, event.shiftKey)
        if (current.type === 'pen' || current.type === 'marker') {
          const last = current.points[current.points.length - 1]
          if (last !== undefined && distance(last, point) * displayScale < 1.2) return
          setDraftValue({ ...current, points: [...current.points, point] })
        } else {
          setDraftValue({ ...current, end: point })
        }
      }, [active, displayScale, setDraftValue])

      const cancelDraft = useCallback((event) => {
        setDraftValue(null)
        if (typeof event.currentTarget.releasePointerCapture === 'function') {
          try { event.currentTarget.releasePointerCapture(event.pointerId) } catch (captureError) { /* pointer already released */ }
        }
      }, [setDraftValue])

      const finishDraft = useCallback((event) => {
        const current = draftRef.current
        setDraftValue(null)
        if (current === null || active === null) return
        if (typeof event.currentTarget.releasePointerCapture === 'function') {
          try { event.currentTarget.releasePointerCapture(event.pointerId) } catch (captureError) { /* pointer already released */ }
        }
        if (current.type === 'pen' || current.type === 'marker') {
          const points = current.points.length === 1
            ? [...current.points, { x: current.points[0].x + 0.01, y: current.points[0].y + 0.01 }]
            : current.points
          if (points.length > 1) commitShape({ ...current, points })
          return
        }
        if (distance(current.start, current.end) * displayScale > 2) commitShape(current)
      }, [active, commitShape, displayScale, setDraftValue])

      const changeText = useCallback((event) => {
        const value = event.target.value
        setTextEditorValue(current => current === null ? current : { ...current, value })
      }, [setTextEditorValue])

      const handleTextKeyDown = useCallback((event) => {
        if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
          event.preventDefault()
          commitText()
        } else if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          setTextEditorValue(null)
        }
      }, [commitText, setTextEditorValue])

      const handleKeyDown = useCallback((event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          if (confirmDiscard) {
            setConfirmDiscard(false)
          } else if (textEditorRef.current !== null) {
            setTextEditorValue(null)
          } else {
            requestClose()
          }
          return
        }
        const editingText = event.target instanceof HTMLInputElement
        if (!editingText && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
          event.preventDefault()
          if (event.shiftKey) redo()
          else undo()
          return
        }
        if (!editingText && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'y') {
          event.preventDefault()
          redo()
          return
        }
        if (event.key === 'Tab') {
          const dialog = dialogRef.current
          if (dialog === null) return
          const focusables = Array.from(dialog.querySelectorAll('button:not([disabled]),input:not([disabled]),[tabindex="0"]'))
            .filter(element => element.offsetParent !== null)
          if (focusables.length === 0) return
          const first = focusables[0]
          const last = focusables[focusables.length - 1]
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }
      }, [confirmDiscard, redo, requestClose, setTextEditorValue, undo])

      const exportItem = useCallback(async (item) => {
        const canvas = document.createElement('canvas')
        canvas.width = item.width
        canvas.height = item.height
        const ctx = canvas.getContext('2d')
        if (ctx === null) throw new Error(t('error.export'))
        const sourceType = item.attachment.file.type
        const mime = sourceType === 'image/jpeg' || sourceType === 'image/webp' || sourceType === 'image/png'
          ? sourceType
          : 'image/png'
        if (mime === 'image/jpeg') {
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, item.width, item.height)
        }
        ctx.drawImage(item.image, 0, 0, item.width, item.height)
        // Keep the source image on this export canvas; only the on-screen
        // overlay is cleared before redrawing its shapes.
        renderShapes(ctx, shapesOf(item), null, false)
        const blob = await new Promise((resolve, reject) => {
          canvas.toBlob(result => {
            if (result === null) reject(new Error(t('error.export')))
            else resolve(result)
          }, mime, 0.92)
        })
        const extension = mime === 'image/jpeg' ? 'jpg' : mime === 'image/webp' ? 'webp' : 'png'
        const sourceName = item.attachment.file.name || item.name
        const dot = sourceName.lastIndexOf('.')
        const baseName = dot > 0 ? sourceName.slice(0, dot) : sourceName
        return new File([blob], `${baseName}-annotated.${extension}`, {
          type: mime,
          lastModified: Date.now(),
        })
      }, [t])

      const itemsForSave = useCallback(() => {
        const editor = textEditorRef.current
        if (editor === null) return items
        const shape = makeTextShape(editor)
        if (shape === null) return items
        return items.map(item => item.id === activeId ? appendShape(item, shape) : item)
      }, [activeId, items, makeTextShape])

      const save = useCallback(async () => {
        if (saving) return
        if (phase !== 'plain') {
          setError(t('error.busy'))
          return
        }
        const sourceItems = itemsForSave()
        const edited = sourceItems.filter(item => shapesOf(item).length > 0)
        if (edited.length === 0) {
          setError(t('noChanges'))
          return
        }
        const conversation = getConversation()
        if (conversation === undefined || conversation === null || typeof conversation.createDrafts !== 'function') {
          setError(t('error.unavailable'))
          return
        }
        setSaving(true)
        setError(null)
        let drafts = []
        try {
          const files = []
          // Export one image at a time: each 4096² canvas is expensive, and a
          // batch of large screenshots must not hold several exports at once.
          for (const item of edited) files.push(await exportItem(item))
          drafts = conversation.createDrafts(sessionId, files, ordinary)
          if (drafts.length !== files.length) throw new Error(t('error.unavailable'))
          if (ordinary) {
            try {
              await waitForDraftUploads(conversation, drafts.map(draft => draft.id))
            } catch (uploadError) {
              console.error('[dsh-image-annotator] annotated upload failed:', uploadError)
              throw new Error(t('error.upload'))
            }
          }
          const added = inputActions.addAttachments(drafts.map(draft => draft.id))
          if (!added) throw new Error(t('error.busy'))
          // Ownership of these drafts now belongs to the composer input.
          drafts = []
          for (const item of edited) {
            inputActions.removeAttachment(item.attachment.id)
            if (typeof conversation.releaseDraftAttachment === 'function') {
              conversation.releaseDraftAttachment(item.attachment.id)
            }
          }
          onSaved(edited.length)
        } catch (saveError) {
          if (drafts.length > 0) releaseDrafts(conversation, drafts)
          const message = saveError instanceof Error ? saveError.message : String(saveError)
          setError(t('error.save', { message }))
          setSaving(false)
        }
      }, [exportItem, getConversation, inputActions, itemsForSave, onSaved, ordinary, phase, saving, sessionId, t])

      const activeIndex = active === null ? 0 : active.index
      const canUndo = textEditor !== null || activeIndex > 0
      const canRedo = active !== null && active.index < active.history.length - 1
      const stageWidth = active === null ? 0 : active.width * displayScale
      const stageHeight = active === null ? 0 : active.height * displayScale
      const textLeft = textEditor === null ? 0 : clamp(textEditor.x * displayScale, 0, Math.max(0, stageWidth - 150))
      const textTop = textEditor === null ? 0 : clamp(textEditor.y * displayScale, 0, Math.max(0, stageHeight - 36))

      const dialog = h('div', {
        className: 'dsh-ia-backdrop',
        onMouseDown: (event) => { if (event.target === event.currentTarget) event.preventDefault() },
      }, h('div', {
        ref: dialogRef,
        className: 'dsh-ia-dialog',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'dsh-ia-title',
        'aria-describedby': 'dsh-ia-subtitle',
        tabIndex: -1,
        onKeyDown: handleKeyDown,
      },
      h('div', { className: 'dsh-ia-header' },
        h('div', { className: 'dsh-ia-heading' },
          h('span', { className: 'dsh-ia-headingIcon' }, icon('imageEdit', 20)),
          h('div', { className: 'dsh-ia-titles' },
            h('div', { id: 'dsh-ia-title', className: 'dsh-ia-title' }, t('dialog.title')),
            h('div', { id: 'dsh-ia-subtitle', className: 'dsh-ia-subtitle' },
              active === null ? t('dialog.subtitle') : active.name + ' · ' + countText(t, items.length, 'imageCountOne', 'imageCountMany')),
          ),
        ),
        h('button', {
          type: 'button',
          className: 'dsh-ia-close',
          title: t('dialog.close'),
          'aria-label': t('dialog.close'),
          onClick: requestClose,
          disabled: saving,
        }, icon('close', 18)),
      ),
      h('div', { className: 'dsh-ia-body' },
        items.length > 1
          ? h('div', {
            className: 'dsh-ia-thumbs',
            role: 'group',
            'aria-label': t('thumbnails'),
          }, items.map(item => h('button', {
            key: item.id,
            type: 'button',
            className: 'dsh-ia-thumb',
            'data-active': item.id === activeId,
            'aria-label': item.name,
            'aria-pressed': item.id === activeId,
            title: item.name,
            onClick: () => {
              if (textEditorRef.current !== null) commitText()
              setDraftValue(null)
              setActiveId(item.id)
            },
          }, h('img', { src: item.attachment.previewUrl, alt: item.name }),
          shapesOf(item).length > 0 ? h('span', { className: 'dsh-ia-thumbDot', 'aria-hidden': true }) : null,
          )))
          : null,
        loading
          ? h('div', { className: 'dsh-ia-stageEmpty', role: 'status' },
            h('span', { className: 'dsh-ia-spinner', 'aria-hidden': true }), t('loading'))
          : active === null
            ? h('div', { className: 'dsh-ia-stageEmpty', role: 'status' }, t('noImages'))
            : h('div', { ref: stageRef, className: 'dsh-ia-stage' },
              h('div', {
                className: 'dsh-ia-canvasBox',
                style: { width: stageWidth + 'px', height: stageHeight + 'px' },
              },
              h('canvas', {
                ref: baseRef,
                className: 'dsh-ia-canvasBase',
                width: active.width,
                height: active.height,
                'aria-hidden': true,
              }),
              h('canvas', {
                ref: overlayRef,
                className: 'dsh-ia-canvasOverlay',
                'data-tool': tool,
                width: active.width,
                height: active.height,
                role: 'img',
                tabIndex: 0,
                'aria-label': t('canvasLabel'),
                onPointerDown: handlePointerDown,
                onPointerMove: handlePointerMove,
                onPointerUp: finishDraft,
                onPointerCancel: cancelDraft,
              }),
              textEditor !== null ? h('input', {
                ref: textInputRef,
                className: 'dsh-ia-textInput',
                style: {
                  left: textLeft + 'px',
                  top: textTop + 'px',
                  color: 'var(--dsw-alias-label-primary)',
                  borderColor: color,
                  width: '160px',
                },
                value: textEditor.value,
                placeholder: t('textPlaceholder'),
                'aria-label': t('textPlaceholder'),
                onChange: changeText,
                onKeyDown: handleTextKeyDown,
                onPointerDown: (event) => event.stopPropagation(),
              }) : null,
              ),
            ),
      ),
      h('div', { className: 'dsh-ia-toolbar', role: 'toolbar', 'aria-label': t('tools.label') },
        h('div', { className: 'dsh-ia-toolGroup', role: 'group', 'aria-label': t('tools.label') },
          TOOLS.map(toolName => h(ToolButton, {
            key: toolName,
            tool: toolName,
            active: tool === toolName,
            t,
            onClick: selectTool,
            disabled: saving,
          }))),
        h('span', { className: 'dsh-ia-divider', 'aria-hidden': true }),
        h('div', { className: 'dsh-ia-toolGroup' },
          h('button', {
            type: 'button',
            className: 'dsh-ia-iconBtn',
            title: t('undo'),
            'aria-label': t('undo'),
            onClick: undo,
            disabled: !canUndo || saving,
          }, icon('undo', 18)),
          h('button', {
            type: 'button',
            className: 'dsh-ia-iconBtn',
            title: t('redo'),
            'aria-label': t('redo'),
            onClick: redo,
            disabled: !canRedo || saving,
          }, icon('redo', 18)),
          h('button', {
            type: 'button',
            className: 'dsh-ia-iconBtn',
            title: t('clear'),
            'aria-label': t('clear'),
            onClick: clear,
            disabled: activeShapes.length === 0 || saving,
          }, icon('trash', 18)),
        ),
        h('span', { className: 'dsh-ia-divider', 'aria-hidden': true }),
        h('div', { className: 'dsh-ia-colors', role: 'group', 'aria-label': t('color') },
          COLORS.map(swatch => h('button', {
            key: swatch.value,
            type: 'button',
            className: 'dsh-ia-swatch',
            style: { backgroundColor: swatch.value },
            'data-active': color === swatch.value,
            title: t(swatch.label),
            'aria-label': t(swatch.label),
            'aria-pressed': color === swatch.value,
            onClick: () => setColor(swatch.value),
            disabled: saving,
          }))),
        h('span', { className: 'dsh-ia-divider', 'aria-hidden': true }),
        h('label', { className: 'dsh-ia-width' },
          h('span', null, t('width')),
          h('input', {
            type: 'range',
            min: 2,
            max: 14,
            step: 1,
            value: brushSize,
            'aria-label': t('width'),
            onChange: (event) => setBrushSize(Number(event.target.value)),
            disabled: saving,
          }),
          h('span', { className: 'dsh-ia-widthValue' }, String(brushSize)),
        ),
      ),
      h('div', { className: 'dsh-ia-footer' },
        confirmDiscard
          ? h(React.Fragment, null,
            h('div', { className: 'dsh-ia-hint', role: 'alert' }, t('discardConfirm')),
            h('div', { className: 'dsh-ia-actions' },
              h('button', {
                ref: keepEditingRef,
                type: 'button',
                className: 'dsh-ia-btn',
                onClick: () => setConfirmDiscard(false),
              }, t('keepEditing')),
              h('button', {
                type: 'button',
                className: 'dsh-ia-btn',
                'data-danger': true,
                onClick: onClose,
              }, t('discard')),
            ),
          )
          : h(React.Fragment, null,
            h('div', {
              className: 'dsh-ia-hint',
              'data-error': error !== null,
              role: error !== null ? 'alert' : 'status',
            }, error !== null ? error : loadWarning ? t('loadError') : t('hint.' + tool)),
            h('div', { className: 'dsh-ia-actions' },
              h('button', {
                type: 'button',
                className: 'dsh-ia-btn',
                onClick: requestClose,
                disabled: saving,
              }, t('cancel')),
              h('button', {
                type: 'button',
                className: 'dsh-ia-btn',
                'data-primary': true,
                onClick: save,
                disabled: saving || loading || editedCount === 0,
              }, saving ? h('span', null, h('span', { className: 'dsh-ia-spinner', 'aria-hidden': true }), t('saving')) : countText(t, editedCount, 'saveCountOne', 'saveCountMany')),
            ),
          ),
      ),
      ))

      return ReactDOM.createPortal(dialog, document.body)
    }

    function ImageAnnotatorEntry(props) {
      const { t, getConversation, inputActions, sessionId, useInput, useSession } = props
      const attachmentIds = useInput(state => state?.attachmentIds) ?? []
      const phase = useInput(state => state?.phase)
      const subagent = useSession(snapshot => snapshot?.subagent) ?? null
      const [open, setOpen] = useState(false)
      const [captured, setCaptured] = useState(null)
      const [toast, setToast] = useState(null)

      useEffect(() => {
        if (toast === null) return undefined
        const timer = window.setTimeout(() => setToast(null), 2400)
        return () => { window.clearTimeout(timer) }
      }, [toast])

      useEffect(() => {
        if (captured !== null && sessionId !== captured.sessionId) {
          setOpen(false)
          setCaptured(null)
        }
      }, [captured, sessionId])

      const conversation = getConversation()
      const allAttachments = conversation !== undefined && conversation !== null && typeof conversation.resolveDraftAttachments === 'function'
        ? conversation.resolveDraftAttachments(attachmentIds)
        : []
      const images = allAttachments.filter(isImageAttachment)
      const canEdit = phase === 'plain' && images.length > 0
      const triggerTitle = images.length > 1 ? t('triggerCount', { count: images.length }) : t('trigger')

      const openEditor = useCallback(() => {
        if (images.length === 0) return
        setCaptured({
          attachments: images,
          sessionId,
          ordinary: subagent == null,
        })
        setOpen(true)
      }, [images, sessionId, subagent])

      const closeEditor = useCallback(() => {
        setOpen(false)
        setCaptured(null)
      }, [])

      const saved = useCallback((count) => {
        setOpen(false)
        setCaptured(null)
        setToast(countText(t, count, 'savedOne', 'savedMany'))
      }, [t])

      return h(React.Fragment, null,
        h('style', null, CSS),
        canEdit ? h('button', {
          type: 'button',
          className: 'dsh-ia-trigger',
          title: triggerTitle,
          'aria-label': triggerTitle,
          onClick: openEditor,
        }, h('span', { className: 'dsh-ia-triggerIcon' }, icon('imageEdit', 18)),
        h('span', { className: 'dsh-ia-triggerLabel' }, t('trigger')),
        images.length > 1 ? h('span', { className: 'dsh-ia-badge', 'aria-hidden': true }, String(images.length)) : null,
        ) : null,
        open && captured !== null ? h(ImageAnnotatorDialog, {
          attachments: captured.attachments,
          sessionId: captured.sessionId,
          ordinary: captured.ordinary,
          phase,
          getConversation,
          inputActions,
          t,
          onClose: closeEditor,
          onSaved: saved,
        }) : null,
        toast !== null ? ReactDOM.createPortal(
          h('div', { className: 'dsh-ia-toast', role: 'status' }, toast),
          document.body,
        ) : null,
      )
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, {
          en: MESSAGES.en,
          zh: MESSAGES.zh,
        }), 'dsh-image-annotator: dictionaries')

        const getConversation = () => ctx.get('conversation')

        ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
          name: 'conversation.input.left',
          id: 'dsh-image-annotator',
          order: 20,
          locale: NS,
        }, props => h(ImageAnnotatorEntry, { ...props, getConversation })))
      },
    }
  },
})
