let startTime = 0;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function timeToString(time) {
  let hrs = Math.floor(time / 3600000);
  let mins = Math.floor((time % 3600000) / 60000);
  let secs = Math.floor((time % 60000) / 1000);
  let ms = Math.floor((time % 1000) / 10);

  return (
    (hrs < 10 ? "0" + hrs : hrs) + ":" +
    (mins < 10 ? "0" + mins : mins) + ":" +
    (secs < 10 ? "0" + secs : secs) + "." +
    (ms < 10 ? "0" + ms : ms)
  );
}

function start() {
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    display.textContent = timeToString(elapsedTime);
  }, 10);
}

function pause() {
  clearInterval(timerInterval);
}

function reset() {
  clearInterval(timerInterval);
  display.textContent = "00:00:00.00";
  elapsedTime = 0;
  lapList.innerHTML = "";
}

function lap() {
  if (elapsedTime === 0) return;

  const li = document.createElement("li");
  li.textContent = timeToString(elapsedTime);
  lapList.prepend(li);
}

document.getElementById("start").onclick = start;
document.getElementById("pause").onclick = pause;
document.getElementById("reset").onclick = reset;
document.getElementById("lap").onclick = lap;