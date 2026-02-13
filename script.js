let hours = 0;
let minutes = 0;
let seconds = 0;

const clock = document.querySelector(".clock");
const startBtn = document.querySelector(".start");
const stopBtn = document.querySelector(".stop");
const resetBtn = document.querySelector(".reset");

let ref = null;

function updateClock() {
  clock.innerHTML =
    `${hours.toString().padStart(2, "0")}:` +
    `${minutes.toString().padStart(2, "0")}:` +
    `${seconds.toString().padStart(2, "0")}`;
}

function stopWatch() {
  seconds++;

  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  if (minutes === 60) {
    minutes = 0;
    hours++;
  }

  updateClock();
}

startBtn.addEventListener("click", () => {
  if (!ref) {
    ref = setInterval(stopWatch, 1000);
    startBtn.disabled = true;
    stopBtn.disabled = false;
    resetBtn.disabled = false;
  }
});

stopBtn.addEventListener("click", () => {
  clearInterval(ref);
  ref = null;
  startBtn.disabled = false;
  stopBtn.disabled = true;
});

resetBtn.addEventListener("click", () => {
  clearInterval(ref);
  ref = null;

  hours = 0;
  minutes = 0;
  seconds = 0;

  updateClock();

  startBtn.disabled = false;
  stopBtn.disabled = true;
  resetBtn.disabled = true;
});

// initial state
stopBtn.disabled = true;
resetBtn.disabled = true;
updateClock();
