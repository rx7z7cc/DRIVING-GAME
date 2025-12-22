# 🚗🌃 Night Highway Driving Game
### by **rx7z7cc** (India 🇮🇳)

> A fast, stylish, beginner-friendly **HTML5 Canvas** racing game built with **vanilla JavaScript** and **CSS**.  
> Drive a red car on a night highway, dodge traffic, collect coins, level up, and chase high scores. 🪙⚡

---

## 📸 Screenshot (important!)
<img width="800" height="500" alt="download" src="https://github.com/user-attachments/assets/ac0bf723-3790-4b92-960f-6b4fc7cbeed9" />

Example:

driving-game/
├── index.html
├── style.css
├── game.js
├── README.md
└── screenshot.png ✅ (put your screenshot here)

text

When the file exists, GitHub will show it here automatically:

![Night Highway Screenshot](screenshot.png)

---

## 🎮 Live Demo

If you enabled GitHub Pages, put your live link here:

**Play now:** https://rx7z7cc.github.io/driving-game

---

## ✨ What this game is

Night Highway Driving Game is a 2D driving/runner-style game where the road scrolls endlessly downward to simulate forward movement. You control a red car and move left/right to avoid enemy cars and collect coins.

The project is intentionally made to be:
- **Beginner-friendly** (clear file structure, understandable code).
- **Fun and customizable** (easy to edit difficulty, speed, colors).
- **Portfolio-ready** (clean README, good visuals, GitHub Pages support).

This is also a great project if you want to practice:
- animation/game loops (`requestAnimationFrame`)
- keyboard input (Arrow Keys + WASD)
- collision detection (AABB)
- drawing with Canvas 2D
- Git + GitHub publishing

---

## 🧠 Gameplay rules

### ✅ Objective
Survive as long as possible and get the highest score.

### 🚙 Obstacles
Enemy cars spawn at the top and move down. If you crash into them: **Game Over**.

### 🪙 Coins
Coins spawn at the top and move down. If you collect them: score increases.
- Normal coin: **+10 points**
- Bonus coin: **+50 points** (rarer)

### ⚡ Difficulty / Levels
The game gets harder over time:
- Your **level increases** after reaching score milestones.
- The **game speed increases** as levels rise (more intense gameplay).

### ⏸️ Pause
A Pause button lets you pause/resume gameplay without losing progress.

---

## 🎛️ Controls

This game supports both Arrow Keys and WASD so it feels good for different players.

- Move left: **ArrowLeft** or **A**
- Move right: **ArrowRight** or **D**
- Pause/Resume: **Pause button** on the sidebar

Tip: If your keyboard’s arrow keys are uncomfortable, use **A/D** instead.

---

## 🧱 Project structure

This repository stays simple on purpose:

driving-game/
├── index.html # The page layout (canvas + sidebar UI)
├── style.css # The look: colors, layout, sidebar theme
├── game.js # The engine: loop, collisions, drawing
├── README.md # This documentation
├── .gitignore # Keeps repo clean
└── screenshot.png # Image shown in README

text

### What each file does

#### `index.html`
- Creates the `<canvas>` where the game is drawn.
- Creates the sidebar (score, speed, level, pause button).
- Loads `style.css` and `game.js`.

#### `style.css`
- Makes the game look “premium” (modern gradients + glass UI).
- Controls layout (sidebar on left + game canvas on right).
- Styles pause button and text.

#### `game.js`
- Stores game state: car, obstacles, coins, score, level, speed.
- Reads input (keyboard).
- Updates movement each frame.
- Checks collisions.
- Draws background, road, cars, coins, and effects.

#### `.gitignore`
- Prevents junk files from being committed (editor settings, OS files, logs).

---

## ⚙️ How to run in VS Code (recommended)

The easiest way to run this game is to use the VS Code **Live Server** extension. It launches a local server and automatically reloads your page when you save files. [web:181][web:184]

### ✅ 1) Install VS Code

#### macOS
If you use Homebrew:

brew install --cask visual-studio-code

text

#### Linux
Ubuntu/Debian (Snap):

sudo snap install code --classic

text

Fedora:

sudo dnf install code

text

#### Windows (PowerShell)

winget install Microsoft.VisualStudioCode

text

---

## 🔌 2) Install “Live Server” extension

You can install it from the Extensions panel, or by command line.

### Method A: VS Code UI (no terminal)
1. Open VS Code
2. Press:
   - **macOS:** `Cmd + Shift + X`
   - **Windows/Linux:** `Ctrl + Shift + X`
3. Search: **Live Server**
4. Install: **Live Server** by Ritwick Dey

### Method B: Command line install
VS Code supports installing extensions using `code --install-extension ...` [web:209]

code --install-extension ritwickdey.liveserver

text

---

## ▶️ 3) Clone the repo and open it in VS Code

### macOS / Linux

git clone https://github.com/rx7z7cc/driving-game.git
cd driving-game
code .

text

### Windows (PowerShell)

git clone https://github.com/rx7z7cc/driving-game.git
cd driving-game
code .

text

If the `code` command isn’t found, open VS Code once and enable the “code in PATH” option (then restart terminal).

---

## 🟢 4) Run the game with Live Server

1. In VS Code Explorer, find `index.html`
2. Right-click `index.html`
3. Click **Open with Live Server** [web:184]
4. Your browser opens at something like:
   - `http://127.0.0.1:5500`

Now play using Arrow Keys or A/D 🎮

---

## 🌍 Run without Live Server (backup)

If you don’t want any extension:

- Download ZIP → extract → double-click `index.html`
- Or open it manually in a browser

This works, but Live Server is better because changes auto-reload while you edit. [web:184]

---

## 🚀 Publish the game on GitHub Pages

GitHub Pages can host static sites for free, which is perfect for HTML/JS games.

### Steps
1. Push your code to GitHub
2. Go to your repo on GitHub
3. **Settings → Pages**
4. Source: **Deploy from branch**
5. Branch: `main` and folder: `/ (root)`
6. Save
7. Wait 30–60 seconds, then your game appears at:

https://YOUR_USERNAME.github.io/driving-game/

text

Then put that link in the “Live Demo” section at the top of this README.

---

## 🧪 Game engine details (how it works)

This section explains the “engine” in a clear way (still beginner-friendly).

### 🎞️ The game loop (60 FPS)

The game runs in a loop. Each frame:
1. Input is read
2. Objects move
3. Collisions are checked
4. Everything is drawn again

In browser games, the best tool for this is usually `requestAnimationFrame`, because it syncs with the screen refresh.

### ⌨️ Input system

Instead of moving the car on keypress events directly, the game stores key states:

- When key is down → `keys[key] = true`
- When key is up → `keys[key] = false`

Then each frame, movement is based on those values. This prevents choppy movement and makes controls smooth.

### 📦 Entities in the game

- **Player car**: position, size, movement speed.
- **Enemy cars**: array of obstacle objects (position, size, type).
- **Coins**: array of coin objects (position, size, type).

Objects are created by “spawners”:
- Enemy spawner every X milliseconds
- Coin spawner every Y milliseconds

### 💥 Collisions (AABB)

The game uses rectangle-based collision detection (Axis-Aligned Bounding Box).
It checks if rectangles overlap.

This approach is:
- fast
- simple
- accurate enough for arcade games

### 🧹 Memory safety (no array bugs)

When removing coins/enemies from arrays, the safest pattern is:
- loop from the **end** to the start
- remove with `splice(i, 1)`

This avoids skipping objects due to index shifting.

---

## 🎨 Visual design notes

This game looks better than a basic “rectangle demo” because it combines:
- strong color palette (night theme)
- glow lighting (headlights, street lamps, taillights)
- road details (lanes, shoulders, divider)
- animated environment (city windows flicker)

If you want to improve it even more later, good next steps are:
- particle effects (crash sparks)
- rain mode (wet road reflection)
- more props (bridges, neon signs)
- parallax background layers

---

## 🛠️ Easy customization (beginner-friendly)

Here are safe, simple edits you can do:

### 1) Make the car faster/slower
In `game.js`, change `car.speed`.
- `5` = easy
- `7` = normal
- `10` = hard

### 2) Change difficulty
Find where obstacles spawn (often `setInterval(createObstacle, 1300)`).
- bigger number = fewer enemies (easier)
- smaller number = more enemies (harder)

### 3) Change coin value
When coin is collected:
- normal: +10
- bonus: +50

Change those numbers to create your own scoring system.

### 4) Change theme
In `style.css`, change:
- background gradient
- sidebar gradient
- road colors

Try “Cyberpunk Neon” or “Desert Sunset” themes.

---

## 🧯 Troubleshooting

### “Open with Live Server” missing
- Make sure Live Server extension is installed
- Reload VS Code window
- Right-click the actual `index.html` file (not the folder) [web:184]

### Blank page / nothing draws
- Open browser console (F12)
- Look for errors like:
  - canvas not found
  - script not loaded
- Confirm `index.html` includes:
  - `<canvas id="gameCanvas">`
  - `<script src="game.js"></script>`

### Score not increasing when collecting coins
- Confirm collision is using `car.height` and `coin.size`
- Confirm coin is removed on hit: `coins.splice(i, 1)`
- Confirm score UI element exists and is updated

### Game too fast/too slow
- reduce `gameSpeed` start value
- slow down level increases
- increase spawn intervals

---

## 📦 Suggested .gitignore

Here is a good `.gitignore` for this kind of VS Code + web project:

VS Code

.vscode/
OS junk

.DS_Store
Thumbs.db
Logs

*.log

text

---

## ✅ Git workflow (push to GitHub)

### First push

git init
git add .
git commit -m "Initial commit: Night Highway Driving Game"
git remote add origin https://github.com/rx7z7cc/driving-game.git
git branch -M main
git push -u origin main

text

### Normal updates

git add .
git commit -m "feat: improve road graphics"
git push

text

---

## 🗺️ Roadmap (future updates) 🚧

Planned ideas (optional):
- Save high score (localStorage)
- Sound effects (coin, crash, engine)
- Powerups:
  - shield
  - speed boost
  - slow motion
- More enemies (truck, motorcycle)
- Start menu + restart button (instead of reload)
- Settings panel (difficulty, controls)
- Touch controls (optional, later)

---

## 👤 About the author

**rx7z7cc** (India 🇮🇳)  
A student developer building beginner-friendly games and learning by shipping real projects. This repo is made to be readable, remixable, and fun.

If you fork this project and make it better, feel free to open a pull request.

---

## 📄 License

Recommended: **MIT License** (free to use, modify, and share).
Add a `LICENSE` file if you want others to reuse your work safely.

---

## ⭐ Support

If you like this project:
- Star the repo ⭐
- Share the GitHub Pages link 🌐
- Challenge friends to beat your high score 🏆
