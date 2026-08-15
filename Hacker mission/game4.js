/* =========================================
   HACKER MISSION SIMULATOR
   MISSION 04 - MEMORY CHALLENGE
========================================= */


/* =========================================
   MEMORY CODE
========================================= */

const memoryCode = "58321";


/* =========================================
   ELEMENTS
========================================= */

const memorySequence =
    document.getElementById(
        "memory-sequence"
    );


const memoryStatus =
    document.getElementById(
        "memory-status"
    );


const answerInput =
    document.getElementById(
        "memory-answer"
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
   MEMORY TIMER
========================================= */

let countdown = 5;


const timer =
    setInterval(
        function () {

            countdown--;

            if (memoryStatus) {

                memoryStatus.textContent =
                    "Sequence disappears in " +
                    countdown +
                    "...";

            }


            if (countdown <= 0) {

                clearInterval(timer);

                hideMemoryCode();

            }

        },
        1000
    );



/* =========================================
   HIDE MEMORY CODE
========================================= */

function hideMemoryCode() {

    memorySequence.textContent =
        "?????";


    memoryStatus.textContent =
        "🔒 SEQUENCE LOCKED. ENTER THE CODE.";


    answerInput.disabled =
        false;


    submitButton.disabled =
        false;


    answerInput.focus();

}



/* =========================================
   SUBMIT MEMORY CODE
========================================= */

submitButton.addEventListener(
    "click",
    function () {


        const answer =
            answerInput.value.trim();



        /* ---------- EMPTY ---------- */

        if (answer === "") {

            message.textContent =
                "⚠ PLEASE ENTER THE MEMORY CODE.";

            message.className =
                "error-message";

            return;

        }



        /* =====================================
           CORRECT
        ===================================== */

        if (answer === memoryCode) {


            /* ---------- ADD XP ---------- */

            score += 250;



            /* ---------- SAVE SCORE ---------- */

            localStorage.setItem(
                "hms_score",
                score
            );



            /* ---------- COMPLETE MISSION 4 ---------- */

            if (
                !completedMissions.includes(4)
            ) {

                completedMissions.push(4);

            }



            /* ---------- SAVE MISSIONS ---------- */

            localStorage.setItem(
                "hms_completed_missions",
                JSON.stringify(
                    completedMissions
                )
            );



            /* ---------- UNLOCK MISSION 5 ---------- */

            localStorage.setItem(
                "hms_current_mission",
                "5"
            );


            localStorage.setItem(
                "mission5Unlocked",
                "true"
            );



            /* ---------- SUCCESS ---------- */

            message.textContent =
                "✅ MEMORY VERIFIED! +250 XP";

            message.className =
                "success-message";



            /* ---------- UPDATE SCORE ---------- */

            if (scoreElement) {

                scoreElement.textContent =
                    score;

            }



            /* ---------- DISABLE ---------- */

            answerInput.disabled =
                true;


            submitButton.disabled =
                true;



            /* ---------- NEXT MISSION ---------- */

            setTimeout(
                function () {

                    window.location.href =
                        "game5.html";

                },
                1500
            );

        }



        /* =====================================
           WRONG
        ===================================== */

        else {

            score -= 20;


            localStorage.setItem(
                "hms_score",
                score
            );


            message.textContent =
                "❌ WRONG MEMORY CODE! -20 XP. TRY AGAIN.";

            message.className =
                "error-message";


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
                "💡 HINT: The code contains 5 digits. Think carefully about the sequence you saw.";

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