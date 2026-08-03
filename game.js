/* ==========================================================================
   CIVIC HERO: MANNER TOWN ADVENTURES - GAME ENGINE (INTERACTIVE PLAY EDITION)
   ========================================================================== */

// --- 1. GAME STATE ---
const state = {
    playerName: "Super Kid",
    avatar: "sparky",
    helper: "dora", // companion helper companion choice: "dora" or "diego"
    score: 0,
    completedLocations: {
        level1: false,
        level2: false,
        level3: false,
        level4: false,
        level5: false
    },
    currentLocation: "",
    currentScenarioIdx: 0,
    soundEnabled: true,
    audioCtx: null,
    activeTimer: null,
    
    // Arcade Progression Stats
    xp: 0,
    titleLevel: 1, // 1: Cadet, 2: Helper, 3: Protector, 4: Super Citizen
    levelStars: {
        level1: 0,
        level2: 0,
        level3: 0,
        level4: 0,
        level5: 0
    },
    levelMistakes: 0,
    justUnlocked: null, // Tracks if a level was unlocked in the current session for map animation
    
    // Market Accessibility & BGM settings
    musicEnabled: false,
    ttsAutoplay: false,
    dyslexiaFont: false
};

// Avatar configurations
const avatars = {
    sparky: { name: "Sparky", image: "assets/images/avatar_sparky.png", desc: "Super Puppy" },
    lily: { name: "Lily", image: "assets/images/avatar_lily.png", desc: "Helper Kitten" },
    leo: { name: "Leo", image: "assets/images/avatar_leo.png", desc: "Kind Lion" }
};

// Helper configurations
const helpers = {
    dora: { name: "Dora", image: "assets/images/avatar_dora.jpg", desc: "Friendly Guide" },
    diego: { name: "Diego", image: "assets/images/avatar_diego.jpg", desc: "Enthusiastic Guide" }
};

// Location details
const locations = {
    level1: { name: "Level 1: Sunny Park", badge: "badge-park", badgeName: "Recycling Rookie" },
    level2: { name: "Level 2: School Yard", badge: "badge-bus", badgeName: "Sorting Scout" },
    level3: { name: "Level 3: Manner Mart", badge: "badge-mart", badgeName: "Compost Captain" },
    level4: { name: "Level 4: Street Corner", badge: "badge-street", badgeName: "E-Waste Expert" },
    level5: { name: "Level 5: Windy Beach", badge: "badge-beach", badgeName: "Eco Hero Supreme" }
};

// Level Unlocking Progression Helper
function isLocationUnlocked(loc) {
    if (loc === 'level1') return true;
    if (loc === 'level2') return state.completedLocations.level1;
    if (loc === 'level3') return state.completedLocations.level2;
    if (loc === 'level4') return state.completedLocations.level3;
    if (loc === 'level5') return state.completedLocations.level4;
    return false;
}

// Title Name Helper
function getTitleName(level) {
    switch (level) {
        case 1: return "Level 1: Civic Cadet";
        case 2: return "Level 2: Kind Helper";
        case 3: return "Level 3: Civic Protector";
        case 4: return "Level 4: Super Citizen";
        default: return "Level 4: Super Citizen";
    }
}

// --- 2. DYNAMIC INTERACTIVE SCENARIOS ---
const scenarios = {
    level1: [
        {
            title: "Level 1: Sunny Park",
            context: "Clean Sunny Park: Sort items into Recycle (Blue) or Landfill (Grey)!",
            dialog: "Welcome back to Sunny Park! Let's learn the basics: paper/plastic/glass go to Recycle, but trash/diapers/Styrofoam go to Landfill. Watch out for contaminated items like greasy pizza boxes that must go to Landfill!",
            bg: "assets/images/bg_park.png",
            bins: ["recycle", "landfill"],
            items: [
                { type: "recycle", icon: "fa-prescription-bottle-alt", label: "Clean Bottle", x: 25, y: 25, color: "#0984e3", weight: "medium" },
                { type: "recycle", icon: "fa-box-open", label: "Clean Box", x: 45, y: 35, color: "#0984e3", weight: "medium" },
                { type: "landfill", icon: "fa-cookie", label: "Greasy Pizza Box", x: 65, y: 30, color: "#ff7675", weight: "medium" },
                { type: "landfill", icon: "fa-glass-martini-alt", label: "Styrofoam Cup", x: 30, y: 48, color: "#dfe6e9", weight: "light" },
                { type: "landfill", icon: "fa-toilet-paper", label: "Dirty Coffee Cup", x: 55, y: 45, color: "#dfe6e9", weight: "light" }
            ],
            timeLimit: null
        }
    ],
    level2: [
        {
            title: "Level 2: School Yard",
            context: "School Yard sorting: Recycle (Blue), Landfill (Grey), or Compost (Green)!",
            dialog: "Great! Next is organic waste: banana peels, apple cores, and bioplastics go to the Green Compost bin to make soil! Be careful—some items look recyclable but are actually landfill garbage.",
            bg: "assets/images/bg_bus.png",
            bins: ["recycle", "landfill", "compost"],
            items: [
                { type: "recycle", icon: "fa-wine-glass-alt", label: "Clean Soda Can", x: 20, y: 25, color: "#0984e3", weight: "medium" },
                { type: "compost", icon: "fa-seedling", label: "Banana Peel", x: 40, y: 35, color: "#2ecc71", weight: "light" },
                { type: "compost", icon: "fa-apple-alt", label: "Apple Core", x: 60, y: 20, color: "#2ecc71", weight: "light" },
                { type: "compost", icon: "fa-utensils", label: "PLA Bioplastic Fork", x: 30, y: 45, color: "#2ecc71", weight: "light" },
                { type: "landfill", icon: "fa-trash", label: "Plastic Straw", x: 55, y: 48, color: "#ff7675", weight: "light" },
                { type: "landfill", icon: "fa-cookie", label: "Potato Chip Bag", x: 45, y: 53, color: "#ff7675", weight: "light" }
            ],
            timeLimit: null
        }
    ],
    level3: [
        {
            title: "Level 3: Manner Mart",
            context: "Strict Packaging Sorting: Recycle (Blue), Landfill (Grey), or Compost (Green)!",
            dialog: "Here at Manner Mart, we have strict packaging rules. Clean glass and cardboard go to Recycle, raw food and eggshells go to Compost, but wax-lined juice cartons and plastic wrap must go to Landfill!",
            bg: "assets/images/bg_mart.png",
            bins: ["recycle", "landfill", "compost"],
            items: [
                { type: "recycle", icon: "fa-wine-bottle", label: "Clean Glass Milk Bottle", x: 25, y: 20, color: "#0984e3", weight: "heavy" },
                { type: "recycle", icon: "fa-box-open", label: "Cereal Box", x: 50, y: 25, color: "#0984e3", weight: "medium" },
                { type: "compost", icon: "fa-carrot", label: "Leftover Salad", x: 35, y: 35, color: "#2ecc71", weight: "light" },
                { type: "compost", icon: "fa-egg", label: "Eggshells", x: 65, y: 30, color: "#f5f6fa", weight: "light" },
                { type: "landfill", icon: "fa-glass-martini-alt", label: "Cling Wrap", x: 45, y: 48, color: "#ff7675", weight: "light" },
                { type: "landfill", icon: "fa-box", label: "Juice Carton", x: 20, y: 40, color: "#b2bec3", weight: "medium" }
            ],
            timeLimit: null
        }
    ],
    level4: [
        {
            title: "Level 4: Street Corner",
            context: "Hazardous E-Waste Dash: Sort in 45s (Incorrect drops deduct 3s!)",
            dialog: "Quick! Electronic waste like rechargeable batteries, keyboards, and broken phones go to the Yellow E-Waste bin because they contain toxic chemicals. Non-hazardous bulbs go to Landfill. Hesitation and mistakes deduct 3 seconds!",
            bg: "assets/images/bg_street.png",
            bins: ["recycle", "landfill", "compost", "ewaste"],
            items: [
                { type: "ewaste", icon: "fa-battery-full", label: "Lithium Battery", x: 20, y: 20, color: "#f1c40f", weight: "heavy" },
                { type: "ewaste", icon: "fa-mobile-alt", label: "Smart Phone", x: 45, y: 25, color: "#f1c40f", weight: "heavy" },
                { type: "ewaste", icon: "fa-keyboard", label: "Keyboard", x: 70, y: 22, color: "#f1c40f", weight: "heavy" },
                { type: "landfill", icon: "fa-lightbulb", label: "Incandescent Bulb", x: 30, y: 38, color: "#dfe6e9", weight: "medium" },
                { type: "recycle", icon: "fa-book", label: "Almanac Book", x: 55, y: 35, color: "#0984e3", weight: "medium" },
                { type: "compost", icon: "fa-seedling", label: "Moldy Bread", x: 25, y: 48, color: "#2ecc71", weight: "light" },
                { type: "landfill", icon: "fa-toilet-paper", label: "Paper Towel", x: 50, y: 45, color: "#ff7675", weight: "light" }
            ],
            timeLimit: 45
        }
    ],
    level5: [
        {
            title: "Level 5: Windy Beach",
            context: "Windy Beach Blitz: 30s limit + floating wind drift items!",
            dialog: "The ultimate sorting exam! We have all 4 bins and randomized items. Light items will float around the screen in the sea wind. Work quickly: wrong drops deduct 3 seconds!",
            bg: "assets/images/bg_welcome.png",
            bins: ["recycle", "landfill", "compost", "ewaste"],
            items: [], // Dynamically populated on load scenario
            timeLimit: 30
        }
    ]
};

// --- 3. UNIFIED DRAGGABLE SYSTEM ---
function makeElementDraggable(el, onDropCheck, canDragPredicate) {
    let active = false;
    let currentX = 0;
    let currentY = 0;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;
    let targetX = 0;
    let targetY = 0;
    let animFrameId = null;

    // Prevent browser native drag behaviors
    el.addEventListener('dragstart', (e) => e.preventDefault());

    // Main interaction start
    el.addEventListener('pointerdown', dragStart);

    function updateDragPhysics() {
        if (!active) return;
        const weight = el.dataset.weight || 'medium';
        // heavy is sluggish (0.07), light is snappy (0.4)
        const dragSpeed = weight === 'heavy' ? 0.08 : (weight === 'light' ? 0.45 : 0.22);
        
        xOffset += (targetX - xOffset) * dragSpeed;
        yOffset += (targetY - yOffset) * dragSpeed;
        
        const tilt = weight === 'heavy' ? 1.5 : 4;
        el.style.transform = `translate(${xOffset}px, ${yOffset}px) scale(1.08) rotate(${tilt}deg)`;
        
        animFrameId = requestAnimationFrame(updateDragPhysics);
    }

    function dragStart(e) {
        if (canDragPredicate && !canDragPredicate()) {
            // Can't drag! Play error sound, wiggle element
            playSound('error');
            el.style.animation = 'none';
            setTimeout(() => {
                el.style.animation = 'wobbly-legs 0.5s ease 2';
            }, 10);
            
            // Track mistake
            state.levelMistakes++;
            return;
        }
        
        active = true;
        el.classList.add('dragging');
        
        // Capture pointer events on this element to prevent scroll-hijacking and guarantee smooth dragging
        try {
            el.setPointerCapture(e.pointerId);
        } catch (err) {
            console.warn("Failed to set pointer capture:", err);
        }
        
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;
        targetX = xOffset;
        targetY = yOffset;
        playSound('click');

        updateDragPhysics();

        // Capture pointer moves globally to avoid scroll hijacking
        document.addEventListener('pointermove', drag, { passive: false });
        document.addEventListener('pointerup', dragEnd);
    }

    function dragEnd(e) {
        if (!active) return;
        active = false;
        el.classList.remove('dragging');
        
        if (animFrameId) {
            cancelAnimationFrame(animFrameId);
            animFrameId = null;
        }
        
        // Release pointer capture
        try {
            el.releasePointerCapture(e.pointerId);
        } catch (err) {
            // ignore
        }
        
        // Remove tracking listeners
        document.removeEventListener('pointermove', drag);
        document.removeEventListener('pointerup', dragEnd);
        
        // Use both pointer coordinates and card bounding box center for double-safeguard detection
        const rect = el.getBoundingClientRect();
        const elementCx = rect.left + rect.width / 2;
        const elementCy = rect.top + rect.height / 2;
        const pointerCx = e.clientX;
        const pointerCy = e.clientY;
        
        const isSuccess = onDropCheck(pointerCx, pointerCy, el) || onDropCheck(elementCx, elementCy, el);
        
        if (isSuccess) {
            // Trigger radial star burst and phone haptic vibration
            spawnDropBurst(pointerCx, pointerCy);
            if (navigator.vibrate) navigator.vibrate(50);
            xOffset = 0;
            yOffset = 0;
        } else {
            // Snap back
            xOffset = 0;
            yOffset = 0;
            el.style.transform = `translate(0px, 0px)`;
            playSound('error');
            if (navigator.vibrate) navigator.vibrate(100);
            
            // Track mistake
            state.levelMistakes++;
        }
    }

    function drag(e) {
        if (!active) return;
        e.preventDefault(); // Allowed because listener is marked non-passive
        targetX = e.clientX - initialX;
        targetY = e.clientY - initialY;
    }
}

function isOverElement(cx, cy, targetId) {
    const target = document.getElementById(targetId);
    if (!target) return false;
    const r = target.getBoundingClientRect();
    const buffer = 40; // Forgiving hit detection buffer for children
    return (cx >= r.left - buffer && cx <= r.right + buffer && cy >= r.top - buffer && cy <= r.bottom + buffer);
}


// --- 4. WEB AUDIO SYNTHESIZER ---
function initAudio() {
    if (!state.audioCtx) {
        state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSound(type) {
    if (!state.soundEnabled) return;
    initAudio();
    if (state.audioCtx.state === 'suspended') {
        state.audioCtx.resume();
    }

    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();
    osc.connect(gain);
    gain.connect(state.audioCtx.destination);

    const now = state.audioCtx.currentTime;

    if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
    } 
    else if (type === 'pop') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(250, now);
        osc.frequency.exponentialRampToValueAtTime(600, now + 0.08);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
    }
    else if (type === 'success') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
        osc.frequency.setValueAtTime(1046.50, now + 0.3); // C6
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.2, now + 0.3);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.5);
    } 
    else if (type === 'error') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now); // A3
        osc.frequency.linearRampToValueAtTime(110, now + 0.3); // A2
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
    }
    else if (type === 'victory') {
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, index) => {
            const noteOsc = state.audioCtx.createOscillator();
            const noteGain = state.audioCtx.createGain();
            noteOsc.connect(noteGain);
            noteGain.connect(state.audioCtx.destination);
            
            noteOsc.type = 'triangle';
            noteOsc.frequency.setValueAtTime(freq, now + (index * 0.1));
            
            noteGain.gain.setValueAtTime(0, now);
            noteGain.gain.linearRampToValueAtTime(0.2, now + (index * 0.1) + 0.02);
            noteGain.gain.exponentialRampToValueAtTime(0.01, now + (index * 0.1) + 0.25);
            
            noteOsc.start(now + (index * 0.1));
            noteOsc.stop(now + (index * 0.1) + 0.3);
        });
    }
}

// --- 4b. PROCEDURAL BACKGROUND MUSIC (BGM) SYSTEM ---
let bgmIntervalId = null;
let bgmNoteIndex = 0;
// Gentle Major Pentatonic arpeggio loop
const bgmMelody = [261.63, 329.63, 392.00, 523.25, 440.00, 392.00, 329.63, 293.66]; 

function playBgmStep() {
    if (!state.musicEnabled) return;
    initAudio();
    if (state.audioCtx.state === 'suspended') return;
    
    const osc = state.audioCtx.createOscillator();
    const gainNode = state.audioCtx.createGain();
    
    osc.type = 'sine'; // Soft flute/sine sound
    const freq = bgmMelody[bgmNoteIndex];
    osc.frequency.setValueAtTime(freq, state.audioCtx.currentTime);
    
    // Very quiet arpeggiator envelope
    gainNode.gain.setValueAtTime(0.001, state.audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.02, state.audioCtx.currentTime + 0.05); // max 2% volume
    gainNode.gain.exponentialRampToValueAtTime(0.001, state.audioCtx.currentTime + 0.7);
    
    osc.connect(gainNode);
    gainNode.connect(state.audioCtx.destination);
    
    osc.start();
    osc.stop(state.audioCtx.currentTime + 0.75);
    
    bgmNoteIndex = (bgmNoteIndex + 1) % bgmMelody.length;
}

function startBgm() {
    if (bgmIntervalId) return;
    if (!state.musicEnabled) return;
    playBgmStep();
    bgmIntervalId = setInterval(playBgmStep, 600); // gentler note timing
}

function stopBgm() {
    if (bgmIntervalId) {
        clearInterval(bgmIntervalId);
        bgmIntervalId = null;
    }
}

// --- 4c. PERSISTENT SAVE SYSTEM (LOCAL STORAGE) ---
function saveGame() {
    try {
        const saveData = {
            playerName: state.playerName,
            avatar: state.avatar,
            helper: state.helper,
            score: state.score,
            completedLocations: state.completedLocations,
            xp: state.xp,
            titleLevel: state.titleLevel,
            levelStars: state.levelStars,
            musicEnabled: state.musicEnabled,
            soundEnabled: state.soundEnabled,
            ttsAutoplay: state.ttsAutoplay,
            dyslexiaFont: state.dyslexiaFont
        };
        localStorage.setItem('civic_hero_save_v1', JSON.stringify(saveData));
    } catch(err) {
        console.warn("LocalStorage saving failed (denied in sandboxed iframe):", err);
    }
}

function loadGame() {
    try {
        const raw = localStorage.getItem('civic_hero_save_v1');
        if (!raw) return false;
        const saveData = JSON.parse(raw);
        
        // Restore values
        state.playerName = saveData.playerName || "Super Kid";
        state.avatar = saveData.avatar || "sparky";
        state.helper = saveData.helper || "dora";
        state.score = saveData.score || 0;
        state.completedLocations = saveData.completedLocations || { level1: false, level2: false, level3: false, level4: false, level5: false };
        state.xp = saveData.xp || 0;
        state.titleLevel = saveData.titleLevel || 1;
        state.levelStars = saveData.levelStars || { level1: 0, level2: 0, level3: 0, level4: 0, level5: 0 };
        state.musicEnabled = saveData.musicEnabled !== undefined ? saveData.musicEnabled : false;
        state.soundEnabled = saveData.soundEnabled !== undefined ? saveData.soundEnabled : true;
        state.ttsAutoplay = saveData.ttsAutoplay !== undefined ? saveData.ttsAutoplay : false;
        state.dyslexiaFont = saveData.dyslexiaFont !== undefined ? saveData.dyslexiaFont : false;
        
        // Apply accessibility toggles instantly
        document.body.classList.toggle('dyslexia-mode', state.dyslexiaFont);
        
        // Sync BGM
        if (state.musicEnabled) {
            startBgm();
        } else {
            stopBgm();
        }
        
        return true;
    } catch(err) {
        console.error("Failed to load save", err);
        return false;
    }
}

// --- 5. CONFETTI PARTICLE SYSTEM ---
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confettiParticles = [];
let animationFrameId = null;

function resizeConfettiCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeConfettiCanvas);
resizeConfettiCanvas();

class Confetti {
    constructor(x, y) {
        this.x = x !== undefined ? x : Math.random() * canvas.width;
        this.y = y !== undefined ? y : Math.random() * -canvas.height - 20;
        this.size = Math.random() * 8 + 6;
        
        if (x !== undefined && y !== undefined) {
            // Burst behavior
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 8 + 4;
            this.speedX = Math.cos(angle) * velocity;
            this.speedY = Math.sin(angle) * velocity;
            this.isBurst = true;
            this.life = 1.0;
            this.decay = Math.random() * 0.03 + 0.02;
        } else {
            // Falling behavior
            this.speedX = Math.random() * 4 - 2;
            this.speedY = Math.random() * 4 + 4;
            this.isBurst = false;
        }
        this.color = `hsl(${Math.random() * 360}, 90%, 60%)`;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        
        if (this.isBurst) {
            this.speedX *= 0.95;
            this.speedY *= 0.95;
            this.speedY += 0.1; // gravity
            this.life -= this.decay;
        } else {
            if (this.y > canvas.height) {
                this.y = -20;
                this.x = Math.random() * canvas.width;
            }
        }
    }
    draw() {
        if (this.isBurst && this.life <= 0) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        
        if (this.isBurst) {
            ctx.globalAlpha = this.life;
        }
        
        ctx.fillStyle = this.color;
        // Draw star shape for drops or rectangles
        if (this.isBurst) {
            drawStar(0, 0, 5, this.size, this.size / 2);
        } else {
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        }
        ctx.restore();
        ctx.globalAlpha = 1.0;
    }
}

function drawStar(cx, cy, spikes, outerRadius, innerRadius) {
    let rot = Math.PI / 2 * 3;
    let x = cx;
    let y = cy;
    let step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fill();
}

function startConfetti() {
    confettiParticles = [];
    for (let i = 0; i < 100; i++) {
        confettiParticles.push(new Confetti());
    }
    triggerCanvasAnimation();
}

function spawnDropBurst(x, y) {
    // Check if animation is already running, if not start it
    let wasEmpty = confettiParticles.length === 0;
    
    // Spawn 25 burst stars
    for (let i = 0; i < 25; i++) {
        confettiParticles.push(new Confetti(x, y));
    }
    
    if (wasEmpty) {
        triggerCanvasAnimation();
    }
}

function triggerCanvasAnimation() {
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    animateConfetti();
    // Stop and clear after 4 seconds
    setTimeout(() => {
        cancelAnimationFrame(animationFrameId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiParticles = [];
        animationFrameId = null;
    }, 4000);
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiParticles.forEach(p => {
        p.update();
        p.draw();
    });
    animationFrameId = requestAnimationFrame(animateConfetti);
}

// --- 6. 3D PARALLAX MOUSE TRACKING ---
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.card-3d');
    if (cards.length === 0) return;

    const x = e.clientX;
    const y = e.clientY;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (x - cx) / cx;
    const dy = (y - cy) / cy;

    cards.forEach(card => {
        const rx = -dy * 8;
        const ry = dx * 8;
        
        const parentScreen = card.closest('.game-screen');
        if (parentScreen && parentScreen.classList.contains('active')) {
            card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
        }
    });
});

document.addEventListener('mouseleave', () => {
    const cards = document.querySelectorAll('.card-3d');
    cards.forEach(card => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
});


// --- 7. DOM SCREEN ROUTING ---
function navigateTo(screenId) {
    playSound('pop');
    
    // Stop any active speech synthesis read-aloud
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const speakBtn = document.getElementById('btn-speak-dialog');
        if (speakBtn) speakBtn.classList.remove('speaking');
    }
    
    document.querySelectorAll('.game-screen').forEach(screen => {
        screen.classList.remove('active');
    });

    const target = document.getElementById(screenId);
    target.classList.add('active');

    if (screenId === 'screen-map') {
        renderMapNodes();
    } else if (screenId === 'screen-trophy') {
        renderTrophyRoom();
    }
}


// --- 8. WELCOME & HELPER SCREEN ACTIONS ---
const inputPlayerName = document.getElementById('player-name');
const btnStartGame = document.getElementById('btn-start-game');
const avatarOptions = document.querySelectorAll('.avatar-option');

// Helper companion selection
const helperOptions = document.querySelectorAll('.helper-option');
const btnConfirmHelper = document.getElementById('btn-confirm-helper');

helperOptions.forEach(opt => {
    opt.addEventListener('click', () => {
        helperOptions.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        state.helper = opt.dataset.helper;
        playSound('click');
        validateHelperSelection();
    });

    opt.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            opt.click();
        }
    });
});

function validateHelperSelection() {
    const hasHelper = Array.from(helperOptions).some(o => o.classList.contains('selected'));
    if (hasHelper) {
        btnConfirmHelper.classList.remove('disabled');
    } else {
        btnConfirmHelper.classList.add('disabled');
    }
}

btnConfirmHelper.addEventListener('click', () => {
    if (btnConfirmHelper.classList.contains('disabled')) return;
    playSound('click');
    navigateTo('screen-welcome');
});

// Back button on welcome screen
document.getElementById('btn-welcome-back').addEventListener('click', () => {
    playSound('click');
    navigateTo('screen-helper-select');
});

// Welcome profile selection
inputPlayerName.addEventListener('input', () => {
    validateWelcomeForm();
});

avatarOptions.forEach(opt => {
    opt.addEventListener('click', () => {
        avatarOptions.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        state.avatar = opt.dataset.avatar;
        playSound('click');
        validateWelcomeForm();
    });

    opt.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            opt.click();
        }
    });
});

function validateWelcomeForm() {
    const nameVal = inputPlayerName.value.trim();
    const hasAvatar = Array.from(avatarOptions).some(o => o.classList.contains('selected'));

    if (nameVal.length > 0 && hasAvatar) {
        btnStartGame.classList.remove('disabled');
    } else {
        btnStartGame.classList.add('disabled');
    }
}

btnStartGame.addEventListener('click', () => {
    if (btnStartGame.classList.contains('disabled')) return;
    state.playerName = inputPlayerName.value.trim();
    
    document.getElementById('hud-name').textContent = state.playerName;
    document.getElementById('hud-avatar').src = avatars[state.avatar].image;
    document.getElementById('cert-name').textContent = state.playerName;
    document.getElementById('cert-avatar').src = avatars[state.avatar].image;

    const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('cert-date').textContent = new Date().toLocaleDateString('en-US', dateOptions);

    saveGame(); // Persist initial state
    navigateTo('screen-map');
    playSound('victory');
});


// --- 9. MAP SCREEN SYSTEM ---
function renderMapNodes() {
    // Render XP HUD progress
    let currentLvlXp = 0;
    let nextLvlThreshold = 100;
    
    // Determine title level based on total XP
    if (state.xp >= 300) {
        state.titleLevel = 4;
        currentLvlXp = 100;
        nextLvlThreshold = 100;
    } else if (state.xp >= 200) {
        state.titleLevel = 3;
        currentLvlXp = state.xp - 200;
    } else if (state.xp >= 100) {
        state.titleLevel = 2;
        currentLvlXp = state.xp - 100;
    } else {
        state.titleLevel = 1;
        currentLvlXp = state.xp;
    }
    
    document.getElementById('hud-level').textContent = getTitleName(state.titleLevel);
    document.getElementById('hud-xp').textContent = state.xp >= 300 ? "MAX" : currentLvlXp;
    
    const xpPercent = state.xp >= 300 ? 100 : (currentLvlXp / nextLvlThreshold) * 100;
    document.getElementById('hud-xp-fill').style.width = `${xpPercent}%`;

    // Render locked nodes & completed states & stars
    document.querySelectorAll('.map-node').forEach(node => {
        const locationId = node.dataset.location;
        const isCompleted = state.completedLocations[locationId];
        const isUnlocked = isLocationUnlocked(locationId);

        // Lock / Unlock toggle
        if (isUnlocked) {
            node.classList.remove('locked');
        } else {
            node.classList.add('locked');
        }

        // Complete state check
        if (isCompleted) {
            node.classList.add('completed');
        } else {
            node.classList.remove('completed');
        }

        // Render Stars on map nodes
        const starsContainer = document.getElementById(`stars-${locationId}`);
        if (starsContainer) {
            starsContainer.innerHTML = '';
            const starsCount = state.levelStars[locationId] || 0;
            for (let i = 1; i <= 3; i++) {
                if (i <= starsCount) {
                    starsContainer.innerHTML += '<i class="fas fa-star gold"></i>';
                } else {
                    starsContainer.innerHTML += '<i class="far fa-star"></i>';
                }
            }
        }
    });

    // Check if new level is unlocking and play unlock animation
    if (state.justUnlocked) {
        const targetNode = document.getElementById(`node-${state.justUnlocked}`);
        if (targetNode) {
            playSound('victory');
            targetNode.classList.add('unlocking');
            setTimeout(() => {
                targetNode.classList.remove('unlocking');
            }, 800);
        }
        state.justUnlocked = null; // reset
    }

    const allDone = Object.values(state.completedLocations).every(status => status === true);
    const btnPrint = document.getElementById('btn-print-certificate');
    if (allDone) {
        btnPrint.classList.remove('disabled');
    } else {
        btnPrint.classList.add('disabled');
    }

    document.getElementById('hud-score').textContent = state.score;
}

document.querySelectorAll('.map-node').forEach(node => {
    node.addEventListener('click', () => {
        const loc = node.dataset.location;
        
        // Gate check: return early if locked
        if (!isLocationUnlocked(loc)) {
            playSound('error');
            return;
        }

        state.currentLocation = loc;
        state.currentScenarioIdx = 0;
        state.levelMistakes = 0; // Reset mistake counters for level
        
        playSound('click');
        startScenario();
    });
});

document.getElementById('btn-goto-trophy').addEventListener('click', () => {
    navigateTo('screen-trophy');
});


// --- 10. SCENARIO PLAY SYSTEM ---
function startScenario() {
    navigateTo('screen-scenario');
    loadScenario();
}

let windIntervalId = null;

function loadScenario() {
    const locScenarios = scenarios[state.currentLocation];
    let scenario = locScenarios[state.currentScenarioIdx];

    // Level 5 Dynamic Random Item Spawns
    if (state.currentLocation === 'level5') {
        // Clone scenario so we don't permanently mutate scenarios configuration
        scenario = JSON.parse(JSON.stringify(scenario));
        
        const db = [
            { type: "recycle", icon: "fa-prescription-bottle-alt", label: "Clean Bottle", color: "#0984e3", weight: "medium" },
            { type: "recycle", icon: "fa-wine-glass-alt", label: "Clean Can", color: "#0984e3", weight: "medium" },
            { type: "recycle", icon: "fa-wine-bottle", label: "Clean Jar", color: "#0984e3", weight: "heavy" },
            { type: "recycle", icon: "fa-box-open", label: "Cardboard Box", color: "#0984e3", weight: "medium" },
            
            { type: "landfill", icon: "fa-cookie", label: "Greasy Pizza Box", color: "#b2bec3", weight: "medium" },
            { type: "landfill", icon: "fa-glass-martini-alt", label: "Styrofoam Cup", color: "#dfe6e9", weight: "light" },
            { type: "landfill", icon: "fa-baby-carriage", label: "Dirty Diaper", color: "#b2bec3", weight: "medium" },
            { type: "landfill", icon: "fa-trash", label: "Plastic Straw", color: "#ff7675", weight: "light" },
            { type: "landfill", icon: "fa-toilet-paper", label: "Paper Towel", color: "#dfe6e9", weight: "light" },
            { type: "landfill", icon: "fa-box", label: "Juice Carton", color: "#b2bec3", weight: "medium" },
            
            { type: "compost", icon: "fa-seedling", label: "Banana Peel", color: "#2ecc71", weight: "light" },
            { type: "compost", icon: "fa-apple-alt", label: "Apple Core", color: "#2ecc71", weight: "light" },
            { type: "compost", icon: "fa-carrot", label: "Leftover Salad", color: "#2ecc71", weight: "light" },
            { type: "compost", icon: "fa-egg", label: "Eggshells", color: "#f5f6fa", weight: "light" },
            { type: "compost", icon: "fa-utensils", label: "Bioplastic Fork", color: "#2ecc71", weight: "light" },
            
            { type: "ewaste", icon: "fa-battery-full", label: "Lithium Battery", color: "#f1c40f", weight: "heavy" },
            { type: "ewaste", icon: "fa-mobile-alt", label: "Smart Phone", color: "#f1c40f", weight: "heavy" },
            { type: "ewaste", icon: "fa-keyboard", label: "Keyboard", color: "#f1c40f", weight: "heavy" },
            { type: "ewaste", icon: "fa-laptop", label: "Broken Laptop", color: "#f1c40f", weight: "heavy" }
        ];
        
        // Randomly select 10 items
        const selected = [];
        const pool = [...db];
        for (let i = 0; i < 10; i++) {
            if (pool.length === 0) break;
            const randIdx = Math.floor(Math.random() * pool.length);
            const item = pool.splice(randIdx, 1)[0];
            
            // Random coordinate within safe zone
            item.x = Math.floor(Math.random() * 55) + 20; // 20% to 75%
            item.y = Math.floor(Math.random() * 33) + 20; // 20% to 53%
            
            // Lightweight items float in the beach wind
            if (item.weight === 'light') {
                item.windDrift = true;
            }
            selected.push(item);
        }
        scenario.items = selected;
    }

    // Clear any active timers
    if (state.activeTimer) {
        clearInterval(state.activeTimer);
        state.activeTimer = null;
    }
    if (windIntervalId) {
        clearInterval(windIntervalId);
        windIntervalId = null;
    }

    // Set Background Scene
    document.getElementById('scenario-bg').style.backgroundImage = `url('${scenario.bg}')`;

    // Host dialogue details
    document.getElementById('scenario-host-img').src = helpers[state.helper].image;
    document.getElementById('scenario-title').textContent = scenario.title;
    document.getElementById('scenario-dialog').textContent = scenario.dialog;

    // Load Sandbox Play (clear and inject Bins & Trash items directly into play field)
    const playField = document.getElementById('scenario-play-field');
    playField.innerHTML = ''; // Clear prior elements

    // 1. Render Bins Container at bottom right
    const binContainer = document.createElement('div');
    binContainer.className = 'sb-bin-container';
    scenario.bins.forEach(binType => {
        const binBox = document.createElement('div');
        binBox.className = `sb-bin-box bin-${binType}`;
        binBox.id = `bin-${binType}`;
        
        let binIcon = 'fa-recycle';
        let binLabel = 'Recycle';
        if (binType === 'landfill') {
            binIcon = 'fa-trash-alt';
            binLabel = 'Landfill';
        } else if (binType === 'compost') {
            binIcon = 'fa-leaf';
            binLabel = 'Compost';
        } else if (binType === 'ewaste') {
            binIcon = 'fa-bolt';
            binLabel = 'E-Waste';
        }
        
        binBox.innerHTML = `
            <span>${binLabel}</span>
            <i class="fas ${binIcon}"></i>
        `;
        binContainer.appendChild(binBox);
    });
    playField.appendChild(binContainer);

    // 2. Render Trash Items
    let cleanedCount = 0;
    const totalItems = scenario.items.length;
    let timeLeft = scenario.timeLimit;
    
    // Set initial HUD text
    document.getElementById('scenario-progress-text').textContent = `Sorted: ${cleanedCount}/${totalItems}`;
    document.getElementById('scenario-mistakes-text').innerHTML = `<i class="fas fa-times-circle" style="color: #ff7675;"></i> Mistakes: ${state.levelMistakes}`;
    
    scenario.items.forEach((item, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'trash-item';
        itemEl.id = `trash-item-${index}`;
        itemEl.style.left = `${item.x}%`;
        itemEl.style.top = `${item.y}%`;
        itemEl.style.color = item.color;
        itemEl.innerHTML = `<i class="fas ${item.icon}"></i>`;
        
        // Pass weight metadata to element
        itemEl.dataset.weight = item.weight || 'medium';
        
        // If it is a wind drift item, tag it
        if (item.windDrift) {
            itemEl.classList.add('wind-drift');
            itemEl.dataset.vx = ((Math.random() * 0.4 + 0.2) * (Math.random() > 0.5 ? 1 : -1)).toString();
            itemEl.dataset.vy = ((Math.random() * 0.4 + 0.2) * (Math.random() > 0.5 ? 1 : -1)).toString();
        }
        
        playField.appendChild(itemEl);
        
        // Set up dragging
        makeElementDraggable(itemEl, (cx, cy) => {
            // Find if dropped over correct bin
            const targetBinId = `bin-${item.type}`;
            if (isOverElement(cx, cy, targetBinId)) {
                itemEl.remove();
                cleanedCount++;
                playSound('success');
                
                document.getElementById('scenario-progress-text').textContent = `Sorted: ${cleanedCount}/${totalItems}`;
                
                if (cleanedCount === totalItems) {
                    // Clear timer
                    if (state.activeTimer) {
                        clearInterval(state.activeTimer);
                        state.activeTimer = null;
                    }
                    // Stop wind loop
                    if (windIntervalId) {
                        clearInterval(windIntervalId);
                        windIntervalId = null;
                    }
                    
                    // Star calculation
                    let stars = 3;
                    if (state.levelMistakes >= 2) stars = 1;
                    else if (state.levelMistakes === 1) stars = 2;
                    
                    const starText = "⭐".repeat(stars);
                    triggerSuccess(`Incredible cleanup! You successfully sorted all items into their correct bins and earned ${stars} stars: ${starText}!`);
                }
                return true;
            } else {
                // Check if dropped on a WRONG bin
                let droppedOnWrong = false;
                scenario.bins.forEach(otherBin => {
                    if (otherBin !== item.type && isOverElement(cx, cy, `bin-${otherBin}`)) {
                        droppedOnWrong = true;
                    }
                });
                
                if (droppedOnWrong) {
                    playSound('error');
                    state.levelMistakes++;
                    document.getElementById('scenario-mistakes-text').innerHTML = `<i class="fas fa-times-circle" style="color: #ff7675;"></i> Mistakes: ${state.levelMistakes}`;
                    
                    // Deduct 3 seconds as a strict penalty on timed levels
                    if (scenario.timeLimit && timeLeft > 0) {
                        timeLeft = Math.max(1, timeLeft - 3);
                        document.getElementById('hud-timer-val').textContent = `${timeLeft}s`;
                        
                        // Brief red flash on timer
                        const timerValEl = document.getElementById('hud-timer-val');
                        timerValEl.style.color = '#ff7675';
                        setTimeout(() => {
                            timerValEl.style.color = timeLeft <= 5 ? '#ff7675' : '';
                        }, 500);
                    }

                    let binName = item.type === 'recycle' ? 'Recycle' : (item.type === 'landfill' ? 'Landfill' : (item.type === 'compost' ? 'Compost' : 'E-Waste'));
                    document.getElementById('scenario-dialog').textContent = `Oops! That ${item.label} belongs in the ${binName} bin! Try dragging it there.`;
                    if (state.ttsAutoplay) {
                        document.getElementById('btn-speak-dialog').click();
                    }
                }
                return false;
            }
        });
    });

    // 3. Setup Wind Physics loop if there are drifting items
    if (scenario.items.some(item => item.windDrift)) {
        windIntervalId = setInterval(() => {
            const driftItems = document.querySelectorAll('.trash-item.wind-drift');
            driftItems.forEach(itemEl => {
                if (itemEl.classList.contains('dragging')) return;
                
                let left = parseFloat(itemEl.style.left);
                let top = parseFloat(itemEl.style.top);
                
                let vx = parseFloat(itemEl.dataset.vx);
                let vy = parseFloat(itemEl.dataset.vy);
                
                left += vx;
                top += vy;
                
                // Bounce off boundaries
                if (left < 5 || left > 85) {
                    vx = -vx;
                    itemEl.dataset.vx = vx.toString();
                }
                if (top < 15 || top > 65) {
                    vy = -vy;
                    itemEl.dataset.vy = vy.toString();
                }
                
                itemEl.style.left = `${left}%`;
                itemEl.style.top = `${top}%`;
            });
        }, 30);
    }

    // 4. Timer Dash Clock
    const timerContainer = document.getElementById('hud-timer-container');
    if (scenario.timeLimit) {
        timerContainer.style.display = 'flex';
        document.getElementById('hud-timer-val').textContent = `${timeLeft}s`;
        
        state.activeTimer = setInterval(() => {
            timeLeft--;
            document.getElementById('hud-timer-val').textContent = `${timeLeft}s`;
            
            if (timeLeft <= 5) {
                playSound('click');
                document.getElementById('hud-timer-val').style.color = '#ff7675';
            } else {
                document.getElementById('hud-timer-val').style.color = '';
            }
            
            if (timeLeft <= 0) {
                clearInterval(state.activeTimer);
                state.activeTimer = null;
                if (windIntervalId) {
                    clearInterval(windIntervalId);
                    windIntervalId = null;
                }
                playSound('error');
                triggerTimesUpModal();
            }
        }, 1000);
    } else {
        timerContainer.style.display = 'none';
    }

    // Initial Instructions
    updateInstructions(scenario.context);

    // TTS Autoplay Trigger
    if (state.ttsAutoplay) {
        setTimeout(() => {
            const speakBtn = document.getElementById('btn-speak-dialog');
            if (speakBtn && !speakBtn.classList.contains('speaking')) {
                speakBtn.click();
            }
        }, 500);
    }
}

function triggerTimesUpModal() {
    const modal = document.getElementById('feedback-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalExplanation = document.getElementById('modal-explanation');
    const modalPoints = document.getElementById('modal-points-wrap');
    const modalIconBg = document.getElementById('modal-icon-bg');
    const modalIcon = document.getElementById('modal-icon');

    modalIconBg.className = 'modal-icon-bg failure';
    modalIcon.className = 'fas fa-hourglass-end';
    modalTitle.textContent = "Time's Up!";
    modalExplanation.textContent = "Oh no, the time ran out! Don't worry, you can always try again to help clean up the town!";
    modalPoints.style.display = "none";

    modal.classList.add('active');

    const nextBtn = document.getElementById('btn-modal-next');
    const newNextBtn = nextBtn.cloneNode(true);
    nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);
    
    newNextBtn.innerHTML = `<span>Try Again</span> <i class="fas fa-redo"></i>`;
    
    newNextBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        playSound('click');
        loadScenario();
    });
}

function updateInstructions(text) {
    const instBar = document.getElementById('sandbox-instructions');
    if (instBar) {
        instBar.innerHTML = `<i class="fas fa-hand-pointer animated-star"></i> ${text}`;
    }
}

function triggerSuccess(explanation) {
    playSound('success');
    startConfetti();

    const modal = document.getElementById('feedback-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalExplanation = document.getElementById('modal-explanation');
    const modalPoints = document.getElementById('modal-points-wrap');
    const modalIconBg = document.getElementById('modal-icon-bg');
    const modalIcon = document.getElementById('modal-icon');

    modalIconBg.className = 'modal-icon-bg success';
    modalIcon.className = 'fas fa-check';
    modalTitle.textContent = "Great Job!";
    modalExplanation.textContent = explanation;
    
    // Add Score
    state.score += 10;
    modalPoints.textContent = "+10 Civic Points";
    modalPoints.style.display = "block";

    modal.classList.add('active');

    // Setup next button trigger
    const nextBtn = document.getElementById('btn-modal-next');
    const newNextBtn = nextBtn.cloneNode(true);
    nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);
    
    newNextBtn.innerHTML = `<span>Continue</span> <i class="fas fa-arrow-right"></i>`;
    
    newNextBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        playSound('click');

        // Move to next step
        state.currentScenarioIdx++;
        const locScenarios = scenarios[state.currentLocation];
        
        if (state.currentScenarioIdx < locScenarios.length) {
            loadScenario();
        } else {
            completeActiveLocation();
        }
    });
}

function completeActiveLocation() {
    const loc = state.currentLocation;
    const isFirstTime = !state.completedLocations[loc];

    // 1. Calculate Stars
    const earnedStars = state.levelMistakes === 0 ? 3 : (state.levelMistakes === 1 ? 2 : 1);
    const previousStars = state.levelStars[loc] || 0;

    if (earnedStars > previousStars) {
        state.levelStars[loc] = earnedStars;
    }

    // Star XP mapping helper
    function getXpForStars(s) {
        if (s === 3) return 50;
        if (s === 2) return 35;
        return 20; // 1 star
    }

    // 2. Award XP
    let awardedXp = 0;
    if (isFirstTime) {
        awardedXp = getXpForStars(earnedStars);
        state.xp += awardedXp;
        
        // Track unlocks for map unlock shake animations
        if (loc === 'level1') state.justUnlocked = 'level2';
        else if (loc === 'level2') state.justUnlocked = 'level3';
        else if (loc === 'level3') state.justUnlocked = 'level4';
        else if (loc === 'level4') state.justUnlocked = 'level5';
    } else {
        // Replaying
        if (earnedStars > previousStars) {
            awardedXp = getXpForStars(earnedStars) - getXpForStars(previousStars);
            state.xp += awardedXp;
        } else {
            // Flat replay bonus
            awardedXp = 5;
            state.xp += awardedXp;
        }
    }

    // 3. Check Level Up
    const previousTitleLevel = state.titleLevel;
    let newTitleLevel = 1;
    if (state.xp >= 300) newTitleLevel = 4;
    else if (state.xp >= 200) newTitleLevel = 3;
    else if (state.xp >= 100) newTitleLevel = 2;
    
    let leveledUp = false;
    if (newTitleLevel > previousTitleLevel) {
        state.titleLevel = newTitleLevel;
        leveledUp = true;
    }

    // Mark completed
    state.completedLocations[loc] = true;
    saveGame(); // Auto-save progress!

    // 4. Render Level Complete Modal
    const modal = document.getElementById('level-complete-modal');
    const title = document.getElementById('lvl-comp-title');
    const subtitle = document.getElementById('lvl-comp-subtitle');
    const feedback = document.getElementById('lvl-comp-feedback');
    const points = document.getElementById('lvl-comp-points');
    const starsContainer = document.getElementById('lvl-comp-stars');

    // Title & Sound chimes
    if (leveledUp) {
        title.textContent = "🎉 LEVEL UP!";
        feedback.textContent = `Amazing! You are now a ${getTitleName(state.titleLevel)}!`;
        playSound('victory');
    } else {
        title.textContent = "Level Completed!";
        if (earnedStars === 3) {
            feedback.textContent = "Flawless work! A perfect role model for Manner Town!";
        } else if (earnedStars === 2) {
            feedback.textContent = "Great work! Almost perfect! Try again to get 3 stars.";
        } else {
            feedback.textContent = "You did it! Keep practicing to get a higher star rating.";
        }
        playSound('victory');
    }

    subtitle.textContent = `You earned the badge: ${locations[loc].badgeName}!`;
    points.textContent = `+${awardedXp} XP Awarded!`;

    // Render stars with staggered animation
    starsContainer.innerHTML = '';
    for (let i = 1; i <= 3; i++) {
        if (i <= earnedStars) {
            starsContainer.innerHTML += `<i class="fas fa-star gold star-delay-${i}"></i>`;
        } else {
            starsContainer.innerHTML += `<i class="far fa-star star-delay-${i}"></i>`;
        }
    }

    // Show modal
    modal.classList.add('active');
    startConfetti();

    // Next button click listener
    const nextBtn = document.getElementById('btn-lvl-comp-next');
    const newNextBtn = nextBtn.cloneNode(true);
    nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);

    newNextBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        navigateTo('screen-map');
    });
}

document.getElementById('btn-back-to-map').addEventListener('click', () => {
    navigateTo('screen-map');
});


// --- 11. BONUS DRAG & DROP GAME (RECYCLING SORTER) ---
const trashItems = [
    { name: "Plastic Bottle", type: "recycle", icon: "fa-prescription-bottle" },
    { name: "Soda Can", type: "recycle", icon: "fa-prescription-bottle-alt" },
    { name: "Banana Peel", type: "organic", icon: "fa-apple-whole" },
    { name: "Apple Core", type: "organic", icon: "fa-carrot" },
    { name: "Dirty Diaper", type: "landfill", icon: "fa-baby-carriage" },
    { name: "Foil Wrapper", type: "landfill", icon: "fa-cookie" }
];

let itemsRemaining = [];
let dragScore = 0;

function startRecyclingMiniGame() {
    navigateTo('screen-minigame');
    dragScore = 0;
    document.getElementById('minigame-score').textContent = dragScore;
    itemsRemaining = [...trashItems].sort(() => Math.random() - 0.5);
    
    spawnTrashItems();
    initDragAndDrop();
}

function spawnTrashItems() {
    const area = document.getElementById('drag-items-area');
    area.innerHTML = '';
    
    itemsRemaining.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'drag-item card-3d';
        div.setAttribute('draggable', 'true');
        div.setAttribute('data-type', item.type);
        div.setAttribute('data-id', index);
        div.innerHTML = `
            <i class="fas ${item.icon}"></i>
            <span>${item.name}</span>
        `;
        
        area.appendChild(div);
    });
}

function initDragAndDrop() {
    const dragItems = document.querySelectorAll('.drag-item');
    
    dragItems.forEach(item => {
        makeElementDraggable(item, (cx, cy) => {
            // Temporarily hide the card to find what is underneath it
            item.style.display = 'none';
            const dropTarget = document.elementFromPoint(cx, cy);
            item.style.display = ''; // restore
            
            const bin = dropTarget ? dropTarget.closest('.bin') : null;
            if (bin) {
                const itemType = item.getAttribute('data-type');
                const targetBin = bin.getAttribute('data-bin');
                
                if (itemType === targetBin) {
                    playSound('success');
                    item.remove();
                    dragScore++;
                    state.score += 5;
                    document.getElementById('minigame-score').textContent = dragScore;
                    
                    if (dragScore === trashItems.length) {
                        setTimeout(() => {
                            completeActiveLocation();
                        }, 800);
                    }
                    return true;
                } else {
                    playSound('error');
                    state.levelMistakes++;
                }
            }
            return false;
        });
    });
}

document.getElementById('btn-minigame-quit').addEventListener('click', () => {
    navigateTo('screen-map');
});


// --- 12. TROPHY ROOM SYSTEM ---
function renderTrophyRoom() {
    // 1. Render Badges
    Object.keys(locations).forEach(loc => {
        const isDone = state.completedLocations[loc];
        const badgeEl = document.getElementById(locations[loc].badge);
        
        if (badgeEl) {
            if (isDone) {
                badgeEl.classList.remove('locked');
                badgeEl.querySelector('.badge-status-txt').textContent = "Earned!";
                badgeEl.querySelector('.badge-status-txt').style.backgroundColor = "#d4edda";
                badgeEl.querySelector('.badge-status-txt').style.color = "#155724";
            } else {
                badgeEl.classList.add('locked');
                badgeEl.querySelector('.badge-status-txt').textContent = "Locked";
                badgeEl.querySelector('.badge-status-txt').style.backgroundColor = "#e2e8f0";
                badgeEl.querySelector('.badge-status-txt').style.color = "#64748b";
            }
        }
    });

    // 2. Render Skill Dashboard percentages
    const kindnessPercent = (state.completedLocations.level2 ? 50 : 0) + (state.completedLocations.level3 ? 50 : 0);
    const ecoPercent = (state.completedLocations.level1 ? 50 : 0) + (state.completedLocations.level5 ? 50 : 0);
    const communityPercent = state.completedLocations.level4 ? 100 : 0;

    document.getElementById('meter-kindness').style.width = `${kindnessPercent}%`;
    document.getElementById('txt-meter-kindness').textContent = `${kindnessPercent}%`;

    document.getElementById('meter-eco').style.width = `${ecoPercent}%`;
    document.getElementById('txt-meter-eco').textContent = `${ecoPercent}%`;

    document.getElementById('meter-community').style.width = `${communityPercent}%`;
    document.getElementById('txt-meter-community').textContent = `${communityPercent}%`;

    // 3. Render print button
    const allDone = Object.values(state.completedLocations).every(status => status === true);
    const btnPrint = document.getElementById('btn-print-certificate');
    
    if (allDone) {
        btnPrint.classList.remove('disabled');
    } else {
        btnPrint.classList.add('disabled');
    }
}

document.getElementById('btn-trophy-back').addEventListener('click', () => {
    navigateTo('screen-map');
});

document.getElementById('btn-print-certificate').addEventListener('click', () => {
    const allDone = Object.values(state.completedLocations).every(status => status === true);
    if (!allDone) return;
    
    playSound('victory');
    window.print();
});


// --- 13. SOUND CONTROL TOGGLE ---
const soundBtn = document.getElementById('btn-sound-toggle');
soundBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    const icon = soundBtn.querySelector('i');
    
    if (state.soundEnabled) {
        icon.className = 'fas fa-volume-up';
        soundBtn.title = "Mute Sound";
        playSound('click');
    } else {
        icon.className = 'fas fa-volume-mute';
        soundBtn.title = "Unmute Sound";
    }
});

// --- 14. TEXT-TO-SPEECH READ ALOUD SYSTEM ---
const speakBtn = document.getElementById('btn-speak-dialog');
speakBtn.addEventListener('click', () => {
    if (!window.speechSynthesis) return;

    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        speakBtn.classList.remove('speaking');
        playSound('click');
        return;
    }

    const dialogText = document.getElementById('scenario-dialog').textContent;
    if (!dialogText) return;

    const utterance = new SpeechSynthesisUtterance(dialogText);
    utterance.pitch = 1.25; // higher kid-friendly pitch
    utterance.rate = 0.85;  // slower for clarity

    utterance.onstart = () => {
        speakBtn.classList.add('speaking');
    };

    utterance.onend = () => {
        speakBtn.classList.remove('speaking');
    };

    utterance.onerror = () => {
        speakBtn.classList.remove('speaking');
    };

    window.speechSynthesis.speak(utterance);
});

// --- 15. SETTINGS & ACCESSIBILITY PANEL SYSTEM ---
const settingsModal = document.getElementById('settings-modal');
const chkMusic = document.getElementById('chk-setting-music');
const chkSfx = document.getElementById('chk-setting-sfx');
const chkAutoplay = document.getElementById('chk-setting-autoplay');
const chkDyslexia = document.getElementById('chk-setting-dyslexia');

function syncSettingsUI() {
    chkMusic.checked = state.musicEnabled;
    chkSfx.checked = state.soundEnabled;
    chkAutoplay.checked = state.ttsAutoplay;
    chkDyslexia.checked = state.dyslexiaFont;
}

function openSettings() {
    playSound('click');
    syncSettingsUI();
    settingsModal.classList.add('active');
}

document.getElementById('btn-helper-settings').addEventListener('click', openSettings);
document.getElementById('btn-welcome-settings').addEventListener('click', openSettings);
document.getElementById('btn-map-settings').addEventListener('click', openSettings);

document.getElementById('btn-settings-close').addEventListener('click', () => {
    playSound('click');
    settingsModal.classList.remove('active');
});

// Settings toggles listeners
chkMusic.addEventListener('change', (e) => {
    state.musicEnabled = e.target.checked;
    if (state.musicEnabled) {
        startBgm();
    } else {
        stopBgm();
    }
    saveGame();
});

chkSfx.addEventListener('change', (e) => {
    state.soundEnabled = e.target.checked;
    saveGame();
    if (state.soundEnabled) {
        playSound('click');
    }
});

chkAutoplay.addEventListener('change', (e) => {
    state.ttsAutoplay = e.target.checked;
    saveGame();
    playSound('click');
});

chkDyslexia.addEventListener('change', (e) => {
    state.dyslexiaFont = e.target.checked;
    document.body.classList.toggle('dyslexia-mode', state.dyslexiaFont);
    saveGame();
    playSound('click');
});

// Reset game progress listener
document.getElementById('btn-settings-reset').addEventListener('click', () => {
    if (confirm("Are you sure you want to clear all your badges, XP, stars, and restart the game?")) {
        localStorage.removeItem('civic_hero_save_v1');
        window.location.reload();
    }
});

// --- 16. RESUME GAME SYSTEM ---
function resumeSavedGame() {
    const success = loadGame();
    if (success) {
        // Hydrate HUD values
        document.getElementById('hud-name').textContent = state.playerName;
        document.getElementById('hud-avatar').src = avatars[state.avatar].image;
        document.getElementById('cert-name').textContent = state.playerName;
        document.getElementById('cert-avatar').src = avatars[state.avatar].image;
        
        const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('cert-date').textContent = new Date().toLocaleDateString('en-US', dateOptions);

        navigateTo('screen-map');
        playSound('victory');
    }
}

const btnResumeGameFirst = document.getElementById('btn-resume-game-first');
if (btnResumeGameFirst) {
    btnResumeGameFirst.addEventListener('click', resumeSavedGame);
}

// --- 17. STARTUP SAVE DETECT INITIALIZATION ---
window.addEventListener('DOMContentLoaded', () => {
    const hasSave = loadGame();
    if (hasSave) {
        if (btnResumeGameFirst) {
            btnResumeGameFirst.style.display = 'block';
        }
    }
});
