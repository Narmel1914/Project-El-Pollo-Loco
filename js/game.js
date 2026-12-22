/*
c est le fichier principal du jeu,
il contient le code d initialisation du jeu et
les fonctions de dessin sur le canvas
*/
let canvas;
let worldObject;

let keyboard = new KeyboardObject();

let movableObject = new MovableObject(); // Create a new instance of MovableObject with initial position (120, 400)


// cette  fonction est la toute première a etre appelée lorsque la page est chargée
function init() {

    canvas = document.getElementById("gameCanvas"); // Get the canvas element from the HTML document
    worldObject = new WorldObject(canvas, keyboard); // Create a new instance of WorldObject and pass the canvas und keyboord as an argument
    // Tout element qui doit etre actif doit etre donner a notre Super Class World pour la dynamisiter dans notre monde reelle
    //console.log("my movableObject is ", movableObject);
    //console.log("my characterObject is ", worldObject.characterObject);
    //console.log("my enemyObject is ", worldObject.enemyObject);
    //console.log("my worldObject is ", worldObject);
    //worldObject.characterObject.x = 200;
    //worldObject.enemyObject[0].x = 150;


}
// Google info: javascript keypress eventLISTENER
// Touche clavier (SPACE, LEFT, UP, RIGHT, DOWN ) Presser --> True
window.addEventListener("keydown", (event) => {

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
// Initialization code for the game

/* Spiellogik

Es gibt 3 unterschiedliche Gegner:
 kleine Hühnchen, normale Hühnchen und einen Endgegner.
  Kleine und normale Hühnchen können mit einem Sprung von oben getötet werden. 
  Der Endgegner kann nur getötet werden, indem man ihn mit den Flaschen abwirft, 
  die überall im Spiel verteilt sind und eingesammelt werden können.
  Es ist auch möglich mit den Flaschen die anderen Gegner zu töten,
  allerdings sollte darauf geachtet werden, noch ausreichend viele Flaschen für den Endgegner
 zu haben.



 Copy Relative Path extension pour retirer \  sur les chemin de fichier
*/