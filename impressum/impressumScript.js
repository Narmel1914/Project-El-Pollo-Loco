function openImpressum() {
    const dialog = document.getElementById("dialog");

    if (!dialog) {
        console.error("Le dialogue est introuvable.");
        return;
    }

    dialog.innerHTML = getImpressumTemplate();

    const closeButton = dialog.querySelector("#close-impressum");

    if (!closeButton) {
        console.error("Le bouton X est introuvable.");
        return;
    }


    closeButton.addEventListener("click", showOptionsDialog);
}

function closeImpressum() {
    const closeButton = dialog.querySelector("#close-impressum");
    closeButton.close();
}