# Video 35 · Four DOM project questions and solutions

An original practice workbook following the projects in [the class](https://www.youtube.com/watch?v=EGqHVjU-fas). [Instructor’s published code](https://github.com/hiteshchoudhary/js-hindi-youtube/blob/main/07_projects/projectsset1.md).

Open index.html for the editable workbook. For VS Code, edit a project’s starter/script.js and open its starter/index.html. The matching solution folder contains the finished page.

## 1. Colour switcher

Can you make the entire page change colour when someone clicks a swatch?

- Show four buttons: grey, white, blue and yellow.
- Make each click set the page background to the selected colour. The next click should replace it.

### Solution

```js
const swatches = document.querySelectorAll(".swatch");
const selection = document.querySelector("#selection");

swatches.forEach(function (button) {
  button.addEventListener("click", function () {
    document.body.style.backgroundColor = button.id;
    selection.textContent = "Selected colour: " + button.textContent;
  });
});
```

### How it works

- querySelectorAll collects the four swatches. forEach visits them one at a time.
- Each click handler reads its button’s ID and assigns that colour to the page. The text confirms the selection.

**Test:** Click Blue, then Yellow. The background should turn blue, then yellow, without reloading.

## 2. BMI calculator

Can you calculate BMI from a height in centimetres and a weight in kilograms?

- Read height and weight when the form is submitted.
- Reject blank, zero and negative values. Accept decimal measurements.
- Convert centimetres to metres and show the result to two decimal places without reloading.

### Solution

```js
const form = document.querySelector("#bmi-form");
const result = document.querySelector("#result");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const height = Number(document.querySelector("#height").value);
  const weight = Number(document.querySelector("#weight").value);

  if (!Number.isFinite(height) || height <= 0) {
    result.textContent = "Enter a height greater than zero.";
    return;
  }
  if (!Number.isFinite(weight) || weight <= 0) {
    result.textContent = "Enter a weight greater than zero.";
    return;
  }

  const metres = height / 100;
  const bmi = weight / (metres * metres);
  result.textContent = "BMI: " + bmi.toFixed(2);
});
```

### How it works

- preventDefault keeps the page in place. Reading inside the handler picks up the latest values.
- Convert and validate both measurements before division. Divide height by 100 to get metres, square it, and use the result to calculate BMI.

**Test:** Enter 180 cm and 72 kg. The screen should show 22.22. Change height to 0 and check that a validation message replaces the old answer.

## 3. Digital clock

Can you display the local time and keep the seconds ticking without refreshing the page?

- Show the device’s local time as soon as the page opens.
- Update the displayed time once per second.

### Solution

```js
const clock = document.querySelector("#clock");

function showTime() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString();
}

showTime();
setInterval(showTime, 1000);
```

### How it works

- showTime creates a fresh Date and writes its local time into #clock.
- The first call fills the display immediately. The interval calls the same function again roughly once per second.

**Test:** Compare the seconds with your device clock. They should advance and roll over to the next minute without a reload.

## 4. Guess the number

Can you build a game where a player gets ten chances to guess one hidden number?

- Choose one whole number from 1 to 100 at the start of each round.
- Validate input, show previous guesses and remaining attempts, and give higher/lower hints.
- End on a correct guess or the tenth valid attempt, reveal the answer and offer a new game.

### Solution

```js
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
```

### How it works

- Choose one secret per round. Keep valid guesses in an array so its length is the attempt count.
- Read and validate on submit. Only a valid guess updates the history and remaining counter.
- Check for a win first, then a loss, then give a hint. On restart, choose a new secret and reset the controls.

**Test:** With the secret fixed at 42, try 20, 70 and 42. Expect “Too low”, “Too high” and a win. Verify that an empty input costs no turn, a correct tenth guess wins, and Play again resets the history.