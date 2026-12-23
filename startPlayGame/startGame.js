let gameHasStarted = false;

function openPlayGame(event) {
    if (event) {
        event.stopPropagation();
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

