let totalSeconds = 300;
    let secondsLeft = 300;
    let timerInterval = null;

    function countdown() {
      secondsLeft = secondsLeft - 1;
      updateDisplay();

      if (secondsLeft <= 0) {
        stopTimer();
        document.getElementById("statusText").innerText = "BLAST";
        document.getElementById("boomMsg").style.display = "block";
        document.getElementById("timerDisplay").style.color = "#ff0000";
      }
    }

    function updateDisplay() {
      let minutes = Math.floor(secondsLeft / 60);
      let seconds = secondsLeft % 60;
      let secString = seconds < 10 ? "0" + seconds : "" + seconds;
      let minString = minutes < 10 ? "0" + minutes : "" + minutes;

      document.getElementById("timerDisplay").innerText = minString + ":" + secString;
    }

    function startTimer() {
      if (timerInterval !== null) return;
      if (secondsLeft <= 0) return;

      document.getElementById("statusText").innerText = "COUNTING DOWN...";
      document.getElementById("boomMsg").style.display = "none";

      timerInterval = setInterval(countdown, 1000);
    }

    function stopTimer() {
      clearInterval(timerInterval);
      timerInterval = null;

      if (secondsLeft > 0) {
        document.getElementById("statusText").innerText = "PAUSED";
      }
    }

    function resetTimer() {
      stopTimer();
      secondsLeft = totalSeconds;
      updateDisplay();

      document.getElementById("statusText").innerText = "READY";
      document.getElementById("boomMsg").style.display = "none";
       document.getElementById("timerDisplay").style.color = "#ff4444";
    }