/**
 * This class describes the small collectable bronze coins collected by the character
 *
 * @class 
 * @typedef {CoinObject}
 * @extends {MovableObject}
 */
class CoinObject extends MovableObject {
    offset = {
        top: 20,
        bottom: 20,
        left: 20,
        right: 20
    };
    COIN_IMAGES = [
        'img_pollo_locco/img/8_coin/coin_1.png',
        'img_pollo_locco/img/8_coin/coin_2.png'
    ];

    /**
     * Constructor for initializing a Coin object.
     *
     * @param {number} x - The x-coordinate of the Coin.
     * @param {number} y - The y-coordinate of the Coin.
     * @return {void} No return value.
     */
    constructor(x, y) {
        super().loadImage('img_pollo_locco/img/8_coin/coin_1.png');
        this.loadImages(this.COIN_IMAGES);
        this.width = 100;
        this.height = 100;
        if (x && y) {
            this.x = x;
            this.y = y;
        } else {
            this.x = Math.random() * 1500;
            this.y = Math.random() * 400;
        }
        this.animate();
    }

    /**
     * A function that sets an interval to play animation using the IMAGES array.
     *
     * @param {void} No parameters.
     * @return {void} No return value.
     */
    animate() {
        setInterval(() => {
            if (gameState.paused || gameState.ended) return;
            this.playAnimation(this.COIN_IMAGES);
        }, 300);
    }
}