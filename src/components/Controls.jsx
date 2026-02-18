import React from 'react';

const Controls = ({ onSolve, onClear, loading, canSolve }) => {
    return (
        <div className="controls">
            <button
                className="btn-primary"
                onClick={onSolve}
                disabled={loading || !canSolve}
            >
                {loading ? 'Solving...' : 'Solve'}
            </button>
            <button
                className="btn-secondary"
                onClick={onClear}
                disabled={loading}
            >
                Clear
            </button>
        </div>
    );
};

export default Controls;
