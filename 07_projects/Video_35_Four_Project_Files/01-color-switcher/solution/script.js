const swatches = document.querySelectorAll(".swatch");
const selection = document.querySelector("#selection");

swatches.forEach(function (button) {
  button.addEventListener("click", function () {
    document.body.style.backgroundColor = button.id;
    selection.textContent = "Selected colour: " + button.textContent;
  });
});
