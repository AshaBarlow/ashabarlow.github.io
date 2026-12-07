const answers = [
    "Always on their phone",
    "Takes the longest to text back",
    "Always goes out on the weekends",
    "forget about plans",
    "always be running slightly late",
    "forget an anniversary",
    "only one not to bring food to the potluck", 
    "Never deletes any photos",
    "Knows too many big words",
    "Can’t travel anywhere without a gps",
    "Never remembers to pay people back",
    "Doesn’t know how to cook", 
    "Never cleans their room",
    "Always awkward when ordering",
    "Only listens to 3 artists",
    "Watches Instagram reels over TikTok’s",
    "Has the most parasocial relationships",
    "Wouldn’t return a baby back to the mom",
    "Breath excessively loud when a friend is overstimulated",
    "Uses a physical calendar",
    "Pass all classes with an A",
    "Order soda when the whole table ordered water",
    "Doesn’t know parents birthdays",
    "Has friends parents phone numbers saved",
    "Needs calculator to add even numbers",
    "Can’t read a analog clock",
    "Has a large vernacular ",
    "Go on too many dates ",
    "Has no game ",
    "Dates because their lonely not for love",
    "Have 999+ unopened emails",
    "Watch YouTube shorts",
    "Has been to too many concerts",
    "Close and personal friends with a celebrity.",
    "Leave laundry in washer in dorm building ",
    "Eat somebody else’s lunch in the communal kitchen",
];

// Get DOM elements 
const bomb = document.getElementById('bomb');
const promptWindow = document.getElementById('prompt');
const timerDisplay = document.getElementById('timer-display');
const startButton = document.getElementById('start-button');
const explosionSound = new Audio('sound-effect.mp3');
    explosionSound.preload = 'auto';
const initialBombText = "Who...";

let availableAnswers = [];
let timerInterval = null;
let isTimerRunning = false;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i+1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function getNextAnswer() {
    if (availableAnswers.length === 0) {
        availableAnswers = [...answers];
        shuffle(availableAnswers);
    }
    return availableAnswers.pop()
}

function randomizePrompt() {
    if (!isTimerRunning) {
        return;
    }

    bomb.textContent = getNextAnswer();
    promptWindow.textContent = "";
}

function getRandomAnswer() { 
    const randomIndex= Math.floor(Math.random() * answers.length);
    return answers[randomIndex];
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 620;
    const mm = String(minutes).padStart(2, '0');
    const ss = String(remainingSeconds).padStart(2, '0');
    return `${mm}:${ss}`;
}

function getRandomDuration(minSeconds, maxSeconds) {
    return Math.floor(Math.random() * (maxSeconds - minSeconds + 1)) + minSeconds;
}

function playEndSound() {
    explosionSound.currentTime = 0;
    explosionSound.play().catch((err) => {
        console.warn('Could not play sound:', err);
    });
}

function startTimer() {
    clearInterval (timerInterval);
    isTimerRunning = true;
    randomizePrompt();

    explosionSound.load();

    let sec = getRandomDuration (15, 60);
    timerDisplay.textContent = formatTime(sec);

    timerInterval = setInterval(() => {
        sec--;
        if (sec >= 0) {
            timerDisplay.textContent = formatTime(sec);
        } else {
            clearInterval(timerInterval);
            timerDisplay.textContent = "Time's up!";
            playEndSound();
        }
    }, 1000);
}

function resetGame() {
    clearInterval(timerInterval);
    isTimerRunning = false;
    explosionSound.pause();
    explosionSound.currentTime = 0;
    bomb.textContent = initialBombText;
    promptWindow.textContent = "";
    timerDisplay.textContent = "";
    startButton.textContent = "begin";
}


