let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function formatTime(ms){
    let totalSeconds = Math.floor(ms / 1000);
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    let centiseconds = Math.floor((ms % 1000) / 10);

    return (
        String(minutes).padStart(2,'0') + ":" +
        String(seconds).padStart(2,'0') + ":" +
        String(centiseconds).padStart(2,'0')
    );
}

function updateTime(){
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
}

function startStop(){
    if(!running){
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateTime,10);
        running = true;
    }else{
        clearInterval(timerInterval);
        running = false;
    }
}

function resetWatch(){
    clearInterval(timerInterval);
    running = false;
    elapsedTime = 0;
    display.textContent = "00:00:00";
    laps.innerHTML = "";
}

function addLap(){
    if(!running) return;

    const li = document.createElement("li");
    li.textContent = "🏁 " + formatTime(elapsedTime);
    laps.prepend(li);
}
