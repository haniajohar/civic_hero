import React from 'react';
import { playSound } from '../services/sound';

export default function SettingsModal({
    isOpen,
    onClose,
    musicEnabled,
    onToggleMusic,
    soundEnabled,
    onToggleSound,
    ttsAutoplay,
    onToggleTts,
    dyslexiaFont,
    onToggleDyslexia,
    highContrast,
    onToggleHighContrast,
    onResetProgress
}) {
    if (!isOpen) return null;

    const handleClose = () => {
        playSound('click');
        onClose();
    };

    return (
        <div id="settings-modal" className="settings-overlay active">
            <div className="settings-container card-3d">
                <button 
                    id="btn-settings-close" 
                    className="btn-settings-close" 
                    onClick={handleClose}
                    title="Close Settings"
                >
                    <i className="fas fa-times"></i>
                </button>
                <h2 className="settings-title"><i className="fas fa-sliders-h"></i> Game Settings</h2>
                
                <div className="settings-options">
                    <label className="setting-row">
                        <span className="setting-label">
                            <i className="fas fa-music"></i> Background Music
                        </span>
                        <input 
                            type="checkbox" 
                            id="chk-setting-music" 
                            checked={musicEnabled} 
                            onChange={(e) => {
                                playSound('click');
                                onToggleMusic(e.target.checked);
                            }}
                        />
                    </label>

                    <label className="setting-row">
                        <span className="setting-label">
                            <i className="fas fa-volume-up"></i> Sound Effects (SFX)
                        </span>
                        <input 
                            type="checkbox" 
                            id="chk-setting-sfx" 
                            checked={soundEnabled} 
                            onChange={(e) => {
                                onToggleSound(e.target.checked);
                            }}
                        />
                    </label>

                    <label className="setting-row">
                        <span className="setting-label">
                            <i className="fas fa-volume-high"></i> Auto-Play Dialog Speech
                        </span>
                        <input 
                            type="checkbox" 
                            id="chk-setting-autoplay" 
                            checked={ttsAutoplay} 
                            onChange={(e) => {
                                playSound('click');
                                onToggleTts(e.target.checked);
                            }}
                        />
                    </label>

                    <label className="setting-row">
                        <span className="setting-label">
                            <i className="fas fa-font"></i> Dyslexia Friendly Font
                        </span>
                        <input 
                            type="checkbox" 
                            id="chk-setting-dyslexia" 
                            checked={dyslexiaFont} 
                            onChange={(e) => {
                                playSound('click');
                                onToggleDyslexia(e.target.checked);
                            }}
                        />
                    </label>

                    <label className="setting-row">
                        <span className="setting-label">
                            <i className="fas fa-circle-half-stroke"></i> High-Contrast Visual Mode
                        </span>
                        <input 
                            type="checkbox" 
                            id="chk-setting-contrast" 
                            checked={highContrast} 
                            onChange={(e) => {
                                playSound('click');
                                onToggleHighContrast(e.target.checked);
                            }}
                        />
                    </label>
                </div>

                <div className="settings-danger-zone">
                    <button 
                        id="btn-settings-reset" 
                        className="btn-reset-progress" 
                        onClick={onResetProgress}
                    >
                        <i className="fas fa-trash-alt"></i> Reset Game Progress
                    </button>
                </div>
            </div>
        </div>
    );
}
