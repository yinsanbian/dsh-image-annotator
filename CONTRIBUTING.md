# Contributing

Thanks for taking the time to improve DSH image annotator.

## Development

This plugin is plain JavaScript and has no build step.

```sh
npm run check
```

The check runs `node --check` against both the Host and Client entry points.

## Project layout

- `src/index.js` — Host half; the plugin currently has no Host-side services.
- `src/client.js` — Client half; composer button, modal editor, and canvas export.
- `locale/en.json` and `locale/zh.json` — plugin-manager display metadata.
- `cordis.patch.yml` — DSH bundle row.
- `icon.svg` — plugin-manager icon.

## Local testing

1. Open DSH.
2. Go to **Plugins** → **Add plugin** and select this directory.
3. Refresh the page if the Client entry was changed while DSH was running.
4. Add an image to a composer draft and click **Edit image**.

Please include the DSH version, steps to reproduce, and the browser console error when reporting a rendering problem.
