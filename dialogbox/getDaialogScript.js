function openDialog() {
    const dialog = document.getElementById("dialog");
    const startButton = document.getElementById("start-game");
    const optionsButton = document.getElementById("option-game");

    if (!dialog || !startButton || !optionsButton) {
        console.error("Un élément du menu est introuvable.");
        return;
    }

    dialog.innerHTML = getDialogTemplate();

    const closeButton = dialog.querySelector("#btn_close");

    if (!closeButton) {
        console.error("Le bouton Return est introuvable.");
        return;
    }

    closeButton.addEventListener("click", closeDialog);

    startButton.hidden = true;
    optionsButton.hidden = true;
    dialog.show();
}

function closeDialog() {
    const dialog = document.getElementById("dialog");
    const startButton = document.getElementById("start-game");
    const optionsButton = document.getElementById("option-game");

    if (!dialog || !startButton || !optionsButton) {
        console.error("Un élément du menu est introuvable.");
        return;
    }

    dialog.close();
    startButton.hidden = false;
    optionsButton.hidden = false;
}

const gameContainer = document.querySelector(".game-container");

if (gameContainer) {
    gameContainer.addEventListener("click", function (event) {
        const dialog = document.getElementById("dialog");
        const optionsButton = document.getElementById("option-game");

        if (!dialog || !dialog.open) {
            return;
        }

        if (event.target === optionsButton) {
            return;
        }

        if (!dialog.contains(event.target)) {
            closeDialog();
        }
    });
}