class CharacterObject extends MovableObject { //The CaracterObject class inherits from the MovableObject class, along with its properties and methods
    height = 280;
    y = 160;  //ma valeur de depart au sol y = 155
    speed = 10;

    jumpKeyWasPressed = false;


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
        " img_pollo_locco/img/2_character_pepe/5_dead/D-51.png",
        " img_pollo_locco/img/2_character_pepe/5_dead/D-52.png",
        " img_pollo_locco/img/2_character_pepe/5_dead/D-53.png",
        " img_pollo_locco/img/2_character_pepe/5_dead/D-54.png",
        " img_pollo_locco/img/2_character_pepe/5_dead/D-55.png",
        " img_pollo_locco/img/2_character_pepe/5_dead/D-56.png",
        " img_pollo_locco/img/2_character_pepe/5_dead/D-57.png"

    ]

    worldObject;



    constructor() {
        super().loadImage("img_pollo_locco/img/2_character_pepe/2_walk/W-21.png"); // Call the loadImage method from the parent class to load the character image
        //this.width = 200;
        //this.height = 220;
        //this.y = 250;
        //this.loadImages(this.IMAGES_IDLE);
        //this.loadImages(this.IMAGES_LONG_IDLE);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_JUMPING);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);
        this.applyGravity();
        this.animate()
    }
    animate() {

        /*setInterval(() => {
            if (this.worldObject) {
                this.x += this.speed;
            }
        }, 1000);*/

        //imageCache importer pour Img a afficher ds le canvas
        // Augmentation de l'index currentImage
        // Répète le contenu de cette fonction toutes les 50 ms
        setInterval(() => {
            // Modulo operator % : L'opérateur du reste (%) renvoie le reste de la division de l'opérande gauche par l'opérande droit. 
            /**
             * 13/5 => 13 - 2*5 = 3 und 131/5 =>  131 - 26*5 = 1
             * lorsque le reste de division ne peut plus diviser l'operande alors celui est le resulat du modulo(reste mathematique)
             */
            // Attend que le personnage soit relié au monde du jeu
            if (!this.worldObject) return;

            // La mort est prioritaire sur les autres actions
            if (this.worldObject.isDead(this)) {
                this.playAnimation(this.IMAGES_DEAD);
                return; // Arrête cette exécution du callback

            } /* else if (this.worldObject.isHurt()) {
                // Si le personnage n'est pas mort, vérifie s'il est blessé
                this.playAnimation(this.IMAGES_HURT);
            
            }*/


            // Le saut commence seulement si le personnage est au sol
            // et si la touche Espace vient d'être pressée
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
                // voir le personnage seult ds canvas
                /*this.x = Math.min(
                    this.x + this.speed,
                    this.worldObject.canvas.width - this.width
                );*/
                // mais il peut aller au dela de longeur de notre IMAGES_WALKING array 
                // Solution utilisation Operateur Modulo : sera bcp utiliser dans ce Project
                //this.playAnimation(this.IMAGES_WALKING)
                //let i = this.currentImage % this.IMAGES_WALKING.length; // let i = 6 % 6 =>  1, Rest 0
                // 0,1,2,3,4,5,0, 1,2,3,4,5, 0 1,2,3,4,5 etc
                //let path = this.IMAGES_WALKING[i];

                //this.img = this.imageCache[path];
                //this.currentImage += 1;

            }
            else if (this.worldObject && keys.LEFT && this.x > 60) {
                // this.otherDirection = true;
                //this.x -= this.speed;
                //this.x = Math.max(this.x - this.speed, 60);
                this.moveLeft()
                //this.walking_sound.play()
                //this.x = Math.max(this.x - this.speed, 0);
                //  Animation en marche
                //this.playAnimation(this.IMAGES_WALKING)
                //let i = this.currentImage % this.IMAGES_WALKING.length; // let i = 6 % 6 =>  1, Rest 0
                //let path = this.IMAGES_WALKING[i];
                //this.img = this.imageCache[path];
                //this.currentImage += 1;
            }

            // Mémorise l'état actuel de la touche pour détecter
            // une nouvelle pression sur Espace au prochain passage
            const hurt = this.worldObject.isHurt();
            this.jumpKeyWasPressed = keys.SPACE;
            // Choisit l'animation selon l'état du personnage
            if (hurt) {
                this.playAnimation(this.IMAGES_HURT);
            } else if (!onGround) {
                this.playAnimation(this.IMAGES_JUMPING);
            } else if (keys.RIGHT || keys.LEFT) {
                this.playAnimation(this.IMAGES_WALKING);
            }
            //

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
    throw() { // Method to make the object throw(lancer)
        console.log("Throwing");
    }
}