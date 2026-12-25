class CloudObject extends MovableObject {
    y = 10;
    width = 300;
    height = 300;


    constructor(x, y) {
        super();
        this.loadImage("img_pollo_locco/img/5_background/layers/4_clouds/1.png"); // Call the loadImage method from the parent class to load the character image
        //this.x = 20 + Math.random() * 200;
        //this.x = Math.random() * 450; // substituer les coordonnes fixes en cordonnes mobile qui se reduit avec le temps dans un intervall preics
        this.x = x;
        this.y = y;
        //this.animate();
    }
    // LEFT --> RiGHT moved
    animate() {
        this.moveLeft();
    }

}

