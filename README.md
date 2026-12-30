# Rock Paper Scissors

A simple, console-based **Rock Paper Scissors** game built with HTML and JavaScript as part of [The Odin Project](https://www.theodinproject.com/) Foundations curriculum.

## How to Play

Since this version has no graphical user interface (GUI) yet, the game is played entirely in the browser's developer console:

1. Open `index.html` in your web browser.
2. Open the **Developer Tools Console** (`F12`, or `Ctrl+Shift+I` / `Cmd+Option+I` and select the **Console** tab).
3. Follow the `prompt()` dialog boxes to enter your choice (`rock`, `paper`, or `scissors`). Input is case-insensitive.
4. Play through **5 rounds** against the computer.
5. Check the console after each round to see who won, the current score, and the final winner at the end of the game.

## Features

- **Random Computer Choice:** Uses `Math.random()` inside `getComputerChoice()` to randomly pick `"rock"`, `"paper"`, or `"scissors"`.
- **User Input Handling:** Uses `prompt()` inside `getHumanChoice()` and normalizes casing so variations like `"ROCK"` or `"RocK"` work smoothly.
- **5-Round Game Loop:** Tracks `humanScore` and `computerScore` across 5 rounds inside `playGame()` and announces the overall winner.

## Project Structure

- `index.html` – Blank HTML document linked to the external JavaScript file.
- `script.js` – Contains the game logic (`getComputerChoice`, `getHumanChoice`, `playRound`, and `playGame`).

## What I Learned

- Planning and breaking down a problem with pseudocode before writing code.
- Working with JavaScript functions, parameters, return values, and variable scope.
- Using `Math.random()` and conditional logic (`if/else`) to control game flow.
- Testing and debugging code using the browser developer console.