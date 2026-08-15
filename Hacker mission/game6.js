/* =========================================
   HACKER MISSION SIMULATOR
   MISSION 06 - LOGIC LOCK
========================================= */


/* =========================================
   CORRECT ANSWER
========================================= */

const correctAnswer = "55";


/* =========================================
   ELEMENTS
========================================= */

const answerInput =
    document.getElementById(
        "logic-code"
    );


const submitButton =
    document.getElementById(
        "submit-button"
    );


const message =
    document.getElementById(
        "message"
    );


const agentNameElement =
    document.getElementById(
        "agent-name"
    );


const scoreElement =
    document.getElementById(
        "agent-score"
    );


const missionStatus =
    document.getElementById(
        "mission-status"
    );


/* =========================================
   LOAD PLAYER DATA
========================================= */

const agentName =
    localStorage.getItem(
        "hms_agent_name"
    );


let score =
    Number(
        localStorage.getItem(
            "hms_score"
        )
    ) || 0;


let completedMissions =
    JSON.parse(
        localStorage.getItem(
            "hms_completed_missions"
        )
    ) || [];


/* =========================================
   CHECK AGENT
========================================= */

if (!agentName) {

    window.location.href =
        "index.html";

}


/* =========================================
   DISPLAY PLAYER
========================================= */

if (agentNameElement) {

    agentNameElement.textContent =
        agentName;

}


if (scoreElement) {

    scoreElement.textContent =
        score;

}


/* =========================================
   SUBMIT LOGIC CODE
========================================= */

submitButton.addEventListener(
    "click",
    function () {


        const answer =
            answerInput.value.trim();


        /* =====================================
           EMPTY ANSWER
        ===================================== */

        if (answer === "") {

            message.textContent =
                "⚠ ENTER THE FINAL LOCK CODE.";

            message.className =
                "error-message";

            return;

        }


        /* =====================================
           CORRECT ANSWER
        ===================================== */

        if (answer === correctAnswer) {


            /* ---------- ADD XP ---------- */

            score += 500;


            /* ---------- SAVE SCORE ---------- */

            localStorage.setItem(
                "hms_score",
                score
            );


            /* ---------- COMPLETE MISSION 6 ---------- */

            if (
                !completedMissions.includes(6)
            ) {

                completedMissions.push(6);

            }


            /* ---------- SAVE MISSIONS ---------- */

            localStorage.setItem(
                "hms_completed_missions",
                JSON.stringify(
                    completedMissions
                )
            );


            /* ---------- MARK CAMPAIGN COMPLETE ---------- */

            localStorage.setItem(
                "hms_current_mission",
                "6"
            );


            localStorage.setItem(
                "allMissionsCompleted",
                "true"
            );


            /* ---------- SUCCESS MESSAGE ---------- */

            message.textContent =
                "🔓 LOGIC LOCK CRACKED! +500 XP";

            message.className =
                "success-message";


            /* ---------- UPDATE SCORE ---------- */

            if (scoreElement) {

                scoreElement.textContent =
                    score;

            }


            /* ---------- UPDATE STATUS ---------- */

            if (missionStatus) {

                missionStatus.textContent =
                    "COMPLETED";

            }


            /* ---------- DISABLE INPUT ---------- */

            answerInput.disabled =
                true;


            submitButton.disabled =
                true;


            /* =================================
               GO TO RESULT PAGE
            ================================= */

            setTimeout(
                function () {

                    window.location.href =
                        "result.html";

                },
                1500
            );

        }


        /* =====================================
           WRONG ANSWER
        ===================================== */

        else {


            /* ---------- REMOVE XP ---------- */

            score -= 20;


            /* ---------- SAVE SCORE ---------- */

            localStorage.setItem(
                "hms_score",
                score
            );


            /* ---------- ERROR ---------- */

            message.textContent =
                "❌ WRONG LOCK CODE! -20 XP. TRY AGAIN.";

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
    document.getElementById(
        "hint-button"
    );


if (hintButton) {

    hintButton.addEventListener(
        "click",
        function () {

            message.textContent =
                "💡 HINT: 2×5, 3×7, 4×9, so 5×11.";

            message.className =
                "hint-message";

        }
    );

}


/* =========================================
   MISSIONS BUTTON
========================================= */

const missionsButton =
    document.getElementById(
        "missions-button"
    );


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
    document.getElementById(
        "exit-button"
    );


if (exitButton) {

    exitButton.addEventListener(
        "click",
        function () {

            window.location.href =
                "index.html";

        }
    );

}