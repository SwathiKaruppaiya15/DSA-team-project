import React from 'react';
import SudokuGrid from './SudokuGrid';

const SolutionDisplay = ({ solutions, count }) => {
    if (!solutions || solutions.length === 0) return null;

    return (
        <div className="solution-display">
            <h2 className="solution-count">
                Found {count} {count === 1 ? 'Solution' : 'Solutions'}
            </h2>
            <div className="solutions-container">
                {solutions.map((solution, index) => (
                    <div key={index} className="solution-item">
                        <h3 className="solution-title">Solution {index + 1}</h3>
                        <SudokuGrid
                            board={solution}
                            setBoard={() => { }}
                            readOnly={true}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SolutionDisplay;
