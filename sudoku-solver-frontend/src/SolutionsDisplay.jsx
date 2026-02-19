import React from 'react';

const SolutionsDisplay = ({ solutions }) => {
    if (!solutions || solutions.length === 0) {
        return null;
    }

    return (
        <div className="solutions-container">
            <div className="solution-count">
                {solutions.length} Solution{solutions.length !== 1 ? 's' : ''} Found
            </div>
            <div className="solutions-grid">
                {solutions.map((solution, index) => (
                    <div key={index} className="solution-item">
                        <div className="solution-title">
                            Solution {index + 1}
                        </div>
                        <div className="sudoku-grid">
                            {solution.map((row, rowIndex) => (
                                <div key={rowIndex} className="sudoku-row">
                                    {row.map((cell, colIndex) => (
                                        <input
                                            key={`${rowIndex}-${colIndex}`}
                                            type="text"
                                            value={cell}
                                            readOnly
                                            className={`sudoku-cell ${colIndex === 1 ? 'border-r-thick' : ''} ${rowIndex === 1 ? 'border-b-thick' : ''} readonly`}
                                        />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SolutionsDisplay;
