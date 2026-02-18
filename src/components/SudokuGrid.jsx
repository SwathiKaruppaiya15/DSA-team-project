import React from 'react';
import SudokuCell from './SudokuCell';

const SudokuGrid = ({ board, setBoard, readOnly = false }) => {
    const handleCellChange = (r, c, val) => {
        if (readOnly) return;
        const newBoard = board.map((row, rowIndex) =>
            row.map((cell, colIndex) => {
                if (rowIndex === r && colIndex === c) {
                    return val === '' ? '' : parseInt(val, 10);
                }
                return cell;
            })
        );
        setBoard(newBoard);
    };

    return (
        <div className="sudoku-grid">
            {board.map((row, rowIndex) => (
                <div key={rowIndex} className="sudoku-row">
                    {row.map((cell, colIndex) => (
                        <SudokuCell
                            key={`${rowIndex}-${colIndex}`}
                            rowIndex={rowIndex}
                            colIndex={colIndex}
                            value={cell}
                            onChange={handleCellChange}
                            readOnly={readOnly}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
};

export default SudokuGrid;
