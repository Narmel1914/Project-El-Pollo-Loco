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


    ]
);