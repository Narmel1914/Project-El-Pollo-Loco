/**
 * This class describes the `StatusCoinBarObject` object,
 * which tracks the progress of Coin collection.
 *
 * @class StatusCoinBarObject
 * @extends {DrawableObject}
 */
class StatusCoinBarObject extends DrawableObject {

    COIN_BAR_IMAGES_BLUE = [
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/blue/0.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/blue//20.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/blue//40.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/blue//60.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/blue//80.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/blue//100.png"
    ];

    COIN_BAR_IMAGES_GREEN = [
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/0.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/20.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/40.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/60.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/80.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/100.png"

    ];
    COIN_BAR_IMAGES_ORANGE = [
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/orange/0.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/20.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/40.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/60.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/80.png",
        "img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/100.png"

    ];
    movableObject;  // Reference Object

    /**
     *  The percentage indicates the total number of energy items the character possesses. 
     * And for Chicken and Bottle, the quantities collected
     *
     * @type {number}
     */
    percentage = 100;
    /**
    * Constructor for initializing the Coinbar class.
    *
    * @param {void} No parameters.
    * @return {void} No return value.
    */
    constructor(movableObject) {
        super().loadImage("img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/0.png");
        this.movableObject = movableObject;
        this.movableObject.loadImages(this.COIN_BAR_IMAGES_GREEN);
        this.x = 0;
        this.y = 40;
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
        let path = this.COIN_BAR_IMAGES_GREEN[this.resolveImageIndex()];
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
    //console.log("resolveImageInde", this.resolveImageIndex );

}