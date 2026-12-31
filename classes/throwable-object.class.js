/**
 * This class describes the `StatusHealthBarObject` object,
 * which tracks the progress of Coin collection.
 *
 * @class ThrowableObject
 * @extends {ThrowableObject}
 */
class ThrowableObject extends MovableObject {

    offset = {
        top: 10,
        bottom: 10,
        left: 10,
        right: 10
    };
    BOTTLE_IMAGES_ROTATION = [
        "img_pollo_locco/img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png",
        "img_pollo_locco/img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png",
        "img_pollo_locco/img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png",
        "img_pollo_locco/img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png"

    ];
    BOTTLE_IMAGES_SPLASH = [
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/bottle_splash/1_bottle_splash.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/bottle_splash/2_bottle_splash.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/bottle_splash/3_bottle_splash.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/bottle_splash/4_bottle_splash.png'
    ];
    splashSound = new Audio('sounds/throwable/bottleBreak.mp3');
    audioArray = [];
    direction = 1;
    hasHitBoss = false;
    splashStarted = false;
    splashFramesPlayed = 0;
    removeFromWorld = false;
    movementIntervalId;
    animationIntervalId;

    /**
     * Initializes a ThrowableObject with the specified x and y coordinates.
     *
     * @param {number} x The x-coordinate of the ThrowableObject.
     * @param {number} y The y-coordinate of the ThrowableObject.
     * @param {string} direction Aim at the end boss so that the bottles hit it .
     * @return {void} No return value.
     */
    constructor(x, y, direction) {
        super().loadImage('img_pollo_locco/img/6_salsa_bottle/salsa_bottle.png');
        this.loadImages(this.BOTTLE_IMAGES_ROTATION);
        this.loadImages(this.BOTTLE_IMAGES_SPLASH);
        this.x = x;
        this.y = y;
        this.direction = direction === -1 ? -1 : 1;
        this.width = 60;
        this.height = 60;
        this.speed = 20;
        audioManager.register(this.splashSound);
        this.throwBottle();
        this.audioArray.push(this.splashSound);
    }

    /**
     * Throws a bottle with specific animations and sound effects based on various conditions.
     *
     * @param {void} No parameters.
     * @return {void} No return value.
     */
    throwBottle() {
        this.speedY = 25;
        this.applyGravity();
        this.movementIntervalId = this.setInterval_50();
        this.animationIntervalId = setInterval(() => {
            if (gameState.paused || gameState.ended) return;
            this.splashLaunched();
            if (this.y >= 400 || this.bottleHitEnemy) {
                this.setInterval_100();
            } else {
                this.playAnimation(this.BOTTLE_IMAGES_ROTATION);
            }
        }, 100);
    }
    // Keyboard braucht Taste "d", Space et fleche de direction doivent etre toujours fonctionnnelle
    setInterval_100() {
        this.splashStarted = true;
        this.speedY = 0;
        this.speed = 0;
        clearInterval(this.movementIntervalId);
        clearInterval(this.gravityIntervalId);
        this.playAnimation(this.BOTTLE_IMAGES_SPLASH);
        this.splashFramesPlayed = 1;
        if (this.splashSound.played.length === 0) {
            this.splashSound.play().catch(error => {
                console.error("Impossible de jouer le son de bouteille :", error);
            });
        }
    }
    // le monde  a besoin d'un tableau pour les object detruit
    setInterval_50() {
        setInterval(() => {
            if (gameState.paused || gameState.ended) return;
            if (!this.splashStarted) {
                this.x += this.speed * this.direction;
            }
        }, 50)
    }
    /** 
     * Launch of the bottles
     * @returns {void} No return Value
     */
    splashLaunched() {
        if (this.splashStarted) {
            this.playAnimation(this.BOTTLE_IMAGES_SPLASH);
            this.splashFramesPlayed++;
            if (this.splashFramesPlayed >= this.BOTTLE_IMAGES_SPLASH.length) {
                clearInterval(this.animationIntervalId);
                this.removeFromWorld = true;
            }
            return;
        }
    }
}