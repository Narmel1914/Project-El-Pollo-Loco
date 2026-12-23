class WorldRenderer {
    constructor(world) {
        this.world = world;
    }

    addObjectsToMap(objects, parallax = 1) {
        objects.forEach(object => this.addToMap(object, parallax));
    }

    addToMap(object, parallax = 1) {
        const world = this.world;
        const screenX = object.x - world.cameraX * parallax;
        if (object === world.characterObject && object.otherDirection) {
            object.drawFlipped(world.ctx, screenX, object.y);
        } else {
            object.draw(world.ctx, screenX, object.y);
        }

        //      this.drawFrame(object, screenX);
    }

    /*drawFrame(object, screenX) {
        const ctx = this.world.ctx;
        if (object instanceof CharacterObject || object instanceof Chicken) {
            ctx.beginPath();
            ctx.lineWidth = 3;
            ctx.strokeStyle = "blue";
            ctx.rect(screenX, object.y, object.width, object.height);
            ctx.stroke();
        }

    }*/

    /*flipImage(object, screenX) {
        const ctx = this.world.ctx;

        ctx.save();
        ctx.translate(screenX + object.width, object.y);
        ctx.scale(-1, 1);
        ctx.drawImage(object.img, 0, 0, object.width, object.height);
        ctx.restore();
    }
    */
    updateCamera() {
        const world = this.world;
        const centerX = world.gameCanvas.width / 2;
        const maxCameraX = world.levelWidth - world.gameCanvas.width;

        world.cameraX = Math.max(
            0,
            Math.min(world.characterObject.x - centerX, maxCameraX)
        );
    }

    drawBackgrounds() {
        const parallax = [0, 0.2, 0.5, 1];

        this.world.level.backgroundsObject.forEach((background, index) => {
            this.drawRepeatingBackground(background, parallax[index]);
        });
    }

    drawRepeatingBackground(background, parallax = 1) {
        const world = this.world;
        const offset =
            ((world.cameraX * parallax) % background.width + background.width)
            % background.width;

        for (let x = -offset; x < world.gameCanvas.width; x += background.width) {
            world.ctx.drawImage(
                background.img,
                x,
                background.y,
                background.width,
                background.height
            );
        }
    }
}