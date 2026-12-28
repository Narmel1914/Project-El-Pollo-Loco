function showMainSettingTemplate(dialog) {
    dialog.innerHTML = getMainSettingTemplate();

    const settingsButton = dialog.querySelector("#button-control");

    if (!settingsButton) {
        console.error("Le bouton Setting est absent du template.");
        return;
    }

    settingsButton.addEventListener("click", openSettings);
}