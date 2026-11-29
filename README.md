# DSH image annotator

[English](README.md) | [中文](README.zh.md)

Annotate images inside the DeepSeek Harness composer before sending them, similar to the edit step in WeChat or QQ when sending a picture.

After adding an image to a draft, click **Edit image** in the composer toolbar. The editor supports freehand pen and highlighter strokes, rectangles, ellipses, arrows, and text, so you can quickly circle the important part of a screenshot or photo.

## Screenshots

![Annotation editor with a rectangle drawn over the image](docs/screenshots/editor.png)

The annotation editor: pen, highlighter, rectangle, ellipse, arrow, and text tools, seven colors, and adjustable stroke width.

![Edit image button in the composer toolbar](docs/screenshots/composer.png)

After adding an image to the draft, click **Edit image** in the composer toolbar.

## Features

- Freehand pen and translucent highlighter
- Rectangle, ellipse, and arrow shapes
- Text labels placed directly on the image
- Seven annotation colors and adjustable stroke width
- Undo, redo, and clear
- Multiple-image switching with a thumbnail rail
- Confirmation before discarding unsaved annotations
- The annotated image replaces the draft attachment only after its upload succeeds

## Requirements

- DeepSeek Harness with the Web/Desktop Client renderer
- Tested against DSH `0.2.2-rc.5`
- Node.js 20+ for the syntax check only; the plugin has no runtime dependencies

## Installation

### From a release zip

1. Download and extract the release zip.
2. Open DSH and go to **Plugins** → **Add plugin**.
3. Select the extracted `dsh-image-annotator` directory.
4. Refresh the page once if the Client entry was installed while DSH was already open.

### From source

```sh
npm run check
```

The package is a DSH bundle; install the repository directory through **Plugins** → **Add plugin**. There is no build step.

## Usage

1. Add one or more images to the composer draft.
2. Click **Edit image** in the toolbar.
3. Pick a tool and draw. For an ellipse, drag from one corner of the area to the opposite corner.
4. Click **Save** when finished.

The original file on disk is not modified. The editor exports a new image and replaces the draft attachment after the upload succeeds. If encoding or upload fails, the original draft attachment remains in place.

## Limitations

- Only images in the current composer draft are editable. Images in already-sent messages are not changed.
- Animated GIFs become still PNGs.
- Large images are scaled down before annotation to keep editing responsive.
- The editor is designed for pointer input (mouse, pen, or touch); it does not provide keyboard drawing.

## Project layout

```
src/index.js       Host half
src/client.js      Client half (composer button, editor, canvas export)
locale/*.json      Plugin-manager display metadata
cordis.patch.yml   DSH bundle row
icon.svg           Plugin icon
```

## Development

```sh
npm run check
```

The check is a syntax check for both entry points. UI changes should be tested in DSH with an actual draft image.

## License

[MIT](LICENSE)
