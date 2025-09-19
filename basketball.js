let homescore = document.getElementById("home-score");
let guestscore = document.getElementById("guest-score");
const buttonContainer = document.getElementById("container");

function updateScore(scoreElement, increment) {
  scoreElement.textContent = Number(scoreElement.textContent) + increment;
}

buttonContainer.addEventListener("click", function (event) {
  if (event.target.tagName === "BUTTON") {
    // Ensure event button was clicked
    const clickedButtonId = event.target.id;

    if (clickedButtonId.startsWith("guest+")) {
      const increment = Number(clickedButtonId.split("+")[1]);
      updateScore(guestscore, increment);
    } else if (clickedButtonId.startsWith("home+")) {
      const increment = Number(clickedButtonId.split("+")[1]);
      updateScore(homescore, increment);
    }
  }
});
