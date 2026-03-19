const minutesLabel=document.getElementById('minutes');
const secondLabel=document.getElementById('second');
const milisecondLabel=document.getElementById('milisecond');

const startButton=document.getElementById('startbtn');
const stopButton=document.getElementById('stopbtn');
const pauseButton=document.getElementById('pausebtn');
const resetButton=document.getElementById('resetbtn');

const lapList=document.getElementById('laplist');

/// stopwatch variables

let minutes=0;
let second=0;
let milisecond=0;
let interval;

startButton.addEventListener('click',startTimer);
stopButton.addEventListener('click',stopTimer);
pauseButton.addEventListener('click',pauseTimer);
resetButton.addEventListener('click',resetTimer);

function startTimer(){
    interval=setInterval(updateTimer,10);
    startButton.disabled=true;
}

function stopTimer(){
    clearInterval(interval);
    addToLapList();
    resetTimerData();
    startButton.disabled=false;
}

function pauseTimer(){
    clearInterval(interval);
    startButton.disabled=false;
}

function resetTimer(){
    clearInterval(interval);
    resetTimerData();
    startButton.disabled=false;
}

function updateTimer(){
    milisecond++;
    if(milisecond===100){
        milisecond=0;
        second++;
        if(second===60){
            second=0;
            minutes++;
        }
    }
    displayTimer();
}
function displayTimer(){
    milisecondLabel.textContent = padTime(milisecond);
    secondLabel.textContent = padTime(second);
    minutesLabel.textContent = padTime(minutes);
}
function padTime(time){
    return time.toString().padStart(2,'0');
}

function resetTimerData(){
    minutes=0;
    second=0;
    milisecond=0;
    displayTimer();
}

function addToLapList(){
    const lapTime = `${padTime(minutes)}:${padTime(second)}:${padTime(milisecond)}`;
    const listItem = document.createElement('li');
    listItem.innerHTML = `<span>Lap ${lapList.childElementCount + 1}: </span>${lapTime}`;
    lapList.appendChild(listItem);
}