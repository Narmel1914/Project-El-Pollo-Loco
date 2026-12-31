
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
    bottleBarObject;
    throwwableObject = [];
    throwKeyWasPressed = false;
    salsaBottles;
    endbossHealthBarObject;
    coinCount = 0;
    bottleCount = 0;
    muted = false;
    win = false;
    gameOver = false;
    youLostImage;
    youWinImage;
    endScreenShown = false;

    //chickenContactSound = new Audio("audio/chicken-hit.mp3");
    ctx;


    /**
     * Creates an instance of WorldObject.
     * 
     * gameCanvas represents the entire game space, including the character, cloud, bootlle, Coin and the enemies
     * @param {object} gameCanvas  gameCanvas
     * @param {boolean} keyboard 
     */
    constructor(gameCanvas, keyboard) {

        this.gameCanvas = gameCanvas;
        this.ctx = gameCanvas.getContext("2d");

        this.setLostImage();
        this.setWinImage();
        this.keyboard = keyboard;
        this.renderer = new WorldRenderer(this);
        this.statusBarObj();
        this.leftPosition();
        this.collectibleObject();
        this.setMoreCloud();
        this.setChickenStartPositions()
        this.setWorld();
        this.draw();
    }
    /** Creating status bar instances
     * @returns No retuns Value
     */
    statusBarObj() {
        this.healthBarObject = new StatusHealthBarObject(this.characterObject);
        this.coinBarObject = new StatusCoinBarObject(this.characterObject);

        this.bottleBarObject = new StatusBootleBarObject(this.characterObject);
        this.endbossHealthBarObject = new EndbossHealthbar();
    }

    /** Check that the coins and
     * bottles belong  to the different 
     * categories CoinObject und SalsaBottleObject
     * 
     * @returns No Return Value
     */
    collectibleObject() {
        this.totalCoins = this.level.collectibles.filter(
            item => item instanceof CoinObject
        ).length;
        this.totalBottles = this.level.collectibles.filter(
            item => item instanceof SalsaBottleObject
        ).length;
    }

    /** 
     * Align all status bars to the left on gameCanvas
     * @returns No Return Value
     */
    leftPosition() {
        const left = 2;
        this.healthBarObject.x = left;
        this.coinBarObject.x = left;
        this.bottleBarObject.x = left;
    }

    /**  
     * Build Lost Image on the game world
     * @returns No Return Value
    */
    setLostImage() {
        this.youLostImage = new Image();
        this.youLostImage.src =
            "img_pollo_locco/img/You won, you lost/Game Over.png";
    }

    /**  
     * Build Win Image on the game world
     * @returns No Return Value
    */
    setWinImage() {
        this.youWinImage = new Image();
        this.youWinImage.src =
            "img_pollo_locco/img/You won, you lost/You Win A.png";
    }

    /**  
     * Build the game world
     * @returns No Return Value
    */
    setWorld() {
        this.characterObject.worldObject = this;
        this.level.enemyObject.forEach(enemy => {
            if (enemy instanceof Endboss) {
                enemy.worldObject = this;
            }
        });
    }

    /**
    * Draws the game elements on the gameCanvas.
    * @returns No Return Value
    */
    draw() {
        this.gameStatusPaused();
        try {
            this.ctx.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);
            this.gameStatusEnd();
            this.showRendererToMap();
            let self = this;
            this.getEndScreenGame();
            this.restartButton();
            requestAnimationFrame(() => self.draw());
        } catch (error) {
            console.warn("Error occurred while drawing on canvas:", error);
            console.log(" Could not load CharacterObject image:", this.characterObject.img.src);
        }
    }
    gameStatusPaused() {
        if (gameState.paused) {
            requestAnimationFrame(() => this.draw());
            return;
        }
    };
    restartButton() {
        const restartButton = document.getElementById("restart-game");
        if (this.gameOver || this.win) {
            if (restartButton) {
                restartButton.hidden = false;
            }
        }

    }
    showRendererToMap() {

        this.renderer.drawBackgrounds();
        this.renderer.addToMap(this.healthBarObject, 0);
        this.renderer.addToMap(this.coinBarObject, 0);
        this.renderer.addToMap(this.bottleBarObject, 0);

        this.renderer.addToMap(this.endbossHealthBarObject, 0);
        if (!this.characterObject.isDead()) {
            this.renderer.addToMap(this.characterObject);
        }

        this.renderer.addObjectsToMap(this.level.collectibles);
        this.renderer.addObjectsToMap(this.level.enemyObject);
        this.renderer.addObjectsToMap(this.level.cloudsObject, this.cloudParallax);

        this.throwwableObject = this.throwwableObject.filter(
            bottle => !bottle.removeFromWorld
        );
        this.renderer.addObjectsToMap(this.throwwableObject);

    }
    gameStatusEnd() {

        if (!gameState.ended) {
            this.renderer.updateCamera();
            this.updateChickenMovements();
            this.checkStompCollisions();

            this.checkEnemyContactCollisions();
            this.checkCollectibles();
            this.handleBottleThrowInput();
            this.checkBottleHitsEndboss();

            this.throwwableObject = this.throwwableObject.filter(
                bottle => !bottle.removeFromWorld
            );
        }
    }

    getEndScreenGame() {

        if ((this.gameOver || this.win) && !this.endScreenShown) {
            const overlay = document.getElementById("end-screen");
            const image = overlay.querySelector("#end-screen-image");
            const message = overlay.querySelector("#end-screen-message");

            image.src = this.gameOver ? this.youLostImage.src : this.youWinImage.src;
            image.alt = this.gameOver ? "You lost" : "You win";
            message.textContent = this.gameOver
                ? "The game is over. Try again!"
                : "Well done! You’ve beaten the boss.";
            if ((this.gameOver || this.win) && !this.endScreenShown) {
                document.getElementById("options-start").classList.add("game-ended");
            }
            overlay.hidden = false;
            this.endScreenShown = true;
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

    drawEndScreen(image) {

        if (!image.complete || image.naturalWidth === 0) {
            return;
        }

        const scale = Math.min(
            this.gameCanvas.width / image.naturalWidth,
            this.gameCanvas.height / image.naturalHeight
        );

        const width = image.naturalWidth * scale;
        const height = image.naturalHeight * scale;
        const x = (this.gameCanvas.width - width) / 2;
        const y = (this.gameCanvas.height - height) / 2;

        this.ctx.drawImage(image, x, y, width, height);
    }

    checkStompCollisions() {

        const player = this.characterObject;

        for (const enemy of this.level.enemyObject) {
            const isChicken =
                enemy instanceof Chicken || enemy instanceof ChickenSmall;

            if (!isChicken || enemy.isDead()) {
                continue;
            }

            if (player.isLandingOn(enemy)) {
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


    hit(player) {

        if (this.gameOver || player.isDead()) {
            return player.energy;
        }

        this.lastHit = Date.now();

        const energy = player.takeDamage(5);
        this.healthBarObject.setPercentage(energy);

        if (energy === 0) {
            this.gameOver = true;
        }

        return energy;
    }


    checkEnemyContactCollisions() {

        const player = this.characterObject;
        if (player.isDead()) return;
        const now = Date.now();

        for (const enemy of this.level.enemyObject) {
            const isChicken = enemy instanceof Chicken || enemy instanceof ChickenSmall;
            if (!isChicken || enemy.isDead()) continue;
            if (!player.isCollidingWith(enemy)) continue;
            if (now - this.lastChickenDamageAt < 200) continue;
            this.hit(player);
            this.lastChickenDamageAt = now;
            this.healthBarObject.setPercentage(player.energy);
            if (this.gameOver || player.isDead()) return;
        }
    }


    checkCollectibles() {
        const player = this.characterObject;
        const collectibles = this.level.collectibles;
        const item = 0;
        this.playerColliding(player, collectibles, item);
    }

    playerColliding(player, collectibles, item) {

        for (let i = collectibles.length - 1; i >= 0; i--) {
            item = collectibles[i];
            if (!player.isCollidingWith(item)) { continue; }
            if (item instanceof CoinObject) {
                this.coinCount++;
                this.coinBarObject.setPercentage(
                    Math.round((this.coinCount / this.totalCoins) * 100)
                );
            } else if (item instanceof SalsaBottleObject) {
                this.bottleCount++;
                this.bottleBarObject.setPercentage(
                    Math.round((this.bottleCount / this.totalBottles) * 100)
                );
            } else { continue; }
            collectibles.splice(i, 1);
        }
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


    /**
     * A function that checks the time passed since the last attack to determine if enough time has elapsed.
     *
     * @param None
     * @return {boolean} true if the time passed is greater than 0.5 seconds, false otherwise
     */
    checkLastAttack() {
        let timePassed = new Date().getTime() - this.lastAttack;
        timePassed = timePassed / 1000;
        return timePassed > 0.5;
    }

    handleBottleThrowInput() {
        const pressed = this.keyboard.D;
        const justPressed = pressed && !this.throwKeyWasPressed;
        this.throwKeyWasPressed = pressed;

        if (!justPressed || this.gameOver || this.win || this.bottleCount <= 0) {
            return;
        }
        this.playerThrowBoottle();

    }
    playerThrowBoottle() {
        const player = this.characterObject;
        const direction = player.otherDirection ? -1 : 1;
        const x = direction === 1 ? player.x + player.width : player.x - 60;
        const y = player.y + 130;

        this.throwwableObject.push(new ThrowableObject(x, y, direction));
        this.bottleCount--;

        this.bottleBarObject.setPercentage(
            Math.round((this.bottleCount / this.totalBottles) * 100)
        );
    }

    checkBottleHitsEndboss() {

        const boss = this.level.enemyObject.find(enemy => enemy instanceof Endboss);

        if (!boss || boss.isDead()) {
            return;
        }
        this.defeatedBoss(boss);

    }

    defeatedBoss(boss) {
        for (const bottle of this.throwwableObject) {
            if (bottle.hasHitBoss || !bottle.isCollidingWith(boss)) {
                continue;
            }

            bottle.hasHitBoss = true;
            bottle.bottleHitEnemy = true;

            boss.takeDamage(20);
            boss.lastEndbossHit = Date.now();
            this.endbossHealthBarObject.setPercentage(boss.energy);
        }
    }

}

