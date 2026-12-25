// Ce script permet  de regrouper la liste des instance de nos differents classe



const level1 = new Level(
    [
        //new Chicken(), // Créez une nouvelle instance de `Chicken`.
        //new Chicken(),
        //new Chicken(),
        //new Endboss()
        new Chicken(0), new Chicken(1), new Chicken(2),
        new ChickenSmall(3), new ChickenSmall(4),
        new Chicken(5), new Chicken(6), new Chicken(7),
        new ChickenSmall(8), new ChickenSmall(9),
        new Endboss()

    ],
    [
        new CloudObject(),
    ],
    [
        new BackgroundObject("img_pollo_locco/img/5_background/layers/air.png", 0, 0),
        new BackgroundObject("img_pollo_locco/img/5_background/layers/3_third_layer/full.png", 0),
        new BackgroundObject("img_pollo_locco/img/5_background/layers/2_second_layer/full.png", 0),
        new BackgroundObject("img_pollo_locco/img/5_background/layers/1_first_layer/full.png", 0),

        new BackgroundObject("img_pollo_locco/img/5_background/layers/air.png", 720, 0),
        new BackgroundObject("img_pollo_locco/img/5_background/layers/3_third_layer/full.png", 720),
        new BackgroundObject("img_pollo_locco/img/5_background/layers/2_second_layer/full.png", 720),
        new BackgroundObject("img_pollo_locco/img/5_background/layers/1_first_layer/full.png", 720),

        /*
        new BackgroundObject('img_pollo_locco/img/5_background/layers/air.png', -719),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/3_third_layer/2.png', -719),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/2_second_layer/2.png', -719),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/1_first_layer/2.png', -719),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/air.png', 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/3_third_layer/1.png', 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/2_second_layer/1.png', 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/1_first_layer/1.png', 0),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/air.png', 719),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/3_third_layer/2.png', 719),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/2_second_layer/2.png', 719),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/1_first_layer/2.png', 719),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/air.png', 719 * 2),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/3_third_layer/1.png', 719 * 2),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/2_second_layer/1.png', 719 * 2),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/1_first_layer/1.png', 719 * 2),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/air.png', 719 * 3),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/3_third_layer/2.png', 719 * 3),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/2_second_layer/2.png', 719 * 3),
        new BackgroundObject('img_pollo_locco/img/5_background/layers/1_first_layer/2.png', 719 * 3)
        */

    ],
    [
        new CoinObject(400, 300), new CoinObject(400, 200),
        new CoinObject(400, 100), new CoinObject(600, 200),
        new CoinObject(600, 300), new CoinObject(800, 300),
        new CoinObject(1000, 250),

        new SalsaBottleObject(300), new SalsaBottleObject(450),
        new SalsaBottleObject(600), new SalsaBottleObject(900),
        new SalsaBottleObject(1300), new SalsaBottleObject(700),
        new SalsaBottleObject(1600), new SalsaBottleObject(1800)
    ]
);