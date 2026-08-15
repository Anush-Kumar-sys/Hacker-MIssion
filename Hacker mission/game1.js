/* =========================================
   HACKER MISSION SIMULATOR
   GAME 1 - MISSION 01
========================================= */


/* ---------- CORRECT ANSWER ---------- */

const correctAnswer = "16";


/* ---------- ELEMENTS ---------- */

const answerInput =
    document.getElementById("answer");

const submitButton =
    document.getElementById("submit-answer");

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
   SUBMIT ANSWER
========================================= */

submitButton.addEventListener(
    "click",
    function () {

        const answer =
            answerInput.value.trim();


        /* ---------- EMPTY ANSWER ---------- */

        if (answer === "") {

            message.textContent =
                "⚠ PLEASE ENTER AN ANSWER.";

            message.className =
                "error-message";

            return;
        }


        /* =====================================
           CORRECT ANSWER
        ===================================== */

        if (answer === correctAnswer) {

            /* +100 POINTS */

            score += 100;


            /* SAVE SCORE */

            localStorage.setItem(
                "hms_score",
                score
            );


            /* COMPLETE MISSION 1 */

            if (
                !completedMissions.includes(1)
            ) {

                completedMissions.push(1);

            }


            /* SAVE COMPLETED MISSIONS */

            localStorage.setItem(
                "hms_completed_missions",
                JSON.stringify(
                    completedMissions
                )
            );


            /* UNLOCK MISSION 2 */

            localStorage.setItem(
                "hms_current_mission",
                "2"
            );


            /* OPTIONAL FLAG */

            localStorage.setItem(
                "mission2Unlocked",
                "true"
            );


            /* SHOW SUCCESS */

            message.textContent =
                "✅ CORRECT! +100 POINTS";

            message.className =
                "success-message";


            /* UPDATE SCORE */

            if (scoreElement) {

                scoreElement.textContent =
                    score;

            }


            /* DISABLE INPUT */

            answerInput.disabled = true;

            submitButton.disabled = true;


            /* GO TO MISSION 2 */

            setTimeout(
                function () {

                    window.location.href =
                        "game2.html";

                },
                1500
            );

        }


        /* =====================================
           WRONG ANSWER
        ===================================== */

        else {

            /* -20 POINTS */

            score -= 20;


            /* SAVE SCORE */

            localStorage.setItem(
                "hms_score",
                score
            );


            /* SHOW WRONG ANSWER */

            message.textContent =
                "❌ WRONG! -20 POINTS. TRY AGAIN.";

            message.className =
                "error-message";


            /* UPDATE SCORE */

            if (scoreElement) {

                scoreElement.textContent =
                    score;

            }


            /*
               IMPORTANT:
               DO NOT GO TO MISSION 2.
               Player stays on Mission 1.
            */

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
