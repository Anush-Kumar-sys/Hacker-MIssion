/* =========================================
   HACKER MISSION SIMULATOR
   MISSION 03 - CODE CRACKER
========================================= */


/* ---------- CORRECT ANSWER ---------- */

const correctAnswer = "9";


/* ---------- ELEMENTS ---------- */

const answerInput =
    document.getElementById("code");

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
    Number(
        localStorage.getItem("hms_score")
    ) || 0;


let completedMissions =
    JSON.parse(
        localStorage.getItem(
            "hms_completed_missions"
        )
    ) || [];



/* ---------- CHECK AGENT ---------- */

if (!agentName) {

    window.location.href =
        "index.html";

}



/* ---------- DISPLAY AGENT ---------- */

if (agentNameElement) {

    agentNameElement.textContent =
        agentName;

}


if (scoreElement) {

    scoreElement.textContent =
        score;

}



/* =========================================
   SUBMIT CODE
========================================= */

submitButton.addEventListener(
    "click",
    function () {


        const answer =
            answerInput.value.trim();


        /* ---------- EMPTY ---------- */

        if (answer === "") {

            message.textContent =
                "⚠ PLEASE ENTER THE CODE.";

            message.className =
                "error-message";

            return;

        }



        /* =====================================
           CORRECT ANSWER
        ===================================== */

        if (answer === correctAnswer) {


            /* ---------- ADD XP ---------- */

            score += 200;


            /* ---------- SAVE SCORE ---------- */

            localStorage.setItem(
                "hms_score",
                score
            );



            /* ---------- COMPLETE MISSION 3 ---------- */

            if (
                !completedMissions.includes(3)
            ) {

                completedMissions.push(3);

            }



            /* ---------- SAVE MISSIONS ---------- */

            localStorage.setItem(
                "hms_completed_missions",
                JSON.stringify(
                    completedMissions
                )
            );



            /* ---------- UNLOCK MISSION 4 ---------- */

            localStorage.setItem(
                "hms_current_mission",
                "4"
            );


            localStorage.setItem(
                "mission4Unlocked",
                "true"
            );



            /* ---------- SUCCESS ---------- */

            message.textContent =
                "✅ CODE CRACKED! +200 XP";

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
                        "game4.html";

                },
                1500
            );

        }



        /* =====================================
           WRONG ANSWER
        ===================================== */

        else {

            score -= 20;


            localStorage.setItem(
                "hms_score",
                score
            );


            message.textContent =
                "❌ INCORRECT CODE! -20 XP. TRY AGAIN.";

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
    document.getElementById("hint-button");


if (hintButton) {

    hintButton.addEventListener(
        "click",
        function () {

            message.textContent =
                "💡 HINT: 7 - 4 = 3. Then add 6.";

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