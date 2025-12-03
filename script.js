const start = document.getElementById('start');
const stop = document.getElementById('stop');
const reset = document.getElementById('reset');
const display = document.getElementById('timer');

let timeleft = 1500; // 25 minutes in seconds
let timerInterval = null;

const updateDisplay = () => {
    const minutes = Math.floor(timeleft / 60);
    const seconds = timeleft % 60;
    
    timer.innerHTML = 
    `${minutes.toString().padStart(2, '0')}:
    ${seconds.toString().padStart(2, '0')}`;
};

const startTimer = () => {
  interval = setInterval(() => {
    if (timeleft > 0) {
      timeleft--;
      updateDisplay();
    } else {
      clearInterval(interval);
      alert("Time's up!");
      timeleft = 1500; // reset to 25 minutes
      updateDisplay();
    }
  }, 1000);
};

const stopTimer = () => {
  clearInterval(interval);
};

const resetTimer = () => {
  clearInterval(interval);
  timeleft = 1500; // reset to 25 minutes
  updateDisplay();
};
start.addEventListener('click', startTimer);
stop.addEventListener('click', stopTimer);
reset.addEventListener('click', resetTimer);

