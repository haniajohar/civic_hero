import React, { useState, useEffect } from 'react';
import HelperSelect from './components/HelperSelect';
import Welcome from './components/Welcome';
import TownMap from './components/TownMap';
import Gameplay from './components/Gameplay';
import TrophyRoom from './components/TrophyRoom';
import SettingsModal from './components/SettingsModal';
import LeaderboardModal from './components/LeaderboardModal';
import DailyQuestModal from './components/DailyQuestModal';

import { getOrCreateUser, updateUserProgress, recordScore } from './services/api';
import { playSound, setSoundEnabled, getSoundEnabled } from './services/sound';

export default function App() {
    // Game profile states
    const [screen, setScreen] = useState('helper-select');
    const [playerName, setPlayerName] = useState('');
    const [avatar, setAvatar] = useState('sparky');
    const [helper, setHelper] = useState('dora');
    
    const [score, setScore] = useState(0);
    const [xp, setXp] = useState(0);
    const [titleLevel, setTitleLevel] = useState(1);
    const [completedLocations, setCompletedLocations] = useState({
        level1: false,
        level2: false,
        level3: false,
        level4: false,
        level5: false,
        level6: false,
        level7: false,
        level8: false,
        level9: false
    });
    const [levelStars, setLevelStars] = useState({
        level1: 0,
        level2: 0,
        level3: 0,
        level4: 0,
        level5: 0,
        level6: 0,
        level7: 0,
        level8: 0,
        level9: 0
    });

    const [currentLocation, setCurrentLocation] = useState('');
    const [justUnlockedLevel, setJustUnlockedLevel] = useState(null);

    // Daily Quest & Leaderboard states
    const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
    const [isDailyQuestOpen, setIsDailyQuestOpen] = useState(false);
    const [questStreak, setQuestStreak] = useState(1);
    const [hasCompletedDailyQuest, setHasCompletedDailyQuest] = useState(false);

    // Accessibility / BGM state
    const [musicEnabled, setMusicEnabled] = useState(false);
    const [soundEnabled, setSoundEnabledState] = useState(true);
    const [ttsAutoplay, setTtsAutoplay] = useState(false);
    const [dyslexiaFont, setDyslexiaFont] = useState(false);
    const [highContrast, setHighContrast] = useState(false);

    // Settings overlay toggle
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    
    // Check if local storage save exists for resume option
    const [hasSavedGame, setHasSavedGame] = useState(false);

    useEffect(() => {
        const localSave = localStorage.getItem('civic_hero_save_v1');
        if (localSave) {
            try {
                const parsed = JSON.parse(localSave);
                if (parsed.questStreak) setQuestStreak(parsed.questStreak);
                if (parsed.highContrast) setHighContrast(parsed.highContrast);
            } catch (e) {}
            setHasSavedGame(true);
        }
    }, []);

    // Sync dyslexia font mode & high-contrast mode with document body
    useEffect(() => {
        document.body.classList.toggle('dyslexia-mode', dyslexiaFont);
    }, [dyslexiaFont]);

    useEffect(() => {
        document.body.classList.toggle('high-contrast', highContrast);
    }, [highContrast]);

    // BGM Audio loop simulation using web audio API oscillation
    useEffect(() => {
        let bgmInterval = null;
        if (musicEnabled) {
            // Simple retro arpeggio notes playing in background loop
            const notes = [130.81, 164.81, 196.00, 261.63, 196.00, 164.81]; // C3, E3, G3, C4...
            let step = 0;
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                const ctx = new AudioContext();
                bgmInterval = setInterval(() => {
                    if (!musicEnabled) return;
                    try {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.type = 'triangle';
                        osc.frequency.setValueAtTime(notes[step % notes.length], ctx.currentTime);
                        gain.gain.setValueAtTime(0.015, ctx.currentTime); // very low volume background BGM
                        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
                        osc.start();
                        osc.stop(ctx.currentTime + 0.95);
                        step++;
                    } catch (e) {
                        console.log("Audio Context issue in BGM:", e);
                    }
                }, 1000);
            }
        }
        return () => {
            if (bgmInterval) clearInterval(bgmInterval);
        };
    }, [musicEnabled]);

    // Save state to local storage helper
    const saveStateToLocal = (updatedState) => {
        localStorage.setItem('civic_hero_save_v1', JSON.stringify({
            playerName: updatedState.playerName || playerName,
            avatar: updatedState.avatar || avatar,
            helper: updatedState.helper || helper,
            score: updatedState.score !== undefined ? updatedState.score : score,
            xp: updatedState.xp !== undefined ? updatedState.xp : xp,
            titleLevel: updatedState.titleLevel || titleLevel,
            completedLocations: updatedState.completedLocations || completedLocations,
            levelStars: updatedState.levelStars || levelStars,
            musicEnabled: updatedState.musicEnabled !== undefined ? updatedState.musicEnabled : musicEnabled,
            soundEnabled: updatedState.soundEnabled !== undefined ? updatedState.soundEnabled : soundEnabled,
            ttsAutoplay: updatedState.ttsAutoplay !== undefined ? updatedState.ttsAutoplay : ttsAutoplay,
            dyslexiaFont: updatedState.dyslexiaFont !== undefined ? updatedState.dyslexiaFont : dyslexiaFont
        }));
        setHasSavedGame(true);
    };

    // Helper confirm flow
    const handleConfirmHelper = (selectedHelper) => {
        setHelper(selectedHelper);
        setScreen('welcome');
    };

    // Start profile flow (with express backend profile fetching/saving)
    const handleStartAdventure = async (name, chosenAvatar) => {
        setPlayerName(name);
        setAvatar(chosenAvatar);
        
        try {
            // REST API get or create profile
            const userProfile = await getOrCreateUser(name, chosenAvatar, helper);
            
            // Sync React state with server DB
            setScore(userProfile.score);
            setXp(userProfile.xp);
            setTitleLevel(userProfile.titleLevel);
            setCompletedLocations(userProfile.completedLocations);
            setLevelStars(userProfile.levelStars);

            const newState = {
                playerName: name,
                avatar: chosenAvatar,
                helper,
                score: userProfile.score,
                xp: userProfile.xp,
                titleLevel: userProfile.titleLevel,
                completedLocations: userProfile.completedLocations,
                levelStars: userProfile.levelStars
            };

            saveStateToLocal(newState);
            setScreen('map');
            playSound('victory');
        } catch (error) {
            console.error('Error synchronizing profile with MERN backend:', error);
            // Fallback to local storage state if server unavailable
            setScreen('map');
            playSound('victory');
        }
    };

    // Resume profile flow
    const handleResumeAdventure = () => {
        const localSave = localStorage.getItem('civic_hero_save_v1');
        if (localSave) {
            const data = JSON.parse(localSave);
            setPlayerName(data.playerName);
            setAvatar(data.avatar);
            setHelper(data.helper);
            setScore(data.score);
            setXp(data.xp);
            setTitleLevel(data.titleLevel);
            setCompletedLocations(data.completedLocations);
            setLevelStars(data.levelStars);
            
            setMusicEnabled(data.musicEnabled || false);
            setSoundEnabledState(data.soundEnabled !== undefined ? data.soundEnabled : true);
            setSoundEnabled(data.soundEnabled !== undefined ? data.soundEnabled : true);
            setTtsAutoplay(data.ttsAutoplay || false);
            setDyslexiaFont(data.dyslexiaFont || false);

            setScreen('map');
            playSound('victory');
        }
    };

    // Level completion and award flow
    const handleLevelCompleted = async (mistakesCount) => {
        // Calculate stars
        const starsEarned = mistakesCount === 0 ? 3 : (mistakesCount === 1 ? 2 : 1);
        const previousStars = levelStars[currentLocation] || 0;
        
        const nextStars = { ...levelStars };
        if (starsEarned > previousStars) {
            nextStars[currentLocation] = starsEarned;
            setLevelStars(nextStars);
        }

        const isFirstTime = !completedLocations[currentLocation];
        const getXpForStars = (s) => {
            if (s === 3) return 50;
            if (s === 2) return 35;
            return 20;
        };

        let awardedXp = 0;
        if (isFirstTime) {
            awardedXp = getXpForStars(starsEarned);
        } else {
            if (starsEarned > previousStars) {
                awardedXp = getXpForStars(starsEarned) - getXpForStars(previousStars);
            } else {
                awardedXp = 5; // Flat replay bonus
            }
        }

        const nextXp = xp + awardedXp;
        const nextScore = score + 10;
        
        let nextTitleLvl = 1;
        if (nextXp >= 450) nextTitleLvl = 5;
        else if (nextXp >= 300) nextTitleLvl = 4;
        else if (nextXp >= 200) nextTitleLvl = 3;
        else if (nextXp >= 100) nextTitleLvl = 2;

        const nextCompleted = { ...completedLocations, [currentLocation]: true };

        // Set unlocking visual notifications
        let unlockNode = null;
        if (currentLocation === 'level1') unlockNode = 'level2';
        else if (currentLocation === 'level2') unlockNode = 'level3';
        else if (currentLocation === 'level3') unlockNode = 'level4';
        else if (currentLocation === 'level4') unlockNode = 'level5';
        else if (currentLocation === 'level5') unlockNode = 'level6';
        else if (currentLocation === 'level6') unlockNode = 'level7';
        else if (currentLocation === 'level7') unlockNode = 'level8';
        else if (currentLocation === 'level8') unlockNode = 'level9';
        setJustUnlockedLevel(unlockNode);

        // Update local React states
        setXp(nextXp);
        setScore(nextScore);
        setTitleLevel(nextTitleLvl);
        setCompletedLocations(nextCompleted);

        // Save progress to database & score card
        try {
            const updatedProfile = {
                avatar,
                helper,
                score: nextScore,
                xp: nextXp,
                titleLevel: nextTitleLvl,
                completedLocations: nextCompleted,
                levelStars: nextStars
            };

            await updateUserProgress(playerName, updatedProfile);
            
            // Save level score details
            await recordScore({
                username: playerName,
                level: currentLocation,
                completionTime: 0, // No time constraints tracked for high-scores currently
                mistakes: mistakesCount,
                stars: starsEarned,
                score: nextScore
            });

            saveStateToLocal(updatedProfile);
        } catch (error) {
            console.error('Error saving progress to MERN database:', error);
            saveStateToLocal({
                score: nextScore,
                xp: nextXp,
                titleLevel: nextTitleLvl,
                completedLocations: nextCompleted,
                levelStars: nextStars
            });
        }

        setScreen('map');
    };

    // Settings adjustments helpers
    const handleToggleSound = (enabled) => {
        setSoundEnabledState(enabled);
        setSoundEnabled(enabled);
        saveStateToLocal({ soundEnabled: enabled });
        if (enabled) {
            playSound('click');
        }
    };

    const handleToggleMusic = (enabled) => {
        setMusicEnabled(enabled);
        saveStateToLocal({ musicEnabled: enabled });
    };

    const handleResetProgress = () => {
        if (window.confirm("Are you sure you want to clear all your badges, XP, stars, and restart the game?")) {
            localStorage.removeItem('civic_hero_save_v1');
            window.location.reload();
        }
    };

    const handleAwardQuestXp = (bonusXp) => {
        const nextXp = xp + bonusXp;
        let nextTitleLvl = 1;
        if (nextXp >= 450) nextTitleLvl = 5;
        else if (nextXp >= 300) nextTitleLvl = 4;
        else if (nextXp >= 200) nextTitleLvl = 3;
        else if (nextXp >= 100) nextTitleLvl = 2;

        setXp(nextXp);
        setTitleLevel(nextTitleLvl);
        saveStateToLocal({ xp: nextXp, titleLevel: nextTitleLvl, questStreak: questStreak + 1 });
        if (playerName) {
            updateUserProgress(playerName, { xp: nextXp, titleLevel: nextTitleLvl }).catch(() => {});
        }
    };

    const toggleGlobalSoundBtn = () => {
        handleToggleSound(!soundEnabled);
    };

    return (
        <div id="game-container" className="perspective-container">
            {/* Global Sound Button Toggle */}
            <button 
                id="btn-sound-toggle" 
                className="sound-toggle" 
                onClick={toggleGlobalSoundBtn}
                title="Toggle Sound"
            >
                <i className={`fas ${soundEnabled ? 'fa-volume-up' : 'fa-volume-mute'}`}></i>
            </button>

            {/* Screen Router */}
            {screen === 'helper-select' && (
                <HelperSelect
                    onConfirm={handleConfirmHelper}
                    onOpenSettings={() => setIsSettingsOpen(true)}
                    hasSavedGame={hasSavedGame}
                    onResumeGame={handleResumeAdventure}
                />
            )}

            {screen === 'welcome' && (
                <Welcome
                    onBack={() => setScreen('helper-select')}
                    onStart={handleStartAdventure}
                    onOpenSettings={() => setIsSettingsOpen(true)}
                />
            )}

            {screen === 'map' && (
                <TownMap
                    playerName={playerName}
                    avatar={avatar}
                    xp={xp}
                    score={score}
                    completedLocations={completedLocations}
                    levelStars={levelStars}
                    onSelectLevel={(locId) => {
                        setCurrentLocation(locId);
                        setScreen('scenario');
                    }}
                    onOpenSettings={() => setIsSettingsOpen(true)}
                    onGotoTrophyRoom={() => setScreen('trophy')}
                    onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
                    onOpenDailyQuest={() => setIsDailyQuestOpen(true)}
                    questStreak={questStreak}
                    hasCompletedDailyQuest={hasCompletedDailyQuest}
                    titleLevel={titleLevel}
                    justUnlockedLevel={justUnlockedLevel}
                />
            )}

            {screen === 'scenario' && (
                <Gameplay
                    levelId={currentLocation}
                    helper={helper}
                    ttsAutoplay={ttsAutoplay}
                    onBackToMap={() => setScreen('map')}
                    onLevelCompleted={handleLevelCompleted}
                    onOpenSettings={() => setIsSettingsOpen(true)}
                    soundEnabled={soundEnabled}
                />
            )}

            {screen === 'trophy' && (
                <TrophyRoom
                    playerName={playerName}
                    avatar={avatar}
                    completedLocations={completedLocations}
                    onBack={() => setScreen('map')}
                />
            )}

            {/* Leaderboard Modal */}
            <LeaderboardModal
                isOpen={isLeaderboardOpen}
                onClose={() => setIsLeaderboardOpen(false)}
            />

            {/* Daily Quest Modal */}
            <DailyQuestModal
                isOpen={isDailyQuestOpen}
                onClose={() => setIsDailyQuestOpen(false)}
                onAwardXp={handleAwardQuestXp}
                questStreak={questStreak}
                onIncrementStreak={() => setQuestStreak(prev => prev + 1)}
                hasCompletedToday={hasCompletedDailyQuest}
                setHasCompletedToday={setHasCompletedDailyQuest}
                helper={helper}
            />

            {/* Global Settings Modal Overlay */}
            <SettingsModal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                musicEnabled={musicEnabled}
                onToggleMusic={handleToggleMusic}
                soundEnabled={soundEnabled}
                onToggleSound={handleToggleSound}
                ttsAutoplay={ttsAutoplay}
                onToggleTts={(val) => {
                    setTtsAutoplay(val);
                    saveStateToLocal({ ttsAutoplay: val });
                }}
                dyslexiaFont={dyslexiaFont}
                onToggleDyslexia={(val) => {
                    setDyslexiaFont(val);
                    saveStateToLocal({ dyslexiaFont: val });
                }}
                highContrast={highContrast}
                onToggleHighContrast={(val) => {
                    setHighContrast(val);
                    saveStateToLocal({ highContrast: val });
                }}
                onResetProgress={handleResetProgress}
            />
        </div>
    );
}
