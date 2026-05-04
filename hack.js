const code = document.getElementById("code");

let text = "";
let chars = "01#$%&@";

setInterval(() => {
  let line = "";
  for (let i = 0; i < 60; i++) {
    line += chars[Math.floor(Math.random() * chars.length)];
  }
  text += line + "\n";

  code.innerText = text;
}, 50);

function goNext() {
  window.location.href = "countdown.html";
}