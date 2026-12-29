
/**
 * Represents the World in which the game takes place
 * Creats a new Person
 * @class 
 * @typedef {BackgroundObject}
 * @extends {MovableObject} - Parent class for mobile objects
 */
class BackgroundObject extends MovableObject {

    /**
     * 
     * Initializes a BackgroundObject with the specified image path and x-coordinate.
     * @constructor
     * @param {string} imgPath: The path to the image file is located locally.
     * @param {number} x: x-coordinates of the object on the game-canvas
     * @param {number} y: y-coordinates of the object on the game-canvas
     */
    constructor(imgPath, x, y) {
        super().loadImage(imgPath);
        this.width = 720;
        this.height = 480; // 480
        this.x = x;
        this.y = y ?? 480 - this.height;

    }

}