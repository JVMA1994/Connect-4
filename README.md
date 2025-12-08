# Connect Four (JavaScript + Canvas)

A fully playable **Connect Four** game built using **HTML Canvas**, featuring:

* 🎮 **2-Player mode**
* 🤖 **AI opponent using Alpha-Beta Pruning**
* 🟡 **Disc-drop animations**
* 🧠 **Heuristic board evaluation**
* 🖱️ **Canvas-based UI with menu & restart screen**

This project runs entirely in the browser with no dependencies.

---

## 🚀 Features

### ✔️ Game Modes

* **Two Player** – Play locally with a friend
* **Vs Computer** – Intelligent AI using minimax + alpha-beta pruning

### ✔️ Visual & Interaction

* Smooth disc falling animation (60fps using `requestAnimationFrame`)
* Menu system (Play options, Restart game)
* Dynamic board rendering with cut-out circular holes
* Click-based controls and clean interaction handling

### ✔️ AI

* Implements **minimax with alpha-beta pruning**
* Depth-limited search (default depth = 8)
* Strong heuristic evaluation:

  * Center column priority
  * Scoring for 2-in-a-row, 3-in-a-row threats
  * Blocking opponent threats
  * Winning/draw detection

---

## 🔧 Configuration

You can adjust AI difficulty by lowering or raising depth:

```js
alphabeta(board, -Infinity, Infinity, true, 8);
```

Depth 6 = faster, weaker
Depth 8 = stronger
Depth 10+ = very strong but slow in JS

---

## 📌 Known Behavior / Notes

* Canvas click events are cleaned up before adding new ones to avoid duplicate listeners.
* The board redraws completely every animation frame for smooth effects.
* The AI always plays as **Player 1** in vs AI mode (you can modify easily).
* Need to work on the race condition for mouse events.
* The logic for a draw is yet to be implemented.
---

## 📄 License

Feel free to use or modify this project for learning, personal use, or enhancements.

---

