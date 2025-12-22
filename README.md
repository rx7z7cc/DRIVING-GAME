# 🚗 2D Driving Game by rx7z7cc

**Arrow keys** ← → Drive **RED CAR**! Dodge **BLUE enemies** 💥 Collect **GOLD coins** 🪙 Highest score wins!

![Game Screenshot](screenshot.png)

## 🎮 Gameplay
- **Controls**: Arrow keys (← →)
- **Red Car**: You control
- **Blue Cars**: Dodge (CRASH = Game Over)
- **Gold Coins**: +10 points each
- **Goal**: Highest score possible

## 📁 File Structure

driving-game/
├── index.html (Game canvas + HTML5)
├── style.css (Car styling + road)
├── game.js (60fps logic + collision)
├── README.md (This guide)
└── .gitignore (Clean Git)

text

## 🖥️ **LINUX SETUP** (Ubuntu/Fedora/Mint)

### **Method 1: VS Code GUI (No Commands)**
1. Right-click `driving-game` folder → **Open with Code**
2. Right-click `index.html` → **Open with Live Server**
3. Game loads: `http://127.0.0.1:5500`

### **Method 2: Terminal Commands**

Install VS Code + Live Server

sudo snap install code --classic
code --install-extension ritwickdey.liveserver
Create project

mkdir ~/driving-game && cd ~/driving-game
code .
Run game

xdg-open index.html # OR firefox index.html

text

## 🪟 **WINDOWS SETUP** (Windows 10/11)

### **Method 1: VS Code GUI**
1. **File Explorer** → Right-click `driving-game` → **Open with Code**
2. **Extensions** (Ctrl+Shift+X) → Search "Live Server" → **Install**
3. Right-click `index.html` → **Open with Live Server**

### **Method 2: PowerShell/Terminal**

Install VS Code (winget)

winget install Microsoft.VisualStudioCode
Open project

cd C:\Users\YourName\driving-game
code .
Quick test (PowerShell)

start index.html

text

### **Method 3: VS Code Portable**
1. Download VS Code: https://code.visualstudio.com
2. Extract → Run `Code.exe`
3. **File → Open Folder** → Select `driving-game`

## 🚀 **GitHub Deployment** (Both OS)

### **VS Code Git (GUI - Recommended)**

VS Code Bottom Panel → Source Control (Ctrl+Shift+G)

    "Initialize Repository"

    Stage All (+) → Commit "🚗 Initial game"

    "Publish to GitHub" → Sign in → Create repo

text

### **Terminal Commands (Linux/Windows)**

Linux/Mac

git init
git add .
git commit -m "🚗 2D Driving Game by rx7z7cc"
git remote add origin https://github.com/rx7z7cc/driving-game.git
git push -u origin main
Windows PowerShell

git init
git add .
git commit -m "🚗 2D Driving Game by rx7z7cc"
git remote add origin https://github.com/rx7z7cc/driving-game.git
git push -u origin main

text

## 🌐 **LIVE WEBSITE** (GitHub Pages - FREE)
1. GitHub repo → **Settings** → **Pages**
2. **Source**: `Deploy from branch` → `main` → **Save**
3. **Live URL**: `https://rx7z7cc.github.io/driving-game`

## 🔧 **GAME FEATURES**
- ✅ **60fps smooth animation**
- ✅ **Collision detection** (crash physics)
- ✅ **Score system** (+10 per coin)
- ✅ **Auto-spawning** enemies/coins
- ✅ **Moving road lines**
- ✅ **Mobile responsive**
- ✅ **Game Over + restart**

## 📊 **High Scores**
| Player    | Score | Platform |
|-----------|-------|----------|
| rx7z7cc   | 250   | Linux    |
| You       | ???   |          |

## 🔮 **FUTURE UPDATES PLANNED**

v2.0 - Speed Boost Powerups (Blue coins)
v2.1 - Sound Effects (crash + coin sounds)
v2.2 - Multiplayer (2 cars race)
v3.0 - Levels + Boss Cars
v3.1 - Mobile Touch Controls
v4.0 - Save High Scores (localStorage)

text

## 🛠️ **CUSTOMIZE YOUR GAME**

// Faster car
car.speed = 8;

// More enemies
setInterval(createObstacle, 1000);

// Bigger coins
coin.size = 30;

// Change car color
ctx.fillStyle = 'green'; // Green car!

text

## 📱 **Works Everywhere**
- ✅ **Linux**: Ubuntu 24.04, Fedora, Mint
- ✅ **Windows**: 10/11 (PowerShell/VS Code)
- ✅ **Mac**: Sonoma/Ventura
- ✅ **Android/iPhone**: Chrome/Safari
- ✅ **GitHub Pages**: Free hosting

## 🎓 **LEARNING OUTCOMES**
- HTML5 Canvas drawing
- JavaScript game loops (60fps)
- Collision detection algorithms
- Git version control
- VS Code + Live Server workflow
- GitHub Pages deployment

## 👨‍💻 **About rx7z7cc**
**7th grade developer** learning French + coding!  
**Stack**: HTML5, JavaScript, Git, Linux, VS Code  
**Live Demo**: https://rx7z7cc.github.io/driving-game

---

**⭐ Star this repo! Fork and improve!**  
**Made with ❤️ on Linux | Dec 2025**