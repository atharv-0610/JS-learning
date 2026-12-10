// One round keeps one secret and a history of valid guesses.
const maxGuesses = 10;
let secret = pickNumber();
const guesses = [];

const form = document.querySelector("#guess-form");
const input = document.querySelector("#guess");
const remaining = document.querySelector("#remaining");
const historyText = document.querySelector("#history");
const feedback = document.querySelector("#feedback");
const submitButton = document.querySelector("#submit-guess");
const restartButton = document.querySelector("#restart");

function pickNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

function showProgress() {
  remaining.textContent = maxGuesses - guesses.length;
  historyText.textContent = guesses.length ? guesses.join(", ") : "None yet";
}

function finishRound(message) {
  feedback.textContent = message;
  input.disabled = true;
  submitButton.disabled = true;
  restartButton.hidden = false;
  restartButton.focus();
}

function checkGuess(event) {
  event.preventDefault(); // Keep the browser on the current round.
  if (input.disabled) return;

  const raw = input.value.trim();
  const guess = Number(raw);
  if (raw === "" || !Number.isInteger(guess) || guess < 1 || guess > 100) {
    feedback.textContent = "Enter a whole number from 1 to 100. You still have the same number of guesses.";
    input.focus();
    return;
  }

  guesses.push(guess);
  showProgress();
  input.value = "";

  // Test for a win first: the last allowed guess can still be correct.
  if (guess === secret) {
    finishRound("Correct! The number was " + secret + ". You found it in " + guesses.length + (guesses.length === 1 ? " guess." : " guesses."));
  } else if (guesses.length === maxGuesses) {
    finishRound("Out of guesses. The hidden number was " + secret + ".");
  } else {
    feedback.textContent = guess < secret ? "Too low. Try a higher number." : "Too high. Try a lower number.";
    input.focus();
  }
}

function startRound() {
  secret = pickNumber();
  guesses.length = 0;
  showProgress();
  feedback.textContent = "Enter your first guess.";
  input.value = "";
  input.disabled = false;
  submitButton.disabled = false;
  restartButton.hidden = true;
  input.focus();
}

form.addEventListener("submit", checkGuess);
restartButton.addEventListener("click", startRound);

