/**
 *  This class describes the `StatusBootleBarObject` object,
 * which tracks the progress of Bootle collection.
 *
 * @class EndbossHealthbar
 * @extends {MovableObject}
 */
class StatusBootleBarObject extends DrawableObject {

    BOTTLE_BAR_IMAGES_BLUE = [
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/0.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue//20.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue//40.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue//60.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue//80.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue//100.png"
    ];

    BOTTLE_BAR_IMAGES_GREEN = [
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/green/0.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/green/20.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/green/40.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/green/60.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/green/80.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/green/100.png"

    ];
    BOTTLE_BAR_IMAGES_ORANGE = [
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/0.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/green/20.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/green/40.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/green/60.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/green/80.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/green/100.png"

    ];
    movableObject;  // reference Object

    /**
     *  The percentage indicates the total number of energy items the character possesses. 
     * And for Chicken and Bottle, the quantities collected
     *
     * @type {number}
     */
    percentage = 100;

    /**
    * Constructor for initializing the statusBootleBar class.
    *
    * @param {void} No parameters.
    * @return {void} No return value.
    */
    constructor(movableObject) {
        super().loadImage("img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/green/0.png");
        this.movableObject = movableObject;
        this.movableObject.loadImages(this.BOTTLE_BAR_IMAGES_GREEN);
        this.x = 0;
        this.y = 80;
        this.width = 200;
        this.height = 60;
        this.setPercentage(0);
    }

    /**
     * Sets the percentage value of the function and updates the image accordingly.
     *
     * @param {number} percentage - The new percentage value to set.
     * @return {void} No return value.
     */
    setPercentage(percentage) {
        this.percentage = percentage;
        let path = this.BOTTLE_BAR_IMAGES_GREEN[this.resolveImageIndex()];
        this.img = this.movableObject.imageCache[path];
    }

    /**
     * Determines the image index based on the percentage value.
     *
     * @param {void} No parameters.
     * @return {number} The image index calculated.
     */
    resolveImageIndex() {
        if (this.percentage > 80) {
            return 5;
        } else if (this.percentage > 60) {
            return 4;
        } else if (this.percentage > 40) {
            return 3;
        } else if (this.percentage > 20) {
            return 2;
        } else if (this.percentage > 0) {
            return 1;
        } else {
            return 0;
        }
    }
}