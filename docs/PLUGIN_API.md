# Vellum plugin API

A Vellum community plugin is a folder (or a `.zip`) containing:

- `plugin.json` — metadata and placement
- `plugin.js` — optional ES module that registers the plugin

Install plugins from **Connectors → Community plugins → Add plugin from folder…**, or drop the folder into `~/vellum/plugins`.

## `plugin.json`

| Field | Required | Description |
| --- | --- | --- |
| `id` | recommended | Stable lowercase slug; defaults to the folder name. Must match the id passed to `registerPlugin`. |
| `name` | recommended | Display name shown on the plugin shelf. |
| `version` | no | Defaults to `1.0.0`. |
| `author` | no | Defaults to `Community`. |
| `description` | no | Short description shown in Connectors. |
| `tag` | no | Display tag; defaults to `Community`. |
| `slot` | no | Where the card renders. Currently `today` (default). |

## `plugin.js`

Plain JavaScript, no build step. `window.Vellum.registerPlugin(id, definition)` is called when the card mounts on Today.

```js
window.Vellum.registerPlugin('ponder', {
  mount(el, ctx) {
    // el    — the card element to render into
    // ctx.esc(text)   — HTML-escape text
    // ctx.ico(name)   — built-in inline icon SVG by name
    // ctx.api(path, options) — call Vellum's local API (JSON)
    // ctx.toast(message, type) — show a small toast ("ok" | "error" | "")
    const prompts = [
      'Which mechanism did you almost understand today?',
      'Where did you guess today? Guesses are clues.',
      'What is one thread from yesterday worth five minutes?',
    ];
    el.innerHTML = `<div class="eyebrow">Ponder prompt</div>
      <div class="plugin-quote">${ctx.esc(prompts[new Date().getDate() % prompts.length])}</div>
      <div class="plugin-by">Community plugin · Ponder Prompt</div>`;
  },
  unmount() {
    // optional: clear timers or listeners when leaving Today
  },
});
```

A complete working example lives in [`examples/plugins/ponder/`](../examples/plugins/ponder/).

## Tips

- Keep cards calm — a small thought, quote, tiny widget or wellbeing nudge works best on the Today shelf.
- Use classes already present in Vellum (`.card`, `.eyebrow`, `.plugin-quote`, `.btn`, `.switch`) so your plugin matches the paper-quiet style.
- There is no network sandbox: plugins run inside the desktop UI with the same local API access as the page. Only install plugins you trust.
- Use unique ids to avoid collisions; removing a community plugin deletes its copied folder from `~/vellum/plugins`.

## Licensing

The plugin example in this repository is MIT licensed. Plugins you write remain yours; by distributing one for Vellum you grant users permission to install and use it.
