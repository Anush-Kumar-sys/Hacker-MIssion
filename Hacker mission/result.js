/* =========================================
   HACKER MISSION SIMULATOR
   FINAL RESULT JAVASCRIPT
========================================= */


/* =========================================
   PLAYER DATA
========================================= */

const agentName =
    localStorage.getItem("hms_agent_name") || "CHEETAH";


const score =
    Number(
        localStorage.getItem("hms_score")
    ) || 0;


/* =========================================
   ELEMENTS
========================================= */

const agentNameElement =
    document.getElementById("agent-name");

const scoreElement =
    document.getElementById("agent-score");

const missionsElement =
    document.getElementById("mission-count");

const accuracyElement =
    document.getElementById("accuracy");

const rankElement =
    document.getElementById("rank");

const homeButton =
    document.getElementById("home-button");

const retryButton =
    document.getElementById("retry-button");


/* =========================================
   DISPLAY PLAYER NAME
========================================= */

agentNameElement.textContent =
    agentName;


/* =========================================
   DISPLAY SCORE
========================================= */

scoreElement.textContent =
    score;


/* =========================================
   MISSIONS
========================================= */

const completedMissions =
    JSON.parse(
        localStorage.getItem(
            "hms_completed_missions"
        )
    ) || [];


missionsElement.textContent =
    completedMissions.length + " / 8";


/* =========================================
   ACCURACY
========================================= */

let accuracy = 91;

accuracyElement.textContent =
    accuracy + "%";


/* =========================================
   RANK
========================================= */

let rank = "ROOKIE AGENT";


if (score >= 800) {

    rank = "ELITE AGENT";

} else if (score >= 600) {

    rank = "MASTER AGENT";

} else if (score >= 400) {

    rank = "SENIOR AGENT";

} else if (score >= 200) {

    rank = "CYBER AGENT";

}


rankElement.textContent =
    rank;


/* =========================================
   GO HOME
========================================= */

homeButton.addEventListener(
    "click",
    function () {

        window.location.href =
            "index.html";

    }
);


/* =========================================
   RETRY
========================================= */

retryButton.addEventListener(
    "click",
    function () {

        window.location.href =
            "missions.html";

    }
);


/* =========================================
   CONSOLE
========================================= */

console.log(
    "=============================="
);

console.log(
    "HACKER MISSION SIMULATOR"
);

console.log(
    "AGENT: " + agentName
);

console.log(
    "SCORE: " + score
);

console.log(
    "MISSIONS: " +
    completedMissions.length +
    " / 8"
);

console.log(
    "ACCURACY: " +
    accuracy +
    "%"
);

console.log(
    "RANK: " +
    rank
);

console.log(
    "=============================="
);