function openDialog() {

    const dialog = document.getElementById("dialog");
    const startButton = document.getElementById("start-game");
    const optionsButton = document.getElementById("option-game");

    if (!dialog || !startButton || !optionsButton) {
        console.error("Le dialogue not found.");
        return;
    }


    dialog.innerHTML = getDialogTemplate();

    const closeButton = dialog.querySelector("#btn_close");

    if (!closeButton) {
        console.error("Button close not found.");
        return;
    }

    startButton.hidden = true;
    optionsButton.hidden = true;
    closeButton.addEventListener("click", function () {
        dialog.close();
        startButton.hidden = false;
        optionsButton.hidden = false;
    });
    //closeButton.addEventListener("click", returnToMainPage);
    startButton.hidden = true;
    optionsButton.hidden = true;
    dialog.show();
}

/*
function returnToMainPage() {
    const dialog = document.getElementById("dialog");
    const startButton = document.getElementById("start-game");
    const optionsButton = document.getElementById("option-game");

    if (!dialog || !startButton || !optionsButton) {
        console.error("Not Found.");
        return;
    }

    dialog.close();
    startButton.hidden = false;
    optionsButton.hidden = false;
}*/