function startTimer(durationSeconds) {
  const hoursEl = document.getElementById("timerHours");
  const minsEl = document.getElementById("timerMinutes");
  const secsEl = document.getElementById("timerSeconds");
  if (!hoursEl || !minsEl || !secsEl) return;

  let remaining = durationSeconds;

  function padTwo(num) {
    return num < 10 ? "0" + num : String(num);
  }

  function tick() {
    const hrs = Math.floor(remaining / 3600);
    const mins = Math.floor((remaining % 3600) / 60);
    const secs = remaining % 60;

    hoursEl.textContent = padTwo(hrs);
    minsEl.textContent = padTwo(mins);
    secsEl.textContent = padTwo(secs);

    if (remaining > 0) {
      remaining--;
    } else {
      remaining = durationSeconds;
    }
  }

  tick();
  setInterval(tick, 1000);
}

document.addEventListener("DOMContentLoaded", function () {
  startTimer(5 * 3600 + 42 * 60 + 19);
});