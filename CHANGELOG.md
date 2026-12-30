# Release notes

## v3.0.0 — December 2026

### Today desk
- Live exam countdown in the header (defaults to the exam date chosen in setup) with an easy “not decided yet” state.
- Daily study-hours meter counted quietly while Vellum stays open, daily question target, weekly performance bars with click-to-read day detail.
- Break timer (25-minute focus / 5-minute break), water reminder with a daily goal, gentle daily nudge with “Got it for today”.
- Exam blueprint card: cut-off and subject-wise topic distribution, each labelled **Official** or **Community estimate**, plus a one-click **Build a blueprint test** action.
- Curated weak-topic chips, plugin shelf and a resume-session ribbon.

### Practice & question desk
- Smart question + review workspace: question on the left and explanation/media on the right, filled to the window; compact navigator; split review room; notched single-question page.
- Tutor and Test modes, blueprint tests, pools for unseen / wrong / flagged questions, subject and system filters, optional time limit.
- Rich multimedia in questions, MCQ options and explanations: images with zoom lightbox, inline audio players, video lightboxes, tables.
- Question desk tabs: Wrong queue, Flagged, Notes, full-text Search and History; single-question page with answer reveal, self-check, personal note, global flag and “Practice this question”.
- Mid-session resume for in-progress unassisted blocks inside Vellum.

### Notes
- Rich Obsidian notes rendering: pipe tables, inline SVG (with original casing), CSS keyframes / SMIL animations, animated GIF/SVG attachments.
- Multimedia embeds: `![[image.png|width]]`, `![[diagram.svg]]`, `![[clip.mp4]]`, `![[audio.mp3]]`, `![[file.pdf]]`, Markdown images, raw `<video>`/`<audio>`/`<picture>` and responsive 16:9 `https://` video iframes.
- Smart vault asset resolution for spaces, Unicode, relative paths and unique filenames; image lightbox zoom; sanitisation of scripts, event handlers, dangerous URLs and CSS imports.

### Connectors, AI companions & sync
- Connectors desk for Gobble library, Obsidian vault and secondary question bank — connect/remove without deleting underlying files.
- AI companions (Claude, ChatGPT or custom): add, toggle, remove, copy connector link and setup note; recent activity, inbox check, snapshot refresh.
- Local MCP server and optional remote companion-device mirror; AI writes for notes, tests, blueprint tests, plugins, weak topics, question flags and question notes.
- **Sync all subscriptions** in Settings: question-bank downloads, recall-deck card generation, Gobble connectivity check, Obsidian scan and AI snapshot push, with a per-step last-sync report.
- First-run setup helper: name → field → exam picker (curated starters + live Wikipedia search discovery) → date or “Not decided yet” + daily reminder → rhythm & palette → connections.
- Community plugin catalogue and custom plugin install from folder or `.zip`, plus a working example plugin.

### Privacy & packaging
- Machine-specific paths, vault locations, remote hostnames and credentials live only in the git-ignored `data/` folder (`data/config.json`), never in source.
- Encrypted subscription media is decrypted on demand and cached locally.
- Packaged Electron app, desktop entry and dependency manifest (`requirements.txt`).

## Earlier
- v2 — native Practice, Question desk groundwork, Gobble rich results, recall scheduler write-back, MCP servers and snapshot bridge.
- v1 — Today, Progress, Library/Reader, Notes, Recall foundations.
