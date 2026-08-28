import React, { useState, useEffect, useRef } from 'react';
import { playSound } from '../services/sound';

const masterDatabase = [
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

const scenarios = {
    level1: {
        title: "Level 1: Sunny Park",
        context: "Clean Sunny Park: Sort items into Recycle (Blue) or Landfill (Grey)!",
        dialog: "Welcome to Sunny Park! Let's learn the basics: paper/plastic/glass go to Recycle, but trash/diapers/Styrofoam go to Landfill. Watch out for contaminated items like greasy pizza boxes that must go to Landfill!",
        bg: "/assets/images/bg_park.png",
        bins: ["recycle", "landfill"],
        items: [
            { type: "recycle", icon: "fa-prescription-bottle-alt", label: "Clean Bottle", x: 25, y: 25, color: "#0984e3", weight: "medium" },
            { type: "recycle", icon: "fa-box-open", label: "Clean Box", x: 45, y: 35, color: "#0984e3", weight: "medium" },
            { type: "landfill", icon: "fa-cookie", label: "Greasy Pizza Box", x: 65, y: 30, color: "#ff7675", weight: "medium" },
            { type: "landfill", icon: "fa-glass-martini-alt", label: "Styrofoam Cup", x: 30, y: 48, color: "#dfe6e9", weight: "light" },
            { type: "landfill", icon: "fa-toilet-paper", label: "Dirty Coffee Cup", x: 55, y: 45, color: "#dfe6e9", weight: "light" }
        ],
        timeLimit: null
    },
    level2: {
        title: "Level 2: School Yard",
        context: "School Yard sorting: Recycle (Blue), Landfill (Grey), or Compost (Green)!",
        dialog: "Great! Next is organic waste: banana peels, apple cores, and bioplastics go to the Green Compost bin to make soil! Be careful—some items look recyclable but are actually landfill garbage.",
        bg: "/assets/images/bg_bus.png",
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
    },
    level3: {
        title: "Level 3: Manner Mart",
        context: "Strict Packaging Sorting: Recycle (Blue), Landfill (Grey), or Compost (Green)!",
        dialog: "Here at Manner Mart, we have strict packaging rules. Clean glass and cardboard go to Recycle, food and eggshells go to Compost, but wax-lined juice cartons and plastic wrap must go to Landfill!",
        bg: "/assets/images/bg_mart.png",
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
    },
    level4: {
        title: "Level 4: Street Corner",
        context: "Hazardous E-Waste Dash: Sort in 45s (Incorrect drops deduct 3s!)",
        dialog: "Quick! Electronic waste like rechargeable batteries, keyboards, and broken phones go to the Yellow E-Waste bin because they contain toxic chemicals. Non-hazardous bulbs go to Landfill. Mistakes deduct 3 seconds!",
        bg: "/assets/images/bg_street.png",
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
    },
    level5: {
        title: "Level 5: Windy Beach",
        context: "Windy Beach Blitz: 30s limit + floating wind drift items!",
        dialog: "The ultimate sorting exam! We have all 4 bins and randomized items. Light items will float around the screen in the sea wind. Work quickly: wrong drops deduct 3 seconds!",
        bg: "/assets/images/bg_welcome.png",
        bins: ["recycle", "landfill", "compost", "ewaste"],
        items: [],
        timeLimit: 30
    },
    level6: {
        title: "Level 6: Stray Animal Care",
        context: "Provide realistic stray animal care: kibble/water to pets, bones/chocolate to Landfill!",
        dialog: "Welcome to Stray Animal Care! Street dogs and cats need gentle kindness. Give them safe kibble and clean water. NEVER feed them toxic chocolates or cooked splintering bones. Throw those and dangerous sticks in the Landfill!",
        bg: "/assets/images/bg_park.png",
        bins: ["landfill"],
        animals: [
            { id: "dog", label: "Street Dog", x: 25, y: 55, icon: "fa-dog", color: "#e17055" },
            { id: "cat", label: "Street Cat", x: 65, y: 58, icon: "fa-cat", color: "#fdcb6e" }
        ],
        items: [
            { type: "dog", icon: "fa-tint", label: "Clean Water Bowl", x: 20, y: 20, color: "#74b9ff", weight: "medium" },
            { type: "cat", icon: "fa-bowl-food", label: "Cat Kibble", x: 45, y: 22, color: "#e17055", weight: "medium" },
            { type: "landfill", icon: "fa-candy-cane", label: "Toxic Chocolate Bar", x: 70, y: 20, color: "#ff7675", weight: "light", explanation: "Chocolate is highly toxic to dogs and cats. Throw it in the Landfill!" },
            { type: "dog", icon: "fa-phone-alt", label: "Vet Rescue Call", x: 30, y: 38, color: "#55efc4", weight: "light" },
            { type: "landfill", icon: "fa-skull-crossbones", label: "Cooked Chicken Bones", x: 55, y: 35, color: "#ffeaa7", weight: "light", explanation: "Cooked bones splinter and cause severe damage to animal stomachs. Throw them in the Landfill!" },
            { type: "landfill", icon: "fa-bolt", label: "Throwing Stick (Danger)", x: 50, y: 48, color: "#b2bec3", weight: "medium", explanation: "Never throw sticks or wave them aggressively at street dogs, as they might bite out of fear. Put it in the Landfill!" }
        ],
        timeLimit: null
    }
};

const helperImages = {
    dora: "/assets/images/avatar_dora.jpg",
    diego: "/assets/images/avatar_diego.jpg"
};

export default function Gameplay({
    levelId,
    helper,
    ttsAutoplay,
    onBackToMap,
    onLevelCompleted,
    onOpenSettings,
    soundEnabled
}) {
    const playFieldRef = useRef(null);
    const [scenario, setScenario] = useState(null);
    const [items, setItems] = useState([]);
    const [timeLeft, setTimeLeft] = useState(null);
    const [mistakes, setMistakes] = useState(0);
    const [sortedCount, setSortedCount] = useState(0);
    const [dialogText, setDialogText] = useState('');
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [timerFlashRed, setTimerFlashRed] = useState(false);

    // Modal state controllers
    const [feedbackModal, setFeedbackModal] = useState({
        isOpen: false,
        type: 'success',
        title: '',
        explanation: '',
        points: '',
        btnText: ''
    });

    // Refs for drag loop
    const activeDragItemRef = useRef(null);
    const pointerPosRef = useRef({ x: 0, y: 0 });
    const rafIdRef = useRef(null);
    const windIntervalRef = useRef(null);
    const timerIntervalRef = useRef(null);

    // Start Level Scenario Setup
    const setupScenario = () => {
        let baseScenario = scenarios[levelId];
        if (!baseScenario) return;

        // Clone
        const config = JSON.parse(JSON.stringify(baseScenario));
        setMistakes(0);
        setSortedCount(0);
        setDialogText(config.dialog);

        let activeItems = [];
        if (levelId === 'level5') {
            const pool = [...masterDatabase];
            const selected = [];
            for (let i = 0; i < 10; i++) {
                if (pool.length === 0) break;
                const randIdx = Math.floor(Math.random() * pool.length);
                const item = { ...pool.splice(randIdx, 1)[0] };
                item.x = Math.floor(Math.random() * 50) + 25; // 25% to 75%
                item.y = Math.floor(Math.random() * 30) + 20; // 20% to 50%
                if (item.weight === 'light') {
                    item.windDrift = true;
                    item.vx = (Math.random() * 0.4 + 0.2) * (Math.random() > 0.5 ? 1 : -1);
                    item.vy = (Math.random() * 0.4 + 0.2) * (Math.random() > 0.5 ? 1 : -1);
                }
                selected.push(item);
            }
            activeItems = selected;
        } else {
            activeItems = config.items.map(item => ({
                ...item,
                vx: 0,
                vy: 0,
                windDrift: false
            }));
        }

        setScenario(config);
        setItems(activeItems);
        setTimeLeft(config.timeLimit);
        setFeedbackModal({ isOpen: false });

        if (ttsAutoplay) {
            setTimeout(() => readAloud(config.dialog), 600);
        }
    };

    useEffect(() => {
        setupScenario();
        return () => {
            stopDragLoop();
            clearInterval(windIntervalRef.current);
            clearInterval(timerIntervalRef.current);
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        };
    }, [levelId]);

    // Timer Dash Clock effect
    useEffect(() => {
        if (timeLeft === null) return;
        if (timeLeft <= 0) {
            clearInterval(timerIntervalRef.current);
            playSound('error');
            setFeedbackModal({
                isOpen: true,
                type: 'timesup',
                title: "Time's Up!",
                explanation: "Oh no, the time ran out! Don't worry, you can always try again to help clean up the town!",
                points: '',
                btnText: 'Try Again'
            });
            return;
        }

        timerIntervalRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev === null) return null;
                const nextVal = prev - 1;
                if (nextVal <= 5 && nextVal > 0) {
                    playSound('click');
                }
                return nextVal;
            });
        }, 1000);

        return () => clearInterval(timerIntervalRef.current);
    }, [timeLeft === null]);

    // Wind current floating physics
    useEffect(() => {
        if (!items.length) return;
        const hasDrift = items.some(i => i.windDrift);
        if (!hasDrift) return;

        windIntervalRef.current = setInterval(() => {
            setItems(prevItems => {
                return prevItems.map((item, idx) => {
                    if (!item.windDrift) return item;
                    // Skip if currently dragged
                    if (activeDragItemRef.current && activeDragItemRef.current.index === idx) return item;

                    let newX = item.x + item.vx;
                    let newY = item.y + item.vy;

                    let nextVx = item.vx;
                    let nextVy = item.vy;

                    if (newX < 5 || newX > 85) {
                        nextVx = -nextVx;
                        newX = Math.max(5, Math.min(85, newX));
                    }
                    if (newY < 15 || newY > 60) {
                        nextVy = -nextVy;
                        newY = Math.max(15, Math.min(60, newY));
                    }

                    return {
                        ...item,
                        x: newX,
                        y: newY,
                        vx: nextVx,
                        vy: nextVy
                    };
                });
            });
        }, 30);

        return () => clearInterval(windIntervalRef.current);
    }, [items]);

    // Speech Synthesis Dialog Reader
    const readAloud = (text) => {
        if (!window.speechSynthesis) return;

        if (window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.pitch = 1.25;
        utterance.rate = 0.85;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        window.speechSynthesis.speak(utterance);
    };

    // Pointer events dragging with LERP loops
    const handlePointerDown = (e, index, item) => {
        e.preventDefault();
        const rect = playFieldRef.current.getBoundingClientRect();
        const pointerX = ((e.clientX - rect.left) / rect.width) * 100;
        const pointerY = ((e.clientY - rect.top) / rect.height) * 100;

        activeDragItemRef.current = {
            index,
            item,
            currentX: item.x,
            currentY: item.y,
            targetX: pointerX,
            targetY: pointerY,
            weight: item.weight || 'medium'
        };

        pointerPosRef.current = { x: pointerX, y: pointerY };
        startDragLoop();
    };

    const handlePointerMove = (e) => {
        if (!activeDragItemRef.current) return;
        const rect = playFieldRef.current.getBoundingClientRect();
        const pointerX = ((e.clientX - rect.left) / rect.width) * 100;
        const pointerY = ((e.clientY - rect.top) / rect.height) * 100;

        pointerPosRef.current = { x: pointerX, y: pointerY };
        activeDragItemRef.current.targetX = pointerX;
        activeDragItemRef.current.targetY = pointerY;
    };

    const handlePointerUp = () => {
        if (!activeDragItemRef.current) return;
        const dragItem = activeDragItemRef.current;
        stopDragLoop();
        activeDragItemRef.current = null;

        // Get relative bounds of bin & animal boxes
        const fieldEl = playFieldRef.current;
        const bins = scenario.bins || [];
        const animals = scenario.animals || [];
        let matchedTarget = null;
        let matchedCorrect = false;
        let targetType = '';

        bins.forEach(binType => {
            const binEl = fieldEl.querySelector(`#bin-${binType}`);
            if (binEl) {
                const rect = binEl.getBoundingClientRect();
                const parentRect = fieldEl.getBoundingClientRect();

                const binLeft = ((rect.left - parentRect.left) / parentRect.width) * 100;
                const binTop = ((rect.top - parentRect.top) / parentRect.height) * 100;
                const binRight = binLeft + (rect.width / parentRect.width) * 100;
                const binBottom = binTop + (rect.height / parentRect.height) * 100;

                if (finalX >= binLeft && finalX <= binRight && finalY >= binTop && finalY <= binBottom) {
                    matchedTarget = binType;
                    targetType = 'bin';
                    if (binType === dragItem.item.type) {
                        matchedCorrect = true;
                    }
                }
            }
        });

        animals.forEach(animal => {
            const animalEl = fieldEl.querySelector(`#animal-${animal.id}`);
            if (animalEl) {
                const rect = animalEl.getBoundingClientRect();
                const parentRect = fieldEl.getBoundingClientRect();

                const targetLeft = ((rect.left - parentRect.left) / parentRect.width) * 100;
                const targetTop = ((rect.top - parentRect.top) / parentRect.height) * 100;
                const targetRight = targetLeft + (rect.width / parentRect.width) * 100;
                const targetBottom = targetTop + (rect.height / parentRect.height) * 100;

                if (finalX >= targetLeft && finalX <= targetRight && finalY >= targetTop && finalY <= targetBottom) {
                    matchedTarget = animal.id;
                    targetType = 'animal';
                    if (animal.id === dragItem.item.type) {
                        matchedCorrect = true;
                    }
                }
            }
        });

        if (matchedTarget) {
            if (matchedCorrect) {
                playSound('success');
                setItems(prev => prev.filter((_, idx) => idx !== dragItem.index));
                setSortedCount(prev => {
                    const nextVal = prev + 1;
                    if (nextVal === items.length) {
                        // All sorted! Clear timers and show success
                        clearInterval(timerIntervalRef.current);
                        clearInterval(windIntervalRef.current);
                        
                        let stars = 3;
                        if (mistakes >= 2) stars = 1;
                        else if (mistakes === 1) stars = 2;
                        
                        const starText = "⭐".repeat(stars);
                        setFeedbackModal({
                            isOpen: true,
                            type: 'success',
                            title: "Great Job!",
                            explanation: `Incredible care! You successfully helped our street animal friends and earned ${stars} stars: ${starText}!`,
                            points: "+10 Civic Points",
                            btnText: "Continue"
                        });
                    }
                    return nextVal;
                });
            } else {
                playSound('error');
                setMistakes(prev => prev + 1);

                // Deduct 3 seconds penalty on timed levels
                if (scenario.timeLimit) {
                    setTimeLeft(prev => {
                        if (prev === null) return null;
                        const penalty = Math.max(1, prev - 3);
                        setTimerFlashRed(true);
                        setTimeout(() => setTimerFlashRed(false), 500);
                        return penalty;
                    });
                }

                if (dragItem.item.explanation) {
                    setDialogText(dragItem.item.explanation);
                } else if (targetType === 'animal') {
                    setDialogText(`Wait! That ${dragItem.item.label} is not suitable for the ${matchedTarget}. Make sure to only give safe kibble/water, and discard trash in the Landfill!`);
                } else {
                    const binNames = { recycle: 'Recycle', landfill: 'Landfill', compost: 'Compost', ewaste: 'E-Waste' };
                    setDialogText(`Oops! That ${dragItem.item.label} belongs in the ${binNames[dragItem.item.type]} bin! Try dragging it there.`);
                }
            }
        }
    };

    const startDragLoop = () => {
        if (rafIdRef.current) return;
        
        const tick = () => {
            if (!activeDragItemRef.current) return;
            const dragItem = activeDragItemRef.current;
            const weight = dragItem.weight;

            const dragSpeed = weight === 'heavy' ? 0.08 : (weight === 'light' ? 0.45 : 0.20);
            
            // Linear Interpolation (lerp)
            dragItem.currentX += (dragItem.targetX - dragItem.currentX) * dragSpeed;
            dragItem.currentY += (dragItem.targetY - dragItem.currentY) * dragSpeed;

            // Direct DOM update on the drag helper to avoid laggy renders
            const el = document.getElementById(`trash-item-${dragItem.index}`);
            if (el) {
                el.style.left = `${dragItem.currentX}%`;
                el.style.top = `${dragItem.currentY}%`;
            }

            rafIdRef.current = requestAnimationFrame(tick);
        };
        rafIdRef.current = requestAnimationFrame(tick);
    };

    const stopDragLoop = () => {
        if (rafIdRef.current) {
            cancelAnimationFrame(rafIdRef.current);
            rafIdRef.current = null;
        }
    };

    const handleFeedbackAction = () => {
        if (feedbackModal.type === 'success') {
            onLevelCompleted(mistakes);
        } else {
            setupScenario();
        }
    };

    if (!scenario) return null;

    const binIcons = {
        recycle: 'fa-recycle',
        landfill: 'fa-trash-alt',
        compost: 'fa-leaf',
        ewaste: 'fa-bolt'
    };

    const binLabels = {
        recycle: 'Recycle',
        landfill: 'Landfill',
        compost: 'Compost',
        ewaste: 'E-Waste'
    };

    return (
        <section id="screen-scenario" className="game-screen active" onPointerMove={handlePointerMove} onPointerUp={handlePointerUp}>
            {/* Background scene */}
            <div id="scenario-bg" className="scenario-background" style={{ backgroundImage: `url(${scenario.bg})` }}></div>
            
            {/* Top HUD Panel */}
            <div className="scenario-hud">
                <button id="btn-back-to-map" className="btn-back" onClick={onBackToMap}>
                    <i className="fas fa-arrow-left"></i> Map
                </button>
                <div className="hud-center">
                    <h3 id="scenario-title">{scenario.title}</h3>
                    {scenario.timeLimit && (
                        <div className="hud-timer-wrap" id="hud-timer-container" style={{ display: 'flex' }}>
                            <i className="fas fa-clock"></i> 
                            <span id="hud-timer-val" style={{ color: timerFlashRed || (timeLeft <= 5) ? '#ff7675' : '' }}>
                                {timeLeft}s
                            </span>
                        </div>
                    )}
                </div>
                <div className="hud-stats">
                    <span id="scenario-progress-text">Sorted: {sortedCount}/{items.length + sortedCount}</span>
                    <span id="scenario-mistakes-text">
                        <i className="fas fa-times-circle" style={{ color: '#ff7675' }}></i> Mistakes: {mistakes}
                    </span>
                </div>
            </div>

            {/* Drag sandbox instructions */}
            <div id="sandbox-instructions" className="sandbox-instructions-bar">
                <i className="fas fa-hand-pointer animated-star"></i> {scenario.context}
            </div>

            {/* Playfield Area */}
            <div id="scenario-play-field" ref={playFieldRef} className="play-field-container">
                {/* Bins Container at bottom */}
                <div className="sb-bin-container">
                    {scenario.bins.map(binType => (
                        <div key={binType} id={`bin-${binType}`} className={`sb-bin-box bin-${binType}`}>
                            <span>{binLabels[binType]}</span>
                            <i className={`fas ${binIcons[binType]}`}></i>
                        </div>
                    ))}
                </div>

                {/* Animals Container on Playfield */}
                {scenario.animals && scenario.animals.map(animal => (
                    <div 
                        key={animal.id} 
                        id={`animal-${animal.id}`} 
                        className="sb-animal-box card-3d" 
                        style={{
                            position: 'absolute',
                            left: `${animal.x}%`,
                            top: `${animal.y}%`,
                            borderColor: animal.color
                        }}
                    >
                        <span>{animal.label}</span>
                        <i className={`fas ${animal.icon}`} style={{ color: animal.color }}></i>
                    </div>
                ))}

                {/* Scattered Trash Items */}
                {items.map((item, index) => (
                    <div
                        key={index}
                        id={`trash-item-${index}`}
                        className={`trash-item ${item.windDrift ? 'wind-drift' : ''}`}
                        style={{
                            left: `${item.x}%`,
                            top: `${item.y}%`,
                            color: item.color
                        }}
                        onPointerDown={(e) => handlePointerDown(e, index, item)}
                    >
                        <i className={`fas ${item.icon}`}></i>
                    </div>
                ))}
            </div>

            {/* Speech bubble companion helper */}
            <div className="floating-helper" id="floating-helper-card">
                <div className="helper-avatar-wrap">
                    <img id="scenario-host-img" src={helperImages[helper]} alt="Host companion" />
                </div>
                <div className="helper-bubble">
                    <p id="scenario-dialog">{dialogText}</p>
                    <button 
                        id="btn-speak-dialog" 
                        className={`btn-speak-dialog-floating ${isSpeaking ? 'speaking' : ''}`}
                        onClick={() => readAloud(dialogText)}
                        title="Read Aloud"
                    >
                        <i className="fas fa-volume-up"></i>
                    </button>
                </div>
            </div>

            {/* Modals */}
            <FeedbackModal
                isOpen={feedbackModal.isOpen}
                type={feedbackModal.type}
                title={feedbackModal.title}
                explanation={feedbackModal.explanation}
                points={feedbackModal.points}
                btnText={feedbackModal.btnText}
                onAction={handleFeedbackAction}
            />
        </section>
    );
}
