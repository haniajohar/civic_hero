# Civic Hero: Manner Town Adventures 🦸‍♂️🦸‍♀️

An interactive, educational 3D-styled web game designed for kids (ages 5-11) to learn civic sense, empathy, and social manners in a fun and engaging way.

---

## 🌟 Game Features

### 1. 🔒 Arcade Progression & Unlock Gating
- Gated level pathing keeps players engaged on a structured learning journey:
  - **Level 1**: Sunny Park (Starts Unlocked)
  - **Level 2**: School Bus (Locked until Park is completed)
  - **Level 3**: Manner Mart (Locked until Bus is completed)
  - **Level 4**: Neighbor Street (Locked until Mart is completed)
- Locked levels feature a grayscale overlay, padlocks, and blocked mouse inputs. Unlocking a level triggers a wiggling unlock card animation and a chime!

### 2. ⭐ 3-Star Mastery Rating
- Promotes careful decision-making and mastery:
  - **0 mistakes** = ⭐⭐⭐ (3 Stars - Flawless!)
  - **1 mistake** = ⭐⭐ (2 Stars - Great!)
  - **2+ mistakes** = ⭐ (1 Star - Completed!)
- Kids can replay any completed level to improve their star rating.

### 3. 🎖️ Hero Ranks & XP Progress
- Earn Experience Points (XP) for completing levels (e.g. 50 XP for a 3-star finish).
- Gain global rank titles shown dynamically in the HUD XP progress bar:
  - *0–99 XP*: **Level 1: Civic Cadet**
  - *100–199 XP*: **Level 2: Kind Helper**
  - *200–299 XP*: **Level 3: Civic Protector**
  - *300+ XP*: **Level 4: Super Citizen** (MAX Level)

### 4. 🎙️ Kid-Friendly Voiceover (Read Aloud)
- A glowing **Read Aloud** button reads dialogue bubbles using speech synthesis.
- Pitch is raised to **1.25** and speech rate slowed to **0.85** to sound friendly, high-energy, and easy to hear for children who cannot read fluently yet.

### 5. ✨ Interactive Sandbox Dilemmas
Tactile puzzles that move away from boring text buttons:
- **Sunny Park**: Drag plastic bottles into recycling bins.
- **School Bus**: Stand up your hero, then slide wobbly Grandpa into the seat.
- **Manner Mart**: Slide juice boxes back to the fridge, and click correct speech greetings.
- **Neighbor Street**: Pull and hold door sliders open for neighbors, and dial down boombox noise meters.

### 6. 🎉 Dynamic Celebrations & Feedback
- Staggered level-completion modals with springy star-popping chimes.
- Correct actions trigger a **radial star burst animation of 25 golden stars** at the exact drop point, combined with phone vibrations.
- A **Civic Skills Report Card** in the Trophy Room shows progress bars filling as locations are cleared.
- Custom print stylesheet formats a beautiful printable diploma once all badges are unlocked.

---

## 🚀 How to Run
1. Open [index.html](file:///C:/Users/ALH/.gemini/antigravity/scratch/civic-hero/index.html) in any modern web browser.
2. Select your hero avatar (Sparky, Lily, or Leo), type your name, and click **Let's Go!**.
3. Complete levels in order, accumulate XP to level up, and unlock your Super Citizen diploma!

---

## 📂 File Structure
- `index.html` - Game structure, HUD components, selection panel, and screen templates.
- `style.css` - Custom 3D aesthetics, reflections, level locks, wiggling, and star-pop animations.
- `game.js` - Micro-puzzle scripts, pointer dragging, Web Audio synth, speech synthesis, and level XP progression.
- `assets/images/` - High-quality 3D cartoon style graphics for backgrounds and avatars.
