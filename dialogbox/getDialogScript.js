function openDialog() {

    const dialog = document.getElementById("dialog");
    const startButton = document.getElementById("start-game");
    const optionsButton = document.getElementById("option-game");
    showOptionsDialog();
    startButton.hidden = true;
    optionsButton.hidden = true;
    dialog.show();
}


function showOptionsDialog() {
    const dialog = document.getElementById("dialog");

    // Cette fonction insère elle-même le template et relie le bouton Setting.
    showMainSettingTemplate(dialog);

    const impressumButton = dialog.querySelector("#button-credits");
    const returnButton = dialog.querySelector("#btn_close");
    const playDescriptionButton =
        dialog.querySelector("#button-game-description");

    impressumButton.addEventListener("click", event => {
        event.stopPropagation();
        openImpressum();
    });

    returnButton.addEventListener("click", closeOptionsDialog);
    playDescriptionButton.addEventListener(
        "click",
        openPlayDescriptionDialog
    );
    const newStartButton = dialog.querySelector("#start-button-options");

    newStartButton.addEventListener("click", () => {
        window.location.reload();
    });
}


function closeOptionsDialog() {
    const dialog = document.getElementById("dialog");
    const startButton = document.getElementById("start-game");
    const optionsButton = document.getElementById("option-game");
    dialog.close();
    if (gameHasStarted) {
        return;
    }
    startButton.hidden = false;
    optionsButton.hidden = false;
}


function closeDialog() {
    const dialog = document.getElementById("dialog");
    const startButton = document.getElementById("start-game");
    const optionsButton = document.getElementById("option-game");
    dialog.close();
    if (!gameHasStarted) {
        return;
    }
    startButton.hidden = false;
    optionsButton.hidden = false;
}


const gameContainer = document.querySelector(".game-container");

if (gameContainer !== null) {
    gameContainer.addEventListener("click", function (event) {
        isDialogOrOptionButton();
        isOptionModal(event);

    });
}

function isDialogOrOptionButton() {
    const dialog = document.getElementById("dialog");
    const optionsButton = document.getElementById("option-game");
    if (dialog === null || optionsButton === null) {
        return;
    }
    if (dialog.open === false) {
        return;
    }
}


function isOptionModal(event) {
    const gameDialog = document.getElementById("dialog");

    if (!gameDialog) {
        return;
    }

    const gameOverlay = gameDialog.querySelector("#game-options-overlay");

    // Quand le menu des paramètres en jeu est ouvert,
    // les clics ne doivent pas fermer le dialogue du jeu.
    if (gameOverlay && !gameOverlay.hidden) {
        return;
    }

    const optionsModal = gameDialog.querySelector("#options-modal");
    const optionsButton = document.getElementById("option-game");

    if (!optionsModal || event.target === optionsButton) {
        return;
    }

    if (!optionsModal.contains(event.target)) {
        closeOptionsDialog();
    }
}