import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1/sudoku';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const solveSudoku = async (board) => {
    const response = await api.post('/solve', { board });
    return response.data;
};

export default api;