import React, { useRef } from 'react';

const SudokuCell = ({ value, onChange, rowIndex, colIndex, readOnly = false }) => {
    const inputRef = useRef(null);

    const handleChange = (e) => {
        const val = e.target.value;
        // Allow empty string or numbers 1-4
        if (val === '' || (/^[1-4]$/.test(val))) {
            onChange(rowIndex, colIndex, val);

            // Auto-focus next cell logic can be handled in parent or here
            // For simplicity in this separated component, we keep it simple or use a prop if needed.
            // But user asked for "Automatically move focus to next cell on input".
            // This is often easier managed by the grid via refs, but let's keep it simple first.
            if (val !== '' && !readOnly) {
                // Simple focus next logic could go here if we had access to other refs, 
                // but data-flow is better handled in the grid.
                const nextId = `cell-${rowIndex * 4 + colIndex + 1}`;
                const nextEl = document.getElementById(nextId);
                if (nextEl) nextEl.focus();
            }
        }
    };

    const handleKeyDown = (e) => {
        // Allow navigation with arrow keys? (Optional polish)
        // For now, focus on core constraints.
        if (e.key === 'Backspace' || e.key === 'Delete') {
            if (value === '') {
                // Move back?
                const prevId = `cell-${rowIndex * 4 + colIndex - 1}`;
                const prevEl = document.getElementById(prevId);
                if (prevEl) prevEl.focus();
            }
        }
    };

    // Determine border classes for 2x2 subgrid visual separation
    // Thicker right border for col 1 (0-indexed)
    // Thicker bottom border for row 1
    const isRightBorder = colIndex === 1;
    const isBottomBorder = rowIndex === 1;

    const className = `sudoku-cell ${isRightBorder ? 'border-r-thick' : ''} ${isBottomBorder ? 'border-b-thick' : ''} ${readOnly ? 'readonly' : ''}`;

    return (
        <input
            id={`cell-${rowIndex * 4 + colIndex}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value === 0 ? '' : value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            className={className}
            disabled={readOnly}
            autoComplete="off"
        />
    );
};

export default SudokuCell;
