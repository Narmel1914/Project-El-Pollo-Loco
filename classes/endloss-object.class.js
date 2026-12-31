/**
 * This class describes the final enemy
 *
 * @extends {MovableObject}
 *@class
 */
class Endboss extends MovableObject {

    offset = {
        top: 100,
        bottom: 40,
        left: 20,
        right: 40
    };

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


    alertSound = new Audio("sounds/endboss/alert-sound.mp3");
    attackSound = new Audio("sounds/endboss/attack-sound.mp3");
    hurtSound = new Audio("sounds/endboss/hurt-sound.mp3");
    deadSound = new Audio("sounds/endboss/dead-sound.mp3");
    audioArrayEndboss = [];
    deathFramesPlayed = 0;
    deathAnimationStarted = false;
    winScheduled = false;
    currentBossAnimation = null;
    worldObject;
    y = 40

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
        this.height = 400; this.width = 300;
        this.x = 2200; this.y = 60;
        this.speed = 0.5;
        this.readSound();
        this.animate();
    }

    readSound() {
        this.audioArrayEndboss.forEach(sound => {
            audioManager.register(sound);
        });
    }


    playBossAnimation(state, images) {
        if (this.currentBossAnimation !== state) {
            this.currentBossAnimation = state;
            this.currentImage = 0;
        }

        this.playAnimation(images);
    }

    /**
     * Animates the end boss character, controlling its movement, animations, and sounds.
     *
     * @param {void} No parameters.
     * @return {void} No return value.
     */
    animate() {
        setInterval(() => {
            if (gameState.paused) return;
            if (!this.worldObject || this.isDead()) return;
            this.moveLeft();
        }, 1000 / 30);
        this.setInterval_250();
        this.setInterval_1000();
    }


    /** animating objects at 25 ms intervals */
    setInterval_250() {
        setInterval(() => {
            if (gameState.paused || gameState.ended) return;
            if (!this.worldObject) return;
            //this.speed = 0.5;
            this.getPlayAnimationAttackUndAlert();
            this.getPlayAnimationHurtUndDead();
        }, 250);

    }


    /** animating objects at 1s intervals */
    setInterval_1000() {
        setInterval(() => {
            if (gameState.paused || gameState.ended) return;
            if (!this.worldObject) return;
            this.getAnimationAttackMuted();
            this.getAnimationIsHurt();
            this.getAnimationIsDead();
        }, 1000);
    }


    /** Trigger the ‘Attack’ animation and the endboss alert*/
    getPlayAnimationAttackUndAlert() {
        if (this.isDead() || this.isHurtEndboss()) return;
        const distance = this.x - this.worldObject.characterObject.x;
        if (distance <= 500) {
            this.speed = 2;
            this.playBossAnimation("attack", this.ENDBOSS_IMAGES_ATTACK);
        } else if (distance <= 600) {
            this.speed = 0;
            this.playBossAnimation("alert", this.ENDBOSS_IMAGES_ALERT);
        } else {
            this.speed = 0.5;
            this.playBossAnimation("walking", this.ENDBOSS_IMAGES_WALKING);
        }
    }


    /** Play the ‘Injured and Dead’ animation for the end boss*/
    getPlayAnimationHurtUndDead() {
        if (!this.isDead()) {
            if (this.isHurtEndboss()) {
                this.speed = 0;
                this.playBossAnimation("hurt", this.ENDBOSS_IMAGES_HURT);
            }
            return;
        }
        this.stateAnimationDeath();
        this.stateEndBoss();
    }


    /** the Death() animation of the final boss */
    stateAnimationDeath() {
        this.speed = 0;
        if (!this.deathAnimationStarted) {
            this.deathAnimationStarted = true;
            this.currentBossAnimation = "dead";
            this.currentImage = 0;
        }
        if (this.deathFramesPlayed < this.ENDBOSS_IMAGES_DEAD.length) {
            this.playAnimation(this.ENDBOSS_IMAGES_DEAD);
            this.deathFramesPlayed++;
        }
    }


    /** represent the Endboss State in the event of victory or success  */
    stateEndBoss() {
        if (this.deathFramesPlayed === this.ENDBOSS_IMAGES_DEAD.length && !this.winScheduled) {
            this.winScheduled = true;
            gameState.ended = true;
            this.worldObject.characterObject.playActionSound("idle");

            requestAnimationFrame(() => {
                setTimeout(() => {
                    if (this.worldObject) {
                        this.worldObject.win = true;
                    }
                }, 1000);
            });
        }
    }


    /** management of alarm of endboss: Alert-Muted*/
    getAnimationAlertMuted() {
        if (this.worldObject.characterObject.x > this.x - 600) {
            if (!this.worldObject.muted) {
                this.alertSound.muted = false;
                this.alertSound.volume = 0.4;
                this.alertSound.playbackRate = 1.2;
                this.alertSound.play();
            }
        }
    }


    /** management of alarm of endboss: Attack-Muted*/
    getAnimationAttackMuted() {
        if (this.worldObject.characterObject.x > this.x - 450) {
            if (!this.worldObject.muted) {
                this.attackSound.muted = false;
                this.alertSound.muted = true;
                this.attackSound.volume = 0.4;
                this.attackSound.playbackRate = 1.2;
                this.attackSound.play();
            }
        }
    }


    /** management of alarm of endboss: Is Hurt*/
    getAnimationIsHurt() {
        if (this.isHurtEndboss()) {
            if (!this.worldObject.muted) {
                this.alertSound.muted = true;
                this.attackSound.muted = true;
                this.hurtSound.volume = 0.4;
                this.hurtSound.playbackRate = 1.2;
                this.hurtSound.play();
            }
        }
    }

    /** management of alarm of endboss: Alert-Muted*/
    getAnimationIsDead() {
        if (this.isDead()) {
            if (!this.worldObject.muted) {
                this.alertSound.muted = true;
                this.attackSound.muted = true;
                this.hurtSound.muted = true;
                this.deadSound.volume = 0.6;
                this.deadSound.play();
            }
        }
    }


}


