function openPlayGame(event) {
    if (event) {
        event.stopPropagation();
    }
    const dialog = document.getElementById("dialog");
    const canvas = document.getElementById("canvas");
    const startButton = document.getElementById("start-game");
    const optionsButton = document.getElementById("option-game");

    canvas.classList.add("game-started");
    dialog.innerHTML = getStartTemplate();

    startButton.hidden = true;
    optionsButton.hidden = true;

    if (!dialog.open) {
        dialog.show();
    }


}