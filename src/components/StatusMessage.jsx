import React from 'react';

const StatusMessage = ({ loading, error }) => {
    if (loading) {
        return (
            <div className="status-message loading">
                <div className="spinner"></div>
                <span>Solving puzzle...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="status-message error">
                {error}
            </div>
        );
    }

    return null;
};

export default StatusMessage;
