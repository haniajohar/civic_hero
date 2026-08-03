import React from 'react';
import { playSound } from '../services/sound';

export default function FeedbackModal({
    isOpen,
    type, // 'success' or 'timesup'
    title,
    explanation,
    points,
    btnText,
    onAction
}) {
    if (!isOpen) return null;

    const handleAction = () => {
        playSound('click');
        onAction();
    };

    const isSuccess = type === 'success';

    return (
        <div id="feedback-modal" className="modal-overlay active">
            <div className="feedback-content card-3d">
                <div id="modal-icon-bg" className={`modal-icon-bg ${isSuccess ? 'success' : 'failure'}`}>
                    <i id="modal-icon" className={`fas ${isSuccess ? 'fa-check' : 'fa-hourglass-end'}`}></i>
                </div>
                <h2 id="modal-title" className="modal-title">{title}</h2>
                <p id="modal-explanation" className="modal-text">{explanation}</p>
                {isSuccess && points && (
                    <div id="modal-points-wrap" className="points-award" style={{ display: 'block' }}>
                        {points}
                    </div>
                )}
                <button 
                    id="btn-modal-next" 
                    className="btn-primary-3d" 
                    onClick={handleAction}
                    style={{ marginTop: '20px' }}
                >
                    <span>{btnText}</span> 
                    <i className={`fas ${isSuccess ? 'fa-arrow-right' : 'fa-redo'}`}></i>
                </button>
            </div>
        </div>
    );
}
