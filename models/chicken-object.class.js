class Chicken extends MovableObject { //la classe Chicken hérite de la classe MovableObject avec propriétés et méthodes
    y = 360;
    hasStartedMoving = false;

    CHICKEN_NORMAL = ["img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png",
        "img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/2_w.png",
        "img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/3_w.png"

    ];

    constructor(x = Math.random() * 450) {
        super();
        this.width = 120;
        this.height = 120;
        //this.x = 20 + Math.random() * 200;
        this.x = Math.random() * 450;
        this.y = 315;
        this.speed = 0.15 + Math.random() * 0.20;  // varier la vitesse de deplacement de Chicken aletoire

        this.loadImage("img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/3_w.png"); // Call the loadImage method from the parent class to load the character image
        this.loadImages(this.CHICKEN_NORMAL);
        this.animate()
    }

    animate() {
        //imageCache importer pour Img a afficher ds le canvas
        // Augmentation de l'index currentImage

        // LEFT --> RiGHT moved
        setInterval(() => {
            //this.moveLeft();
            this.moveChickenLeft();
        }, 1000 / 60);


        setInterval(() => {
            // Modulo operator % : L'opérateur du reste (%) renvoie le reste de la division de l'opérande gauche par l'opérande droit. 
            this.playAnimation(this.CHICKEN_NORMAL)
            //let i = this.currentImage % this.CHICKEN_NORMAL.length; // let i = 6 % 6 =>  1, Rest 0
            //let path = this.CHICKEN_NORMAL[i];
            //this.img = this.imageCache[path];
            //this.currentImage += 1;
        }, 200);

        /*setInterval(() => {
            this.x -= this.speed; // extraire de 0.15 sur la valeur actuelle de pixel tous les 16ms
        }, 1000 / 60);*/


    }

    moveChickenLeft() {
        this.x -= this.speed;
    }


}

