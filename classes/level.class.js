
/**
 *  This Class object allows us to list the various components of our environment, which is the canvas
 *
 * @class Level
 *
 */
class Level {

    enemyObject;
    cloudsObject;
    backgroundsObject;
    collectibles;

    /**
     * maximum length along the x-axis
     *
     * @type {number}
     */
    level_end_x = 2200;

    /**
     * Creates an instance of Level.
     *
     * @constructor
     * @param {string} enemyObject  enemyObject represents small, medium and large chickens
     * @param {string} cloudsObject  represents the clouds in the game environment
     * @param {string} backgroundsObject  represents the game’s background image
     * @param {string} collectibles Collectables refer to the Coins and bottles found within the game world
     */
    constructor(enemyObject, cloudsObject, backgroundsObject, collectibles) {
        this.enemyObject = enemyObject;
        this.cloudsObject = cloudsObject;
        this.backgroundsObject = backgroundsObject;
        this.collectibles = collectibles;

    }
}