# Civic Hero: Manner Town Adventures 🦸‍♂️🦸‍♀️

An interactive, educational 3D-styled web game designed for kids (ages 5-11) to learn civic sense, empathy, and social manners in a fun and engaging way.

---

## 🌟 Game Features

### 1. 💾 Persistent Save System (LocalStorage)
- Automatic state preservation of player name, selected character card, completed location badges, star high-scores, and XP points.
- Boot screen displays a pulsing golden **"Resume Adventure"** button if local save data is detected, returning players straight to the map.

### 2. 🎵 Procedural Background Music (BGM)
- Ambient pentatonic arpeggio music synthesized directly inside the browser using the Web Audio API (sine waves with gentle envelope filters).
- Toggled on/off from the Settings menu. Lightweight and zero-bandwidth!

### 3. ♿ Accessibility & settings panel
- **Dyslexia-Friendly Font Toggle**: Overrides typography with high-readability sans-serif text (`system-ui`) and expands spacing to support children with reading challenges.
- **Autoplay Speech Toggle**: Automatically narrates characters' dialogue using Text-To-Speech as soon as scenarios load.
- **Sound Control Switches**: Separate toggles for music and sound effects.
- **Reset Game Trigger**: Clears save data to allow new players to start fresh.

### 4. 🔒 Progressive Sorting Progression
- Gated level pathing keeps players engaged on a structured learning journey:
  - **Level 1**: Sunny Park (Recycle items scattered on the grass)
  - **Level 2**: School Yard (Sort items between Recycle & Landfill)
  - **Level 3**: Manner Mart (Sort food items into Compost, Recycle, & Landfill)
  - **Level 4**: Street Corner (Sort Electronic Waste + 45s timer dash)
  - **Level 5**: Windy Beach (Sort all 4 waste streams + 30s timer + Wind physics drift)
- Unlocking a level triggers a card wobble shake and unlock sound cue.

### 5. ⭐ 3-Star Mastery Rating
- Promotes careful decision-making and mastery:
  - **0 mistakes** = ⭐⭐⭐ (3 Stars - Flawless!)
  - **1 mistake** = ⭐⭐ (2 Stars - Great!)
  - **2+ mistakes** = ⭐ (1 Star - Completed!)
- Kids can replay any completed level to improve their star rating.

### 6. 🎖️ Hero Ranks & XP Progress
- Earn Experience Points (XP) for completing levels (e.g. 50 XP for a 3-star finish).
- Gain global rank titles shown dynamically in the HUD XP progress bar:
  - *0–99 XP*: **Level 1: Civic Cadet**
  - *100–199 XP*: **Level 2: Kind Helper**
  - *200–299 XP*: **Level 3: Civic Protector**
  - *300+ XP*: **Level 4: Super Citizen** (MAX Level)

### 7. 🎙️ Kid-Friendly Voiceover (Read Aloud)
- A glowing **Read Aloud** button reads dialogue bubbles using speech synthesis.
- Pitch is raised to **1.25** and speech rate slowed to **0.85** to sound friendly, high-energy, and easy to hear.

### 8. ✨ Immersive Environmental Sorting
Tactile sorting puzzles integrated directly into the scenic backgrounds:
- **Level 1: Sunny Park**: Drag plastic bottles into the blue Recycle bin.
- **Level 2: School Yard**: Sort plastic, metal, diaper, and wrapper items into Recycle or Landfill.
- **Level 3: Manner Mart**: Introduce organic composting for banana peels and apple cores.
- **Level 4: Street Corner**: Electronic Dash to sort old keyboards and toxic batteries under a 45-second timer.
- **Level 5: Windy Beach**: Beach Blitz sorting all 4 bins under a 30-second timer, with light paper/wrapper items drifting realistically in the wind!

---

## 🚀 How to Run
1. Open [index.html](file:///C:/Users/ALH/.gemini/antigravity/scratch/civic-hero/index.html) in any modern web browser.
2. Select your hero avatar (Sparky, Lily, or Leo), type your name, and click **New Game** or **Resume Adventure**.
3. Complete levels in order, accumulate XP to level up, and unlock your Super Citizen diploma!

---

## 📂 File Structure
- `index.html` - Game structure, HUD components, selection panel, and settings modal templates.
- `style.css` - Custom 3D aesthetics, reflections, level locks, settings toggles, dyslexia spacing, and animations.
- `game.js` - Micro-puzzle scripts, pointer dragging, Web Audio synth (BGM and SFX), speech synthesis, settings controllers, and level XP progression.
- `assets/images/` - Generated 3D cartoon style graphics for backgrounds and avatars.
