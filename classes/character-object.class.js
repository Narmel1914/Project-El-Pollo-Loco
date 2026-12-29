/**
 * This class describes the characteristics of the game character,
 * their various states and their position in the world, and their movement speed
 *
 * @class CharacterObject
 * @typedef {CharacterObject} CharacterObject - represent the Character
 * @extends {MovableObject} MovableObject- represents the class for mobile objects in the game. 
 */
class CharacterObject extends MovableObject { //The CaracterObject class inherits from the MovableObject class, along with its properties and methods

    /**
     * IMAGES_IDLE: an array containing the character in short idle mode
     *
     * @type {{Array}}
     */
    IMAGES_IDLE = [
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-1.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-2.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-3.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-4.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-5.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-6.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-7.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-8.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-9.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/idle/I-10.png"

    ];


    /**
     * IMAGES_LONG: an array containing the character in short idle mode
     *
     * @type {{Array}}
     */
    IMAGES_LONG_IDLE = [
        "img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-11.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-12.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-13.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-14.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-15.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-16.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-17.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-18.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-19.png",
        "img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-20.png"

    ];


    /**
     * IMAGES_WALKING: an array containing the character in walking mode.
     *
     * @type {{Array}}
     */
    IMAGES_WALKING = [
        "img_pollo_locco/img/2_character_pepe/2_walk/W-21.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-22.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-23.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-24.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-25.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-26.png"
    ];


    /**
     * IMAGES_JUMPING: an array containing the character in jump mode.
     *
     * @type {{Array}}
     */
    IMAGES_JUMPING = [
        "img_pollo_locco/img/2_character_pepe/3_jump/J-31.png",
        "img_pollo_locco/img/2_character_pepe/3_jump/J-32.png",
        "img_pollo_locco/img/2_character_pepe/3_jump/J-33.png",
        "img_pollo_locco/img/2_character_pepe/3_jump/J-34.png",
        "img_pollo_locco/img/2_character_pepe/3_jump/J-35.png",
        "img_pollo_locco/img/2_character_pepe/3_jump/J-36.png",
        "img_pollo_locco/img/2_character_pepe/3_jump/J-37.png",
        "img_pollo_locco/img/2_character_pepe/3_jump/J-38.png",
        "img_pollo_locco/img/2_character_pepe/3_jump/J-39.png"
    ];


    /**
     * IMAGES_HURT: an array containing the character in Hurt mode.
     *
     * @type {{Array}}
     */
    IMAGES_HURT = [
        "img_pollo_locco/img/2_character_pepe/4_hurt/H-41.png",
        "img_pollo_locco/img/2_character_pepe/4_hurt/H-42.png",
        "img_pollo_locco/img/2_character_pepe/4_hurt/H-43.png"
    ];


    /**
     * IMAGES_DEAD: an array containing the character in Dead mode.
     *
     * @type {{Array}}
     */
    IMAGES_DEAD = [
        "img_pollo_locco/img/2_character_pepe/5_dead/D-51.png",
        "img_pollo_locco/img/2_character_pepe/5_dead/D-52.png",
        "img_pollo_locco/img/2_character_pepe/5_dead/D-53.png",
        "img_pollo_locco/img/2_character_pepe/5_dead/D-54.png",
        "img_pollo_locco/img/2_character_pepe/5_dead/D-55.png",
        "img_pollo_locco/img/2_character_pepe/5_dead/D-56.png",
        "img_pollo_locco/img/2_character_pepe/5_dead/D-57.png"

    ];

    /** ACTION_SOUND: an array containing the sound effects for the character’s various actions. */
    ACTION_SOUND = {
        jump: new Audio("sounds/character/characterJump.wav"),
        hurt: new Audio("sounds/character/characterDamage.mp3"),
        dead: new Audio("sounds/character/characterDead.wav"),
        run: new Audio("sounds/character/characterRun.mp3"),
        sleep: new Audio("sounds/character/characterSnoring.mp3")
    };

    offset = {
        top: 80,
        bottom: 10,
        left: 20,
        right: 30
    };

    height = 280;
    y = 160;
    speed = 10;
    jumpKeyWasPressed = false;
    currentSoundAction = "idle";
    idleSince = Date.now();
    worldObject;
    animationIntervalId;


    /**
     * Creates an instance of CharacterObject.
     *  Constructor for initializing the Character class.
     
     * @param {void} No parameters.
     * @return {void} No return value.
     *
     * @constructor: Creates an instance of CharacterObject.
     */
    constructor() {
        super().loadImage("img_pollo_locco/img/2_character_pepe/2_walk/W-21.png");
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_LONG_IDLE);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_JUMPING);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);

        this.ACTION_SOUND.run.loop = true;
        this.ACTION_SOUND.sleep.loop = true;

        Object.values(this.ACTION_SOUND).forEach(sound => {
            sound.volume = 0.85;
            audioManager.register(sound);
        });
        this.applyGravity();
        this.animate()
    }


    /*   The `animate()` method allows objects in the world to be dynamic
     *   character animation
     *  @param {void} No parameters.
     *  @return {void} No return value.
    */
    animate() {
        if (gameState.paused) return;
        this.animationIntervalId = setInterval(() => {
            const keys = this.worldObject.keyboard;
            const onGround = !this.isAboveGround();
            const hurt = this.worldObject.isHurt();
            this.isCharacterDead();
            this.getGameStatus();
            this.getBoottlePosition(keys, onGround);
            this.getCharacterAction(hurt, keys);
        }, 50);
    }


    /** checks whether the character exists and plays a song*/
    isCharacterDead() {
        if (!this.worldObject) return;
        if (this.worldObject.isDead(this)) {
            this.playActionSound("dead");
            clearInterval(this.animationIntervalId);
            clearInterval(this.gravityIntervalId);;
            return;
        }
    }


    /** Check whether the character has won or lost the game */
    getGameStatus() {
        if (this.worldObject.win || this.worldObject.gameOver) {
            this.playActionSound("idle");
            clearInterval(this.animationIntervalId);
            clearInterval(this.gravityIntervalId);
            return;
        }
    }


    /**
     * checking the position of the bottles on the floor
     *
     * @param {string} keys: Receive keyboard arrow key inputs
     * @param {boolean} onGround : The floor area where the bottles are located
     */
    getBoottlePosition(keys, onGround) {
        if (onGround && keys.SPACE && !this.jumpKeyWasPressed) {
            this.jump();
        }
        if (this.worldObject && keys.RIGHT && this.x < this.worldObject.level.level_end_x) {
            this.moveRight()
        }
        else if (this.worldObject && keys.LEFT && this.x > 60) {
            this.moveLeft()
        }
    };


    /**
     * Define the character’s various actions: walking, jumping, sleeping
     *
     * @param { boolean} hurt: Check whether the character is  hurted
     * @param {string} keys: Receive keyboard arrow key inputs
     */
    getCharacterAction(hurt, keys) {
        if (hurt || !onGround || keys.RIGHT || keys.LEFT || keys.SPACE) {
            this.idleSince = Date.now();
        }
        this.jumpKeyWasPressed = keys.SPACE;
        if (hurt) {
            this.playActionSound("hurt"); this.playAnimation(this.IMAGES_HURT);
        } else if (!onGround) {
            this.playActionSound("jump"); this.playAnimation(this.IMAGES_JUMPING);
        } else if (keys.RIGHT || keys.LEFT) {
            this.playActionSound("run"); this.playAnimation(this.IMAGES_WALKING);
        } else if (Date.now() - this.idleSince >= 5000) {
            this.playActionSound("sleep"); this.playAnimation(this.IMAGES_LONG_IDLE);
        } else {
            this.playActionSound("idle"); this.playAnimation(this.IMAGES_IDLE);
        }
    }


    /** The character jumps vertically when the Space key on the keyboard is pressed*/
    jump() {
        const keys = this.worldObject.keyboard;
        if (keys.SPACE) {
            this.speedY = 20;
        }
    }


    /**
     * Plays a character-specific song whilst  moving
     *
     * @param {boolean} action 
     */
    playActionSound(action) {
        if (this.currentSoundAction === action) return;
        const previousSound = this.ACTION_SOUND[this.currentSoundAction];
        const sound = this.ACTION_SOUND[action];
        getSound(previousSound, sound);

    }

    /**
     * Cross-reference to the previous and current song
     *
     * @param {void} previousSound:  previous recorded song
     * @param {void} sound: currentime recorded song
     */
    getSound(previousSound, sound) {
        if (previousSound?.loop) {
            previousSound.pause();
            previousSound.currentTime = 0;
        }
        this.currentSoundAction = action;
        if (!sound) return;
        sound.currentTime = 0;
        sound.play().catch(error => {
            console.error(`Unable to play the audio"${action}" :`, error);
        });
    }
}