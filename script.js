let timer;
let isRunning = false;
let milliseconds = 0, seconds = 0, minutes = 0, hours = 0;

const display = document.getElementById("display");
const startStopBtn = document.getElementById("startStop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapsList = document.getElementById("lapsList");

// Format time
function formatTime() {
  return (
    (hours < 10 ? "0" + hours : hours) + " : " +
    (minutes < 10 ? "0" + minutes : minutes) + " : " +
    (seconds < 10 ? "0" + seconds : seconds) + " : " +
    (milliseconds < 10 ? "0" + milliseconds : milliseconds)
  );
}

// Update stopwatch
function updateTime() {
  milliseconds++;
  if (milliseconds === 100) {
    milliseconds = 0;
    seconds++;
  }
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }
  display.innerText = formatTime();
}

// Start/Pause
startStopBtn.addEventListener("click", () => {
  if (!isRunning) {
    timer = setInterval(updateTime, 10);
    startStopBtn.innerText = "⏸ Pause";
    isRunning = true;
  } else {
    clearInterval(timer);
    startStopBtn.innerText = "▶ Start";
    isRunning = false;
  }
});

// Reset
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  milliseconds = seconds = minutes = hours = 0;
  display.innerText = "00 : 00 : 00 : 00";
  startStopBtn.innerText = "▶ Start";
  lapsList.innerHTML = "";
});

// Lap
lapBtn.addEventListener("click", () => {
  if (isRunning) {
    let li = document.createElement("li");
    li.innerText = formatTime();
    lapsList.appendChild(li);
  }
});