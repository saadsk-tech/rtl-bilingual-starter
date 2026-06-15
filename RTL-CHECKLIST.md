# The RTL Checklist

A field guide to the things that actually break when a site goes right-to-left. Collected from building bilingual Arabic/English platforms for Saudi clients. Most "RTL bugs" come from a handful of repeating mistakes — here they are.

## Layout

- [ ] Use logical properties everywhere: `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `border-start-start-radius` — never `left` / `right`.
- [ ] Flexbox and Grid already follow `dir`; don't hard-code `flex-direction: row-reverse` to "fix" RTL — it double-flips.
- [ ] `text-align: start` / `end` instead of `left` / `right` so text hangs on the correct edge automatically.
- [ ] Floats: replace `float: left` with `float: inline-start` where supported, or rethink with fl/grid.

## Typography

- [ ] Swap to a proper Arabic typeface (Naskh for body, not a Latin font's fallback).
- [ ] Increase line-height for Arabic — it needs more vertical room than Latin (1.8–2.0 is common).
- [ ] Don't bold Arabic by faux-bolding a regular weight; load an actual bold cut.
- [ ] Never letter-space Arabic — it breaks the connected letterforms.

## The bidirectional traps

- [ ] Phone numbers, prices, dates, code, URLs, and Latin IDs must stay LTR inside Arabic text — wrap them with `direction: ltr; unicode-bidi: isolate`.
- [ ] Mixed-direction sentences (an English brand name inside Arabic) need `unicode-bidi: isolate` to stop punctuation jumping to the wrong end.
- [ ] Currency: is the symbol before or after the number in the target locale? Don't assume.

## Icons and imagery

- [ ] Mirror directional icons (arrows, back/next, send, chevrons) with `transform: scaleX(-1)`.
- [ ] Do **not** mirror logos, brand marks, photos of real things, checkmarks, or play buttons.
- [ ] Box-shadows implying a fixed light source usually shouldn't flip — keep them physical on purpose.
- [ ] Progress bars, sliders, and carousels must advance in the reading direction.

## Forms and inputs

- [ ] Labels, placeholders, and validation messages align to `start`.
- [ ] Input fields containing Latin data (email, phone) can be set `dir="ltr"` even on an RTL page.
- [ ] Checkbox/radio sit on the leading side automatically with logical padding.

## Content and i18n

- [ ] Translate, don't transliterate. Get Arabic copy from a native writer or a qualified translator.
- [ ] Arabic text typically runs ~25% shorter than English — test your layouts at both lengths.
- [ ] Set `lang` and `dir` on `<html>`, not just CSS, so screen readers announce correctly.
- [ ] Persist the visitor's language choice and honor it on return.

## Testing

- [ ] Toggle `dir="rtl"` on `<html>` and scan every page — borders, gaps, and alignment.
- [ ] Test with a real Arabic string, not Lorem Ipsum, which hides bidi issues.
- [ ] Check keyboard tab order still flows naturally.
- [ ] Verify on mobile: RTL layout bugs often hide at small breakpoints.

---

Built by [Saad Sohail](https://devify.digital) — bilingual platforms are a specialty, not an afterthought.
