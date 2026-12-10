// Build the guessing game one step at a time.
// Complete one step, save, refresh the browser, and test before continuing.

const maxGuesses = 10;
const guesses = [];
// STEP 1: Create a variable named secret. Start with 42 while testing.
// Later, replace 42 with a function that returns a random integer from 1 to 100.

const form = document.querySelector("#guess-form");
const input = document.querySelector("#guess");
const feedback = document.querySelector("#feedback");
// STEP 2: Select #remaining, #history, #submit-guess and #restart as well.

function checkGuess(event) {
  event.preventDefault(); // Submitting the form should keep the current round.
  // STEP 3: Read input.value, trim it and convert it using Number().
  // Reject a blank, fraction, or number outside 1 to 100 before counting a turn.
  // STEP 4: Push the valid guess into guesses. Update the history and remaining count.
  // STEP 5: Check for a win first, then for 10 guesses used.
  // Otherwise show "Too low" or "Too high". Clear the input ready for the next guess.
  feedback.textContent = "Your form works. Now add the guess checks in script.js.";
}

form.addEventListener("submit", checkGuess);
// STEP 6: When the round ends, disable the input and show Play again.
// On its click, choose a new secret, clear the history and reset the controls.

