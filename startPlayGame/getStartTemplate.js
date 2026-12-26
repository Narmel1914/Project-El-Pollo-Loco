function getStartTemplate() {
    return /*html*/`
        <div class="options-start" id="options-start">
            <button id="mute-game" class="mute-game" type="button"
                aria-label="Stop the Music" aria-pressed="false">
                <i class="bi bi-volume-up-fill" aria-hidden="true"></i>
            </button>
            <canvas id="game-canvas"  width="720" height="480"></canvas>
            <div id="end-screen" class="end-screen" hidden>
                <div class="end-screen-card">
                    <img id="end-screen-image" class="end-screen-image" alt="">
                    <p id="end-screen-message"></p>
                    <button id="restart-game" class="restart-game" type="button">
                        Play again
                    </button>
                </div>
            </div>
        </div>
    `;
}
