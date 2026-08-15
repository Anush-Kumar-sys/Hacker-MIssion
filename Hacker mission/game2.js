/* =========================================
   HACKER MISSION SIMULATOR
   MISSION 02 - PASSWORD LOGIC
========================================= */


/* ---------- CORRECT ANSWER ---------- */

const correctAnswer = "254";


/* ---------- ELEMENTS ---------- */

const answerInput =
    document.getElementById("password");

const submitButton =
    document.getElementById("submit-button");

const message =
    document.getElementById("message");

const agentNameElement =
    document.getElementById("agent-name");

const scoreElement =
    document.getElementById("agent-score");


/* ---------- LOAD PLAYER DATA ---------- */

const agentName =
    localStorage.getItem("hms_agent_name");

let score =
    Number(localStorage.getItem("hms_score")) || 0;

let completedMissions =
    JSON.parse(
        localStorage.getItem("hms_completed_missions")
    ) || [];


/* ---------- CHECK AGENT ---------- */

if (!agentName) {

    window.location.href = "index.html";

}


/* ---------- DISPLAY PLAYER ---------- */

if (agentNameElement) {

    agentNameElement.textContent =
        agentName;

}


if (scoreElement) {

    scoreElement.textContent =
        score;

}


/* =========================================
   SUBMIT PASSWORD
========================================= */

submitButton.addEventListener(
    "click",
    function () {

        const answer =
            answerInput.value.trim();


        /* ---------- EMPTY ANSWER ---------- */

        if (answer === "") {

            message.textContent =
                "⚠ PLEASE ENTER THE PASSWORD.";

            message.className =
                "error-message";

            return;

        }


        /* =====================================
           CORRECT PASSWORD
        ===================================== */

        if (answer === correctAnswer) {


            /* ---------- ADD XP ---------- */

            score += 150;


            /* ---------- SAVE SCORE ---------- */

            localStorage.setItem(
                "hms_score",
                score
            );


            /* ---------- COMPLETE MISSION 2 ---------- */

            if (
                !completedMissions.includes(2)
            ) {

                completedMissions.push(2);

            }


            /* ---------- SAVE MISSIONS ---------- */

            localStorage.setItem(
                "hms_completed_missions",
                JSON.stringify(
                    completedMissions
                )
            );


            /* ---------- UNLOCK MISSION 3 ---------- */

            localStorage.setItem(
                "hms_current_mission",
                "3"
            );

            localStorage.setItem(
                "mission3Unlocked",
                "true"
            );


            /* ---------- SUCCESS MESSAGE ---------- */

            message.textContent =
                "✅ PASSWORD ACCEPTED! +150 XP";

            message.className =
                "success-message";


            /* ---------- UPDATE SCORE ---------- */

            if (scoreElement) {

                scoreElement.textContent =
                    score;

            }


            /* ---------- DISABLE INPUT ---------- */

            answerInput.disabled = true;

            submitButton.disabled = true;


            /* ---------- GO TO MISSION 3 ---------- */

            setTimeout(
                function () {

                    window.location.href =
                        "game3.html";

                },
                1500
            );

        }


        /* =====================================
           WRONG PASSWORD
        ===================================== */

        else {

            /* ---------- REMOVE 20 POINTS ---------- */

            score -= 20;


            /* ---------- SAVE SCORE ---------- */

            localStorage.setItem(
                "hms_score",
                score
            );


            /* ---------- SHOW ERROR ---------- */

            message.textContent =
                "❌ WRONG PASSWORD! -20 XP. TRY AGAIN.";

            message.className =
                "error-message";


            /* ---------- UPDATE SCORE ---------- */

            if (scoreElement) {

                scoreElement.textContent =
                    score;

            }

        }

    }
);


/* =========================================
   ENTER KEY
========================================= */

answerInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            submitButton.click();

        }

    }
);


/* =========================================
   HINT BUTTON
========================================= */

const hintButton =
    document.getElementById("hint-button");

if (hintButton) {

    hintButton.addEventListener(
        "click",
        function () {

            message.textContent =
                "💡 HINT: Start with 2, add 3, then subtract 1.";

            message.className =
                "hint-message";

        }
    );

}


/* =========================================
   MISSIONS BUTTON
========================================= */

const missionsButton =
    document.getElementById("missions-button");

if (missionsButton) {

    missionsButton.addEventListener(
        "click",
        function () {

            window.location.href =
                "missions.html";

        }
    );

}


/* =========================================
   EXIT BUTTON
========================================= */

const exitButton =
    document.getElementById("exit-button");

if (exitButton) {

    exitButton.addEventListener(
        "click",
        function () {

            window.location.href =
                "index.html";

        }
    );

}