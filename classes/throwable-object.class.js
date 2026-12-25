/**
 * Description placeholder
 *
 * @class ThrowableObject
 * @typedef {ThrowableObject}
 */
class ThrowableObject extends MovableObject {
    speedX = 20;
    speedY = 30

    IMAGE_BOTTLE = [
        "img_pollo_locco/img/6_salsa_bottle/1_salsa_bottle_on_ground.png",
        "img_pollo_locco/img/6_salsa_bottle/2_salsa_bottle_on_ground.png"
    ]



    constructor() {
        super().loadImage("img_pollo_locco/img/6_salsa_bottle/1_salsa_bottle_on_ground.png");
        this.x = 100;
        this.y = 100;
        this.height = 80
        this.width = 70
        this.throw(100, 150);

    }

    throw(x, y) {

        this.x = x;
        this.y = y;
        this.speedY = 30;
        this.applyGravity();
        setInterval(() => {
            this.x += 10;
        }, 25)

    }
    // Keyboard braucht Taste "d", Space et fleche de direction doivent etre toujours fonctionnnelle

    // le monde  a besoin d'un tableau pour les object detruit

}