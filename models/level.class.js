// Cette Class object permet de repertorier nos differents composant de notre environnement qui est le canvas
class Level {

    enemyObject;
    cloudsObject;
    backgroundsObject;
    level_end_x = 1440;

    constructor(enemyObject, cloudsObject, backgroundsObject) {
        this.enemyObject = enemyObject;
        this.cloudsObject = cloudsObject;
        this.backgroundsObject = backgroundsObject;

    }
}