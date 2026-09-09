import React, { useState, useEffect } from 'react';
import { getHighScores } from '../services/api';
import { playSound } from '../services/sound';

const defaultBenchmarkScores = [
    { username: "Eco Sparky", level: "level5", completionTime: 18, stars: 3, score: 150 },
    { username: "Kind Lily", level: "level8", completionTime: 21, stars: 3, score: 140 },
    { username: "Brave Leo", level: "level6", completionTime: 24, stars: 3, score: 130 },
    { username: "Sunny Scout", level: "level7", completionTime: 27, stars: 3, score: 120 },
    { username: "Green Hero", level: "level9", completionTime: 29, stars: 3, score: 110 }
];

const levelNames = {
    level1: "Sunny Park",
    level2: "School Yard",
    level3: "Manner Mart",
    level4: "Street Corner",
    level5: "Windy Beach",
    level6: "Stray Rescue",
    level7: "Library of Honesty",
    level8: "Public Bus Courtesy",
    level9: "Fair Play Playground"
};

export default function LeaderboardModal({ isOpen, onClose }) {
    const [scores, setScores] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isOpen) return;

        let isMounted = true;
        setLoading(true);

        getHighScores()
            .then(data => {
                if (isMounted) {
                    if (data && data.length > 0) {
                        setScores(data);
                    } else {
                        setScores(defaultBenchmarkScores);
                    }
                    setLoading(false);
                }
            })
            .catch(() => {
                if (isMounted) {
                    setScores(defaultBenchmarkScores);
                    setLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleClose = () => {
        playSound('click');
        onClose();
    };

    return (
        <div className="modal-overlay active" onClick={handleClose}>
            <div 
                className="leaderboard-modal-card card-3d animate-pop" 
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="leaderboard-header">
                    <div className="leaderboard-title-wrap">
                        <i className="fas fa-trophy gold trophy-main-icon"></i>
                        <div>
                            <h2>Civic Hall of Fame</h2>
                            <p>Top Manner Town citizens & fastest sorting champions!</p>
                        </div>
                    </div>
                    <button className="btn-close-modal" onClick={handleClose} title="Close">
                        <i className="fas fa-times"></i>
                    </button>
                </div>

                {/* Content */}
                <div className="leaderboard-body">
                    {loading ? (
                        <div className="leaderboard-loading">
                            <i className="fas fa-spinner fa-spin"></i>
                            <p>Loading Hall of Fame records...</p>
                        </div>
                    ) : (
                        <>
                            {/* Podium for Top 3 */}
                            {scores.length >= 3 && (
                                <div className="podium-container">
                                    {/* 2nd Place */}
                                    <div className="podium-card silver-podium">
                                        <div className="podium-medal">🥈 2nd</div>
                                        <div className="podium-user">{scores[1]?.username}</div>
                                        <div className="podium-level">{levelNames[scores[1]?.level] || scores[1]?.level}</div>
                                        <div className="podium-time">{scores[1]?.completionTime}s · ⭐⭐⭐</div>
                                        <div className="podium-pts">{scores[1]?.score} pts</div>
                                    </div>

                                    {/* 1st Place */}
                                    <div className="podium-card gold-podium">
                                        <div className="podium-crown">👑</div>
                                        <div className="podium-medal">🥇 1st</div>
                                        <div className="podium-user">{scores[0]?.username}</div>
                                        <div className="podium-level">{levelNames[scores[0]?.level] || scores[0]?.level}</div>
                                        <div className="podium-time">{scores[0]?.completionTime}s · ⭐⭐⭐</div>
                                        <div className="podium-pts">{scores[0]?.score} pts</div>
                                    </div>

                                    {/* 3rd Place */}
                                    <div className="podium-card bronze-podium">
                                        <div className="podium-medal">🥉 3rd</div>
                                        <div className="podium-user">{scores[2]?.username}</div>
                                        <div className="podium-level">{levelNames[scores[2]?.level] || scores[2]?.level}</div>
                                        <div className="podium-time">{scores[2]?.completionTime}s · ⭐⭐⭐</div>
                                        <div className="podium-pts">{scores[2]?.score} pts</div>
                                    </div>
                                </div>
                            )}

                            {/* Full High Scores List */}
                            <div className="scores-table-wrap">
                                <table className="scores-table">
                                    <thead>
                                        <tr>
                                            <th>Rank</th>
                                            <th>Citizen</th>
                                            <th>Level Cleared</th>
                                            <th>Time</th>
                                            <th>Stars</th>
                                            <th>Score</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {scores.map((item, index) => (
                                            <tr key={index} className={`score-row rank-${index + 1}`}>
                                                <td className="score-rank">
                                                    {index === 0 ? '🥇 #1' : index === 1 ? '🥈 #2' : index === 2 ? '🥉 #3' : `#${index + 1}`}
                                                </td>
                                                <td className="score-user font-bold">{item.username}</td>
                                                <td className="score-level-name">{levelNames[item.level] || item.level}</td>
                                                <td className="score-time">{item.completionTime || 0}s</td>
                                                <td className="score-stars">
                                                    {"⭐".repeat(Math.min(3, item.stars || 3))}
                                                </td>
                                                <td className="score-pts font-bold">{item.score || 0} pts</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </div>

                {/* Footer */}
                <div className="leaderboard-footer">
                    <button className="btn-primary-3d" onClick={handleClose}>
                        <span>Back to Adventure</span> <i className="fas fa-check"></i>
                    </button>
                </div>
            </div>
        </div>
    );
}
