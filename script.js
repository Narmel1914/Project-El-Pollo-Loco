let gameCanvas;
let worldObject;

let keyboard = new KeyboardObject();

let movableObject = new MovableObject();


function init(gameCanvas) {

    if (!gameCanvas) {
        console.error("Game Canvas not found.");
        return;
    }
    worldObject = new WorldObject(gameCanvas, keyboard); // Create a new instance of WorldObject and pass the canvas und keyboord as an argument

}
// Google info: javascript keypress eventLISTENER
// Keyboard clavier (SPACE, LEFT, UP, RIGHT, DOWN ) Presser --> True
window.addEventListener("keydown", (event) => {

    if (event.defaultPrevented) {
        return; // Should do nothing if the default action has been canceled
    }

    if (event.keyCode === 32) {
        keyboard.SPACE = true;
        //console.log(event.key, event.code, event);
    }

    if (event.keyCode === 37) {
        keyboard.LEFT = true;

    }

    if (event.keyCode === 38) {
        keyboard.UP = true;
    }
    if (event.keyCode === 39) {
        keyboard.RIGHT = true;
    }

    if (event.keyCode === 40) {
        keyboard.DOWN = true;
    }

    if (event.keyCode === 68) {
        keyboard.D = true;
    }
    //pour chercher quelle touche clavier est frapper
    //console.log(event);

});


window.addEventListener("keyup", (event) => {

    if (event.keyCode === 32) {
        keyboard.SPACE = false;
    }

    if (event.keyCode === 37) {
        keyboard.LEFT = false;
    }

    if (event.keyCode === 38) {
        keyboard.UP = false;
    }
    if (event.keyCode === 39) {
        keyboard.RIGHT = false;
    }

    if (event.keyCode === 40) {
        keyboard.DOWN = false;
    }

    if (event.keyCode === 68) {
        keyboard.D = false;
    }
    //console.log(event);

});