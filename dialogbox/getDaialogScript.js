function openDialog() {

    const dialog = document.getElementById("dialog");

    if (!dialog) {
        console.error("Le dialogue not found.");
        return;
    }


    dialog.innerHTML = getDialogTemplate();


    const closeButton = dialog.querySelector("#btn_close");

    if (!closeButton) {
        console.error("Button close not found.");
        return;
    }


    closeButton.addEventListener("click", function () {
        dialog.close();
    });


    dialog.show();
}