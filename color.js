const clickSound = new Audio("sounds/click.mp3");
const successSound = new Audio("sounds/success.mp3");

let grid = document.getElementById("grid");
let score = 0, size = 3;

function rand() { return Math.floor(Math.random() * 200); }

function create() {
  grid.innerHTML = "";
  let total = size * size;
  let diff = Math.floor(Math.random() * total);
  let r = rand(), g = rand(), b = rand();

  for (let i = 0; i < total; i++) {
    let d = document.createElement("div");
    let c = `rgb(${r},${g},${b})`;
    d.style.background = c;

    if (i === diff) {
      d.style.background = `rgb(${r + 10},${g + 10},${b + 10})`;
    }

    d.onclick = () => {
      clickSound.play();
      if (i === diff) {
        successSound.play();
        score++;
        if (score % 3 == 0) size++;
        if (score == 25) alert("Pro!");
        if (score == 50) alert("Legend!");
        if (score == 100) alert("Ultra Legend");
        document.getElementById("score").innerText = score;
        create();
      } else alert("Wrong");
    };

    grid.appendChild(d);
  }
}
create();
