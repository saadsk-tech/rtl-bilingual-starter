# RTL Bilingual Starter

[![License: GPL v2+](https://img.shields.io/badge/License-GPLv2+-blue.svg?style=flat-square)](https://www.gnu.org/licenses/gpl-2.0.html)
![CSS](https://img.shields.io/badge/CSS-Logical_Properties-1572B6?style=flat-square&logo=css3&logoColor=white)
![No deps](https://img.shields.io/badge/Dependencies-none-2EE6A0?style=flat-square)

A tiny, dependency-free toolkit for building websites that work in **both English (LTR) and Arabic / Urdu (RTL) from a single codebase** — no mirrored stylesheet, no `-rtl.css` to maintain.

Distilled from years of building genuinely bilingual platforms with full RTL support for Saudi clients. The hard part of RTL isn't `dir="rtl"`; it's the dozens of small things that quietly break. This toolkit handles the layout, and the included [**RTL Checklist**](RTL-CHECKLIST.md) documents the rest.

> **[▶ Live demo](examples/demo.html)** — one page that flips fully between English and Arabic. Open it and click the switch.

---

## Why one stylesheet, not two

The old way of doing RTL was to write your LTR CSS, then maintain a second mirrored file that flips every `left` to `right`. It doubles the work and drifts out of sync.

This toolkit is built entirely on **CSS logical properties** — `margin-inline-start`, `padding-inline-end`, `border-start-start-radius`, `text-align: start`. These resolve to the correct physical side based on the document's direction, so the *same* rules render correctly both ways. You write your layout once; the browser mirrors it.

## What's inside

| File | Purpose |
|---|---|
| `dist/core.css` | Direction-agnostic layout primitives and components, all logical properties |
| `dist/langswitch.js` | ~2 KB controller: flips `dir`/`lang`, swaps translations, remembers the choice |
| `examples/demo.html` | A working bilingual page you can open in any browser |
| `RTL-CHECKLIST.md` | The field guide to everything that breaks in RTL, and how to fix it |

## Quick start

```html
<link rel="stylesheet" href="dist/core.css">

<h1 data-i18n="hero.title">English by default</h1>
<button data-set-lang="en">English</button>
<button data-set-lang="ar">العربية</button>

<script src="dist/langswitch.js"></script>
<script>
  BilingualStarter.init({
    default: 'en',
    rtlLangs: ['ar'],
    dict: { ar: { 'hero.title': 'العربية تلقائيًا' } }
  });
</script>
```

That's the whole integration. Any element with `data-i18n="key"` gets translated; any element with `data-set-lang="ar"` becomes a language button. The toolkit sets `dir` and `lang` on `<html>`, swaps the font, remembers the visitor's choice, and fires a `bx:langchange` event you can hook into.

## The things this gets right

- **Bidi isolation** — phone numbers, prices, and Latin IDs stay readable inside Arabic text instead of scrambling
- **Typography** — Arabic gets a Naskh font and looser line height automatically
- **Directional icons** — arrows and chevrons mirror; logos and checkmarks don't
- **Accessibility** — `lang` and `dir` are set on the document so screen readers announce correctly
- **Persistence** — a returning visitor sees their chosen language

See [RTL-CHECKLIST.md](RTL-CHECKLIST.md) for the full list of RTL pitfalls and fixes.

## Browser support

Logical properties are supported in all current browsers (Chrome, Edge, Firefox, Safari, and mobile equivalents). No build step, no framework, no dependencies.

## License

GPL-2.0-or-later. Built by [Saad Sohail](https://devify.digital) · [saad@devify.digital](mailto:saad@devify.digital)
