const clickSound = new Audio("sounds/click.mp3");
const successSound = new Audio("sounds/success.mp3");

let box = document.getElementById("box");
let result = document.getElementById("result");
let start, wait = true;

function startGame() {
  box.style.background = "red";
  wait = true;
  setTimeout(() => {
    box.style.background = "green";
    start = Date.now();
    wait = false;
  }, Math.random() * 3000 + 1000);
}

box.onclick = function () {
  clickSound.play();
  if (wait) { result.innerText = "Too early"; return; }
  let time = Date.now() - start;
  successSound.play();
  result.innerText = time + " ms";
}
startGame();
