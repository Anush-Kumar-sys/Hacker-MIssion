/* =========================================
   HACKER MISSION SIMULATOR
   MISSION 02
   DARK CYBER TERMINAL
========================================= */

* {
    box-sizing: border-box;
}

html,
body {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
}

body {

    min-height: 100vh;

    background:
        radial-gradient(
            circle at center,
            #10243a 0%,
            #07111f 35%,
            #02060c 75%,
            #000000 100%
        );

    color: white;

    font-family:
        "Courier New",
        monospace;

    overflow-x: hidden;
}


/* =========================================
   HACKER GRID
========================================= */

.cyber-background {

    position: fixed;

    top: 0;
    left: 0;

    width: 100vw;
    height: 100vh;

    z-index: 0;

    pointer-events: none;

    background-image:

        linear-gradient(
            rgba(0, 255, 255, 0.08) 1px,
            transparent 1px
        ),

        linear-gradient(
            90deg,
            rgba(0, 255, 255, 0.08) 1px,
            transparent 1px
        );

    background-size: 45px 45px;

    animation: gridMove 12s linear infinite;
}


@keyframes gridMove {

    from {
        background-position: 0 0;
    }

    to {
        background-position: 45px 45px;
    }
}


/* =========================================
   CYBER GLOW
========================================= */

.digital-glow {

    position: fixed;

    top: 0;
    left: 0;

    width: 100vw;
    height: 100vh;

    z-index: 0;

    pointer-events: none;

    background:

        radial-gradient(
            circle at 20% 20%,
            rgba(0, 255, 255, 0.15),
            transparent 30%
        ),

        radial-gradient(
            circle at 80% 80%,
            rgba(100, 0, 255, 0.15),
            transparent 30%
        );

    animation: glowPulse 5s ease-in-out infinite alternate;
}


@keyframes glowPulse {

    from {
        opacity: 0.4;
    }

    to {
        opacity: 1;
    }
}


/* =========================================
   MAIN CENTER
========================================= */

.game-container {

    position: relative;

    z-index: 2;

    width: min(900px, 92%);

    min-height: 100vh;

    margin: 0 auto;

    padding: 45px 0;

    display: flex;

    flex-direction: column;

    align-items: center;

    text-align: center;
}


/* =========================================
   HEADER
========================================= */

.game-header {

    width: 100%;

    margin-bottom: 30px;
}


.system-label {

    margin: 0 0 12px;

    color: #00ffff;

    font-size: 12px;

    letter-spacing: 4px;

    text-shadow:
        0 0 10px #00ffff;
}


.game-header h1 {

    margin: 0;

    font-size: 46px;

    letter-spacing: 7px;

    color: #ffffff;
}


.game-header h1 span {

    color: #00ffff;

    text-shadow:
        0 0 10px #00ffff,
        0 0 25px #00ffff;
}


.game-header h2 {

    margin: 12px 0 8px;

    color: #9d7cff;

    font-size: 22px;

    letter-spacing: 4px;

    text-shadow:
        0 0 12px #9d7cff;
}


.subtitle {

    margin: 0;

    color: #667788;

    font-size: 11px;

    letter-spacing: 2px;
}


/* =========================================
   PLAYER STATUS
========================================= */

.player-status {

    width: 100%;

    display: flex;

    justify-content: center;

    align-items: center;

    gap: 18px;

    flex-wrap: wrap;

    margin-bottom: 30px;
}


.status-box {

    width: 180px;

    padding: 16px;

    background: rgba(2, 10, 18, 0.95);

    border: 1px solid rgba(0, 255, 255, 0.3);

    border-radius: 7px;

    display: flex;

    flex-direction: column;

    align-items: center;

    gap: 8px;

    box-shadow:
        0 0 20px rgba(0, 255, 255, 0.08);
}


.status-box span {

    color: #637080;

    font-size: 10px;

    letter-spacing: 2px;
}


.status-box strong {

    color: #00ffff;

    font-size: 18px;

    text-shadow:
        0 0 10px #00ffff;
}


/* =========================================
   SECURITY PANEL
========================================= */

.security-panel {

    width: 100%;

    max-width: 760px;

    background:
        rgba(2, 8, 15, 0.96);

    border: 1px solid rgba(0, 255, 255, 0.35);

    border-radius: 8px;

    overflow: hidden;

    box-shadow:
        0 0 35px rgba(0, 255, 255, 0.1);

    text-align: left;
}


.panel-header {

    padding: 15px 20px;

    display: flex;

    justify-content: space-between;

    align-items: center;

    background:
        rgba(0, 255, 255, 0.06);

    border-bottom:
        1px solid rgba(0, 255, 255, 0.2);

    color: #00ffff;

    font-size: 12px;
}


.online {

    color: #00ff9d;

    text-shadow:
        0 0 10px #00ff9d;
}


.panel-body {

    padding: 20px 25px;

    color: #7d8b99;

    font-size: 13px;

    line-height: 1.7;
}


.panel-body p {

    margin: 7px 0;
}


.panel-body span {

    color: #00ffff;
}


/* =========================================
   PASSWORD CARD
========================================= */

.challenge-card {

    width: 100%;

    max-width: 760px;

    margin-top: 25px;

    padding: 40px;

    background:
        linear-gradient(
            145deg,
            rgba(8, 20, 32, 0.98),
            rgba(2, 7, 13, 0.98)
        );

    border: 1px solid rgba(0, 255, 255, 0.4);

    border-radius: 8px;

    box-shadow:

        0 0 40px
        rgba(0, 255, 255, 0.1),

        inset 0 0 30px
        rgba(0, 255, 255, 0.03);
}


.lock-icon {

    font-size: 48px;

    margin-bottom: 10px;

    filter:
        drop-shadow(
            0 0 15px #00ffff
        );
}


.challenge-card h3 {

    margin: 10px 0;

    color: #00ffff;

    font-size: 22px;

    letter-spacing: 4px;

    text-shadow:
        0 0 12px #00ffff;
}


.challenge-description {

    color: #788696;

    font-family: Arial, sans-serif;

    margin-bottom: 25px;
}


/* =========================================
   CLUES
========================================= */

.clues {

    width: 100%;

    max-width: 600px;

    margin: 0 auto;

    display: flex;

    flex-direction: column;

    gap: 10px;
}


.clue {

    width: 100%;

    display: flex;

    align-items: center;

    gap: 15px;

    padding: 14px 16px;

    background:
        rgba(0, 255, 255, 0.025);

    border:
        1px solid rgba(0, 255, 255, 0.13);

    border-radius: 6px;

    text-align: left;

    transition: 0.2s;
}


.clue:hover {

    border-color:
        rgba(0, 255, 255, 0.5);

    background:
        rgba(0, 255, 255, 0.06);

    transform: translateX(4px);
}


.clue b {

    color: #00ffff;

    font-size: 12px;

    min-width: 25px;

    text-shadow:
        0 0 8px #00ffff;
}


.clue p {

    margin: 0;

    color: #919eac;

    font-family: Arial, sans-serif;

    font-size: 14px;
}


.clue strong {

    color: #ffffff;
}


/* =========================================
   ANSWER
========================================= */

.answer-section {

    margin-top: 35px;

    display: flex;

    flex-direction: column;

    align-items: center;
}


.answer-section label {

    color: #00ffff;

    font-size: 11px;

    letter-spacing: 3px;

    margin-bottom: 12px;
}


/* =========================================
   INPUT
========================================= */

.password-input {

    width: min(480px, 100%);

    display: flex;

    align-items: center;

    background: #010409;

    border:
        1px solid rgba(0, 255, 255, 0.45);

    border-radius: 5px;

    padding: 4px 15px;

    box-shadow:
        0 0 20px
        rgba(0, 255, 255, 0.06);
}


.password-input span {

    color: #00ffff;

    font-size: 22px;
}


.password-input input {

    width: 100%;

    padding: 15px;

    background: transparent;

    border: none;

    outline: none;

    color: #ffffff;

    font-family:
        "Courier New",
        monospace;

    font-size: 20px;

    text-align: center;

    letter-spacing: 8px;
}


.password-input input::placeholder {

    color: #3d4955;

    letter-spacing: 1px;
}


/* =========================================
   BUTTON
========================================= */

#submit-button {

    margin-top: 18px;

    padding: 13px 30px;

    background: transparent;

    color: #00ffff;

    border: 1px solid #00ffff;

    border-radius: 5px;

    font-family:
        "Courier New",
        monospace;

    font-weight: bold;

    letter-spacing: 2px;

    cursor: pointer;

    transition: 0.25s;
}


#submit-button:hover {

    background: #00ffff;

    color: #020409;

    box-shadow:
        0 0 10px #00ffff,
        0 0 30px rgba(0, 255, 255, 0.5);

    transform: translateY(-2px);
}


/* =========================================
   MESSAGE
========================================= */

#message {

    min-height: 20px;

    margin: 15px 0 0;

    font-size: 13px;
}


.error-message {

    color: #ff416c;

    text-shadow:
        0 0 10px #ff416c;
}


.success-message {

    color: #00ff9d;

    text-shadow:
        0 0 10px #00ff9d;
}


.hint-message {

    color: #ffd166;
}


/* =========================================
   MISSION INFO
========================================= */

.mission-info {

    width: 100%;

    max-width: 650px;

    margin-top: 30px;

    display: flex;

    justify-content: center;

    gap: 60px;

    flex-wrap: wrap;
}


.mission-info div {

    display: flex;

    flex-direction: column;

    align-items: center;

    gap: 6px;
}


.mission-info span {

    color: #586777;

    font-size: 9px;

    letter-spacing: 2px;
}


.mission-info strong {

    color: #00ffff;

    font-size: 12px;
}


/* =========================================
   NAVIGATION
========================================= */

.navigation {

    margin-top: 30px;

    display: flex;

    justify-content: center;

    gap: 12px;

    flex-wrap: wrap;
}


.navigation button {

    padding: 11px 20px;

    background:
        rgba(2, 8, 15, 0.95);

    border:
        1px solid rgba(0, 255, 255, 0.25);

    border-radius: 5px;

    color: #7c8998;

    font-family:
        "Courier New",
        monospace;

    cursor: pointer;

    transition: 0.25s;
}


.navigation button:hover {

    color: #00ffff;

    border-color: #00ffff;

    box-shadow:
        0 0 15px
        rgba(0, 255, 255, 0.3);
}


/* =========================================
   FOOTER
========================================= */

footer {

    width: 100%;

    margin-top: 45px;

    padding-top: 20px;

    border-top:
        1px solid
        rgba(0, 255, 255, 0.15);

    color: #4d5a68;

    font-size: 9px;

    letter-spacing: 2px;
}


footer span {

    color: #00ffff;
}


/* =========================================
   MOBILE
========================================= */

@media (max-width: 600px) {

    .game-container {

        width: 92%;

        padding-top: 25px;
    }

    .game-header h1 {

        font-size: 30px;

        letter-spacing: 4px;
    }

    .game-header h2 {

        font-size: 16px;
    }

    .challenge-card {

        padding: 25px 16px;
    }

    .mission-info {

        gap: 25px;
    }

    .navigation {

        width: 100%;

        flex-direction: column;
    }

    .navigation button {

        width: 100%;
    }
}