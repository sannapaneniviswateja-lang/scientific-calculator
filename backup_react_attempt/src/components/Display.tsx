import React from 'react';

interface DisplayProps {
    value: string;
    history: string;
}

const Display: React.FC<DisplayProps> = ({ value, history }) => {
    return (
        <div className="display-container glass-panel">
            <div className="history">{history}</div>
            <div className="current-value" id="display">{value}</div>
        </div>
    );
};

export default Display;
