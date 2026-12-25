
/* =========================
   GET HTML ELEMENTS
========================= */

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const questionSection = document.getElementById("questionSection");
const challengeSection = document.getElementById("challengeSection");
const finalSection = document.getElementById("finalSection");

const timerDisplay = document.getElementById("timer");

const surpriseBtn = document.getElementById("surpriseBtn");
const playArea = document.getElementById("playArea");

const timeoutModal = document.getElementById("timeoutModal");
const successModal = document.getElementById("successModal");

const tryAgainBtn = document.getElementById("tryAgainBtn");
const successBtn = document.getElementById("successBtn");

const mainFooter = document.getElementById("mainFooter");

const christmasMusic = document.getElementById("christmasMusic");
const musicBtn = document.getElementById("musicBtn");


/* =========================
   GAME VARIABLES
========================= */

let timeLeft = 5;
let countdown = null;
let gameStarted = false;

// 1% winning chance for touch attempts
const winningChance = 0.01;


/* =========================
   CHRISTMAS MUSIC
========================= */

let musicPlaying = false;

async function playMusic() {

    try {

        await christmasMusic.play();

        musicPlaying = true;

        musicBtn.textContent = "🔊 Music ON";

    } catch (error) {

        musicPlaying = false;

        musicBtn.textContent = "🔇 Music OFF";

        console.log("Music playback failed:", error);

    }

}


function pauseMusic() {

    christmasMusic.pause();

    musicPlaying = false;

    musicBtn.textContent = "🔇 Music OFF";

}


// Music ON/OFF button
musicBtn.addEventListener("click", function () {

    if (musicPlaying) {

        pauseMusic();

    } else {

        playMusic();

    }

});


// Keep button text synchronized
christmasMusic.addEventListener("play", function () {

    musicPlaying = true;

    musicBtn.textContent = "🔊 Music ON";

});

christmasMusic.addEventListener("pause", function () {

    musicPlaying = false;

    musicBtn.textContent = "🔇 Music OFF";

});


/* =========================
   YES BUTTON
========================= */

yesBtn.addEventListener("click", function () {

    questionSection.classList.add("hidden");

    challengeSection.classList.remove("hidden");

    // Start Jingle Bells
    playMusic();

    gameStarted = true;

    timeLeft = 5;

    timerDisplay.textContent = timeLeft;

    moveButton();

    clearInterval(countdown);

    countdown = setInterval(function () {

        timeLeft--;

        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(countdown);

            gameStarted = false;

            timeoutModal.classList.remove("hidden");

        }

    }, 1000);

});


/* =========================
   NO BUTTON
========================= */

noBtn.addEventListener("click", function () {

    questionSection.innerHTML = `

        <h2>Oh no! 🥺</h2>

        <p class="question">
            Are you sure? Christmas surprises
            are special! 🎁
        </p>

        <button class="yes-btn" onclick="location.reload()">
            Let me think again ❤️
        </button>

    `;

});


/* =========================
   MOVE SURPRISE BUTTON
========================= */

function moveButton() {

    if (!gameStarted) return;

    const areaWidth = playArea.clientWidth;

    const areaHeight = playArea.clientHeight;

    const buttonWidth = surpriseBtn.offsetWidth;

    const buttonHeight = surpriseBtn.offsetHeight;

    const maxX = Math.max(0, areaWidth - buttonWidth);

    const maxY = Math.max(0, areaHeight - buttonHeight);

    const randomX = Math.random() * maxX;

    const randomY = Math.random() * maxY;

    surpriseBtn.style.left = randomX + "px";

    surpriseBtn.style.top = randomY + "px";

    surpriseBtn.style.transform = "none";

}


/* =========================
   WINNING FUNCTION
========================= */

function winGame() {

    if (!gameStarted) return;

    gameStarted = false;

    clearInterval(countdown);

    challengeSection.classList.add("hidden");

    successModal.classList.remove("hidden");

}


/* =========================
   MOUSE CHALLENGE
========================= */

surpriseBtn.addEventListener("pointerenter", function (event) {

    if (!gameStarted) return;

    if (event.pointerType === "mouse") {

        if (Math.random() >= winningChance) {

            moveButton();

        }

    }

});


/* =========================
   TOUCH CHALLENGE
========================= */

surpriseBtn.addEventListener("pointerdown", function (event) {

    if (!gameStarted) return;

    if (event.pointerType === "touch") {

        event.preventDefault();

        if (Math.random() < winningChance) {

            winGame();

        } else {

            moveButton();

        }

    }

});


/* =========================
   CLICK SURPRISE BUTTON
========================= */

surpriseBtn.addEventListener("click", function () {

    if (!gameStarted) return;

    // Only mouse clicks reach this point.
    // Touch attempts are handled by pointerdown.

    if (gameStarted) {

        winGame();

    }

});


/* =========================
   TRY AGAIN BUTTON
========================= */

tryAgainBtn.addEventListener("click", function () {

    timeoutModal.classList.add("hidden");

    challengeSection.classList.add("hidden");

    // Show Christmas greeting after losing

    finalSection.classList.remove("hidden");

    mainFooter.classList.add("hidden");

});


/* =========================
   WINNER CONTINUE BUTTON
========================= */

successBtn.addEventListener("click", function () {

    successModal.classList.add("hidden");

    challengeSection.classList.add("hidden");

    // Special Christmas wish for the winner

    finalSection.innerHTML = `

        <div class="final-icon">🎁🎅❤️</div>

        <p class="subtitle">
            YOU ARE THE LUCKY ONE!
        </p>

        <h1 class="big-christmas">
            MERRY<br>
            CHRISTMAS!
        </h1>

        <div class="christmas-decoration">
            ✨ 🎁 ❄️ 🎄 ❄️ 🎁 ✨
        </div>

        <div class="final-message">

            <h2>You got it! 😁😂</h2>

            <br>

            <h2>
                Now Bilal Sir will give you
                one more treat! 🎁
            </h2>

            <br>

            <h2>
                Go ahead and request him! 😂❤️
            </h2>

            <br><br>

            May your Christmas be filled with
            happiness, love, laughter and
            beautiful memories.

            <br><br>

            Keep smiling, keep shining and
            enjoy every little moment of life!

        </div>

        <div class="final-christmas">
            With lots of love ❤️
        </div>

        <p class="footer">
            Have a magical Christmas! 🎄
        </p>

    `;

    finalSection.classList.remove("hidden");

    mainFooter.classList.add("hidden");

});


/* =========================
   CREATE SNOWFLAKES
========================= */

function createSnowflakes() {

    const snowContainer = document.getElementById("snow");

    for (let i = 0; i < 45; i++) {

        const snowflake = document.createElement("div");

        snowflake.className = "snowflake";

        snowflake.innerHTML = "❄";

        snowflake.style.left =
            Math.random() * 100 + "vw";

        snowflake.style.fontSize =
            Math.random() * 15 + 10 + "px";

        snowflake.style.animationDuration =
            Math.random() * 5 + 5 + "s";

        snowflake.style.animationDelay =
            Math.random() * 5 + "s";

        snowContainer.appendChild(snowflake);

    }

}


/* =========================
   START SNOWFALL
========================= */

createSnowflakes();
