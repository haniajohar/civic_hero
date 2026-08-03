import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

export const getOrCreateUser = async (username, avatar, helper) => {
    const response = await api.post('/users', { username, avatar, helper });
    return response.data;
};

export const updateUserProgress = async (username, progressData) => {
    const response = await api.put(`/users/${username}/progress`, progressData);
    return response.data;
};

export const recordScore = async (scoreData) => {
    const response = await api.post('/scores', scoreData);
    return response.data;
};

export const getHighScores = async () => {
    const response = await api.get('/scores/high-scores');
    return response.data;
};

export default {
    getOrCreateUser,
    updateUserProgress,
    recordScore,
    getHighScores
};
