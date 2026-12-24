// Cette Class object permet de repertorier nos differents composant de notre environnement qui est le canvas
class Level {

    enemyObject;
    cloudsObject;
    backgroundsObject;
    collectibles;
    level_end_x = 2200;

    constructor(enemyObject, cloudsObject, backgroundsObject, collectibles) {
        this.enemyObject = enemyObject;
        this.cloudsObject = cloudsObject;
        this.backgroundsObject = backgroundsObject;
        this.collectibles = collectibles;

    }
}