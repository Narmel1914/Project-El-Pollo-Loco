/**
 * 
 * @extends {MovableObject}
 * @class 
 */
class CloudObject extends MovableObject {
    y = 10;
    width = 300;
    height = 300;

    /**
     *Constructor for initializing the Cloud object.
     *
     * @param {number} x x-coordinates
     * @param {number} y y-coordinates
     */
    constructor(x, y) {
        super();
        this.loadImage("img_pollo_locco/img/5_background/layers/4_clouds/1.png");
        this.x = x;
        this.y = y;
    }

    /**
     * Animates the cloud object by moving it to the left at a specific interval.
     *
     */
    animate() {
        this.moveLeft();
    }

}

