# Project-El-Pollo-Loco

In this 2D animated game, your objective is to dodge obstacles by either jumping over them or throwing bottles at enemies. Defeating the final boss — a large hen — is key to winning.

# El Pollo Loco

El Pollo Loco is a browser-based 2D action game built with HTML, CSS, JavaScript, and the HTML Canvas API. Guide Pepe through the desert, avoid enemies, collect items, and defeat the final boss.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Troubleshooting](#troubleshooting)

## Features

- Canvas-based 2D gameplay with animated characters and enemies.
- Move, jump, and throw bottles at enemies.
- Collect coins and bottles.
- Fight regular chickens, small chickens, and a final boss.
- Health, coin, bottle, and boss status bars.
- Win and game-over screens with a Play Again action.
- Start screen, options menu, game controls, game description, and Impressum.
- Music and sound controls.
- Responsive layout for desktop and mobile screens.
- Orientation message for touch devices.

## Prerequisites

- A modern web browser with JavaScript and HTML Canvas support:
  - Chrome
  - Firefox
  - Microsoft Edge
  - Safari
- A local web server for serving the project files. Visual Studio Code with the Live Server extension is one option.
- Internet access for the external resources referenced by the page, including Bootstrap, Bootstrap Icons, Chart.js, and Google Fonts.

No Node.js installation or package manager is required to run the game.

## Installation

Clone the repository:

```bash
git clone https://github.com/Narmel1914/Project-El-Pollo-Loco.git
cd Project-El-Pollo-Loco

```

## Configuration

The project is a static website. It does not currently require environment variables, a database, or a build step.

## Usage

## Project-structure

.
├── assets/
│ └── img/ # Page background and start-screen images
├── classes/ # Game objects, character behavior, rendering, and collisions
├── dialogbox/ # Main options dialog
├── fonts/ # Local font files
├── img_pollo_locco/
│ └── img/ # Character, enemy, level, collectible, and status-bar sprites
├── impressum/ # Impressum template and interaction
├── levels/ # Level configuration
├── main-setting/ # Main options menu template and behavior
├── out/ # Generated documentation output
├── playDescription/ # Game description template and behavior
├── settings/ # Controls/settings template and behavior
├── sounds/ # Music and sound effects
├── startPlayGame/ # Game start screen and game initialization
├── styles/ # Responsive, dialog, settings, and game stylesheets
├── index.html # Application entry point
├── script.js # Canvas and keyboard initialization
├── style.css # Main page and start-screen styles
└── jsdoc.json # JSDoc configuration

## Troubleshooting
