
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


/* =========================
   GAME VARIABLES
========================= */

let timeLeft = 10;
let countdown = null;
let gameStarted = false;

// 1% winning chance
const winningChance = 0.01;


/* =========================
   YES BUTTON
========================= */

yesBtn.addEventListener("click", function () {

    questionSection.classList.add("hidden");

    challengeSection.classList.remove("hidden");

    gameStarted = true;

    timeLeft = 10;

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

// The button escapes 99% of the time.
// It stays still 1% of the time.

surpriseBtn.addEventListener("pointerenter", function (event) {

    if (!gameStarted) return;

    if (event.pointerType === "mouse") {

        if (Math.random() >= winningChance) {

            moveButton();

        }

        // If the random result is below 0.01,
        // the button stays still and can be clicked.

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

    // If the mouse successfully clicks
    // the button, the player wins.

    if (winningChance > 0) {

        winGame();

    }

});


/* =========================
   TRY AGAIN BUTTON
========================= */

tryAgainBtn.addEventListener("click", function () {

    timeoutModal.classList.add("hidden");

    challengeSection.classList.add("hidden");

    // Show the grand Christmas greeting

    finalSection.classList.remove("hidden");

    mainFooter.classList.add("hidden");

});


/* =========================
   WINNER CONTINUE BUTTON
========================= */

successBtn.addEventListener("click", function () {

    successModal.classList.add("hidden");

    challengeSection.classList.add("hidden");

    finalSection.innerHTML = `

        <div class="final-icon">🎁❤️</div>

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

        <p class="final-message">

            OMG! You actually caught the surprise!

            <br><br>

            Congratulations! You're officially
            the luckiest person this Christmas!

            <br><br>

            May your life always be filled with
            happiness, love and beautiful memories.

            ❤️

        </p>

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
