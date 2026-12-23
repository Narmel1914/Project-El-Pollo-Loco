
/**
 * Description placeholder
 *
 * @class BackgroundObject
 * @typedef {BackgroundObject}
 * @extends {MovableObject}
 */
class BackgroundObject extends MovableObject {
    constructor(imgPath, x, y) {

        super().loadImage(imgPath);
        this.width = 720;
        this.height = 400; // 480
        this.x = x;
        this.y = y ?? 480 - this.height; // Optimisation de la taille de notre image = hauteurCanvas - hauteImageObject=480-400
        // ?? est l’opérateur de coalescence des valeurs nulles. Dans this.y = y ?? 480 - this.height,
        //  il utilise y sauf si y vaut null ou undefined; dans ce cas, il prend 480 - this.height.

    }

}