# Rock Paper Scissors (JavaScript)

A single-player Rock Paper Scissors game in plain HTML, CSS, and JavaScript. You play against the computer in a 5-round match: most wins takes the match, and draws count as a round. No build step, no packages, no installation, and no server is required to play — just open the page in a browser.

## Play

**Live demo:** https://aungzayyanaing.github.io/rock-paper-scissors/

Open `index.html` in any browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## How it plays

- Click Rock (✊), Paper (✋), or Scissors (✌️). The computer picks one of the three at random.
- Rock beats Scissors, Paper beats Rock, and Scissors beats Paper. Matching hands are a draw.
- 5 rounds, most wins takes the match. Draws count as a round. A live scoreboard shows your score, the computer's score, and the current round (Round 1 / 5, and so on).
- Both hands shake three times, then reveal at the same moment, just like a real shoot. The choice buttons are disabled while the hands are shaking.
- The winning hand glows gold. The match result — win, lose, or tie overall — shows after round 5.
- Each round is added to a round history list, showing what you and the computer played and the result.
- **Play again** resets the score, round, and history, even mid-match.

## Scope

- Single player only: you against the computer. There is no two-player or online mode.
- Scores and round history are kept only while the page is open. Reloading the page, or starting a new match with **Play again**, clears them.

## Files

- `index.html` — page structure: scoreboard, hands, choice buttons, round history, and the Play again button
- `style.css` — dark arena styling, shake and glow animations
- `script.js` — game logic, random computer choice, scoring, and round history
- `LICENSE` — MIT License

## Accessibility

- The choice buttons are real buttons with text labels, so they work with a keyboard as well as a mouse or touch; the decorative hand emoji are hidden from assistive technology.
- Round results are announced through a polite live region, and the final match result through an assertive one, so screen reader users hear each outcome without hunting for it.
- The shake and glow animations are turned off when the system requests reduced motion, and the page adapts to forced-colors mode (such as Windows High Contrast).

- Keyboard shortcuts: press `1` for Rock, `2` for Paper, or `3` for Scissors; press `R` to reset the match.
