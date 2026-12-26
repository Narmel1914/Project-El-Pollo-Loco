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
    dialog.innerHTML = getDialogTemplate();
    const impressumButton = dialog.querySelector("#button-credits");
    const returnButton = dialog.querySelector("#btn_close");
    impressumButton.addEventListener("click", function (event) {
        event.stopPropagation();
        openImpressum();
    });
    returnButton.addEventListener("click", closeOptionsDialog);

    const PlayDescriptionButton = dialog.querySelector("#button-game-description");
    PlayDescriptionButton.addEventListener("click", openPlayDescriptionDialog);

    const settingsButton = dialog.querySelector("#button-control");
    settingsButton.addEventListener("click", openSettings);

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
    const optionsModal = dialog.querySelector("#options-modal");
    const optionsButton = document.getElementById("option-game");
    if (optionsModal === null) {
        return;
    }
    if (event.target === optionsButton) {
        return;
    }

    if (optionsModal.contains(event.target) === false) {
        closeOptionsDialog();
    }

}