let gameHasStarted = false;

const musicStartGame = new Audio("sounds/game/kontraa-circo-loco-afro-dancehall-music-637254.mp3");
musicStartGame.loop = true;

function openPlayGame(event) {
    if (event) {
        event.stopPropagation();
    }

    if (musicStartGame.paused) {
        musicStartGame.volume = 0.15;

        musicStartGame.play().catch(error => {
            console.error("Impossible de lancer la musique du jeu :", error);
        });
    }

    const dialog = document.getElementById("dialog");
    dialog.innerHTML = getStartTemplate();
    const gameCanvas = document.getElementById("game-canvas");
    gameCanvas.classList.add("game-started");

    gameHasStarted = true;
    getOptions();
    getStart();
    dialog.show();
    init(gameCanvas);
}


function getStart() {
    const startButton = document.getElementById("start-game");
    startButton.hidden = true;
}

function getOptions() {
    const optionsButton = document.getElementById("option-game");
    optionsButton.hidden = true;
}

