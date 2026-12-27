// Rock Paper Scissors: 5 rounds, most wins takes the match, with a realistic shake-then-show reveal.
// Open index.html in a browser. No build step, no packages.

const HANDS = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️",
};
const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };
const CHOICES = Object.keys(HANDS);
const TOTAL_ROUNDS = 5;

let playerScore = 0;
let computerScore = 0;
let round = 1;
let playing = false;
let gameOver = false;
let revealTimer = null;

const playerHand = document.getElementById("player-hand");
const computerHand = document.getElementById("computer-hand");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const roundEl = document.getElementById("round");
const resultEl = document.getElementById("result");
const matchResultEl = document.getElementById("match-result");
const historyEl = document.getElementById("history");
const buttons = [...document.querySelectorAll(".choice")];

function setButtons(disabled) {
  buttons.forEach((button) => { button.disabled = disabled; });
}

function outcome(player, computer) {
  if (player === computer) return "draw";
  return BEATS[player] === computer ? "win" : "lose";
}

function play(player, button) {
  if (playing || gameOver) return;
  playing = true;
  const focusedButton = buttons.find((choiceButton) => choiceButton === document.activeElement);
  const restoreFocus = focusedButton && focusedButton.matches(":focus-visible");
  setButtons(true);
  playerHand.textContent = "✊";
  computerHand.textContent = "✊";
  playerHand.classList.remove("winner");
  computerHand.classList.remove("winner");
  playerHand.classList.add("shaking");
  computerHand.classList.add("shaking");
  resultEl.textContent = "Rock… paper… scissors…";
  resultEl.className = "result";

// The shake runs 3 x 0.45s, then both hands reveal; with reduced motion the shake is disabled in CSS, so reveal at once instead of locking the buttons for a shake that never plays.
  revealTimer = setTimeout(() => {
    const computer = CHOICES[Math.floor(Math.random() * CHOICES.length)];
    playerHand.classList.remove("shaking");
    computerHand.classList.remove("shaking");
    playerHand.textContent = HANDS[player];
    computerHand.textContent = HANDS[computer];

    const result = outcome(player, computer);
    if (result === "win") {
      playerScore += 1;
      playerHand.classList.add("winner");
      resultEl.textContent = `You win this round! ${player} beats ${computer}.`;
    } else if (result === "lose") {
      computerScore += 1;
      computerHand.classList.add("winner");
      resultEl.textContent = `Computer takes it. ${computer} beats ${player}.`;
    } else {
      resultEl.textContent = `Draw, both showed ${player}.`;
    }
    resultEl.classList.add(result);

    const item = document.createElement("li");
    item.textContent = `Round ${round}: you ${player}, computer ${computer} — ${result}`;
    historyEl.appendChild(item);

    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    // The scoreboard is not a live region, so include the score in the
    // result announcement; otherwise it changes silently for AT users.
    resultEl.textContent += " Score: you " + playerScore + ", computer " + computerScore + ".";

    if (round >= TOTAL_ROUNDS) {
      const final = playerScore === computerScore
        ? "It's a tie overall!"
        : playerScore > computerScore
          ? "You win the match!"
          : "Computer wins the match!";
      matchResultEl.textContent = `${final}`;
      // Color by match outcome, not the last round.
      matchResultEl.className = "result " + (playerScore > computerScore ? "win" : playerScore < computerScore ? "lose" : "draw");
      roundEl.textContent = TOTAL_ROUNDS;
      gameOver = true;
    } else {
      round += 1;
      roundEl.textContent = round;
    }
    revealTimer = null;
    playing = false;
    setButtons(gameOver);
    // Disabling the focused choice button drops focus to the body. Restore
    // it only for a keyboard player (:focus-visible) who hasn't tabbed
    // away; mouse/touch focus shows no ring, so Space would replay/reset.
    if (restoreFocus && document.activeElement === document.body) {
      (gameOver ? document.getElementById("reset") : focusedButton).focus();
    }
  }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1400);
}

function reset() {
  if (revealTimer !== null) {
    clearTimeout(revealTimer);
    revealTimer = null;
  }
  playerScore = 0;
  computerScore = 0;
  round = 1;
  playing = false;
  gameOver = false;
  playerHand.textContent = "✊";
  computerHand.textContent = "✊";
  playerHand.classList.remove("winner", "shaking");
  computerHand.classList.remove("winner", "shaking");
  playerScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  roundEl.textContent = "1";
  historyEl.innerHTML = "";
  resultEl.textContent = "Pick your weapon below.";
  resultEl.className = "result";
  matchResultEl.textContent = "";
  matchResultEl.className = "result";
  setButtons(false);
}

buttons.forEach((button) => {
  button.addEventListener("click", () => play(button.dataset.choice, button));
});
// After a keyboard reset, move focus to the first choice so the next round
// can start at once. Mouse/touch resets keep focus where it is, so Space
// or Enter cannot immediately play rock by accident.
document.getElementById("reset").addEventListener("click", (event) => {
  const keyboard = event.currentTarget.matches(":focus-visible");
  reset();
  if (keyboard) buttons[0].focus();
});


// One held Enter or Space press must count as one activation. Without
// this, repeats re-trigger the button focus returns to after a reveal
// (held Space arms it; releasing clicks it), replaying or resetting.
[...buttons, document.getElementById("reset")].forEach((button) => {
  button.addEventListener("keydown", (event) => {
    if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
  });
});

// Keyboard shortcuts documented in the README: 1/2/3 pick a hand, R resets.
document.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  const index = ["1", "2", "3"].indexOf(event.key);
  if (index !== -1) {
    const button = buttons[index];
    play(button.dataset.choice, button);
  } else if (event.key.toLowerCase() === "r") {
    reset();
    if (!buttons.includes(document.activeElement)) buttons[0].focus();
  }    
});
