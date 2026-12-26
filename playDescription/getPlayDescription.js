function openPlayDescriptionDialog() {
    const dialog = document.getElementById("dialog");
    dialog.innerHTML = getPlayDescriptionTemplate();

    const returnButton = dialog.querySelector("#btn_close");
    returnButton.addEventListener("click", closeOptionsDialog);
}