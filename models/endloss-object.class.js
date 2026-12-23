class Endboss extends MovableObject {

    y = 40
    ENDBOSS_CHICKEN = [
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

    ];

    constructor() {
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
    }

}

// img_pollo_locco\img\4_enemie_boss_chicken\2_alert\G12.png