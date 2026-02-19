import React from 'react';

const SudokuGrid = ({ board, setBoard, readOnly = false }) => {
    const handleCellChange = (row, col, value) => {
        if (readOnly) return;
        
        // Only allow numbers 1-4 or empty
        if (value === '' || /^[1-4]$/.test(value)) {
            const newBoard = board.map((r, rowIndex) =>
                r.map((c, colIndex) => {
                    if (rowIndex === row && colIndex === col) {
                        return value === '' ? 0 : parseInt(value, 10);
                    }
                    return c;
                })
            );
            setBoard(newBoard);
        }
    };

    return (
        <div className="sudoku-grid">
            {board.map((row, rowIndex) => (
                <div key={rowIndex} className="sudoku-row">
                    {row.map((cell, colIndex) => (
                        <input
                            key={`${rowIndex}-${colIndex}`}
                            type="text"
                            maxLength={1}
                            value={cell === 0 ? '' : cell}
                            onChange={(e) => handleCellChange(rowIndex, colIndex, e.target.value)}
                            className={`sudoku-cell ${colIndex === 1 ? 'border-r-thick' : ''} ${rowIndex === 1 ? 'border-b-thick' : ''} ${readOnly ? 'readonly' : ''}`}
                            disabled={readOnly}
                            inputMode="numeric"
                        />
                    ))}
                </div>
            ))}
        </div>
    );
};

export default SudokuGrid;
