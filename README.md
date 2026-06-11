# 🗺️ ඉංග්‍රීසි ක්වෙස්ට් (English Quest) — Sinhala Edition

A quest-style English learning PWA for Sri Lankan elementary school kids.
Learn English through **dictation** and **shadowing** — listen, repeat, write, and play!

This is the Sinhala edition of "えいごクエスト" (the Japanese original). The English learning content is identical in structure; all UI text, translations, badges, and rank titles are in Sinhala.

## Features

- **110 quests** (10 worlds × 11 quests, sentences grow from 3 to 10 words)
- **5-step learning flow**: Listen → Shadow (repeat aloud with mic scoring) → Write (dictation) → Check answer → Final presentation
- **Kid-friendly dictation**: Worlds 1–6 use tap-to-arrange **word tiles** (no typing needed); Worlds 7–10 use free typing
- **Gamification**
  - XP, levels, and rank titles (🥚 → 🐉 → 👑)
  - 1–3 ⭐ per quest
  - 15 collectible badges
  - Daily 🔥 streak counter
  - World unlock system (clear 6 quests to open the next world)
  - Confetti celebration on clear
- **Sri Lanka localization**: a few sentences adapted (Kandy, cricket, volleyball 🏏)
- **Progress auto-saved** in localStorage (on-device, no server needed)
- **PWA**: installable to home screen, works offline
- **Zero dependencies**: Vanilla JS + Web Speech API only. No CDN, no libraries

## File structure

```
├── index.html     ← main app (Sinhala UI)
├── data.js        ← 110 quests with Sinhala translations, badges, ranks
├── manifest.json  ← PWA config
├── sw.js          ← Service Worker (offline cache)
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

## Deploy on GitHub Pages

1. Create a **public** repository (e.g. `english-quest-si`)
2. Upload **all files in this folder** (including `data.js` — the app shows a blank world list without it!)
3. Open **Settings → Pages**
4. Select **Branch: main / (root)** and **Save**
5. After a minute, access `https://YOUR-USERNAME.github.io/english-quest-si/`

> The microphone (speech recognition) and Service Worker require HTTPS. GitHub Pages serves HTTPS automatically.

## Compatibility

| Environment | Audio (TTS) | Mic scoring |
|---|---|---|
| Android / Chrome | ✅ | ✅ |
| PC / Chrome, Edge | ✅ | ✅ |
| iPhone, iPad / Safari | ✅ | △ (depends on OS version; can be skipped) |

If the mic is unavailable, kids can skip those steps and learn with dictation only (stars are then based on the writing score).

Sinhala text renders with system fonts (Noto Sans Sinhala on Android, Iskoola Pota / Nirmala UI on Windows, built-in Sinhala on iOS) — no font download needed.

## Adding more quests

Just add entries to the `WORLDS` array in `data.js`:

```js
{en:"English sentence", ja:"සිංහල පරිවර්තනය"},
```

Worlds with `tiles:true` use the word-tile mode; `tiles:false` uses typing mode.
(The translation field is named `ja` for compatibility with the original codebase.)
