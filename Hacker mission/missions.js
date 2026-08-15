/* =========================================
   HACKER MISSION SIMULATOR
   MISSIONS.JS
   MISSION CONTROL
========================================= */


/* =========================================
   GET PLAYER DATA
========================================= */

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


let currentMission =
    Number(
        localStorage.getItem(
            "hms_current_mission"
        )
    ) || 1;


/* =========================================
   CHECK AGENT
========================================= */

if (!agentName) {

    window.location.href =
        "index.html";

}


/* =========================================
   GET HTML ELEMENTS
========================================= */

const agentNameElement =
    document.getElementById(
        "agent-name"
    );


const agentScoreElement =
    document.getElementById(
        "agent-score"
    );


const missionProgressElement =
    document.getElementById(
        "mission-progress"
    );


const agentRankElement =
    document.getElementById(
        "agent-rank"
    );


const missionCards =
    document.querySelectorAll(
        ".mission-card"
    );


const missionButtons =
    document.querySelectorAll(
        ".mission-button"
    );


/* =========================================
   DISPLAY AGENT NAME
========================================= */

if (agentNameElement) {

    agentNameElement.textContent =
        agentName;

}


/* =========================================
   DISPLAY SCORE
========================================= */

if (agentScoreElement) {

    agentScoreElement.textContent =
        score;

}


/* =========================================
   UPDATE RANK
========================================= */

function updateRank() {

    let rank = "ROOKIE";


    if (score >= 1000) {

        rank = "ELITE AGENT";

    }

    else if (score >= 600) {

        rank = "MASTER AGENT";

    }

    else if (score >= 300) {

        rank = "SKILLED AGENT";

    }

    else if (score >= 100) {

        rank = "JUNIOR AGENT";

    }


    if (agentRankElement) {

        agentRankElement.textContent =
            rank;

    }

}


updateRank();


/* =========================================
   UPDATE MISSION PROGRESS
========================================= */

function updateMissionProgress() {

    const completedCount =
        completedMissions.length;


    if (missionProgressElement) {

        missionProgressElement.textContent =
            completedCount + " / 6";

    }

}


updateMissionProgress();


/* =========================================
   UNLOCK MISSIONS
========================================= */

function updateMissions() {


    missionCards.forEach(
        function (card) {


            const missionNumber =
                Number(
                    card.dataset.mission
                );


            const button =
                card.querySelector(
                    ".mission-button"
                );


            const status =
                card.querySelector(
                    ".mission-status"
                );


            /* =============================
               COMPLETED MISSION
            ============================= */

            if (
                completedMissions.includes(
                    missionNumber
                )
            ) {

                card.classList.remove(
                    "locked"
                );

                card.classList.add(
                    "completed"
                );


                if (status) {

                    status.textContent =
                        "✓ COMPLETED";

                }


                if (button) {

                    button.disabled =
                        false;

                    button.innerHTML =
                        'REPLAY <span>↻</span>';

                }

            }


            /* =============================
               CURRENT MISSION
            ============================= */

            else if (
                missionNumber ===
                currentMission
            ) {

                card.classList.remove(
                    "locked"
                );

                card.classList.add(
                    "unlocked"
                );


                if (status) {

                    status.textContent =
                        "● AVAILABLE";

                }


                if (button) {

                    button.disabled =
                        false;

                    button.innerHTML =
                        'START <span>→</span>';

                }

            }


            /* =============================
               LOCKED MISSION
            ============================= */

            else {

                card.classList.remove(
                    "unlocked"
                );

                card.classList.remove(
                    "completed"
                );

                card.classList.add(
                    "locked"
                );


                if (status) {

                    status.textContent =
                        "🔒 LOCKED";

                }


                if (button) {

                    button.disabled =
                        true;

                    button.innerHTML =
                        'LOCKED <span>🔒</span>';

                }

            }

        }
    );

}


updateMissions();


/* =========================================
   MISSION BUTTONS
========================================= */

missionButtons.forEach(
    function (button) {


        button.addEventListener(
            "click",
            function () {


                /* =========================
                   GET MISSION NUMBER
                ========================= */

                const missionNumber =
                    Number(
                        button.dataset.mission
                    );


                /* =========================
                   CHECK LOCK
                ========================= */

                if (
                    button.disabled
                ) {

                    return;

                }


                /* =========================
                   SAVE CURRENT MISSION
                ========================= */

                localStorage.setItem(
                    "hms_current_mission",
                    missionNumber
                );


                /* =========================
                   OPEN CORRECT GAME PAGE
                ========================= */

                if (
                    missionNumber === 1
                ) {

                    window.location.href =
                        "game1.html";

                }

                else if (
                    missionNumber === 2
                ) {

                    window.location.href =
                        "game2.html";

                }

                else if (
                    missionNumber === 3
                ) {

                    window.location.href =
                        "game3.html";

                }

                else if (
                    missionNumber === 4
                ) {

                    window.location.href =
                        "game4.html";

                }

                else if (
                    missionNumber === 5
                ) {

                    window.location.href =
                        "game5.html";

                }

                else if (
                    missionNumber === 6
                ) {

                    window.location.href =
                        "game6.html";

                }

            }
        );

    }
);


/* =========================================
   PROFILE BUTTON
========================================= */

const profileButton =
    document.getElementById(
        "profile-button"
    );


if (profileButton) {

    profileButton.addEventListener(
        "click",
        function () {

            alert(
                "AGENT: " +
                agentName +
                "\n\nSCORE: " +
                score +
                "\n\nMISSIONS COMPLETED: " +
                completedMissions.length +
                " / 6"
            );

        }
    );

}


/* =========================================
   LEADERBOARD BUTTON
========================================= */

const leaderboardButton =
    document.getElementById(
        "leaderboard-button"
    );


if (leaderboardButton) {

    leaderboardButton.addEventListener(
        "click",
        function () {

            alert(
                "🏆 LEADERBOARD\n\n" +
                "1. CHEETAH - " +
                score +
                " XP\n\n" +
                "Leaderboard system coming soon."
            );

        }
    );

}


/* =========================================
   EXIT / LOGOUT
========================================= */

const logoutButton =
    document.getElementById(
        "logout-button"
    );


if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function () {


            const confirmExit =
                confirm(
                    "Are you sure you want to exit the training system?"
                );


            if (confirmExit) {

                localStorage.removeItem(
                    "hms_agent_name"
                );

                localStorage.removeItem(
                    "hms_score"
                );

                localStorage.removeItem(
                    "hms_completed_missions"
                );

                localStorage.removeItem(
                    "hms_current_mission"
                );

                localStorage.removeItem(
                    "mission2Unlocked"
                );


                window.location.href =
                    "index.html";

            }

        }
    );

}