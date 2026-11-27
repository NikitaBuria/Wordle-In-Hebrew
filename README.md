# Wordle in Hebrew & English · וורד-לי

Wordle in two languages: guess the five-letter word in six tries. Switch between Hebrew and English with the button in the corner.

**[▶ Play in the browser](https://nikitaburia.github.io/Wordle-In-Hebrew/)**

| Hebrew | English |
|---|---|
| ![Hebrew game](docs/screenshot.png) | ![English game](docs/screenshot-en.png) |

## Features
- Hebrew (right-to-left, including final letters ך ם ן ף ץ) and English (left-to-right) with one switch
- Wordle scoring rules, including repeated letters: green = right letter in the right place, yellow = in the word but elsewhere, gray = not in the word
- The on-screen keyboard keeps each letter's best color
- Works with the on-screen keyboard or a physical keyboard (Enter to submit, Backspace to delete)
- Responsive layout that also works on phones

## How it's built
TypeScript, HTML and CSS, with no frameworks. Everything that depends on the language (word list, keyboard layout, text direction and messages) lives in one `Language` object per language in `wordle.ts`; the game logic is shared. Adding another language means adding one more object. `wordle.js` is the JavaScript version of `wordle.ts` that the page loads.

## Run locally
Open `index.html` in a browser.

## History
Written in 2022 as a Hebrew-only personal project. Refactored and extended in 2026 with AI assistance (Claude Code): correct scoring for repeated letters, keyboard colors, physical keyboard support, in-page messages, a mobile-friendly layout and the English mode.
