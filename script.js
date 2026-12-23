let canvas;
let worldObject;

let keyboard = new KeyboardObject();

let movableObject = new MovableObject();

// cette  fonction est la toute première a etre appelée lorsque la page est chargée
function init() {

    canvas = document.getElementById("gameCanvas"); // Get the canvas element from the HTML document
    worldObject = new WorldObject(canvas, keyboard); // Create a new instance of WorldObject and pass the canvas und keyboord as an argument

}
// Google info: javascript keypress eventLISTENER
// Touche clavier (SPACE, LEFT, UP, RIGHT, DOWN ) Presser --> True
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