# וורד-לי · Wordle in Hebrew

A Hebrew version of Wordle: guess the five-letter word in six tries.

**[▶ Play in the browser](https://nikitaburia.github.io/Wordle-In-Hebrew/)**

![Wordle in Hebrew](docs/screenshot.png)

## Features
- Right-to-left Hebrew board and keyboard, including final letters (ך ם ן ף ץ)
- Wordle scoring rules, including repeated letters: green = right letter in the right place, yellow = in the word but elsewhere, gray = not in the word
- The on-screen keyboard keeps each letter's best color
- Works with the on-screen keyboard or a physical keyboard with a Hebrew layout (Enter to submit, Backspace to delete)
- Responsive layout that also works on phones

## Tech
TypeScript, HTML and CSS, with no frameworks. The logic is in `wordle.ts`, and `wordle.js` is its JavaScript version that the page loads.

## Run locally
Open `index.html` in a browser.

## History
Written in 2022 as a personal project. Refactored and bug-fixed in 2026 with AI assistance (Claude Code): correct scoring for repeated letters, keyboard colors, physical keyboard support, in-page messages instead of pop-ups, and a mobile-friendly layout.
