// Ce script permet  de regrouper la liste des instance de nos differents classe



const level1 = new Level(
    [
        new Chicken(), // Créez une nouvelle instance de `Chicken`.
        new Chicken(),
        new Chicken(),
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
        new BackgroundObject("img_pollo_locco/img/5_background/layers/1_first_layer/full.png", 720)


    ],
    [
        new CoinObject(400, 300), new CoinObject(400, 200), new CoinObject(400, 100), new CoinObject(600, 200), new CoinObject(600, 300), new CoinObject(800, 300), new CoinObject(1000, 250),
        new SalsaBottleObject(300), new SalsaBottleObject(450), new SalsaBottleObject(600), new SalsaBottleObject(900), new SalsaBottleObject(1300), new SalsaBottleObject(700), new SalsaBottleObject(1600), new SalsaBottleObject(1800)
    ]
);