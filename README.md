# Vellum — public documentation & plugin shelf

Vellum is a private, paper-quiet study desk for exam preparation: a Linux desktop app that brings a linked question bank, spaced-recall deck, Obsidian notes, a PDF/EPUB library, semantic search and AI companions into one calm workspace.

> **This repository is the public companion to a privately maintained core application.**
> It contains documentation, screenshots, release notes, issue reporting and selected source code (plugin examples and the plugin API). The proprietary core application source is not published here.

![Vellum Today dashboard](screenshots/01-today.png)

## Visual tour

Screenshots use a demo profile with placeholder data.

| Today | Practice workspace |
| --- | --- |
| ![Today](screenshots/01-today.png) | ![Practice](screenshots/02-practice.png) |
| **Connectors** | **Notes** |
| ![Connectors](screenshots/03-connectors.png) | ![Notes](screenshots/04-notes.png) |

## What Vellum does

- **Today dashboard** — live exam countdown, daily study-hours meter, gentle daily nudge, break timer, water reminder, weekly performance bars, exam blueprint (cut-off and subject distribution marked official or community estimate), curated weak topics, plugin shelf and session ribbon.
- **Practice with a smart question + review workspace** — Tutor and Test modes, blueprint-built tests, pools for unseen/wrong/flagged questions. Question and explanation sit side by side in a window-fitting workspace, with internal scrolling only where needed, an image-option grid for visual MCQs, and a split review room.
- **Rich question media** — inline images with zoom lightbox, audio players, video lightboxes and explanation tables across stems, options and explanations. Media from the linked subscription is unlocked and cached locally.
- **Question desk** — wrong queue, flagged questions, per-question notes, full-text search across stems/options/explanations, single-question page with reveal/flag/note, and test history.
- **Rich Obsidian notes** — tables, inline SVG, CSS/SMIL animations, animated GIF/SVG attachments, images, audio, video, embedded PDFs and responsive video iframes. Scripts, event handlers and `javascript:` URLs are stripped.
- **Connectors & AI companions** — connect or remove Gobble library, Obsidian vault and a secondary question bank; add Claude, ChatGPT or a custom AI companion with a copyable connector link and setup note. Companions can read progress and queue note/test/plugin/weak-topic/question-flag/question-note updates through a private inbox.
- **One-click sync** — refresh every connected subscription (question bank, recall deck, library check, notes scan, AI snapshot) with a per-step report.
- **First-run setup helper** — name, field → exam selection (curated starters plus live Wikipedia search discovery) → date or “Not decided yet” with daily reminder → rhythm & palette → connections.
- **Community plugins** — install built-in or custom plugins from a folder/`.zip`, drop plugins in `~/vellum/plugins`, or write one with plain JavaScript.

## Download & availability

The desktop build is distributed privately to invited users. Release notes for each version are in [`CHANGELOG.md`](CHANGELOG.md) and on the Releases page of this repository. This public repository does not contain the proprietary core application binary or source.

## Community plugins — selected source code

The plugin format is intentionally tiny: a folder with `plugin.json` and an optional plain ES module `plugin.js`. See [`docs/PLUGIN_API.md`](docs/PLUGIN_API.md) and the working example in [`examples/plugins/ponder/`](examples/plugins/ponder/).

```json
{
  "id": "ponder",
  "name": "Ponder Prompt",
  "version": "1.0.0",
  "author": "Community example",
  "description": "A tiny daily reflection prompt card.",
  "tag": "Community",
  "slot": "today"
}
```

```js
window.Vellum.registerPlugin('ponder', {
  mount(el, ctx) {
    el.innerHTML = `<div class="eyebrow">Ponder prompt</div>
      <div class="plugin-quote">${ctx.esc('What deserves a five-minute review?')}</div>`;
  }
});
```

Plugins run JavaScript inside the Vellum UI — install only plugins you trust.

## Release notes

See [`CHANGELOG.md`](CHANGELOG.md). Highlights of the v3 series:

- Smart question + review workspace and split review room (less scrolling, quiet columns).
- Full multimedia support in questions, MCQ options and explanations, including decryption of protected subscription media.
- Question desk: wrong queue, flags, question notes, full-text search, single-question page and history.
- Rich Obsidian notes: SVG, CSS animations, tables, audio/video/images and video iframes.
- Connectors desk, AI companions (local and remote tools), setup helper with exam discovery and blueprint tests, community plugin shelf, daily wellbeing widgets, and **Sync all subscriptions**.

## Reporting issues & requesting features

Please use the **Issues** tab with the provided templates:

- **Bug report** — what happened, what you expected, steps to reproduce, app version, and a screenshot if helpful.
- **Feature request** — the problem you want solved and how you would use it.

**Privacy first:** issues are public. Do not paste personal data, vault contents, API keys, or question-bank content into issues. Redact screenshots before uploading. For security reports, follow [`SECURITY.md`](SECURITY.md).

## License & trademark

- **Proprietary core application** (not in this repository): proprietary and confidential — **All Rights Reserved**.
- **Documentation, screenshots and release notes** in this repository: © 2026 Vellum, licensed under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/).
- **Selected source code** (`examples/`, code samples in `docs/`): MIT License, see [`LICENSE`](LICENSE).
- **“Vellum”** and the Vellum logo are trademarks of the project owner — see [`TRADEMARK.md`](TRADEMARK.md).

Vellum is a study tool and does not provide medical advice. Question content belongs to its respective provider; use it in line with your subscription terms.
