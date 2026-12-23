let gameHasStarted = false;
function openPlayGame(event) {
    if (event) {
        event.stopPropagation();
    }
    const dialog = document.getElementById("dialog");

    const startButton = document.getElementById("start-game");
    const optionsButton = document.getElementById("option-game");


    dialog.innerHTML = getStartTemplate();
    const gameCanvas = document.getElementById("game-canvas");
    gameCanvas.classList.add("game-started");
    gameHasStarted = true;
    optionsButton.hidden = true;
    startButton.hidden = true;


    if (!dialog.open) {
        dialog.show();
    }

    init(gameCanvas);
}