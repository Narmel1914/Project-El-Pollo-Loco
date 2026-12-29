/**
 * This class draws objects in the game world
 *
 *  @class DrawableObject 
 */
class DrawableObject {
    width = 150;
    height = 100;
    x = 120;
    y = 250;
    img;
    imageCache = {};
    currentImage = 0;

    /**
     * Creates an instance of DrawableObject.
     *
     * @constructor
     * @return {void} No return value.
     */
    constructor() {
        this.img;
        this.width;
        this.height;
        this.imageCache;
        this.currentImage;
    }

    /**
     * Initializes the image of the object with the specified path.
     *
     * @param {string} path - The path to the image file.
     * @return {void} No return value.
     */
    loadImage(path) { // Method to load an image from a given path
        this.img = new Image();
        this.img.src = path;
    }

    /**
   * Draws the image on the canvas at the specified coordinates and dimensions.
   *
   * @param {CanvasRenderingContext2D} ctx - The 2D rendering context of the canvas.
   * @return {void} No return value.
   */
    draw(ctx, x = this.x, y = this.y) {
        ctx.drawImage(this.img, x, y, this.width, this.height);
    }

    /**
   * Draws a frame on the canvas if the object is an instance of specific classes.
   *
   * @param {CanvasRenderingContext2D} ctx - The 2D rendering context of the canvas.
   * @return {void} No return value.
   */
    drawFlipped(ctx, x = this.x, y = this.y) {
        ctx.save();
        ctx.translate(x + this.width, y);
        ctx.scale(-1, 1);
        ctx.drawImage(this.img, 0, 0, this.width, this.height);
        ctx.restore();
    }

}