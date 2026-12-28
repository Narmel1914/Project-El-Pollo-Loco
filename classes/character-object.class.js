class CharacterObject extends MovableObject { //The CaracterObject class inherits from the MovableObject class, along with its properties and methods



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


    IMAGES_WALKING = [
        "img_pollo_locco/img/2_character_pepe/2_walk/W-21.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-22.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-23.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-24.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-25.png",
        "img_pollo_locco/img/2_character_pepe/2_walk/W-26.png"
    ];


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

    IMAGES_HURT = [
        "img_pollo_locco/img/2_character_pepe/4_hurt/H-41.png",
        "img_pollo_locco/img/2_character_pepe/4_hurt/H-42.png",
        "img_pollo_locco/img/2_character_pepe/4_hurt/H-43.png"
    ];

    IMAGES_DEAD = [
        "img_pollo_locco/img/2_character_pepe/5_dead/D-51.png",
        "img_pollo_locco/img/2_character_pepe/5_dead/D-52.png",
        "img_pollo_locco/img/2_character_pepe/5_dead/D-53.png",
        "img_pollo_locco/img/2_character_pepe/5_dead/D-54.png",
        "img_pollo_locco/img/2_character_pepe/5_dead/D-55.png",
        "img_pollo_locco/img/2_character_pepe/5_dead/D-56.png",
        "img_pollo_locco/img/2_character_pepe/5_dead/D-57.png"

    ]

    ACTION_SOUND = {
        jump: new Audio("sounds/character/characterJump.wav"),
        hurt: new Audio("sounds/character/characterDamage.mp3"),
        dead: new Audio("sounds/character/characterDead.wav"),
        run: new Audio("sounds/character/characterRun.mp3"),
        sleep: new Audio("sounds/character/characterSnoring.mp3")
    };

    height = 280;
    y = 160;  //ma valeur de depart au sol y = 155
    speed = 10;

    jumpKeyWasPressed = false;
    currentSoundAction = "idle";
    idleSince = Date.now();
    worldObject;
    animationIntervalId;



    constructor() {
        super().loadImage("img_pollo_locco/img/2_character_pepe/2_walk/W-21.png"); // Call the loadImage method from the parent class to load the character image
        //this.width = 200;
        //this.height = 220;
        //this.y = 250;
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
    animate() {
        if (gameState.paused) return;
        this.animationIntervalId = setInterval(() => {
            if (!this.worldObject) return;

            if (this.worldObject.isDead(this)) {
                this.playActionSound("dead");
                clearInterval(this.animationIntervalId);
                clearInterval(this.gravityIntervalId);
                //this.playAnimation(this.IMAGES_DEAD);
                return;

            }
            if (this.worldObject.win || this.worldObject.gameOver) {
                this.playActionSound("idle");
                clearInterval(this.animationIntervalId);
                clearInterval(this.gravityIntervalId);
                return;
            }
            const keys = this.worldObject.keyboard;
            const onGround = !this.isAboveGround();
            if (onGround && keys.SPACE && !this.jumpKeyWasPressed) {
                this.jump();
            }
            //this.walking_sound.pause();
            // Déplacement horizontal : une seule direction à la fois
            if (this.worldObject && keys.RIGHT && this.x < this.worldObject.level.level_end_x) {
                //this.otherDirection = false;
                //this.x += this.speed;
                this.moveRight()
                //this.walking_sound.play();


            }
            else if (this.worldObject && keys.LEFT && this.x > 60) {

                this.moveLeft()

            }

            // Mémorise l'état actuel de la touche pour détecter
            // une nouvelle pression sur Espace au prochain passage
            const hurt = this.worldObject.isHurt();
            if (hurt || !onGround || keys.RIGHT || keys.LEFT || keys.SPACE) {
                this.idleSince = Date.now();
            }
            this.jumpKeyWasPressed = keys.SPACE;
            // Choisit l'animation selon l'état du personnage
            if (hurt) {
                this.playActionSound("hurt");
                this.playAnimation(this.IMAGES_HURT);
            } else if (!onGround) {
                this.playActionSound("jump");
                this.playAnimation(this.IMAGES_JUMPING);
            } else if (keys.RIGHT || keys.LEFT) {
                this.playActionSound("run");
                this.playAnimation(this.IMAGES_WALKING);
            } else if (Date.now() - this.idleSince >= 5000) {
                this.playActionSound("sleep");
                this.playAnimation(this.IMAGES_LONG_IDLE);
            } else {
                this.playActionSound("idle");
                this.playAnimation(this.IMAGES_IDLE);
            }

        }, 50);
    }


    jump() { // Method to make the object jump(sauter)
        //console.log("Jumping character");
        //console.log("this speedy:", this.speedY);
        const keys = this.worldObject.keyboard;
        if (keys.SPACE) {
            this.speedY = 20;
        }
    }




    playActionSound(action) {
        if (this.currentSoundAction === action) return;

        const previousSound = this.ACTION_SOUND[this.currentSoundAction];
        if (previousSound?.loop) {
            previousSound.pause();
            previousSound.currentTime = 0;
        }

        this.currentSoundAction = action;
        const sound = this.ACTION_SOUND[action];

        if (!sound) return;

        sound.currentTime = 0;
        sound.play().catch(error => {
            console.error(`Unable to play the audio"${action}" :`, error);
        });
    }
}