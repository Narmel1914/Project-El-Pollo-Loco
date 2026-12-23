function openImpressum() {
    const dialog = document.getElementById("dialog");

    if (!dialog) {
        console.error("Dialog not found");
        return;
    }

    dialog.innerHTML = getImpressumTemplate();

    const closeButton = dialog.querySelector("#close-impressum");

    if (!closeButton) {
        console.error("X not founded.");
        return;
    }


    closeButton.addEventListener("click", showOptionsDialog);
}

function closeImpressum() {
    const closeButton = dialog.querySelector("#close-impressum");
    closeButton.close();
}