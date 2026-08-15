/* =========================================
   HACKER MISSION SIMULATOR
   MISSION 05 - FAKE TERMINAL
========================================= */


/* =========================================
   CORRECT COMMAND
========================================= */

const correctCommand =
    "unlock --sector 7";


/* =========================================
   ELEMENTS
========================================= */

const commandInput =
    document.getElementById(
        "command-input"
    );


const executeButton =
    document.getElementById(
        "execute-button"
    );


const terminalOutput =
    document.getElementById(
        "terminal-output"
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
   TERMINAL OUTPUT
========================================= */

function addTerminalLine(text, className = "") {

    const line =
        document.createElement("p");


    line.textContent =
        text;


    if (className !== "") {

        line.className =
            className;

    }


    terminalOutput.appendChild(line);


    terminalOutput.scrollTop =
        terminalOutput.scrollHeight;

}



/* =========================================
   EXECUTE COMMAND
========================================= */

executeButton.addEventListener(
    "click",
    function () {


        const command =
            commandInput.value.trim();


        /* ---------- EMPTY ---------- */

        if (command === "") {

            addTerminalLine(
                "> ERROR: NO COMMAND ENTERED",
                "terminal-error"
            );

            message.textContent =
                "⚠ ENTER A COMMAND.";

            message.className =
                "error-message";

            return;

        }



        /* ---------- SHOW COMMAND ---------- */

        addTerminalLine(
            "> " + command
        );



        /* =====================================
           CORRECT COMMAND
        ===================================== */

        if (
            command.toLowerCase() ===
            correctCommand
        ) {


            /* ---------- ADD XP ---------- */

            score += 300;



            /* ---------- SAVE SCORE ---------- */

            localStorage.setItem(
                "hms_score",
                score
            );



            /* ---------- COMPLETE MISSION 5 ---------- */

            if (
                !completedMissions.includes(5)
            ) {

                completedMissions.push(5);

            }



            /* ---------- SAVE MISSIONS ---------- */

            localStorage.setItem(
                "hms_completed_missions",
                JSON.stringify(
                    completedMissions
                )
            );



            /* ---------- UNLOCK MISSION 6 ---------- */

            localStorage.setItem(
                "hms_current_mission",
                "6"
            );


            localStorage.setItem(
                "mission6Unlocked",
                "true"
            );



            /* ---------- TERMINAL RESPONSE ---------- */

            addTerminalLine(
                "> COMMAND ACCEPTED",
                "terminal-success"
            );


            addTerminalLine(
                "> SECTOR 7 SIMULATION UNLOCKED",
                "terminal-success"
            );


            addTerminalLine(
                "> ACCESS GRANTED",
                "terminal-success"
            );



            /* ---------- MESSAGE ---------- */

            message.textContent =
                "✅ TERMINAL CRACKED! +300 XP";

            message.className =
                "success-message";



            /* ---------- UPDATE SCORE ---------- */

            if (scoreElement) {

                scoreElement.textContent =
                    score;

            }



            /* ---------- DISABLE ---------- */

            commandInput.disabled =
                true;


            executeButton.disabled =
                true;



            /* ---------- NEXT MISSION ---------- */

            setTimeout(
                function () {

                    window.location.href =
                        "game6.html";

                },
                1800
            );

        }



        /* =====================================
           WRONG COMMAND
        ===================================== */

        else {


            score -= 20;


            localStorage.setItem(
                "hms_score",
                score
            );


            addTerminalLine(
                "> COMMAND REJECTED",
                "terminal-error"
            );


            addTerminalLine(
                "> ACCESS DENIED",
                "terminal-error"
            );


            message.textContent =
                "❌ INVALID COMMAND! -20 XP.";

            message.className =
                "error-message";


            if (scoreElement) {

                scoreElement.textContent =
                    score;

            }

        }


        /* ---------- CLEAR INPUT ---------- */

        commandInput.value = "";

    }
);



/* =========================================
   ENTER KEY
========================================= */

commandInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            executeButton.click();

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
                "💡 HINT: unlock + --sector + 7";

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