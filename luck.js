const clickSound = new Audio("sounds/click.mp3");

function check() {
  clickSound.play();

  let res = document.getElementById("res");
  let body = document.body;

  let final = Math.floor(Math.random() * 100);
  let i = 0;

  let interval = setInterval(() => {
    res.innerText = i + "%";

    body.style.background = `rgb(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)})`;

    i++;

    if (i >= final) {
      clearInterval(interval);

      if (final > 70) {
        body.style.background = "green";
      } else if (final > 40) {
        body.style.background = "orange";
      } else {
        body.style.background = "red";
      }
    }


  }, 20);
}
