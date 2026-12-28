class Chicken extends MovableObject { //la classe Chicken hérite de la classe MovableObject avec propriétés et méthodes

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
    constructor(id) {
        super();
        this.height = 60;
        this.width = 60;
        //x = Math.random() * 450,
        //this.x = 20 + Math.random() * 200;
        this.id = id;

        //this.x = Math.random() * 450;
        //this.y = 315;
        //this.speed = 0.15 + Math.random() * 0.20;  
        // varier la vitesse de deplacement de Chicken aletoire
        this.x = 500 + Math.floor(Math.random() * 2000);
        this.y = 360;
        this.speed = 0.15 + Math.random() * 0.25;

        this.loadImage("img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png"); // Call the loadImage method from the parent class to load the character image
        this.loadImages(this.CHICKEN_WALKING);
        this.loadImages(this.CHICKEN_DEAD);
        this.animate()
    }

    animate() {
        //imageCache importer pour Img a afficher ds le canvas
        // Augmentation de l'index currentImage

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

        /*setInterval(() => {
            this.x -= this.speed; // extraire de 0.15 sur la valeur actuelle de pixel tous les 16ms
        }, 1000 / 60);*/


    }

    moveChickenLeft() {
        this.x -= this.speed;
    }


}

