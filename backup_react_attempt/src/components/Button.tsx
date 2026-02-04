import React, { useEffect, useState } from 'react';

interface ButtonProps {
    label: string;
    onClick: (value: string) => void;
    type?: 'number' | 'operator' | 'action' | 'scientific';
    className?: string;
    keyboardKey?: string; // Key to trigger this button
}

const Button: React.FC<ButtonProps> = ({
    label,
    onClick,
    type = 'number',
    className = '',
    keyboardKey
}) => {
    const [isHighlighted, setIsHighlighted] = useState(false);

    useEffect(() => {
        if (!keyboardKey) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            // Check if key matches. Note: "Enter" might map to "=" button if we pass "=" as keyboardKey?
            // Actually, we should handle mapping in parent or here.
            // Simple exact match for now, loose comparison for some.
            if (e.key === keyboardKey) {
                setIsHighlighted(true);
                // We do NOT trigger onClick here usually, that's done by the global listener or here.
                // User requirements say: "corresponding calculator button must visually highlight"
            }
        };

        const handleKeyUp = (e: KeyboardEvent) => {
            if (e.key === keyboardKey) {
                setIsHighlighted(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [keyboardKey]);

    return (
        <button
            className={`calc-btn ${type} ${isHighlighted ? 'active-highlight' : ''} ${className}`}
            onClick={() => onClick(label)}
        >
            {label}
        </button>
    );
};

export default Button;
