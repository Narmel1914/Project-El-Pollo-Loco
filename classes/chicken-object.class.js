/**
 * This class describes the characteristics of the game’s ‘chicken’ enemy;
 * the chicken moves from right to left at regular intervals
 * @extends {MovableObject} MovableObject- represents the class for mobile objects in the game. 
 * @class
 */
class Chicken extends MovableObject {

    offset = {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0
    };
    y = 360;
    hasStartedMoving = false;

    CHICKEN_WALKING = ["img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png",
        "img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/2_w.png",
        "img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/3_w.png"

    ];


    CHICKEN_DEAD = ["img_pollo_locco/img/3_enemies_chicken/chicken_normal/2_dead/dead.png"]

    /**
     * Constructor for initializing the Chicken object.
     * @param {number} id identifies the chicken’s ID in the Array 
     * @return {void} No return value.
     */
    constructor(id) {
        super();
        this.height = 60;
        this.width = 60;
        this.id = id;
        this.x = 500 + Math.floor(Math.random() * 2000);
        this.y = 360;
        this.speed = 0.15 + Math.random() * 0.25;

        this.loadImage("img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png"); // Call the loadImage method from the parent class to load the character image
        this.loadImages(this.CHICKEN_WALKING);
        this.loadImages(this.CHICKEN_DEAD);
        this.animate()
    }

    /** Description placeholder 
    * Sets intervals for animations based on movement and death status.
     *
     * @param {void} No parameters.
     * @return {void} No return value.
    */
    animate() {
        // LEFT --> RiGHT moved
        setInterval(() => {
            //this.moveLeft();
            if (gameState.paused) return;
            this.moveChickenLeft();
        }, 1000 / 60);


        setInterval(() => {
            if (this.isDead(this)) {
                this.playAnimation(this.CHICKEN_DEAD);
                this.speed = 0;
            } else {
                this.playAnimation(this.CHICKEN_WALKING);
            }
        }, 150);

    }

    /** the chicken moves from right to left */
    moveChickenLeft() {
        this.x -= this.speed;
    }


}

