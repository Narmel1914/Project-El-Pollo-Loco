/**
 * Description placeholder
 *
 * @class DrawableObject
 * @typedef {DrawableObject}
 */
class DrawableObject {
    width = 150;
    height = 100;
    x = 120;
    y = 250;
    img;
    imageCache = {};
    currentImage = 0;
    constructor() {
        this.img;
        this.width;
        this.height;
        this.imageCache;
        this.currentImage;


    }
    //loadImage(img/) { // Method to load an image from a given path
    loadImage(path) { // Method to load an image from a given path
        this.img = new Image();
        this.img.src = path;
    }

    draw(ctx, x = this.x, y = this.y) {
        ctx.drawImage(this.img, x, y, this.width, this.height);
    }

    drawFlipped(ctx, x = this.x, y = this.y) {
        ctx.save();
        ctx.translate(x + this.width, y);
        ctx.scale(-1, 1);
        ctx.drawImage(this.img, 0, 0, this.width, this.height);
        ctx.restore();
    }




}