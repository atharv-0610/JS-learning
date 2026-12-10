const clock = document.querySelector("#clock");

function showTime() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString();
}

showTime();
setInterval(showTime, 1000);
