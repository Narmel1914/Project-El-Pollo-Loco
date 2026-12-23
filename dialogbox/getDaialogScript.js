function openDialog() {
    const dialog = document.getElementById("dialog");
    const startButton = document.getElementById("start-game");
    const optionsButton = document.getElementById("option-game");

    if (!dialog || !startButton || !optionsButton) {
        console.error("Element Not Found.");
        return;
    }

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

    if (!impressumButton || !returnButton) {
        console.error(" Not found");
        return;
    }

    impressumButton.addEventListener("click", function (event) {
        event.stopPropagation();
        openImpressum();
    });

    returnButton.addEventListener("click", closeDialog);
}



function closeDialog() {
    const dialog = document.getElementById("dialog");
    const startButton = document.getElementById("start-game");
    const optionsButton = document.getElementById("option-game");

    if (!dialog || !startButton || !optionsButton) {
        console.error("Element Not Found.");
        return;
    }


    if (gameHasStarted) {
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