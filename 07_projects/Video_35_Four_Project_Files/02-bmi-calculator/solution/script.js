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
