import React, { useState } from 'react';
import { playSound } from '../services/sound';

export default function HelperSelect({ onConfirm, onOpenSettings, hasSavedGame, onResumeGame }) {
    const [selectedHelper, setSelectedHelper] = useState('');

    const selectHelper = (helper) => {
        playSound('click');
        setSelectedHelper(helper);
    };

    const handleConfirm = () => {
        if (!selectedHelper) return;
        playSound('click');
        onConfirm(selectedHelper);
    };

    return (
        <section id="screen-helper-select" className="game-screen active">
            <button 
                id="btn-helper-settings" 
                className="btn-settings-toggle top-right" 
                title="Settings"
                onClick={onOpenSettings}
            >
                <i className="fas fa-cog"></i>
            </button>
            <div className="welcome-bg-overlay"></div>
            <div className="welcome-content card-3d">
                <h1 className="game-title 3d-text">CIVIC HERO</h1>
                <h2 className="game-subtitle">Choose Your Helper Companion</h2>
                <p className="game-intro">Select the helper who will guide you on your adventure!</p>
                
                <div className="helper-select-container">
                    <div className="avatar-grid">
                        <div 
                            className={`helper-option card-3d ${selectedHelper === 'dora' ? 'selected' : ''}`}
                            onClick={() => selectHelper('dora')}
                            tabIndex={0}
                            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && selectHelper('dora')}
                        >
                            <div className="avatar-img-wrap">
                                <img src="/assets/images/avatar_dora.jpg" alt="Dora the Helper" />
                            </div>
                            <span className="avatar-name">Dora</span>
                            <span className="avatar-desc">Friendly Guide (Girl)</span>
                        </div>
                        <div 
                            className={`helper-option card-3d ${selectedHelper === 'diego' ? 'selected' : ''}`}
                            onClick={() => selectHelper('diego')}
                            tabIndex={0}
                            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && selectHelper('diego')}
                        >
                            <div className="avatar-img-wrap">
                                <img src="/assets/images/avatar_diego.jpg" alt="Diego the Helper" />
                            </div>
                            <span className="avatar-name">Diego</span>
                            <span className="avatar-desc">Enthusiastic Guide (Boy)</span>
                        </div>
                    </div>
                </div>

                <button 
                    id="btn-confirm-helper" 
                    className={`btn-primary-3d ${selectedHelper ? '' : 'disabled'}`}
                    onClick={handleConfirm}
                    style={{ marginTop: '20px' }}
                >
                    <span>Next: Create Profile</span> <i class="fas fa-arrow-right"></i>
                </button>

                {hasSavedGame && (
                    <button 
                        id="btn-resume-game-first" 
                        className="btn-primary-3d resume-btn" 
                        onClick={onResumeGame}
                        style={{ display: 'block', marginTop: '15px' }}
                    >
                        <span>Resume Adventure</span> <i className="fas fa-rotate-right"></i>
                    </button>
                )}
            </div>
        </section>
    );
}
