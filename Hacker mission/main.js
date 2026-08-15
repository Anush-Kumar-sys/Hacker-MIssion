/* =========================================
   HACKER MISSION SIMULATOR
   MAIN.JS
   MAIN PAGE
========================================= */


/* =========================================
   GET ELEMENTS
========================================= */

const agentNameInput =
    document.getElementById("agent-name");

const startButton =
    document.getElementById("start-button");

const message =
    document.getElementById("message");


/* =========================================
   START MISSION
========================================= */

startButton.addEventListener(
    "click",
    function () {

        /* Get agent name */

        const agentName =
            agentNameInput.value.trim();


        /* =================================
           CHECK EMPTY NAME
        ================================= */

        if (agentName === "") {

            message.textContent =
                "⚠ PLEASE ENTER YOUR AGENT NAME.";

            return;

        }


        /* =================================
           SAVE AGENT NAME
        ================================= */

        localStorage.setItem(
            "hms_agent_name",
            agentName
        );


        /* =================================
           START SCORE
        ================================= */

        localStorage.setItem(
            "hms_score",
            "0"
        );


        /* =================================
           RESET COMPLETED MISSIONS
        ================================= */

        localStorage.setItem(
            "hms_completed_missions",
            JSON.stringify([])
        );


        /* =================================
           START FROM MISSION 1
        ================================= */

        localStorage.setItem(
            "hms_current_mission",
            "1"
        );


        /* =================================
           REMOVE OLD UNLOCK FLAGS
        ================================= */

        localStorage.removeItem(
            "mission2Unlocked"
        );


        /* =================================
           SHOW SUCCESS MESSAGE
        ================================= */

        message.textContent =
            "✓ AGENT VERIFIED. ACCESSING MISSION CONTROL...";


        message.style.color =
            "#00ff8c";


        /* =================================
           OPEN MISSIONS PAGE
        ================================= */

        setTimeout(
            function () {

                window.location.href =
                    "missions.html";

            },
            800
        );

    }
);


/* =========================================
   ENTER KEY SUPPORT
========================================= */

agentNameInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            startButton.click();

        }

    }
);