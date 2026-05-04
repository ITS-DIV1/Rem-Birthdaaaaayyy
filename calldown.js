let count = 10;
const counter = document.getElementById("counter");

let interval = setInterval(() => {
  count--;
  counter.innerText = count;

  if (count === 0) {
    clearInterval(interval);

    setTimeout(() => {
      window.location.href = "r.html"; // صفحة الاحتفال
    }, 800);
  }

}, 1000);