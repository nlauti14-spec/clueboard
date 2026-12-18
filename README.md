# Clueboard

Game-show style trivia: a daily clue, full boards, category drills and spaced review.
About 1,536 clues in 55 categories. Works offline and can be added to a phone's Home Screen.

## Files

- `index.html` - the app
- `clues-batch4.js` ... `clues-batch7.js` - the clues. Keep clue order and IDs stable: saved progress is keyed to them.
- `sw.js` - offline support. **Bump `VERSION` in this file whenever any file changes**, or phones keep the old copy.
- `manifest.webmanifest`, `icons/` - Home Screen name and icon
- `fonts/` - Barlow, Barlow Condensed and Libre Baskerville (SIL Open Font License), bundled so the app looks right offline

## Progress

Progress is stored on each device (`localStorage`, key `clueboard.v1`).
Use **Stats -> Backup -> Export / Import** to back it up or move it between devices.
Never commit exported progress files to this repo.

Originally built as a Claude artifact.
