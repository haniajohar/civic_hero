# Civic Hero: Manner Town Adventures 🦸‍♂️🧹

An interactive, educational MERN stack web application designed for kids (ages 5-11) to learn civic sense, empathy, and social manners in a fun and engaging way. Converted into a modern monorepo with an Express/Mongoose backend and React frontend.

---

## 🌟 Monorepo Features

### 1. 💾 MERN Stack Progression Save System
- Automatically syncs profile statistics and completed levels to a local MongoDB database when connected.
- Tracks player name, selected mascot mascot, guide companion helper, total XP points, title levels, and levels completed.
- Boot screen displays a pulsing **"Resume Adventure"** button fetching local state and synchronizing with the Node API.

### 2. ⚡ Modern React Client (`/client`)
- Converted from vanilla code into React components.
- Interactive, responsive screen router routing through:
  - **Companion Selection**: Choose Dora or Diego helper guides.
  - **Hero Welcome Profile**: Name input and Character mascot chooser (Sparky, Lily, Leo).
  - **Town Map Grid**: Gated levels progression (6 distinct levels, including Stray Rescue level) with unlocked animations, gold stars indicators, and total XP status indicators.
  - **Scenic Playfield**: Direct DOM updates inside `requestAnimationFrame` pointer dragging loop with linear interpolation (LERP) momentum physics for heavy/medium/light items. Also includes street animal interaction zones.
  - **Trophy Cabinet & Report Card**: dashboard displaying completed badges (6 badges, including the Kindness Champion paw badge), Kindness/Eco/Community skill meters, and a printable certificate of excellence.

### 3. 🗄️ Express & MongoDB Backend (`/server`)
- **Node & Express**: Server configurations with CORS and dotenv bindings.
- **Mongoose Database Connection**: Persistent MongoDB schemas for:
  - `User.js`: Schema representing user statistics, companion settings, and completion arrays.
  - `Score.js`: Schema saving completion scorecard parameters.
- **REST Endpoints (`/api`)**:
  - `POST /api/users` - Create or fetch a profile by name.
  - `PUT /api/users/:username/progress` - Save XP and star achievements.
  - `POST /api/scores` - Save completed level scores.
  - `GET /api/scores/high-scores` - Fetch global top scores leaderboard.

### 4. 🎵 Synthesized Web Audio
- Ambient pentatonic arpeggio music loop and interactive action sound effects (success, warning buzzes, error clicks, arpeggio fanfare) generated procedurally via standard browser Web Audio API oscillator nodes.

### 5. ♿ Accessibility Settings Modal
- **Dyslexia-Friendly Font Toggle**: Swaps typography to highly readable sans-serif text (`system-ui`) and expands spacing.
- **Autoplay Speech Toggle**: Narrates helper instructions automatically on stage load using Web Speech API synthesis.
- **Volume SFX & BGM Switch**: Separately controls sound effect volume.
- **Reset Progress Hook**: Clears local save state to restart fresh.

---

## 🚀 How to Run the Project

### Prerequisites
- Install **Node.js** (v20.19+ or v22.12+ recommended).
- Ensure **MongoDB** is running locally on:
  ```
  mongodb://localhost:27017/civic_hero
  ```

### Developer Mode (Local Play)
1. At the root directory `/civic-hero`, install all workspace dependencies:
   ```bash
   npm run install:all
   ```
2. Start both the client dev server and API backend server concurrently:
   ```bash
   npm run dev
   ```
   This will spin up:
   - Node Express backend API on `http://localhost:5000`
   - Vite React client development server on `http://localhost:5173` (requests to `/api` are automatically proxied to port `5000`)
3. Open your browser and navigate to `http://localhost:5173` to play!

### Production Mode (Go-Live Deployment)
In production mode, the Express server serves both the backend APIs and compiles/delivers static frontend assets from a single port for container hosting.
1. Build the production bundles of the React client:
   ```bash
   npm run build
   ```
2. Start the unified production web app:
   ```bash
   npm start
   ```
   This will set `NODE_ENV=production` and start the server. 
3. Open your browser and navigate to the backend host (e.g. `http://localhost:5000`) to access the complete application!

---

## 📂 File Structure
- `package.json` - Root workspace configuration.
- `server/` - Express + Mongoose Node backend files.
  - `server.js` - Server entry point.
  - `config/db.js` - Mongoose connector.
  - `models/` - User profile and completion scores schemas.
  - `routes/api.js` - REST controllers.
- `client/` - React client development files.
  - `index.html` - App shell config.
  - `src/App.jsx` - Global router state.
  - `src/components/` - Sub-pages and game layout overlays.
  - `src/services/` - Axios API layer and synthesized sound utilities.
  - `src/index.css` - Global styling configurations.
