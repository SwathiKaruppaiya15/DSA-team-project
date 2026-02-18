import React, { useState } from 'react';
import SudokuGrid from './components/SudokuGrid';
import Controls from './components/Controls';
import SolutionDisplay from './components/SolutionDisplay';
import StatusMessage from './components/StatusMessage';
import { solveSudoku } from './services/api';
import './index.css';

const INITIAL_BOARD = [
  ['', '', '', ''],
  ['', '', '', ''],
  ['', '', '', ''],
  ['', '', '', '']
];

function App() {
  const [board, setBoard] = useState(INITIAL_BOARD);
  const [solutions, setSolutions] = useState([]);
  const [solutionCount, setSolutionCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSolve = async () => {
    setLoading(true);
    setError(null);
    setSolutions([]);
    setSolutionCount(0);

    // Prepare board for API: convert empty strings to 0
    const apiBoard = board.map(row =>
      row.map(cell => (cell === '' ? 0 : parseInt(cell, 10)))
    );

    try {
      const data = await solveSudoku(apiBoard);

      if (data.status === 'success') {
        setSolutions(data.solutions);
        setSolutionCount(data.solution_count);
      } else {
        // Handle API returning error status but 200 OK
        setError(data.message || 'Failed to solve');
      }

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || 'Network Error');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setBoard(INITIAL_BOARD);
    setSolutions([]);
    setSolutionCount(0);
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
          <Controls
            onSolve={handleSolve}
            onClear={handleClear}
            loading={loading}
            canSolve={!loading}
          />
          <StatusMessage loading={loading} error={error} />
        </div>

        <SolutionDisplay solutions={solutions} count={solutionCount} />
      </main>
    </div>
  );
}

export default App;
