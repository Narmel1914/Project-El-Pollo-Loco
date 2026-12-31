/**
 * A drawable object derived from mobile objects
 * @extends {DrawableObject}
 * @class 
 */
class SalsaBottleObject extends MovableObject {

    BOTTLE_ON_GROUND_IMAGE = [
        "img_pollo_locco/img/6_salsa_bottle/1_salsa_bottle_on_ground.png",
        "img_pollo_locco/img/6_salsa_bottle/2_salsa_bottle_on_ground.png"

    ];

    offset = {
        top: 10,
        bottom: 10,
        left: 10,
        right: 10
    };

    /**
     * Initializes a Salsabottle object with the specified x-coordinate.
     *
     * @param {number} x - The x-coordinate of the Salsabottle object.
     * @return {void} No return value.
     */
    constructor(x) {
        super().loadImage('img_pollo_locco/img/6_salsa_bottle/salsa_bottle.png');
        this.loadImages(this.BOTTLE_ON_GROUND_IMAGE);
        this.width = 60;
        this.height = 60;
        this.x = x;
        this.y = 380;
        this.animate();
    }

    /**
     * A function that sets an interval to play animation using the IMAGES array.
     *
     * @param {void} No parameters.
     * @return {void} No return value.
     */
    animate() {
        setInterval(() => {
            if (gameState.paused || gameState.ended) return;
            this.playAnimation(this.BOTTLE_ON_GROUND_IMAGE);
        }, 400);
    }


}