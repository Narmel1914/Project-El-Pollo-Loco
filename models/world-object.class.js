class WorldObject {
    characterObject = new CharacterObject(); // Create a new instance of CharacterObject 
    level = level1;
    gameCanvas;
    keyboard;
    otherDirection = false;
    cameraX = 0;
    levelWidth = 3000;
    cloudParallax = 0.3;
    lastChickenDamageAt = 0;
    lastHit = 0;
    healthBarObject;
    coinBarObject;
    throwwableObject = [new ThrowableObject()];
    salsaBottles;
    //chickenContactSound = new Audio("audio/chicken-hit.mp3");



    ctx;
    /**
     * Creates an instance of WorldObject.
     * //we can pass more parameters to the constructor if needed here,
     * @constructor
     * @param {*}  gameCanvas  
     * @param {boolean} keyboard 
     */
    constructor(gameCanvas, keyboard) {
        this.gameCanvas = gameCanvas;
        this.ctx = gameCanvas.getContext("2d");

        this.keyboard = keyboard; // conservation de la reference keyboard
        this.renderer = new WorldRenderer(this);
        this.healthBarObject = new StatusHealthBarObject(this.characterObject);
        this.setMoreCloud();
        this.setChickenStartPositions()
        this.setWorld();
        this.draw(); // Call the draw method to render the objects on the canvas


    }

    /** Reference Transmission */
    setWorld() {
        this.characterObject.worldObject = this;
    }

    draw() {
        try {
            // Toujours initialer le contexte: clearRect() Method JS
            this.ctx.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);
            this.renderer.updateCamera();
            this.updateChickenMovements();

            this.updateChickenMovements();
            this.checkStompCollisions();


            this.checkChickenContactCollisions();
            this.renderer.drawBackgrounds();

            this.renderer.addToMap(this.healthBarObject, 0);
            this.renderer.addToMap(this.characterObject);

            this.renderer.addObjectsToMap(this.throwwableObject);

            this.renderer.addObjectsToMap(this.level.collectibles);
            this.renderer.addObjectsToMap(this.level.enemyObject);
            this.renderer.addObjectsToMap(this.level.cloudsObject, this.cloudParallax);


            let self = this;
            requestAnimationFrame(function () {
                self.draw();
            });
        } catch (error) {
            console.warn("Error occurred while drawing on canvas:", error);
            console.log(" Could not load CharacterObject image:", this.characterObject.img.src);
        }
    }

    setMoreCloud() {
        const cameraTravel = this.levelWidth - this.gameCanvas.width;
        const lastCloudX =
            this.gameCanvas.width + cameraTravel * this.cloudParallax + 300;

        for (let x = 100; x <= lastCloudX; x += 350) {
            const y = 10 + Math.random() * 60;
            this.level.cloudsObject.push(new CloudObject(x, y));
        }
    }

    checkStompCollisions() {
        const player = this.characterObject;


        if (player.speedY >= 0) return;

        const previousBottom = player.previousY + player.height;
        const currentBottom = player.y + player.height;

        this.checkChickenStompedEnemies(player, previousBottom, currentBottom);
    }

    checkChickenStompedEnemies(player, previousBottom, currentBottom) {
        for (const enemy of this.level.enemyObject) {
            if (!(enemy instanceof Chicken)) continue;

            const overlapsX =
                player.x + player.width > enemy.x &&
                player.x < enemy.x + enemy.width;

            const landsOnTop =
                previousBottom <= enemy.y &&
                currentBottom >= enemy.y;

            if (overlapsX && landsOnTop) {
                this.handleStompCollision(player, enemy);
                break;
            }
        }
    }

    handleStompCollision(player, enemy) {
        if (enemy.isDead()) {
            return;
        }

        enemy.energy = 0;
        enemy.speed = 0;

        setTimeout(() => {
            this.level.enemyObject = this.level.enemyObject.filter(item => item !== enemy);
        }, 500);

        player.y = enemy.y - player.height;
        player.speedY = 10;
    }



    checkChickenContactCollisions() {
        const player = this.characterObject;
        if (player.energy <= 0) return;

        const now = Date.now();

        this.level.enemyObject.forEach(chicken => {
            if (!(chicken instanceof Chicken)) return;
            if (!this.isTouchingChicken(player, chicken)) return;
            if (now - this.lastChickenDamageAt < 200) return;

            player.energy = this.hit(player);

            this.lastChickenDamageAt = now;
            //console.log("Player und  Enemy :", player.energy);
            this.healthBarObject.setPercentage(player.energy)
        });
    }

    isTouchingChicken(player, chicken) {
        return (
            player.x < chicken.x + chicken.width &&
            player.x + player.width > chicken.x &&
            player.y < chicken.y + chicken.height &&
            player.y + player.height > chicken.y
        );
    }

    hit(playerParam) {
        if (playerParam.energy <= 0) return 0;
        else {
            this.lastHit = new Date().getTime(); //sauvergarde du temps en nombre
        }
        return Math.max(0, playerParam.energy - 5);
    }


    isDead(playerParam) {
        return playerParam.energy <= 0;
    }


    isHurt() {
        let timePassed = new Date() - this.lastHit;
        return this.lastHit > 0 && timePassed < 1500;
    }

    setChickenStartPositions() {
        const player = this.characterObject;
        let nextX = player.x + player.width + 200;

        this.level.enemyObject.forEach(chicken => {
            if (!(chicken instanceof Chicken)) return;
            chicken.x = nextX;
            chicken.hasStartedMoving = false;
            nextX += chicken.width + 300;
        });
    }

    updateChickenMovements() {
        const playerRight = this.characterObject.x + this.characterObject.width;

        this.level.enemyObject.forEach(chicken => {
            if (!(chicken instanceof Chicken)) return;

            if (!chicken.hasStartedMoving) {
                const distance = chicken.x - playerRight;


                if (distance <= 0 || distance >= 200) return;

                chicken.hasStartedMoving = true;
            }

            chicken.moveChickenLeft();
        });
    }

}

