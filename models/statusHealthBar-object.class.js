class StatusHealthBarObject extends DrawableObject {

    STATUS_BAR_IMAGES_BLUE = [
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/0.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/20.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/40.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/60.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/80.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/100.png"
    ];

    STATUS_BAR_IMAGES_GREEN = [
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/green/0.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/green/20.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/green/40.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/green/60.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/green/80.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/green/100.png"

    ];
    STATUS_BAR_IMAGES_ORANGE = [
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/orange/0.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/orange/20.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/orange/40.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/orange/60.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/orange/80.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/orange/100.png"

    ];
    movableObject;  // reference Object
    percentage = 100;
    constructor(movableObject) {
        super();
        this.x = 10;
        this.y = 0;
        this.width = 200;
        this.height = 60
        this.movableObject = movableObject;
        this.movableObject.loadImages(this.STATUS_BAR_IMAGES_BLUE);
        this.update();
        this.setPercentage(100);
        //let imagePath = this.setPercentage(this.percentage);
        //this.img = this.imageCache[imagePath]
    }
    // lit l’énergie du personnage via la référence this.movableObject.
    update() {
        this.setPercentage(this.movableObject.energy);
    }

    /** Description placeholder
     * @function(): retourne le pourcentage d'energie  fournie
     * @param: integer
     */
    setPercentage(percentage) {
        this.percentage = Math.max(0, Math.min(100, percentage));
        const index = this.resolveImageIndex()
        const imagePath = this.STATUS_BAR_IMAGES_BLUE[index];

        this.img = this.movableObject.imageCache[imagePath];
    }

    resolveImageIndex() {
        return Math.floor(this.percentage / 20);
    }

    //console.log("resolveImageInde", this.resolveImageIndex );

}