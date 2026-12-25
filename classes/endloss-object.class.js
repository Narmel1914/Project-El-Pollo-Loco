class Endboss extends MovableObject {
    offset = {
        top: 100,
        bottom: 40,
        left: 20,
        right: 40
    };

    y = 40
    /*ENDBOSS_CHICKEN = [
        "img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G1.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G5.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G2.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G6.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G3.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G7.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G4.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G8.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G1.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G9.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G2.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G10.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G3.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G11.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G4.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G12.png"

    ];*/

    ENDBOSS_IMAGES_WALKING = [
        "img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G1.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G2.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G3.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G4.png",
    ];
    ENDBOSS_IMAGES_ALERT = [
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G5.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G6.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G7.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G8.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G9.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G10.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G11.png",
        "img_pollo_locco/img/4_enemie_boss_chicken/2_alert/G12.png",
    ];
    ENDBOSS_IMAGES_ATTACK = [
        "img_pollo_locco/img/4_enemie_boss_chicken/3_attack/G13.png",
        'img_pollo_locco/img/4_enemie_boss_chicken/3_attack/G14.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/3_attack/G15.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/3_attack/G16.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/3_attack/G17.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/3_attack/G18.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/3_attack/G19.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/3_attack/G20.png'
    ];
    ENDBOSS_IMAGES_HURT = [
        'img_pollo_locco/img/4_enemie_boss_chicken/4_hurt/G21.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/4_hurt/G22.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/4_hurt/G23.png'
    ];
    ENDBOSS_IMAGES_DEAD = [
        'img_pollo_locco/img/4_enemie_boss_chicken/5_dead/G24.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/5_dead/G25.png',
        'img_pollo_locco/img/4_enemie_boss_chicken/5_dead/G26.png'
    ];


    alertSound = new Audio("sounds/endboss/endbossApproach.wav");
    attackSound = new Audio("sounds/endboss/endbossApproach.wav");
    hurtSound = new Audio("sounds/endboss/endbossApproach.wav");
    deadSound = new Audio("sounds/endboss/endbossApproach.wav");
    audioArrayEndboss = [];


    worldObject;

    /**
     * Constructor for initializing the Endboss class.
     *
     * @param {void} No parameters.
     * @return {void} No return value.
     */
    constructor() {
        super().loadImage("img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G1.png");
        this.loadImages(this.ENDBOSS_IMAGES_WALKING);
        this.loadImages(this.ENDBOSS_IMAGES_ALERT);
        this.loadImages(this.ENDBOSS_IMAGES_ATTACK);
        this.loadImages(this.ENDBOSS_IMAGES_HURT);
        this.loadImages(this.ENDBOSS_IMAGES_DEAD);
        this.audioArrayEndboss.push(this.alertSound, this.attackSound, this.hurtSound, this.deadSound);
        this.height = 400;
        this.width = 300;
        this.x = 2200;
        this.y = 60;
        this.speed = 0.5;
        this.animate();
    }

    /**
     * Animates the end boss character, controlling its movement, animations, and sounds.
     *
     * @param {void} No parameters.
     * @return {void} No return value.
     */
    animate() {
        setInterval(() => {
            if (!this.worldObject) return;
            this.moveLeft();
        }, 1000 / 30);

        setInterval(() => {
            if (!this.worldObject) return;
            this.speed = 0.5;
            this.playAnimation(this.ENDBOSS_IMAGES_WALKING);
            if (this.worldObject.characterObject.x > this.x - 600) {
                this.speed = 0;
                this.playAnimation(this.ENDBOSS_IMAGES_ALERT);
            }
            if (this.worldObject.characterObject.x > this.x - 500) {
                this.speed = 2;
                this.playAnimation(this.ENDBOSS_IMAGES_ATTACK);
            }
            if (this.isHurtEndboss()) {
                this.speed = 0;
                this.playAnimation(this.ENDBOSS_IMAGES_HURT);
            }
            if (this.isDead()) {
                this.speed = 0;
                this.playAnimation(this.ENDBOSS_IMAGES_DEAD);
                this.worldObject.win = true;
            }
        }, 250);

        // sound intervals
        setInterval(() => {
            if (!this.worldObject) return;
            if (this.worldObject.characterObject.x > this.x - 600) {
                if (!this.worldObject.muted) {
                    this.alertSound.muted = false;
                    this.alertSound.volume = 0.4;
                    this.alertSound.playbackRate = 1.2;
                    this.alertSound.play();
                }
            }
            if (this.worldObject.characterObject.x > this.x - 450) {
                if (!this.worldObject.muted) {
                    this.attackSound.muted = false;
                    this.alertSound.muted = true;
                    this.attackSound.volume = 0.4;
                    this.attackSound.playbackRate = 1.2;
                    this.attackSound.play();
                }
            }
            if (this.isHurtEndboss()) {
                if (!this.worldObject.muted) {
                    this.alertSound.muted = true;
                    this.attackSound.muted = true;
                    this.hurtSound.volume = 0.4;
                    this.hurtSound.playbackRate = 1.2;
                    this.hurtSound.play();
                }
            }
            if (this.isDead()) {
                if (!this.worldObject.muted) {
                    this.alertSound.muted = true;
                    this.attackSound.muted = true;
                    this.hurtSound.muted = true;
                    this.deadSound.volume = 0.4;
                    this.deadSound.play();
                }
            }
        }, 1000);
    }

    /* constructor() {
         super().loadImage(this.ENDBOSS_CHICKEN[0]);
         this.width = 230;
         this.height = 300;
         this.speed = 0.2;
 
         this.loadImages(this.ENDBOSS_CHICKEN);
         this.x = 1700;
         this.y = 435 - this.height + 20;
         this.animate();
 
     }
 
 
     animate() {
 
         setInterval(() => {
             this.playAnimation(this.ENDBOSS_CHICKEN);
         }, 200);
 
         setInterval(() => {
             this.moveLeft();
         }, 1000 / 60);
     }*/

}

// img_pollo_locco\img\4_enemie_boss_chicken\2_alert\G12.png