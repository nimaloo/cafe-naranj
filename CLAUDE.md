# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static, three-page Persian (RTL) website for کافه نارنج, a fictional café. It is the sample project for the Persian YouTube series «کلاد کد از صفر» (Claude Code from scratch), so it has to stay simple enough for beginners to follow on screen. There is no package.json, build step, bundler, linter or test suite. Don't add any unless asked.

## Running it

The README tells viewers to open `index.html` by double-clicking it, so the site must keep working from `file://`. That rules out ES modules (`type="module"`), `fetch()` of local files and anything else that needs a server. Scripts are plain classic scripts: IIFEs loaded with `defer`, except `js/reserve.js`, which is a bare `<script>` at the end of `<main>` in `reserve.html`.

## Rules

1. **Preview at `http://127.0.0.1:8817`.** Serve the repo root with `python3 -m http.server 8817 --bind 127.0.0.1` and open that URL directly (e.g. `preview_start` with `url`). Never create a `launch.json` (including `.claude/launch.json`), and never write an absolute path from this machine into any file in the repo. Use repo-relative paths only.
2. **All site text is Persian, and every number on the page uses Persian digits** (۰–۹, with `٫` as the decimal separator). This covers prices, hours, counts and text built in JS: run it through the `faDigits`/`toFa` helper before it reaches the DOM.
3. **Colours come only from the CSS variables in `:root` of `css/style.css`.** Use `var(--…)` and don't put hex, rgb or named colours anywhere else (HTML, JS or other rules). If a new colour is needed, add a variable for it first.
4. **Test in the browser before saying a task is done.** Open the affected pages at `http://127.0.0.1:8817` and exercise the change yourself (click the filter, submit the form, check the hours bar, check RTL layout and mobile width as relevant). Report what you checked.

## Checking changes

`js/hours.js` is the only logic that runs outside a browser. It exports `getStatus(date)` under CommonJS and returns before touching the DOM, so it can be checked from Node:

```bash
node -e "const {getStatus}=require('./js/hours.js'); console.log(getStatus(new Date('2026-12-04T17:30:00Z')))"
```

Everything else (the menu filter, the reservation form) has to be checked in a browser.

## Structure that spans files

- **No templating.** The hours bar, header/nav and footer are copied by hand into `index.html`, `menu.html` and `reserve.html`. A change to any of them goes into all three pages.
- **Opening hours are stored in 7 places:** the `HOURS` table in `js/hours.js`, plus the hours-bar text and the footer text in each of the three pages. The comment in `hours.js` only mentions "both places"; update all seven. `HOURS` is keyed by `Date.getDay()` (0 = Sunday) and evaluated in `America/Vancouver` time, while the visible text follows the Persian week (شنبه تا پنجشنبه, جمعه).
- **Progressive enhancement.** Controls that need JS start with `hidden` in the HTML and are revealed by the script: the «بدون کافئین» button, the hours status pill and the «سایر» diet text field.
- **`[hidden]` needs a CSS override.** Wherever a class sets `display`, `css/style.css` has a matching `[hidden] { display: none; }` rule (`.menu li[hidden]`, `form[hidden]`, `.diet__other[hidden]`, `.button--toggle[hidden]`). New components that set `display` and get toggled need the same.
- **Menu filter (`js/menu.js`)** works off data attributes in `menu.html`. Only `section[data-drinks]` is filtered, and items marked `data-caffeine-free` stay visible. A new caffeine-free drink only needs the attribute; a new drinks section needs `data-drinks`.
- **Reservation form (`js/reserve.js`)** validates with the browser's constraint API (`novalidate` on the form, then `checkValidity()`/`reportValidity()`) and only shows a confirmation. Nothing is sent or stored, and the README says so. The «سایر» field is `disabled` while hidden so it is neither validated nor submitted, and `syncOther()` has to run again after `form.reset()`, since reset fires no change events.
- **Accessibility details are deliberate:** `role="status"` on the hours bar and the confirmation, focus moved to the confirmation after submit and back to the name field on «یه رزرو دیگه», `aria-pressed` on the filter toggle, and `render()` in `hours.js` skipping identical text so screen readers don't re-announce it.

## Persian content conventions

- Every page is `lang="fa" dir="rtl"`. Use logical CSS properties (`margin-inline-start`, etc.), not left/right.
- User-facing text is Persian with Persian digits and `٫` as the decimal separator (۷٫۵ دلار). Prices are in dollars. JS converts Latin digits with a small `faDigits`/`toFa` helper; it is duplicated in `hours.js` and `reserve.js`.
- Use the zero-width non-joiner where Persian orthography needs it (می‌شود، نوشیدنی‌ها، قهوهٔ). Copy is informal and friendly (رزروت ثبت شد، یه رزرو دیگه).
- Code comments are in English.
- Font is Vazirmatn, self-hosted in `fonts/` (SIL OFL, see `fonts/OFL.txt`). Colours are CSS variables in `:root` of `css/style.css` (see rule 3). Existing exceptions that predate the rule: `#fff` and `#1F6B3A` written directly in `style.css`, and the logo colours in `images/logo.svg` (an image file, which can't read CSS variables).
- Every page footer says the café is fictional and the site is a teaching sample. Keep that line.
