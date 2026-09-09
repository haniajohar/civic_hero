import React from 'react';
import { playSound } from '../services/sound';

export default function TownMap({
    playerName,
    avatar,
    xp,
    score,
    completedLocations,
    levelStars,
    onSelectLevel,
    onOpenSettings,
    onGotoTrophyRoom,
    onOpenLeaderboard,
    onOpenDailyQuest,
    questStreak = 0,
    hasCompletedDailyQuest = false,
    titleLevel,
    justUnlockedLevel
}) {
    const locations = {
        level1: { name: "Level 1: Sunny Park", badgeClass: "badge-park" },
        level2: { name: "Level 2: School Yard", badgeClass: "badge-bus" },
        level3: { name: "Level 3: Manner Mart", badgeClass: "badge-mart" },
        level4: { name: "Level 4: Street Corner", badgeClass: "badge-street" },
        level5: { name: "Level 5: Windy Beach", badgeClass: "badge-beach" },
        level6: { name: "Level 6: Stray Rescue", badgeClass: "badge-shelter" },
        level7: { name: "Level 7: Library of Honesty", badgeClass: "badge-library" },
        level8: { name: "Level 8: Public Bus Courtesy", badgeClass: "badge-courtesy" },
        level9: { name: "Level 9: Fair Play Playground", badgeClass: "badge-playground" }
    };

    const avatars = {
        sparky: { image: "/assets/images/avatar_sparky.png" },
        lily: { image: "/assets/images/avatar_lily.png" },
        leo: { image: "/assets/images/avatar_leo.png" }
    };

    const isLocationUnlocked = (locId) => {
        if (locId === 'level1') return true;
        if (locId === 'level2') return completedLocations.level1;
        if (locId === 'level3') return completedLocations.level2;
        if (locId === 'level4') return completedLocations.level3;
        if (locId === 'level5') return completedLocations.level4;
        if (locId === 'level6') return completedLocations.level5;
        if (locId === 'level7') return completedLocations.level6;
        if (locId === 'level8') return completedLocations.level7;
        if (locId === 'level9') return completedLocations.level8;
        return false;
    };

    const getTitleName = (level) => {
        switch (level) {
            case 1: return "Civic Cadet";
            case 2: return "Kind Helper";
            case 3: return "Civic Protector";
            case 4: return "Super Citizen";
            case 5: return "Ethical Hero Champion";
            default: return "Civic Cadet";
        }
    };

    const handleSelectLevel = (locId) => {
        if (!isLocationUnlocked(locId)) {
            playSound('error');
            return;
        }
        playSound('click');
        onSelectLevel(locId);
    };

    let currentLvlXp = 0;
    let nextLvlThreshold = 100;
    if (xp >= 450) {
        currentLvlXp = 150;
        nextLvlThreshold = 150;
    } else if (xp >= 300) {
        currentLvlXp = xp - 300;
        nextLvlThreshold = 150;
    } else if (xp >= 200) {
        currentLvlXp = xp - 200;
    } else if (xp >= 100) {
        currentLvlXp = xp - 100;
    } else {
        currentLvlXp = xp;
    }
    const xpPercent = xp >= 450 ? 100 : (currentLvlXp / nextLvlThreshold) * 100;

    const allCompleted = Object.values(completedLocations).every(status => status === true);

    return (
        <section id="screen-map" className="game-screen active">
            <button 
                id="btn-map-settings" 
                className="btn-settings-toggle top-right" 
                title="Settings"
                onClick={onOpenSettings}
            >
                <i className="fas fa-cog"></i>
            </button>

            {/* Map HUD progress */}
            <div className="map-hud card-3d">
                <div className="hud-player-profile">
                    <img 
                        id="hud-avatar" 
                        src={avatars[avatar]?.image || avatars.sparky.image} 
                        className="hud-profile-img" 
                        alt="mascot"
                    />
                    <div className="hud-profile-meta">
                        <span id="hud-name" className="hud-name-txt">{playerName}</span>
                        <span id="hud-level" className="hud-title-txt">{getTitleName(titleLevel)}</span>
                    </div>
                </div>
                
                <div className="hud-bar-indicators">
                    <div className="hud-indicator-item">
                        <span className="hud-lbl"><i className="fas fa-star gold"></i> XP:</span>
                        <div className="hud-xp-outer">
                            <div 
                                id="hud-xp-fill" 
                                className="hud-xp-inner-bar" 
                                style={{ width: `${xpPercent}%` }}
                            ></div>
                        </div>
                        <span id="hud-xp" className="hud-val-txt">{xp >= 450 ? "MAX" : currentLvlXp}</span>
                    </div>
                    <div className="hud-indicator-item">
                        <span className="hud-lbl"><i className="fas fa-trophy yellow"></i> Score:</span>
                        <span id="hud-score" className="hud-val-bold">{score}</span>
                    </div>
                </div>
            </div>

            {/* Map title */}
            <div className="map-intro-card card-3d">
                <h2 className="map-heading">Manner Town Adventures Map</h2>
                <p className="map-hint">Clean all areas in the town to unlock your Eco Hero certificate!</p>
            </div>

            {/* Grid of level nodes */}
            <div className="map-grid">
                {Object.keys(locations).map((locId, idx) => {
                    const loc = locations[locId];
                    const unlocked = isLocationUnlocked(locId);
                    const completed = completedLocations[locId];
                    const stars = levelStars[locId] || 0;
                    const isUnlockingAnim = justUnlockedLevel === locId;

                    return (
                        <div 
                            key={locId}
                            id={`node-${locId}`}
                            className={`map-node card-3d 
                                ${unlocked ? '' : 'locked'} 
                                ${completed ? 'completed' : ''} 
                                ${isUnlockingAnim ? 'unlocking' : ''}`}
                            onClick={() => handleSelectLevel(locId)}
                        >
                            <div className="node-badge-wrapper">
                                <div className={`badge-icon ${loc.badgeClass}`}></div>
                            </div>
                            <span className="node-name">{loc.name}</span>
                            
                            {/* Stars indicators */}
                            <div id={`stars-${locId}`} className="node-stars">
                                {[1, 2, 3].map(starNum => (
                                    <i 
                                        key={starNum} 
                                        className={`${starNum <= stars ? 'fas fa-star gold' : 'far fa-star'}`}
                                    ></i>
                                ))}
                            </div>
                            
                            {!unlocked && (
                                <div className="node-lock-overlay">
                                    <i className="fas fa-lock"></i>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Bottom Actions */}
            <div className="map-actions-dock">
                <button 
                    id="btn-goto-quest" 
                    className={`btn-quest-3d ${hasCompletedDailyQuest ? 'completed' : 'pulse-glow'}`}
                    onClick={onOpenDailyQuest}
                    title="Daily Civic Quest"
                >
                    <i className="fas fa-compass"></i>
                    <span>Daily Quest</span>
                    {questStreak > 0 && <span className="streak-bubble">🔥 {questStreak}d</span>}
                </button>

                <button 
                    id="btn-goto-leaderboard" 
                    className="btn-leaderboard-3d"
                    onClick={onOpenLeaderboard}
                    title="Civic Hall of Fame"
                >
                    <i className="fas fa-trophy yellow"></i> <span>Hall of Fame</span>
                </button>

                <button 
                    id="btn-goto-trophy" 
                    className="btn-primary-3d badge-btn"
                    onClick={onGotoTrophyRoom}
                >
                    <span>Trophy Room</span> <i className="fas fa-award"></i>
                </button>
            </div>
        </section>
    );
}
