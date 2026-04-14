let options = [];
let wheel = document.getElementById("wheel");
let spinBtn = document.getElementById("spinBtn");

let isSpinning = false;
let currentRotation = 0;

function updateWarning() {
  let warning = document.getElementById("warning");

  if (options.length < 4) {
    warning.innerText = "⚠ Minimum 4 options required";
  } else if (options.length >= 7) {
    warning.innerText = "⚠ Max 7 options reached";
  } else {
    warning.innerText = "";
  }
}

function add() {
  let input = document.getElementById("inp");
  let value = input.value.trim();

  if (value === "") return;
  if (options.length >= 7) return;

  options.push(value);
  input.value = "";

  showList();
  drawWheel();
  updateWarning();
}

function resetAll() {
  options = [];
  wheel.innerHTML = "";
  document.getElementById("list").innerHTML = "";
  document.getElementById("res").innerText = "";
  currentRotation = 0;
  wheel.style.transform = "rotate(0deg)";
  updateWarning();
}

function showList() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  options.forEach(function (opt) {
    let li = document.createElement("li");
    li.innerText = opt;
    list.appendChild(li);
  });
}

function drawWheel() {
  wheel.innerHTML = "";

  if (options.length === 0) return;

  let angle = 360 / options.length;

  options.forEach(function (opt, i) {
    let slice = document.createElement("div");


    slice.style.background = "hsl(" + (i * 360 / options.length) + ",70%,60%)";
    slice.style.transform = "rotate(" + (i * angle) + "deg) skewY(" + (90 - angle) + "deg)";

    let text = document.createElement("span");
    text.innerText = opt;

    text.style.position = "absolute";
    text.style.left = "10px";
    text.style.top = "10px";
    text.style.transform = "rotate(" + (angle / 2) + "deg)";

    slice.appendChild(text);
    wheel.appendChild(slice);


  });
}

function spin() {
  if (isSpinning) return;

  if (options.length < 4) {
    document.getElementById("warning").innerText = "⚠ Add at least 4 options";
    return;
  }

  isSpinning = true;
  spinBtn.disabled = true;

  let randomIndex = Math.floor(Math.random() * options.length);
  let angle = 360 / options.length;

  
  let targetAngle = (randomIndex * angle) + (angle / 2);

  currentRotation = currentRotation + 360 * 5 + (360 - targetAngle);

  wheel.style.transition = "transform 3s ease-out";
  wheel.style.transform = "rotate(" + currentRotation + "deg)";

  setTimeout(function () {
    document.getElementById("res").innerText;


    isSpinning = false;
    spinBtn.disabled = false;


  }, 3000);
}

updateWarning();
