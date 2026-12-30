function getStartTemplate() {
    return /*html*/`
        <div class="options-start" id="options-start">

            <div class="game-toolbar">
                <button id="fullscreen-game" type="button" aria-label="Full Screen">
                    <i class="bi bi-arrows-fullscreen" aria-hidden="true"></i>
                </button>
                <button id="game-settings" type="button" aria-label="Setting">
                    <i class="bi bi-gear-fill" aria-hidden="true"></i>
                </button>
                <button id="mute-game" class="mute-game" type="button"
                    aria-label="Stop the Music" aria-pressed="false">
                    <i class="bi bi-volume-up-fill" aria-hidden="true"></i>
                </button>
               
            </div>
            <div id="game-options-overlay" hidden></div>
            <canvas id="game-canvas"  tabindex="0"  width="720" height="480"></canvas>
            <div id="end-screen" class="end-screen" hidden>
                <div class="end-screen-card">
                    <img id="end-screen-image" class="end-screen-image" alt="">
                    <p id="end-screen-message"></p>
                    <button id="restart-game" class="restart-game" type="button">
                        Play again
                    </button>
                </div>
            </div>
            <div class="mobile-controls">
                <button type="button" data-game-key="LEFT" aria-label="Left">←</button>
                <button type="button" data-game-key="RIGHT" aria-label="Right">→</button>
                <button type="button" data-game-key="SPACE" aria-label="Jump">ESPACE</button>
                <button type="button" data-game-key="D" aria-label="Throw">D</button>
            </div>
            <!-- <div class="rotate-device-message" role="status" aria-live="polite">
                <p>To play, please turn your device to landscape mode.</p>
            </div> -->
        </div>
    `;
}
