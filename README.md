# 🌹 Pathwords

A bundle of gentle word games for early and growing readers, built with love for Rosie.
https://pathwords.netlify.app/

No ads. No accounts. Progress is saved only on the device.

## Games

| Game | File | Status |
|---|---|---|
| ChoiceWords: make words from 9 garden letters | `choicewords.html` | Live |
| ReadCards: spell the word on the card | `readcards.html` | Live |
| CrossPaths: mini crosswords (Sprout 3×3, Bloom 4×4) | `crosspaths.html` | Live |
| CheckList: name things in a group (6 lists, goals of 3/5/7) | `checklist.html` | Live |
| Pathwords Trail: slide through touching letters (3×3 or 4×4) | `trail.html` | Live |
| FourWords: word ladders, change one letter at a time (24 Sprout + 24 Bloom) | `fourwords.html` | Live |
| Word Detective: picture clue, find the missing letters (3 levels) | `detective.html` | Live |
| Butterfly Words: two halves make a word (unlocks at 6 stars) | `butterfly.html` | Live |

## How it's built

- Plain HTML, CSS, and JavaScript. No build step.
- `index.html` is the hub. Each game is its own page.
- `assets/pw.js` holds the shared game list, saved stars, icons, and read-aloud.
- `sw.js` + `manifest.webmanifest` make it installable and playable offline.
- Netlify deploys automatically from the `main` branch.

## Adding a CrossPaths puzzle

Open `crosspaths.html`, find `SETS`, and add a line: `["Name","🙂","TOP","BOTTOM","LEFT","RIGHT"]`.
The first letters of TOP and LEFT must match, the last of TOP and first of RIGHT, and so on around the square.
Add a clue for any new word in `CLUES`. Bump `VERSION` in `sw.js` after any change.

## Adding a CheckList word

Open `assets/checklist-words.js` and add a line like `'otter|🦦|sea otter'` to a category: the word, a picture, then other spellings. Plurals are accepted automatically.

## Word list

`assets/words-en.js` is a kid-safe word list (SCOWL size 35, Canadian + American spellings) built from open-source lists. Words marked `*` are everyday words used for goals and hints.
