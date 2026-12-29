/**
 * This class describes the energy progression status of the final enemies
 *
 * @class EndbossHealthbar
 * @extends {MovableObject}
 */
class EndbossHealthbar extends MovableObject {
    /**
     * percentage of energy possessed by the final enemy
     *
     * @type {number}
     */
    percentage = 100;
    ENDBOSS_IMAGES = [
        'img_pollo_locco/img/7_statusbars/2_statusbar_endboss/orange/orange0.png',
        'img_pollo_locco/img/7_statusbars/2_statusbar_endboss/orange/orange20.png',
        'img_pollo_locco/img/7_statusbars/2_statusbar_endboss/orange/orange40.png',
        'img_pollo_locco/img/7_statusbars/2_statusbar_endboss/orange/orange60.png',
        'img_pollo_locco/img/7_statusbars/2_statusbar_endboss/orange/orange80.png',
        'img_pollo_locco/img/7_statusbars/2_statusbar_endboss/orange/orange100.png'
    ];


    /**
     * Constructor for initializing the EndbossHealthbar class.
     *
     * @param {void} No parameters.
     * @return {void} No return value.
     */
    constructor() {
        super().loadImage("img_pollo_locco/img/7_statusbars/2_statusbar_endboss/orange.png");
        this.loadImages(this.ENDBOSS_IMAGES);
        this.x = 520;
        this.y = 10;
        this.width = 200;
        this.height = 50;
        this.setPercentage(100);
    }

    /**
     * Sets the percentage value of the EndbossHealthbar and updates the image accordingly.
     *
     * @param {number} percentage - The new percentage value to set.
     * @return {void} No return value.
     */
    setPercentage(percentage) {
        this.percentage = percentage;
        let path = this.ENDBOSS_IMAGES[this.resolveImageIndex()];
        this.img = this.imageCache[path];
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