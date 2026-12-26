let gameHasStarted = false;

const musicStartGame = new Audio("sounds/game/kontraa-circo-loco-afro-dancehall-music-637254.mp3");
musicStartGame.loop = true;

const MUTE_STORAGE_KEY = "elPolloLocoMusicMuted";
musicStartGame.muted = localStorage.getItem(MUTE_STORAGE_KEY) === "true";


function updateMuteButton(button) {

    const muted = musicStartGame.muted;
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
    getEventMuteButton(dialog);
    const gameCanvas = document.getElementById("game-canvas");
    gameCanvas.classList.add("game-started");
    gameHasStarted = true;
    getOptions();
    getStart();
    dialog.show();
    init(gameCanvas);
    if (worldObject) {
        worldObject.muted = musicStartGame.muted;
    }
}


function playGameMusic(event) {

    if (event) {
        event.stopPropagation();
    }
    if (musicStartGame.paused) {
        musicStartGame.volume = 0.15;

        musicStartGame.play().catch(error => {
            console.error("Unable to play the game's music:", error);
        });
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
        localStorage.setItem(MUTE_STORAGE_KEY, String(nextMuted));
        musicStartGame.muted = nextMuted;
        if (worldObject) {
            worldObject.muted = nextMuted;
        }
        updateMuteButton(muteButton);
    });

}