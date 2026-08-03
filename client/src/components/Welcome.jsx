import React, { useState } from 'react';
import { playSound } from '../services/sound';

export default function Welcome({ onBack, onStart, onOpenSettings }) {
    const [playerName, setPlayerName] = useState('');
    const [selectedAvatar, setSelectedAvatar] = useState('');

    const selectAvatar = (avatar) => {
        playSound('click');
        setSelectedAvatar(avatar);
    };

    const handleStart = () => {
        if (!playerName.trim() || !selectedAvatar) return;
        playSound('click');
        onStart(playerName.trim(), selectedAvatar);
    };

    const isFormValid = playerName.trim().length > 0 && selectedAvatar;

    return (
        <section id="screen-welcome" className="game-screen active">
            <button 
                id="btn-welcome-settings" 
                className="btn-settings-toggle top-right" 
                title="Settings"
                onClick={onOpenSettings}
            >
                <i className="fas fa-cog"></i>
            </button>
            <div className="welcome-bg-overlay"></div>
            <div className="welcome-content card-3d">
                <button 
                    id="btn-welcome-back" 
                    className="btn-back-left" 
                    title="Back"
                    onClick={onBack}
                >
                    <i className="fas fa-chevron-left"></i>
                </button>
                <h1 className="game-title 3d-text">CIVIC HERO</h1>
                <h2 className="game-subtitle">Create Your Hero Profile</h2>
                
                <div className="input-group">
                    <label htmlFor="input-player-name">Enter Your Hero Name:</label>
                    <input 
                        type="text" 
                        id="input-player-name" 
                        placeholder="Super Kid..." 
                        maxLength="15" 
                        autoComplete="off"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                    />
                </div>

                <div className="avatar-select-container">
                    <p className="avatar-select-title">Choose Your Character Mascot:</p>
                    <div className="avatar-grid">
                        <div 
                            className={`avatar-option card-3d ${selectedAvatar === 'sparky' ? 'selected' : ''}`}
                            onClick={() => selectAvatar('sparky')}
                            tabIndex={0}
                            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && selectAvatar('sparky')}
                        >
                            <div className="avatar-img-wrap">
                                <img src="/assets/images/avatar_sparky.png" alt="Sparky mascot" />
                            </div>
                            <span className="avatar-name">Sparky</span>
                            <span className="avatar-desc">Super Puppy</span>
                        </div>
                        <div 
                            className={`avatar-option card-3d ${selectedAvatar === 'lily' ? 'selected' : ''}`}
                            onClick={() => selectAvatar('lily')}
                            tabIndex={0}
                            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && selectAvatar('lily')}
                        >
                            <div className="avatar-img-wrap">
                                <img src="/assets/images/avatar_lily.png" alt="Lily mascot" />
                            </div>
                            <span className="avatar-name">Lily</span>
                            <span className="avatar-desc">Helper Kitten</span>
                        </div>
                        <div 
                            className={`avatar-option card-3d ${selectedAvatar === 'leo' ? 'selected' : ''}`}
                            onClick={() => selectAvatar('leo')}
                            tabIndex={0}
                            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && selectAvatar('leo')}
                        >
                            <div className="avatar-img-wrap">
                                <img src="/assets/images/avatar_leo.png" alt="Leo mascot" />
                            </div>
                            <span className="avatar-name">Leo</span>
                            <span className="avatar-desc">Kind Lion</span>
                        </div>
                    </div>
                </div>

                <button 
                    id="btn-start-game" 
                    className={`btn-primary-3d ${isFormValid ? '' : 'disabled'}`}
                    onClick={handleStart}
                >
                    <span>Start Adventure!</span> <i className="fas fa-play"></i>
                </button>
            </div>
        </section>
    );
}
