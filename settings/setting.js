function openSettings() {
    const dialog = document.getElementById("dialog");
    dialog.innerHTML = getSettingTemplate();

    const backButton = dialog.querySelector("#settings-back");
    backButton.addEventListener("click", event => {
        event.stopPropagation();
        //showOptionsDialog();
        closeOptionsDialog();
    });
}