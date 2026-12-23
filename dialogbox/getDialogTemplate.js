function getDialogTemplate() {
    return /*html*/`
        <div class="options-modal" id="options-modal" style="background-color: yellow}">
            <div class="dialog-content">
                    <button id="start-button-options"> New Start</button>
                    <button id="button-control"> Setting </button>
                    <button id="button-game-description"> How to Play </button>
                    <button id="button-credits"> Impressung </button>
            </div>
            <div class="close_dialog">
                <button type="button" class="btn_close" id="btn_close" aria-label="Close" >Return</button>
            </div>
        </div>
    `;
}

