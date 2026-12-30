
/**
 * Represents the set of mobile Objects
 * @extends {DrawableObject}
 * @class 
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

    /**
     * Apply the force of gravity to the object 
     * by adjusting its vertical position according to its speed and acceleration to dodge enemies or collect Coins.
     *
     * @param {void} No parameters.
     * @return {void} No return value.
    */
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

    /** Access the character’s object in the game environment
    * @returns No return value.
    */
    setWorld() {
        this.characterObject.worldObject = this;
    }


    /**
     * Checks if the object is above the ground based on its y position.
     *
     * @param y
     * @return {boolean} true if the object is above ground, false otherwise
     */
    isAboveGround() {
        return this.y < 160;
    }


    /** 
     * Get path image file
      @param {string} 
    */
    loadImages(arrParam) {
        //pour pluiseurs images
        arrParam.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }


    /** 
   * Moves the object to the Right at a predefined speed.
   *
   * @return {void} No return value.
   */
    moveRight() {
        this.otherDirection = false;
        this.x += this.speed;
    }


    /** 
     * Moves the object to the left at a predefined speed.
     *
     * @return {void} No return value.
    */
    moveLeft() {
        this.otherDirection = true;
        this.x = Math.max(this.x - this.speed, 60)

    }

    /**
     * 
     * Plays the image animation and the cached images 
     * @param {string} images 
     */
    playAnimation(images) {
        let i = this.currentImage % images.length;
        let path = images[i];
        this.img = this.imageCache[path];
        this.currentImage += 1;
    }


    /**
     * Checks whether the character still has any energy; if not, they die
     *
     * @returns {boolean}  true if the energy > 0, false otherwise
     */
    isDead() {
        return this.energy <= 0;
    }


    /**
     * Checks for collisions between the character and enemies located along the path
     *
     * @param {*} otherObject 
     * @returns {boolean}  true if the otherObject with character , false otherwise
     */
    isCollidingWith(otherObject) {
        if (!otherObject) { return false; }
        return (
            this.x < otherObject.x + otherObject.width &&
            this.x + this.width > otherObject.x &&
            this.y < otherObject.y + otherObject.height &&
            this.y + this.height > otherObject.y
        );
    }


    /**
     * checks whether the character lands on the enemy along the Y-axis whilst jumping
     *
     * @param {string} otherObject 
     * @returns {boolean} true if the otherObject with character , false otherwise
     */
    isLandingOn(otherObject) {
        if (!otherObject) { return false; }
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

    /**
     * Calculation of damage to the character
     *
     * @param {number} amount 
     * @returns {number} 
     */
    takeDamage(amount) {
        this.energy = Math.max(0, this.energy - amount);
        return this.energy;
    }


    /**
     *Checks whether the end boss is hurtes
     *
     * @returns {boolean}  true if the Endboss is hurted , false otherwise
     */
    isHurtEndboss() {
        let timePassed = new Date().getTime() - this.lastEndbossHit;
        timePassed = timePassed / 1000;
        return timePassed < 1.5;
    }


}