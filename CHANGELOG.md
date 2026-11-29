# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
This project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-11-28

### Added

- Repository-ready project layout with `src/`, GitHub Actions, contribution notes, and a changelog.
- English and Chinese project READMEs.
- Automated syntax check through `npm run check`.

### Changed

- The plugin package is now named `@local/dsh-image-annotator` and uses the `dsh-image-annotator` bundle/client id prefix.
- The plugin package now exports its Host and Client entries from `src/`.
- Saving now waits for the annotated image upload to reach `ready` before removing the original draft image.
- Text editing now preserves native undo/redo behavior while typing.
- Dark-theme surfaces use DSH mask and elevation tokens.

### Fixed

- Exported annotations no longer wipe the source image; the base image is retained and only the on-screen overlay is cleared.
- Draft attachment previews and upload tasks are released after replacement instead of accumulating in memory.
- The discard confirmation keeps keyboard focus inside the editor.

## [1.0.0] - 2026-11-28

### Added

- Initial release.
- Pen, highlighter, rectangle, ellipse, arrow, and text annotation tools.
- Color palette, stroke width, undo, redo, and clear.
- Multi-image switching, cancel confirmation, and automatic replacement of the original draft attachment.
