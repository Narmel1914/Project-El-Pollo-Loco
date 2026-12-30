const gameState = { paused: false, ended: false };
let gameHasStarted = false;



const musicStartGame = new Audio("sounds/game/kontraa-circo-loco-afro-dancehall-music-637254.mp3");
musicStartGame.loop = true;

const MUTE_STORAGE_KEY = "elPolloLocoMusicMuted";
//const AUTO_START_KEY = "elPolloLocoAutoStart";

const audioManager = {
    muted: localStorage.getItem(MUTE_STORAGE_KEY) === "true",
    sounds: new Set(),

    register(sound) {
        sound.muted = this.muted;
        this.sounds.add(sound);
        return sound;
    },

    setMuted(muted) {
        localStorage.setItem(MUTE_STORAGE_KEY, String(muted));
        this.muted = muted;

        this.sounds.forEach(sound => {
            sound.muted = muted;
        });
    }
};
audioManager.register(musicStartGame);


function updateMuteButton(button) {
    const muted = audioManager.muted;

    const icon = button.querySelector("i");
    icon.className = muted
        ? "bi bi-volume-mute-fill"
        : "bi bi-volume-up-fill";
    button.setAttribute(
        "aria-label",
        muted ? "STOP MUSIC" : "CUT MUSIC"
    );
    button.setAttribute("aria-pressed", String(muted));
}

function openPlayGame(event) {

    playGameMusic(event)
    const dialog = document.getElementById("dialog");
    dialog.innerHTML = getStartTemplate();

    const settingsButton = dialog.querySelector("#game-settings");
    const overlay = dialog.querySelector("#game-options-overlay");

    overlay.addEventListener("click", event => {
        if (event.target === overlay) {
            closeGameSettings(overlay);
        }
    });

    settingsButton.addEventListener("click", event => {
        event.stopPropagation();

        gameState.paused = true;

        keyboard.LEFT = false;
        keyboard.RIGHT = false;
        keyboard.SPACE = false;
        keyboard.D = false;

        overlay.hidden = false;
        showGameOptions(overlay);
    });


    //watchMobileOrientation(dialog);
    bindMobileControls(dialog);


    const gameCanvas = document.getElementById("game-canvas");
    gameCanvas.classList.add("game-started");
    getEventMuteButton(dialog);
    const restartButton = dialog.querySelector("#restart-game");

    restartButton.addEventListener("click", () => {
        sessionStorage.removeItem("elPolloLocoAutoStart");
        window.location.reload();
    });

    gameHasStarted = true;
    getOptions();
    getStart();
    dialog.show();

    const fullscreenButton = dialog.querySelector("#fullscreen-game");
    const gameContainer = dialog.querySelector("#options-start");

    fullscreenButton.addEventListener("click", async () => {
        try {
            if (document.fullscreenElement === gameContainer) {
                await document.exitFullscreen();
            } else {
                await gameContainer.requestFullscreen();
            }
        } catch (error) {
            console.error("Impossible de passer en plein écran :", error);
        } finally {
            gameCanvas.focus({ preventScroll: true });
        }
    });

    fullscreenButton.addEventListener("keydown", event => {
        if (event.code === "Space") {
            event.preventDefault();
        }
    });
    init(gameCanvas);

    if (worldObject) {
        worldObject.muted = audioManager.muted;
    }
}

function closeGameSettings(overlay) {
    overlay.hidden = true;
    overlay.replaceChildren();
    gameState.paused = false;
}
function showGameOptions(overlay) {
    overlay.innerHTML = getMainSettingTemplate();

    const newStartButton = overlay.querySelector("#start-button-options");
    const settingsButton = overlay.querySelector("#button-control");
    const descriptionButton =
        overlay.querySelector("#button-game-description");
    const impressumButton = overlay.querySelector("#button-credits");
    const closeButton = overlay.querySelector("#btn_close");

    newStartButton.addEventListener("click", event => {
        event.stopPropagation();
        window.location.reload();
    });

    settingsButton.addEventListener("click", event => {
        event.stopPropagation();
        overlay.innerHTML = getSettingTemplate();

        /*const backButton = overlay.querySelector("#settings-back");
        backButton.addEventListener("click", event => {
            event.stopPropagation();
            showGameOptions(overlay);
        });*/
        closeButton.addEventListener("click", event => {
            event.stopPropagation();
            closeGameSettings(overlay);
        });
    });

    descriptionButton.addEventListener("click", event => {
        event.stopPropagation();
        overlay.innerHTML = getPlayDescriptionTemplate();

        const backButton = overlay.querySelector("#btn_close");
        backButton.addEventListener("click", event => {
            event.stopPropagation();
            showGameOptions(overlay);
        });
    });

    impressumButton.addEventListener("click", event => {
        event.stopPropagation();
        overlay.innerHTML = getImpressumTemplate();

        const closeImpressumButton =
            overlay.querySelector("#close-impressum");
        closeImpressumButton.addEventListener("click", event => {
            event.stopPropagation();
            showGameOptions(overlay);
        });
    });

    closeButton.addEventListener("click", event => {
        event.stopPropagation();
        overlay.hidden = true;
        overlay.replaceChildren();
        gameState.paused = false;
    });
}

function bindMobileControls(dialog) {
    const buttons = dialog.querySelectorAll(".mobile-controls [data-game-key]");

    buttons.forEach(button => {
        const key = button.dataset.gameKey;
        const releaseKey = () => {
            keyboard[key] = false;
        };

        button.addEventListener("pointerdown", event => {
            event.preventDefault();
            button.setPointerCapture(event.pointerId);
            keyboard[key] = true;
        });

        button.addEventListener("pointerup", releaseKey);
        button.addEventListener("pointercancel", releaseKey);
        button.addEventListener("lostpointercapture", releaseKey);
    });
}
function playGameMusic(event) {

    if (event) {
        event.stopPropagation();
    }
    if (musicStartGame.paused) {
        musicStartGame.volume = 0.01;
        musicStartGame.play();
    }
}


function getStart() {

    const startButton = document.getElementById("start-game");
    startButton.hidden = true;
}


function getOptions() {

    const optionsButton = document.getElementById("option-game");
    optionsButton.hidden = true;
}


function getEventMuteButton(dialog) {

    const muteButton = dialog.querySelector("#mute-game");
    updateMuteButton(muteButton);
    muteSong(muteButton);

}


function muteSong(muteButton) {

    muteButton.addEventListener("click", (event) => {
        if (event.detail === 0) return;
        const nextMuted = !musicStartGame.muted;
        audioManager.setMuted(nextMuted);
        localStorage.setItem(MUTE_STORAGE_KEY, String(nextMuted));
        //musicStartGame.muted = nextMuted;
        if (worldObject) {
            worldObject.muted = nextMuted;
        }
        updateMuteButton(muteButton);
    });

}


watchMobileOrientation();
function watchMobileOrientation() {
    const message = document.getElementById("portrait-warning");

    if (!message) {
        console.error("L'avertissement d'orientation est absent de index.html.");
        return;
    }

    const landscape = window.matchMedia("(orientation: landscape)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    let dismissed = false;

    function updateMessage() {
        const isMobile =
            navigator.maxTouchPoints > 0 || coarsePointer.matches;

        message.hidden = !(isMobile && landscape.matches && !dismissed);
    }

    message.addEventListener("click", () => {
        dismissed = true;
        message.hidden = true;
    });

    window.addEventListener("resize", updateMessage);
    landscape.addEventListener("change", () => {
        dismissed = false;
        updateMessage();
    });
    coarsePointer.addEventListener("change", updateMessage);

    updateMessage();
}

watchMobileOrientation();


