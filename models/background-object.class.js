
/**
 * Description placeholder
 *
 * @class BackgroundObject
 * @typedef {BackgroundObject}
 * @extends {MovableObject} - Parent class for mobile objects
 */
class BackgroundObject extends MovableObject {

    /**
     * Creates an instance of BackgroundObject.
     *
     * @constructor
     * @param {string} imgPath 
     * @param {number} x x-coordinates of the object on the canvas
     * @param {number} y y-coordinates of the object on the canvas
     */
    constructor(imgPath, x, y) {
        super().loadImage(imgPath);
        this.width = 720;
        this.height = 400; // 480
        this.x = x;
        this.y = y ?? 480 - this.height;

    }

}