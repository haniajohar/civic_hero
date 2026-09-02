# Civic Hero: Manner Town Adventures 🦸‍♂️🧹

[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.19-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Web Audio API](https://img.shields.io/badge/Audio-Web_Audio_API-FF6F61?style=for-the-badge&logo=soundcharts&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)

An interactive, kid-friendly educational web application built with the **MERN Stack** (MongoDB, Express, React, Node.js). Designed for children (ages 5–11), **Civic Hero** teaches environmental responsibility, ethical decision-making, kindness, empathy toward animals, elder respect, and anti-bullying through engaging, physics-based drag-and-drop gameplay.

---

## 🌟 Core Ethical & Educational Values

| Core Value | Description | Real-World Application |
| :--- | :--- | :--- |
| ♻️ **Environmental Stewardship** | Understanding recycling vs. contamination and organic composting. | Sorting greasy pizza boxes into landfill, plastics to recycling, and peels to compost. |
| ⚡ **Hazard Awareness** | Recognizing toxic chemical hazards in e-waste. | Disposing of lithium batteries and broken phones in designated e-waste drop-offs. |
| 🐕 **Animal Welfare & Empathy** | Providing gentle care and safe sustenance to street animals. | Offering clean water and kibble while avoiding toxic chocolates, splintering bones, or aggression. |
| 📖 **Honesty & Integrity** | Choosing the right action even when no one is watching. | Returning lost wallets and left-behind property to the Lost & Found desk. |
| 👵 **Elder Respect & Courtesy** | Practicing mindfulness and politeness in public transit. | Giving up seats to elders, paying bus fare honestly, queuing without pushing, and wearing headphones. |
| 🤝 **Inclusivity & Anti-Bullying** | Welcoming lonely peers and resolving conflicts peacefully. | Inviting lonely children to play, taking turns on swings, and tossing mean bullying words into the trash. |

---

## 🗺️ The 9 Progressive Game Levels

```
[ Level 1: Sunny Park ] ──► [ Level 2: School Yard ] ──► [ Level 3: Manner Mart ]
           │                                                        │
           ▼                                                        ▼
[ Level 4: Street Corner ] ──► [ Level 5: Windy Beach ] ──► [ Level 6: Stray Rescue ]
           │                                                        │
           ▼                                                        ▼
[ Level 7: Library Honesty ] ──► [ Level 8: Bus Courtesy ] ──► [ Level 9: Fair Play ]
```

| Level | Location | Focus & Challenge | Key Targets & Mechanics |
| :---: | :--- | :--- | :--- |
| **1** | **Sunny Park** | Recycling Basics & Contamination | `Recycle`, `Landfill` · Sort clean bottles vs. greasy pizza boxes. |
| **2** | **School Yard** | Organic Waste & Bioplastics | `Recycle`, `Landfill`, `Compost` · Sort food waste & PLA forks to compost. |
| **3** | **Manner Mart** | Packaging Rules & Material Sorting | `Recycle`, `Landfill`, `Compost` · Clean glass/boxes vs. wax-lined juice cartons. |
| **4** | **Street Corner** | Hazardous E-Waste Dash (45s Timed) | `Recycle`, `Landfill`, `Compost`, `E-Waste` · Sort lithium batteries; wrong drops lose 3s! |
| **5** | **Windy Beach** | Multi-Stream Blitz + Wind Drift (30s) | 4 Bins + Wind Physics · Lightweight items drift dynamically in sea wind. |
| **6** | **Stray Rescue** | Animal Empathy & Safe Sustenance | `Street Dog`, `Street Cat`, `Landfill` · Provide water/kibble; discard toxic chocolate/bones. |
| **7** | **Library of Honesty** | Integrity & Lost Belongings | `Lost & Found Desk`, `Library Shelf` · Return lost wallets and books; silence loud megaphones. |
| **8** | **Public Bus Courtesy** | Elder Respect & Transit Manners | `Elderly Grandma`, `Fare Box` · Offer priority seats, pay fare, use headphones. |
| **9** | **Fair Play Playground** | Inclusivity & Anti-Bullying | `Lonely Friend`, `Friendship Circle` · Invite peers to play, share swings, reject bullying words. |

---

## 🛠️ Architecture & Technical Features

### 1. 🎮 Real-Time LERP Physics & Drag Engine
- Direct DOM positioning calculated inside high-performance `requestAnimationFrame` loops.
- **Weight Physics**:
  - `light` items: Quick response, subject to sea-breeze wind draft in Level 5.
  - `medium` items: Standard balanced drag feel.
  - `heavy` items: Inertial resistance with linear interpolation (LERP) smoothing.
- Dynamic multi-target collision detection supporting both standard waste bins and interactive character/desk zones.

### 2. 🎵 Procedural Web Audio Engine
- Ambient pentatonic arpeggio music loops synthesized using browser Web Audio API oscillator nodes.
- Action sound effects (success chimes, mistake buzzers, click pulses, victory fanfare) rendered with zero external audio assets.

### 3. ♿ Inclusive Accessibility System
- **Dyslexia-Friendly Mode**: Switches application typography to high-legibility `system-ui` fonts with expanded letter and word spacing.
- **Text-to-Speech (TTS) Read Aloud**: Uses the Web Speech API to narrate companion dialogues, explanations, and instructions automatically or on-demand.
- **Audio Controls**: Independent toggles for procedural BGM and sound effects.

### 4. 🗄️ Full-Stack Monorepo State Synchronization
- State management persists user XP, title ranks, star ratings, and completed levels in `localStorage` and syncs seamlessly with the MongoDB database when online.
- **Title Rank Progression**:
  - `0 - 99 XP`: **Civic Cadet**
  - `100 - 199 XP`: **Kind Helper**
  - `200 - 299 XP`: **Civic Protector**
  - `300 - 449 XP`: **Super Citizen**
  - `450+ XP`: **Ethical Hero Champion** *(Highest Rank)*

---

## 📡 REST API Reference

The backend exposes a lightweight REST API mounted on `/api`:

### `POST /api/users`
Creates or retrieves a user profile.
```json
// Request Body
{
  "username": "Alex",
  "avatar": "sparky",
  "helper": "dora"
}
```

### `PUT /api/users/:username/progress`
Updates user experience, star ratings, and unlocked levels.
```json
// Request Body
{
  "avatar": "sparky",
  "helper": "dora",
  "score": 90,
  "xp": 450,
  "titleLevel": 5,
  "completedLocations": { "level1": true, "level2": true, "..." : true },
  "levelStars": { "level1": 3, "level2": 3, "..." : 3 }
}
```

### `POST /api/scores`
Records a level completion scorecard.
```json
// Request Body
{
  "username": "Alex",
  "level": "level7",
  "completionTime": 24,
  "mistakes": 0,
  "stars": 3,
  "score": 10
}
```

### `GET /api/scores/high-scores`
Retrieves top 10 player completion scores sorted by points and completion speed.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v20.19+ or v22.12+ recommended)
- **MongoDB** running locally or via MongoDB Atlas
  ```
  mongodb://localhost:27017/civic_hero
  ```

### Installation

1. Clone the repository and navigate to the project root:
   ```bash
   cd civic-hero
   ```

2. Install all dependencies across the monorepo:
   ```bash
   npm run install:all
   ```

---

## 💻 Running the App

### Development Mode
Runs the backend Express API and Vite React client concurrently with Hot Module Replacement (HMR):
```bash
npm run dev
```
- **Client**: `http://localhost:5173`
- **Server API**: `http://localhost:5000` *(Vite dev server proxies `/api` requests to port 5000)*

### Production Mode
Builds the optimized React client bundle and serves both the static frontend and REST endpoints from the Express server:
```bash
# 1. Build client bundle
npm run build

# 2. Launch production server
npm start
```
- **Access the app at**: `http://localhost:5000`

---

## 📂 Project Structure

```
civic-hero/
├── package.json               # Root monorepo workspace configuration
├── README.md                  # Comprehensive documentation
├── server/                    # Node.js + Express Backend
│   ├── server.js              # Server entry point & static asset provider
│   ├── config/
│   │   └── db.js              # MongoDB Mongoose connection
│   ├── models/
│   │   ├── User.js            # User profile, stars, and level completion schema
│   │   └── Score.js           # Level leaderboard scorecard schema
│   └── routes/
│       └── api.js             # REST API controllers
└── client/                    # React 19 + Vite Frontend
    ├── index.html             # Single-Page Application shell
    ├── vite.config.js         # Vite build & API proxy setup
    ├── src/
    │   ├── main.jsx           # React DOM root entry
    │   ├── App.jsx            # Main screen router & progression state manager
    │   ├── index.css          # Kids-themed 3D UI, responsive styling & animations
    │   ├── components/
    │   │   ├── HelperSelect.jsx   # Guide companion selection (Dora / Diego)
    │   │   ├── Welcome.jsx        # Player name & mascot chooser (Sparky/Lily/Leo)
    │   │   ├── TownMap.jsx        # 9-level interactive adventure map with locks
    │   │   ├── Gameplay.jsx       # LERP drag engine, target checks & modals
    │   │   ├── TrophyRoom.jsx     # 9 Honor badges, skill report & printable diploma
    │   │   └── SettingsModal.jsx  # Dyslexia, audio, and TTS controls
    │   └── services/
    │       ├── api.js         # Axios API communication layer
    │       └── sound.js       # Procedural Web Audio synthesizer
    └── public/
        └── assets/images/     # Avatars, backgrounds, and UI badge illustrations
```

---

## 📜 License

This project is created for educational purposes. Feel free to use and adapt it to inspire the next generation of kind, responsible, and ethical civic heroes! 🌟
