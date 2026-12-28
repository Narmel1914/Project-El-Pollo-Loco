
/**
 * Description placeholder
 *
 * @class MovableObject
 * @typedef {MovableObject}
 * @extends {DrawableObject}
 */
class MovableObject extends DrawableObject {

    /**
     * Description placeholder
     *
     * @type {number}
     */
    speed = 0.15;
    speedY = 0;
    acceleration = 1;
    previousY = 0;
    imageCache = {};
    energy = 100
    gravityIntervalId;


    /**
     * Creates an instance of MovableObject.
     *
     * @constructor
     */
    constructor() {
        super();
        this.width;
        this.height;
        this.imageCache;

    }

    applyGravity() {
        if (gameState.paused) return;
        this.gravityIntervalId = setInterval(() => {
            if (this.energy <= 0) return;
            this.previousY = this.y;
            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            }

        }, 1000 / 25)
    }
    /** Reference Transmission */
    setWorld() {
        this.characterObject.worldObject = this;
    }

    /*isAboveGround() {
        if (!(this instanceof ThrowableObject)) {
            return true;
        } else {
            return this.y < 160;
        }
    }*/
    isAboveGround() {
        return this.y < 160;
    }


    /** 
     USE JSDOC
      @param {Array} arrParam - ['img/image1.png', img/image2.png', img/image3.png', ...]
     */

    loadImages(arrParam) {
        //pour pluiseurs images
        arrParam.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });


    }
    moveRight() {
        this.otherDirection = false;
        this.x += this.speed;
    }


    moveLeft() {
        this.otherDirection = true;
        this.x = Math.max(this.x - this.speed, 60)

    }

    playAnimation(images) {
        let i = this.currentImage % images.length;
        let path = images[i];
        this.img = this.imageCache[path];
        this.currentImage += 1;
    }


    isDead() {
        return this.energy <= 0;
    }


    isCollidingWith(otherObject) {
        if (!otherObject) {
            return false;
        }

        return (
            this.x < otherObject.x + otherObject.width &&
            this.x + this.width > otherObject.x &&
            this.y < otherObject.y + otherObject.height &&
            this.y + this.height > otherObject.y
        );
    }


    isLandingOn(otherObject) {
        if (!otherObject) {
            return false;
        }

        const horizontalOverlap =
            this.x + this.width > otherObject.x &&
            this.x < otherObject.x + otherObject.width;

        const previousBottom = this.previousY + this.height;
        const currentBottom = this.y + this.height;

        return (
            this.speedY < 0 &&
            horizontalOverlap &&
            previousBottom <= otherObject.y &&
            currentBottom >= otherObject.y
        );
    }

    takeDamage(amount) {
        this.energy = Math.max(0, this.energy - amount);
        return this.energy;
    }

    isHurtEndboss() {
        let timePassed = new Date().getTime() - this.lastEndbossHit;
        timePassed = timePassed / 1000;
        return timePassed < 1.5;
    }


}