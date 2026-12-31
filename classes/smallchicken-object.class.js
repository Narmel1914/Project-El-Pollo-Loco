/**
 * This class describes the ChickenSmall enemy
 *
 * @class ChickenSmall
 * @extends {MovableObject}
 */
class ChickenSmall extends MovableObject {
    offset = {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0
    };
    SMALL_CHICKEN_WALKING_IMAGES = [
        "img_pollo_locco/img/3_enemies_chicken/chicken_small/1_walk/1_w.png",
        "img_pollo_locco/img/3_enemies_chicken/chicken_small/1_walk/2_w.png",
        "img_pollo_locco/img/3_enemies_chicken/chicken_small/1_walk/3_w.png"
    ];
    SMALL_CHICKEN_IMAGES_DEAD = [
        "img_pollo_locco/img/3_enemies_chicken/chicken_small/2_dead/dead.png"
    ];

    /**
     * Initializes a ChickenSmall object with the specified id, loads images, sets dimensions,
     * initializes position and speed, and triggers the animation.
     *
     * @param {number} id - The identifier of the ChickenSmall object.
     * @return {void} No return value.
     */
    constructor(id) {
        super().loadImage('img_pollo_locco/img/3_enemies_chicken/chicken_small/1_walk/1_w.png');
        this.loadImages(this.SMALL_CHICKEN_WALKING_IMAGES);
        this.loadImages(this.SMALL_CHICKEN_IMAGES_DEAD);
        this.height = 40;
        this.width = 40;
        this.id = id;
        this.x = 400 + Math.floor(Math.random() * 2000);
        this.y = 380;
        this.speed = 0.15 + Math.random() * 0.25;
        this.animate();
    }

    /**
     * Sets intervals for animations based on movement and death status.
     *
     * @param {void} No parameters.
     * @return {void} No return value.
     */
    animate() {
        setInterval(() => {
            if (gameState.paused || gameState.ended) return;
            this.moveLeft();
        }, 1000 / 60);

        setInterval(() => {
            if (this.isDead()) {
                this.playAnimation(this.SMALL_CHICKEN_IMAGES_DEAD);
                this.speed = 0;
            } else {
                this.playAnimation(this.SMALL_CHICKEN_WALKING_IMAGES);
            }
        }, 150);
    }
}