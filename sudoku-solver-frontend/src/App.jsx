import React, { useState } from 'react';
import SudokuGrid from './SudokuGrid';
import SolutionsDisplay from './SolutionsDisplay';
import './index.css';

const INITIAL_BOARD = Array(4).fill(null).map(() => Array(4).fill(0));

function App() {
    const [board, setBoard] = useState(INITIAL_BOARD);
    const [solutions, setSolutions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSolve = async () => {
        setLoading(true);
        setError(null);
        setSolutions([]);

        try {
            const response = await fetch('http://localhost:8081/api/solve', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ board }),
            });

            const data = await response.json();

            if (data.success) {
                setSolutions(data.solutions);
            } else {
                setError(data.message || 'Failed to solve Sudoku');
            }

        } catch (err) {
            console.error('Error solving Sudoku:', err);
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setBoard(INITIAL_BOARD);
        setSolutions([]);
        setError(null);
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>4x4 Sudoku Solver</h1>
                <p>Enter numbers 1-4 and click Solve</p>
            </header>

            <main className="main-content">
                <div className="puzzle-section">
                    <SudokuGrid
                        board={board}
                        setBoard={setBoard}
                    />
                    
                    <div className="controls">
                        <button
                            className="btn-primary"
                            onClick={handleSolve}
                            disabled={loading}
                        >
                            {loading ? 'Solving...' : 'Solve'}
                        </button>
                        
                        <button
                            className="btn-secondary"
                            onClick={handleClear}
                            disabled={loading}
                        >
                            Clear
                        </button>
                    </div>

                    {error && (
                        <div className="status-message error">
                            {error}
                        </div>
                    )}
                </div>

                <SolutionsDisplay solutions={solutions} />
            </main>
        </div>
    );
}

export default App;
