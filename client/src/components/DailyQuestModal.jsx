import React, { useState } from 'react';
import { playSound } from '../services/sound';
import { triggerConfetti } from '../services/confetti';

const dailyDilemmas = [
    {
        id: 1,
        title: "The Lost Sketchbook",
        category: "Honesty & Integrity",
        icon: "fa-book-open",
        dilemma: "You spot a colorful backpack left behind on a park bench with someone's drawing sketchbook inside. What is the heroic choice?",
        options: [
            { text: "Keep the drawing pens and leave the bag.", correct: false, reason: "Taking items that aren't yours hurts the person who lost them." },
            { text: "Bring it safely to the Park Ranger or Lost & Found station.", correct: true, reason: "True heroes practice honesty! The owner will be so relieved to get their art back." },
            { text: "Hide the backpack behind a tree.", correct: false, reason: "Hiding someone's belongings prevents them from finding it." }
        ]
    },
    {
        id: 2,
        title: "The Lonely Lunch Table",
        category: "Kindness & Inclusivity",
        icon: "fa-heart",
        dilemma: "A new student at school is sitting alone at lunch, looking shy and nervous. What is the kindest action?",
        options: [
            { text: "Walk over with a warm smile and invite them to sit with you.", correct: true, reason: "Incredible empathy! Making someone feel welcome can turn a scary first day into a wonderful friendship." },
            { text: "Ignore them because you don't know their name yet.", correct: false, reason: "Being ignored makes people feel lonely and left out." },
            { text: "Point and whisper with other classmates.", correct: false, reason: "Whispering makes new students feel uncomfortable." }
        ]
    },
    {
        id: 3,
        title: "The Rainy Porch Kitty",
        category: "Animal Welfare & Care",
        icon: "fa-paw",
        dilemma: "A neighborhood street cat is shivering under a porch on a cold, rainy evening. How can you help responsibly?",
        options: [
            { text: "Feed it a chocolate bar from your pocket.", correct: false, reason: "Chocolate is toxic to cats and dogs! Never feed sweets to pets." },
            { text: "Ask an adult to help leave clean water, safe kibble, and check with a local animal shelter.", correct: true, reason: "Compassionate hero! Safe nutrition and responsible shelter care keep animals safe." },
            { text: "Clap loudly to scare it away into the rain.", correct: false, reason: "Scaring cold animals causes stress and fear." }
        ]
    },
    {
        id: 4,
        title: "The Bus Courtesy Challenge",
        category: "Elder Respect & Courtesy",
        icon: "fa-person-cane",
        dilemma: "An elderly grandfather with a walking stick steps onto the crowded city bus. What should you do?",
        options: [
            { text: "Look out the window and pretend not to notice.", correct: false, reason: "Ignoring elders in need of seating is disrespectful." },
            { text: "Politely stand up and say: 'Excuse me, please take my seat, sir!'", correct: true, reason: "Top civic courtesy! Giving priority seats to elders keeps them safe and shows deep community respect." },
            { text: "Place your heavy backpack on the empty seat next to you.", correct: false, reason: "Blocking seats prevents those in need from sitting." }
        ]
    },
    {
        id: 5,
        title: "The Pocket Wrapper Dilemma",
        category: "Environmental Stewardship",
        icon: "fa-seedling",
        dilemma: "You finish a tasty fruit snack at the beach, but there are no trash bins nearby. What is the clean choice?",
        options: [
            { text: "Bury the plastic wrapper under a sandcastle.", correct: false, reason: "Buried plastics wash into the ocean and harm marine turtles and fish." },
            { text: "Keep the wrapper in your pocket or backpack until you find a proper bin.", correct: true, reason: "Clean planet champion! Carrying your trash until finding a bin keeps nature pristine." },
            { text: "Toss it into the sea waves.", correct: false, reason: "Littering in the sea causes ocean pollution." }
        ]
    },
    {
        id: 6,
        title: "The Knocked-Over Pencil Box",
        category: "Courage & Responsibility",
        icon: "fa-handshake",
        dilemma: "While hurrying to your desk, you accidentally bump into your friend's desk, spilling their pencils everywhere. What do you do?",
        options: [
            { text: "Stop immediately, help pick up every pencil, and say: 'I am so sorry!'", correct: true, reason: "Great integrity! Admitting mistakes and helping fix them proves true strength of character." },
            { text: "Run to your desk quickly so teacher doesn't see.", correct: false, reason: "Running away avoids responsibility and leaves a mess for your friend." },
            { text: "Blame the person walking behind you.", correct: false, reason: "Dishonesty damages trust and friendship." }
        ]
    },
    {
        id: 7,
        title: "The Playground Defender",
        category: "Anti-Bullying & Fair Play",
        icon: "fa-shield-heart",
        dilemma: "During recess, you hear someone teasing a smaller classmate about their shoes. What is the brave and ethical action?",
        options: [
            { text: "Join in the teasing so others think you are cool.", correct: false, reason: "Bullying hurts people deeply. Never participate in cruelty." },
            { text: "Stand next to your classmate and speak up calmly: 'Please stop, teasing is not cool.' Then invite them to play.", correct: true, reason: "Courageous defender! Standing up for others stops bullying in its tracks." },
            { text: "Take a video on a phone and share it.", correct: false, reason: "Recording mean moments spreads harm instead of helping." }
        ]
    }
];

export default function DailyQuestModal({ 
    isOpen, 
    onClose, 
    onAwardXp, 
    questStreak, 
    onIncrementStreak, 
    hasCompletedToday, 
    setHasCompletedToday,
    helper = 'dora'
}) {
    const dayIndex = new Date().getDay(); // 0-6 rotating index
    const quest = dailyDilemmas[dayIndex % dailyDilemmas.length];

    const [selectedOption, setSelectedOption] = useState(null);
    const [resultFeedback, setResultFeedback] = useState(null);

    if (!isOpen) return null;

    const handleOptionSelect = (opt, index) => {
        setSelectedOption(index);
        if (opt.correct) {
            playSound('quest_complete');
            triggerConfetti(90);
            setResultFeedback({
                isSuccess: true,
                title: "Ethical Champion! 🌟",
                message: opt.reason,
                bonus: "+25 Civic XP Awarded!"
            });
            if (!hasCompletedToday) {
                onAwardXp(25);
                onIncrementStreak();
                setHasCompletedToday(true);
            }
        } else {
            playSound('error');
            setResultFeedback({
                isSuccess: false,
                title: "Think It Over! 💭",
                message: opt.reason,
                bonus: "Try choosing the kind and honest path!"
            });
        }
    };

    const handleClose = () => {
        playSound('click');
        setSelectedOption(null);
        setResultFeedback(null);
        onClose();
    };

    return (
        <div className="modal-overlay active" onClick={handleClose}>
            <div 
                className="quest-modal-card card-3d animate-pop" 
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="quest-header">
                    <div className="quest-badge-wrap">
                        <i className={`fas ${quest.icon} quest-main-icon`}></i>
                        <div>
                            <span className="quest-category-lbl">{quest.category}</span>
                            <h2>Daily Civic Dilemma</h2>
                        </div>
                    </div>
                    <div className="quest-streak-badge">
                        <i className="fas fa-fire-flame-curved flame-gold"></i>
                        <span>{questStreak} Day Streak</span>
                    </div>
                    <button className="btn-close-modal" onClick={handleClose} title="Close">
                        <i className="fas fa-times"></i>
                    </button>
                </div>

                {/* Body */}
                <div className="quest-body">
                    <div className="quest-story-box">
                        <div className="quest-dilemma-title">
                            <i className="fas fa-compass yellow"></i> <strong>{quest.title}</strong>
                        </div>
                        <p className="quest-dilemma-text">{quest.dilemma}</p>
                    </div>

                    {/* Options */}
                    <div className="quest-options-grid">
                        {quest.options.map((opt, idx) => {
                            const isSelected = selectedOption === idx;
                            let btnClass = "quest-option-btn";
                            if (isSelected) {
                                btnClass += opt.correct ? " opt-correct" : " opt-wrong";
                            }
                            return (
                                <button
                                    key={idx}
                                    className={btnClass}
                                    onClick={() => handleOptionSelect(opt, idx)}
                                    disabled={hasCompletedToday && opt.correct}
                                >
                                    <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                                    <span className="opt-txt">{opt.text}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Feedback result */}
                    {resultFeedback && (
                        <div className={`quest-feedback-card ${resultFeedback.isSuccess ? 'feedback-success' : 'feedback-caution'}`}>
                            <div className="feedback-header">
                                <i className={`fas ${resultFeedback.isSuccess ? 'fa-circle-check text-green' : 'fa-circle-exclamation text-yellow'}`}></i>
                                <h4>{resultFeedback.title}</h4>
                            </div>
                            <p className="feedback-msg">{resultFeedback.message}</p>
                            {resultFeedback.isSuccess && (
                                <div className="feedback-bonus-tag">
                                    <i className="fas fa-star gold"></i> {resultFeedback.bonus}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="quest-footer">
                    <button className="btn-primary-3d" onClick={handleClose}>
                        <span>{resultFeedback?.isSuccess ? 'Claim & Continue' : 'Done'}</span> <i className="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </div>
    );
}
