/* ==========================================================================
   CIVIC HERO: MANNER TOWN ADVENTURES - GAME ENGINE (INTERACTIVE PLAY EDITION)
   ========================================================================== */

// --- 1. GAME STATE ---
const state = {
    playerName: "Super Kid",
    avatar: "sparky",
    score: 0,
    completedLocations: {
        park: false,
        bus: false,
        mart: false,
        street: false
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
        park: 0,
        bus: 0,
        mart: 0,
        street: 0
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

// Location details
const locations = {
    park: { name: "Sunny Park", badge: "badge-park", badgeName: "Eco Warrior" },
    bus: { name: "School Bus", badge: "badge-bus", badgeName: "Kindness Keeper" },
    mart: { name: "Manner Mart", badge: "badge-mart", badgeName: "Respect Ranger" },
    street: { name: "Neighbor Street", badge: "badge-street", badgeName: "Community Hero" }
};

// Level Unlocking Progression Helper
function isLocationUnlocked(loc) {
    if (loc === 'park') return true;
    if (loc === 'bus') return state.completedLocations.park;
    if (loc === 'mart') return state.completedLocations.bus;
    if (loc === 'street') return state.completedLocations.mart;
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
    park: [
        {
            title: "Litter Clean Up!",
            context: "Help clean the park: Drag all 3 trash items into the blue recycle bin!",
            dialog: "Oh no, there is litter on the grass! It can harm birds and makes our beautiful park look messy. Can you drag all 3 items (bottle, glass jar, and paper) into the blue recycle bin?",
            setup: function(container) {
                container.innerHTML = `
                    <div class="sb-bin" id="sb-bin-recycle">
                        <i class="fas fa-trash-restore"></i>
                    </div>
                    <div class="sb-bottle trash-item" id="sb-trash-bottle" style="left: 45px; bottom: 35px; color: #0984e3;">
                        <i class="fas fa-prescription-bottle-alt"></i>
                    </div>
                    <div class="sb-bottle trash-item" id="sb-trash-jar" style="left: 115px; bottom: 85px; color: #e17055;">
                        <i class="fas fa-wine-glass-alt"></i>
                    </div>
                    <div class="sb-bottle trash-item" id="sb-trash-paper" style="left: 55px; bottom: 145px; color: #636e72;">
                        <i class="fas fa-sticky-note"></i>
                    </div>
                `;
                
                let cleanedCount = 0;
                const totalItems = 3;
                
                function updateProgress() {
                    const inst = document.getElementById('sandbox-instructions');
                    if (inst) {
                        inst.innerHTML = `<i class="fas fa-hand-pointer"></i> Help clean the park: Drag all 3 trash items to the recycle bin! (${cleanedCount}/${totalItems} Recycled)`;
                    }
                }
                
                updateProgress();
                
                const items = ['sb-trash-bottle', 'sb-trash-jar', 'sb-trash-paper'];
                items.forEach(id => {
                    const el = document.getElementById(id);
                    makeElementDraggable(el, (cx, cy) => {
                        if (isOverElement(cx, cy, 'sb-bin-recycle')) {
                            el.style.display = 'none';
                            cleanedCount++;
                            playSound('success');
                            updateProgress();
                            
                            if (cleanedCount === totalItems) {
                                triggerSuccess("Fantastic cleanup! Recycling plastic, glass, and paper protects wildlife and keeps our green spaces clean and beautiful!");
                            }
                            return true;
                        }
                        return false;
                    });
                });
            }
        },
        {
            title: "Sharing the Swing",
            context: "Wait in line: Drag your avatar card to the dotted target area behind the waiting child.",
            dialog: "I really want to swing, but there is already a line! What is the kindest way to share? Let's wait our turn politely.",
            setup: function(container) {
                container.innerHTML = `
                    <div class="sb-swing-frame">
                        <div class="sb-swing-rope">
                            <div class="sb-swing-seat"><i class="fas fa-child"></i></div>
                        </div>
                    </div>
                    <div class="sb-queue-child">
                        <i class="fas fa-smile"></i>
                    </div>
                    <div class="sb-queue-target" id="sb-queue-target">
                        Wait Here!
                    </div>
                    <div class="sb-player-avatar-card" id="sb-player-card">
                        <img src="${avatars[state.avatar].image}" alt="Player">
                        <span>${state.playerName}</span>
                    </div>
                `;
                
                const playerCard = document.getElementById('sb-player-card');
                makeElementDraggable(playerCard, (cx, cy) => {
                    if (isOverElement(cx, cy, 'sb-queue-target')) {
                        // success!
                        playerCard.style.transform = 'scale(1.0)';
                        triggerSuccess("Splendid! Waiting your turn makes everyone feel welcome. Taking turns is the mark of a super citizen!");
                        return true;
                    }
                    return false;
                });
            }
        }
    ],
    bus: [
        {
            title: "Offering a Seat",
            context: "Free the seat and help Grandpa: 1. Click your character to stand up. 2. Drag Grandpa to the empty seat.",
            dialog: "The bus is crowded and Grandpa is wobbly standing up with heavy bags. Let's stand up first to offer him our seat!",
            setup: function(container) {
                container.innerHTML = `
                    <div class="sb-wobbly-elder" id="sb-elder">
                        <i class="fas fa-blind"></i>
                        <span>Grandpa</span>
                    </div>
                    <div class="sb-bus-seats-container">
                        <div class="sb-bus-seat-unit" id="sb-seat-1">
                            <span class="sb-seat-label">Seat 1</span>
                        </div>
                        <div class="sb-bus-seat-unit player-occupied" id="sb-seat-2">
                            <div class="sb-sitting-avatar" id="sb-player-sitting" style="background-image: url('${avatars[state.avatar].image}'); background-size: cover;"></div>
                            <span class="sb-seat-label">Seat 2</span>
                        </div>
                    </div>
                `;
                
                const sittingPlayer = document.getElementById('sb-player-sitting');
                const elder = document.getElementById('sb-elder');
                const seat2 = document.getElementById('sb-seat-2');
                let playerStoodUp = false;

                sittingPlayer.addEventListener('click', () => {
                    if (playerStoodUp) return;
                    playSound('success');
                    
                    // Stand up player
                    sittingPlayer.style.display = 'none';
                    seat2.classList.remove('player-occupied');
                    
                    // Add stood up player to the side
                    const stoodUpPlayer = document.createElement('div');
                    stoodUpPlayer.className = 'sb-player-avatar-card';
                    stoodUpPlayer.style.position = 'absolute';
                    stoodUpPlayer.style.bottom = '15px';
                    stoodUpPlayer.style.right = '20px';
                    stoodUpPlayer.innerHTML = `
                        <img src="${avatars[state.avatar].image}">
                        <span>Standing</span>
                    `;
                    container.appendChild(stoodUpPlayer);
                    
                    playerStoodUp = true;
                    elder.classList.add('draggable-now');
                    updateInstructions("Now drag Grandpa into the empty seat!");
                });

                // Init elder drag immediately, but guard it!
                makeElementDraggable(elder, (cx, cy) => {
                    if (isOverElement(cx, cy, 'sb-seat-2')) {
                        // seat elder
                        elder.style.display = 'none';
                        seat2.innerHTML = `<div class="sb-wobbly-elder" style="position:static; width:70px; height:70px; border-color:#00b894; animation:none;"><i class="fas fa-blind" style="font-size:1.6rem; color:#00b894;"></i></div><span class="sb-seat-label">Seat 2</span>`;
                        triggerSuccess("Wonderful! Offering your seat to elders shows immense respect and empathy. You made Grandpa very happy!");
                        return true;
                    }
                    return false;
                }, () => {
                    if (!playerStoodUp) {
                        updateInstructions("Free the seat first! Tap your sitting hero!");
                        return false;
                    }
                    return true;
                });
            }
        },
        {
            title: "Voice decibel Control",
            context: "Adjust volume slider left into the green 'Polite/Quiet' zone.",
            dialog: "Inside the bus, speaking loudly can annoy other passengers who want a peaceful ride. Let's adjust our voice volume!",
            setup: function(container) {
                container.innerHTML = `
                    <div class="sb-whisper-meter-wrap">
                        <div class="sb-decibel-gauge">
                            <div class="sb-gauge-needle" id="sb-needle"></div>
                        </div>
                        <div class="sb-passenger-reactions">
                            <div class="sb-reaction-face" id="face-1">😠</div>
                            <div class="sb-reaction-face" id="face-2">😠</div>
                        </div>
                        <div class="sb-slider-control-wrap">
                            <label><i class="fas fa-volume-high"></i></label>
                            <input type="range" min="5" max="95" value="85" class="sb-slider-range" id="sb-voice-slider">
                            <label><i class="fas fa-volume-low"></i></label>
                        </div>
                    </div>
                `;
                
                const slider = document.getElementById('sb-voice-slider');
                const needle = document.getElementById('sb-needle');
                const face1 = document.getElementById('face-1');
                const face2 = document.getElementById('face-2');
                let completed = false;

                function updateVolume() {
                    if (completed) return;
                    const val = parseInt(slider.value);
                    
                    // Position needle (5% to 95%)
                    needle.style.left = `${val}%`;

                    // Update faces based on volume
                    if (val > 45) {
                        face1.textContent = '😠';
                        face2.textContent = '😠';
                        face1.classList.add('annoyed');
                        face2.classList.add('annoyed');
                    } else if (val > 25) {
                        face1.textContent = '😐';
                        face2.textContent = '😐';
                        face1.classList.remove('annoyed');
                        face2.classList.remove('annoyed');
                    } else {
                        face1.textContent = '😊';
                        face2.textContent = '😊';
                        face1.classList.remove('annoyed');
                        face2.classList.remove('annoyed');
                        
                        // Won!
                        completed = true;
                        setTimeout(() => {
                            triggerSuccess("Exactly! Using a quiet 'indoor voice' in public transit respects the personal space and peace of other passengers. Good job!");
                        }, 1200);
                    }
                }

                slider.addEventListener('input', () => {
                    playSound('click');
                    updateVolume();
                });
                
                // Init positioning
                updateVolume();
            }
        }
    ],
    mart: [
        {
            title: "Return the Item",
            context: "Drag the misplaced Juice Box and Milk Carton from the Toy shelf back to the Cold Fridge!",
            dialog: "Oh! Someone left this cold juice bottle and milk carton on the warm toy shelf. They will spoil here. Let's return them to the fridge!",
            setup: function(container) {
                container.innerHTML = `
                    <div class="sb-mart-shelves-wrap">
                        <div class="sb-shop-shelf" id="sb-toy-shelf">
                            <span class="sb-shelf-label">Toys</span>
                            <div class="sb-shelf-items">🧸</div>
                            <div class="sb-juice-box" id="sb-juice-box-item" style="bottom: 10px; right: 15px;">🍊</div>
                            <div class="sb-juice-box" id="sb-milk-carton-item" style="bottom: 10px; right: 55px; background: #ffeaa7;">🥛</div>
                        </div>
                        <div class="sb-juice-fridge" id="sb-drink-fridge">
                            <div class="sb-fridge-glow"></div>
                            <span class="sb-fridge-label">Cold Fridge</span>
                            <i class="fas fa-snowflake" style="font-size:2rem;color:#74b9ff"></i>
                        </div>
                    </div>
                `;
                
                let itemsReturned = 0;
                const totalItems = 2;
                
                function updateProgress() {
                    const inst = document.getElementById('sandbox-instructions');
                    if (inst) {
                        inst.innerHTML = `<i class="fas fa-hand-pointer"></i> Drag misplaced items back to the fridge! (${itemsReturned}/${totalItems} Returned)`;
                    }
                }
                updateProgress();
                
                const ids = ['sb-juice-box-item', 'sb-milk-carton-item'];
                ids.forEach(id => {
                    const el = document.getElementById(id);
                    makeElementDraggable(el, (cx, cy) => {
                        if (isOverElement(cx, cy, 'sb-drink-fridge')) {
                            el.style.display = 'none';
                            itemsReturned++;
                            playSound('success');
                            updateProgress();
                            
                            if (itemsReturned === totalItems) {
                                triggerSuccess("Splendid! Returning cold items to their proper homes is responsible and prevents food waste!");
                            }
                            return true;
                        }
                        return false;
                    });
                });
            }
        },
        {
            title: "Greeting the Cashier",
            context: "Click the polite green bubble to greet the hard-working cashier!",
            dialog: "Groceries are scanned! The cashier looks a bit tired after a long day. How should we reply to them?",
            setup: function(container) {
                container.innerHTML = `
                    <div class="sb-greetings-wrap">
                        <div class="sb-cashier-stand">
                            <div class="sb-cashier-face">🧑‍💼</div>
                            <div class="sb-cashier-bubble">
                                That will be $5, please! Have a great day!
                            </div>
                        </div>
                        <div class="sb-floating-word-bubbles">
                            <button class="sb-word-bubble" id="b-rude">Hurry up!</button>
                            <button class="sb-word-bubble correct-bubble" id="b-polite">Thank you, you too!</button>
                            <button class="sb-word-bubble" id="b-silent">...</button>
                        </div>
                    </div>
                `;
                
                const btnPolite = document.getElementById('b-polite');
                const btnRude = document.getElementById('b-rude');
                const btnSilent = document.getElementById('b-silent');

                btnPolite.addEventListener('click', () => {
                    btnPolite.style.transform = 'scale(1.1)';
                    triggerSuccess("Wonderful! Greeting cashiers and helpers politely with 'Thank you' shows respect and makes their hard day much brighter!");
                });

                btnRude.addEventListener('click', () => {
                    playSound('error');
                    btnRude.style.animation = 'wobbly-legs 0.5s ease';
                    setTimeout(() => btnRude.style.animation = '', 500);
                    state.levelMistakes++;
                });

                btnSilent.addEventListener('click', () => {
                    playSound('error');
                    btnSilent.style.animation = 'wobbly-legs 0.5s ease';
                    setTimeout(() => btnSilent.style.animation = '', 500);
                    state.levelMistakes++;
                });
            }
        }
    ],
    street: [
        {
            title: "Holding the Door",
            context: "Drag the door slider to 100% and HOLD IT until Mrs. Gable walks inside!",
            dialog: "Our neighbor Mrs. Gable has her hands full with heavy bags! Let's pull the door handle open and hold it for her!",
            setup: function(container) {
                container.innerHTML = `
                    <div class="sb-street-door-wrap">
                        <div class="sb-walking-lady" id="sb-neighbor">
                            <i class="fas fa-blind"></i>
                            <span>Mrs. Gable</span>
                        </div>
                        <div class="sb-apartment-wall">
                            <div class="sb-door-frame" id="sb-door-frame">
                                <div class="sb-sliding-door">
                                    <div class="sb-door-knob"></div>
                                </div>
                            </div>
                        </div>
                        <div class="sb-door-slider-control">
                            <span>Open Door:</span>
                            <input type="range" min="0" max="100" value="0" class="sb-slider-range" id="sb-door-slider">
                        </div>
                    </div>
                `;
                
                const slider = document.getElementById('sb-door-slider');
                const doorFrame = document.getElementById('sb-door-frame');
                const neighbor = document.getElementById('sb-neighbor');
                let neighborPosition = -100;
                let completed = false;

                function tick() {
                    if (completed) return;
                    const val = parseInt(slider.value);

                    if (val >= 90) {
                        // Door is open!
                        doorFrame.classList.add('open');
                        neighborPosition += 3.5;
                        neighbor.style.left = `${neighborPosition}px`;
                        
                        if (neighborPosition > 140) {
                            // Completed!
                            completed = true;
                            clearInterval(state.activeTimer);
                            state.activeTimer = null;
                            triggerSuccess("Superb! Holding doors for others, especially neighbors with heavy loads, is a cornerstone of community kindness.");
                        }
                    } else {
                        // Door is closed!
                        doorFrame.classList.remove('open');
                        // wobble neighbor if hit closed door
                        if (neighborPosition > 20 && neighborPosition < 80) {
                            neighborPosition -= 1; // back up a bit
                            neighbor.style.left = `${neighborPosition}px`;
                            playSound('error');
                        }
                    }
                }

                // Run simulation interval
                state.activeTimer = setInterval(tick, 50);

                // Let go resets slider
                slider.addEventListener('pointerup', () => {
                    if (completed) return;
                    slider.value = 0;
                    doorFrame.classList.remove('open');
                    
                    // If neighbor was crossing and we closed the door on them, it's a mistake!
                    if (neighborPosition > -80) {
                        state.levelMistakes++;
                    }
                });
                
                slider.addEventListener('input', () => {
                    playSound('click');
                });
            }
        },
        {
            title: "Late Night Volume Tune",
            context: "Turn the Boombox volume slider down to quiet (below 20) so neighbors can sleep!",
            dialog: "It is 9:00 PM. Blasting loud music late at night makes the neighbor houses wobble! Let's slide the music volume down.",
            setup: function(container) {
                container.innerHTML = `
                    <div class="sb-music-scene-wrap">
                        <div class="sb-boombox-toy">
                            <div class="sb-speakers-grill">
                                <div class="sb-speaker-cone playing" id="spk-1"></div>
                                <div class="sb-speaker-cone playing" id="spk-2"></div>
                            </div>
                            <div class="sb-knob-container">
                                <input type="range" min="0" max="100" value="80" class="sb-slider-range" id="sb-music-slider">
                                <span class="sb-knob-label">VOLUME</span>
                            </div>
                        </div>
                        <div class="sb-house-node" id="sb-house">
                            <div class="sb-house-window glowing" id="wnd-1"><i class="fas fa-moon"></i></div>
                        </div>
                    </div>
                `;
                
                const slider = document.getElementById('sb-music-slider');
                const spk1 = document.getElementById('spk-1');
                const spk2 = document.getElementById('spk-2');
                const houseWnd = document.getElementById('wnd-1');
                let completed = false;

                function updateMusic() {
                    if (completed) return;
                    const val = parseInt(slider.value);

                    if (val > 25) {
                        // Loud!
                        spk1.classList.add('playing');
                        spk2.classList.add('playing');
                        houseWnd.classList.add('glowing');
                    } else {
                        // Quiet!
                        spk1.classList.remove('playing');
                        spk2.classList.remove('playing');
                        houseWnd.classList.remove('glowing');
                        
                        completed = true;
                        setTimeout(() => {
                            triggerSuccess("Spot on! Keeping the volume low and indoors at night respects your neighbors' rights to rest and sleep peacefully.");
                        }, 1200);
                    }
                }

                slider.addEventListener('input', () => {
                    playSound('click');
                    updateMusic();
                });
                
                updateMusic();
            }
        }
    ]
};

// --- 3. UNIFIED DRAGGABLE SYSTEM ---
function makeElementDraggable(el, onDropCheck, canDragPredicate) {
    let active = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;

    // Prevent browser native drag behaviors
    el.addEventListener('dragstart', (e) => e.preventDefault());

    // Main interaction start
    el.addEventListener('pointerdown', dragStart);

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
        playSound('click');

        // Capture pointer moves globally to avoid scroll hijacking
        document.addEventListener('pointermove', drag, { passive: false });
        document.addEventListener('pointerup', dragEnd);
    }

    function dragEnd(e) {
        if (!active) return;
        active = false;
        el.classList.remove('dragging');
        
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
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
        xOffset = currentX;
        yOffset = currentY;
        el.style.transform = `translate(${currentX}px, ${currentY}px) scale(1.08) rotate(3deg)`;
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
        state.score = saveData.score || 0;
        state.completedLocations = saveData.completedLocations || { park: false, bus: false, mart: false, street: false };
        state.xp = saveData.xp || 0;
        state.titleLevel = saveData.titleLevel || 1;
        state.levelStars = saveData.levelStars || { park: 0, bus: 0, mart: 0, street: 0 };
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


// --- 8. WELCOME SCREEN ACTIONS ---
const inputPlayerName = document.getElementById('player-name');
const btnStartGame = document.getElementById('btn-start-game');
const avatarOptions = document.querySelectorAll('.avatar-option');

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

function loadScenario() {
    const locScenarios = scenarios[state.currentLocation];
    const scenario = locScenarios[state.currentScenarioIdx];

    // Clear any active timers
    if (state.activeTimer) {
        clearInterval(state.activeTimer);
        state.activeTimer = null;
    }

    // Set Background Scene
    const bgUrl = `assets/images/bg_${state.currentLocation}.png`;
    document.getElementById('scenario-bg').style.backgroundImage = `url('${bgUrl}')`;

    // Set HUD Progress
    document.getElementById('scenario-index').textContent = `Task ${state.currentScenarioIdx + 1} of ${locScenarios.length}`;
    const fillPercent = ((state.currentScenarioIdx) / locScenarios.length) * 100;
    document.getElementById('scenario-progress-fill').style.width = `${fillPercent}%`;

    // Host dialogue details
    document.getElementById('scenario-host-img').src = avatars[state.avatar].image;
    document.getElementById('scenario-title').textContent = scenario.title;
    document.getElementById('scenario-dialog').textContent = scenario.dialog;

    // Load Sandbox Play
    const sandbox = document.getElementById('scenario-sandbox');
    scenario.setup(sandbox);

    // Initial Instructions
    updateInstructions(scenario.context);

    // TTS Autoplay Trigger
    if (state.ttsAutoplay) {
        setTimeout(() => {
            const speakBtn = document.getElementById('btn-speak-dialog');
            if (speakBtn && !speakBtn.classList.contains('speaking')) {
                speakBtn.click();
            }
        }, 500); // Give the transitions 500ms to complete
    }
}

function updateInstructions(text) {
    document.getElementById('sandbox-instructions').innerHTML = `<i class="fas fa-hand-pointer animated-star"></i> ${text}`;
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
    
    newNextBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        playSound('click');

        // Move to next step
        state.currentScenarioIdx++;
        const locScenarios = scenarios[state.currentLocation];
        
        if (state.currentScenarioIdx < locScenarios.length) {
            loadScenario();
        } else {
            // Completed scenarios!
            // If it is the Park, trigger the Sorter Mini-game as a bonus before completing
            if (state.currentLocation === 'park' && !state.completedLocations.park) {
                startRecyclingMiniGame();
            } else {
                completeActiveLocation();
            }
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
        if (loc === 'park') state.justUnlocked = 'bus';
        else if (loc === 'bus') state.justUnlocked = 'mart';
        else if (loc === 'mart') state.justUnlocked = 'street';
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
    });

    // 2. Render Skill Dashboard percentages
    const kindnessPercent = (state.completedLocations.bus ? 50 : 0) + (state.completedLocations.mart ? 50 : 0);
    const ecoPercent = state.completedLocations.park ? 100 : 0;
    const communityPercent = state.completedLocations.street ? 100 : 0;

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
const btnResumeGame = document.getElementById('btn-resume-game');
btnResumeGame.addEventListener('click', () => {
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
});

// --- 17. STARTUP SAVE DETECT INITIALIZATION ---
window.addEventListener('DOMContentLoaded', () => {
    const hasSave = loadGame();
    if (hasSave) {
        btnResumeGame.style.display = 'block';
    }
});
