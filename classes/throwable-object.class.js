/**
 * Description placeholder
 *
 * @class ThrowableObject
 * @typedef {ThrowableObject}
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

    /**
     * Initializes a ThrowableObject with the specified x and y coordinates.
     *
     * @param {number} x - The x-coordinate of the ThrowableObject.
     * @param {number} y - The y-coordinate of the ThrowableObject.
     * @return {void} No return value.
     */
    constructor(x, y) {
        super().loadImage('img_pollo_locco/img/6_salsa_bottle/salsa_bottle.png');
        this.loadImages(this.BOTTLE_IMAGES_ROTATION);
        this.loadImages(this.BOTTLE_IMAGES_SPLASH);
        this.x = x + 100;
        this.y = y + 20;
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

        setInterval(() => {
            this.x += this.speed;
        }, 50);

        setInterval(() => {
            if (this.y >= 400 || this.bottleHitEnemy == true) {
                this.speedY = 0;
                this.speed = 0;
                this.playAnimation(this.BOTTLE_IMAGES_SPLASH);
                if (this.splashSound.played.length == 0 && !world.muted) {
                    this.splashSound.play();
                }
                setTimeout(() => {
                    this.bottleHitEnemy = false;
                }, 200);
            } else {
                this.playAnimation(this.BOTTLE_IMAGES_ROTATION);
            }
        }, 100);
    }
    // Keyboard braucht Taste "d", Space et fleche de direction doivent etre toujours fonctionnnelle

    // le monde  a besoin d'un tableau pour les object detruit

}