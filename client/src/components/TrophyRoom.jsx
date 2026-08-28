import React from 'react';
import { playSound } from '../services/sound';

export default function TrophyRoom({
    playerName,
    avatar,
    completedLocations,
    onBack
}) {
    const locations = {
        level1: { name: "Recycling Rookie", badge: "badge-park", icon: "fa-recycle" },
        level2: { name: "Sorting Scout", badge: "badge-bus", icon: "fa-trash-alt" },
        level3: { name: "Compost Captain", badge: "badge-mart", icon: "fa-leaf" },
        level4: { name: "E-Waste Expert", badge: "badge-street", icon: "fa-bolt" },
        level5: { name: "Eco Hero Supreme", badge: "badge-beach", icon: "fa-trophy" },
        level6: { name: "Kindness Champion", badge: "badge-shelter", icon: "fa-paw" }
    };

    const avatars = {
        sparky: "/assets/images/avatar_sparky.png",
        lily: "/assets/images/avatar_lily.png",
        leo: "/assets/images/avatar_leo.png"
    };

    const kindnessPercent = Math.round(
        (completedLocations.level2 ? 33.3 : 0) + 
        (completedLocations.level3 ? 33.3 : 0) + 
        (completedLocations.level6 ? 33.4 : 0)
    );
    const ecoPercent = (completedLocations.level1 ? 50 : 0) + (completedLocations.level5 ? 50 : 0);
    const communityPercent = completedLocations.level4 ? 100 : 0;

    const allCompleted = Object.values(completedLocations).every(status => status === true);

    const handlePrint = () => {
        if (!allCompleted) return;
        playSound('victory');
        window.print();
    };

    const handleBack = () => {
        playSound('click');
        onBack();
    };

    const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = new Date().toLocaleDateString('en-US', dateOptions);

    return (
        <section id="screen-trophy" className="game-screen active">
            <header className="game-header">
                <button id="btn-trophy-back" className="btn-back" onClick={handleBack}>
                    <i className="fas fa-arrow-left"></i> Back to Map
                </button>
                <h2><i className="fas fa-award"></i> Trophy Room & Diploma</h2>
            </header>

            <main className="trophy-layout">
                <div className="trophy-columns">
                    {/* Badges Panel */}
                    <div className="badges-panel card-3d">
                        <h3>Your Honor Badges</h3>
                        <p className="badges-desc">Complete all levels to unlock every badge!</p>
                        
                        <div className="badges-showcase">
                            {Object.keys(locations).map(locId => {
                                const loc = locations[locId];
                                const isDone = completedLocations[locId];

                                return (
                                    <div 
                                        key={locId}
                                        className={`badge-item ${isDone ? '' : 'locked'}`} 
                                        id={loc.badge}
                                    >
                                        <div className="badge-ring">
                                            <div className="badge-center">
                                                <i className={`fas ${loc.icon} ${locId === 'level5' && isDone ? 'animate-spin-slow' : ''}`}></i>
                                            </div>
                                        </div>
                                        <h4>{loc.name}</h4>
                                        <span 
                                            className="badge-status-txt"
                                            style={isDone ? {
                                                backgroundColor: '#d4edda',
                                                color: '#155724'
                                            } : {
                                                backgroundColor: '#e2e8f0',
                                                color: '#64748b'
                                            }}
                                        >
                                            {isDone ? 'Earned!' : 'Locked'}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Skills report */}
                        <div className="skills-dashboard">
                            <h3 className="skills-title"><i className="fas fa-chart-bar"></i> Civic Skills Report</h3>
                            <div className="skill-meter-group">
                                <div className="skill-meter-item">
                                    <span className="skill-meter-label">
                                        <i className="fas fa-heart" style={{ color: '#ff7675' }}></i> Kindness & Respect
                                    </span>
                                    <div className="skill-progress-bar-wrap">
                                        <div 
                                            id="meter-kindness" 
                                            className="skill-progress-bar-fill" 
                                            style={{ width: `${kindnessPercent}%` }}
                                        ></div>
                                    </div>
                                    <span id="txt-meter-kindness" className="skill-meter-percent">{kindnessPercent}%</span>
                                </div>
                                <div className="skill-meter-item">
                                    <span className="skill-meter-label">
                                        <i className="fas fa-leaf" style={{ color: '#55efc4' }}></i> Eco Sense
                                    </span>
                                    <div className="skill-progress-bar-wrap">
                                        <div 
                                            id="meter-eco" 
                                            className="skill-progress-bar-fill" 
                                            style={{ width: `${ecoPercent}%` }}
                                        ></div>
                                    </div>
                                    <span id="txt-meter-eco" className="skill-meter-percent">{ecoPercent}%</span>
                                </div>
                                <div className="skill-meter-item">
                                    <span className="skill-meter-label">
                                        <i className="fas fa-handshake" style={{ color: '#fdcb6e' }}></i> Community Care
                                    </span>
                                    <div className="skill-progress-bar-wrap">
                                        <div 
                                            id="meter-community" 
                                            className="skill-progress-bar-fill" 
                                            style={{ width: `${communityPercent}%` }}
                                        ></div>
                                    </div>
                                    <span id="txt-meter-community" className="skill-meter-percent">{communityPercent}%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Certificate Panel */}
                    <div className="certificate-panel card-3d">
                        <div id="diploma-print-area" className="diploma-frame">
                            <div className="diploma-inner">
                                <div className="diploma-header">
                                    <i className="fas fa-ribbon diploma-seal"></i>
                                    <h3>CIVIC HERO ACADEMY</h3>
                                    <h4>DIPLOMA OF EXCELLENCE</h4>
                                </div>
                                <div className="diploma-body">
                                    <p className="text-certify">This certifies that</p>
                                    <h2 id="cert-name" className="cert-name">{playerName}</h2>
                                    <p className="text-reason">
                                        has successfully completed all citizenship and manners courses in Manner Town, demonstrating outstanding kindness, community care, and safety skills.
                                    </p>
                                </div>
                                <div className="diploma-footer">
                                    <div className="sign-block">
                                        <span className="signature">Mayor Manner</span>
                                        <div className="sign-line"></div>
                                        <span className="sign-label">Mayor of Manner Town</span>
                                    </div>
                                    <div className="cert-avatar-wrap">
                                        <img id="cert-avatar" src={avatars[avatar]} alt="Avatar Mascot" />
                                    </div>
                                    <div className="sign-block">
                                        <span className="signature-date" id="cert-date">{dateStr}</span>
                                        <div className="sign-line"></div>
                                        <span className="sign-label">Date Completed</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="certificate-actions">
                            <button 
                                id="btn-print-certificate" 
                                className={`btn-primary-3d ${allCompleted ? '' : 'disabled'}`}
                                onClick={handlePrint}
                            >
                                <i className="fas fa-print"></i> Print Certificate
                            </button>
                            <p className="print-note">Print your certificate once you complete all levels!</p>
                        </div>
                    </div>
                </div>
            </main>
        </section>
    );
}
