import React, { useState, useEffect, useCallback } from 'react';
import Display from './Display';
import Button from './Button';

const Calculator: React.FC = () => {
    const [currentInput, setCurrentInput] = useState('0');
    const [history, setHistory] = useState('');
    const [isScientific, setIsScientific] = useState(false);
    const [lastWasResult, setLastWasResult] = useState(false);

    const safeCalculate = (expression: string) => {
        try {
            // Replace symbols with JS Math functions
            let evalString = expression
                .replace(/×/g, '*')
                .replace(/÷/g, '/')
                .replace(/−/g, '-')
                .replace(/sin\(/g, 'Math.sin(')
                .replace(/cos\(/g, 'Math.cos(')
                .replace(/tan\(/g, 'Math.tan(')
                .replace(/log\(/g, 'Math.log10(')
                .replace(/√\(/g, 'Math.sqrt(') // Expecting √(x)
                .replace(/π/g, 'Math.PI');

            // Note: A real production app might use a math parser library like math.js
            // for better precision and safety. Using Function constructor for this requirement.
            // eslint-disable-next-line
            const result = new Function('return ' + evalString)();

            if (!isFinite(result) || isNaN(result)) return 'Error';

            // limit decimals
            return String(Math.round(result * 100000000) / 100000000);
        } catch {
            return 'Error';
        }
    };

    const handleButtonClick = useCallback((value: string) => {
        if (value === 'C') {
            setCurrentInput('0');
            setHistory('');
            return;
        }

        if (value === 'DEL') {
            if (currentInput === 'Error') {
                setCurrentInput('0');
                return;
            }
            if (currentInput.length === 1) {
                setCurrentInput('0');
            } else {
                setCurrentInput(currentInput.slice(0, -1));
            }
            return;
        }

        if (value === '=') {
            const result = safeCalculate(currentInput);
            setHistory(currentInput);
            setCurrentInput(result);
            setLastWasResult(true);
            return;
        }

        // Handle numbers/operators
        if (lastWasResult) {
            if ('0123456789.'.includes(value)) {
                setCurrentInput(value); // Start new calculation
            } else {
                setCurrentInput(currentInput + value); // Continue with result
            }
            setLastWasResult(false);
        } else {
            if (currentInput === '0' && !'+-*/×÷'.includes(value) && value !== '.') {
                // Replace 0 unless it's an operator
                setCurrentInput(value);
            } else {
                setCurrentInput(currentInput + value);
            }
        }
    }, [currentInput, lastWasResult]);

    // Keyboard mapping
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const key = e.key;

            if (!isNaN(Number(key))) handleButtonClick(key);
            if (['+', '-', '*', '/', '.', '(', ')'].includes(key)) handleButtonClick(key);
            if (key === 'Enter') {
                e.preventDefault();
                handleButtonClick('=');
            }
            if (key === 'Backspace') handleButtonClick('DEL');
            if (key === 'Escape') handleButtonClick('C');

            // Scientific keys could be mapped here too if needed
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleButtonClick]);

    const toggleScientific = () => {
        setIsScientific(!isScientific);
    };

    return (
        <div className={`calculator glass-panel ${isScientific ? 'scientific' : 'normal'}`}>
            <div className="header">
                <label className="switch">
                    <input type="checkbox" checked={isScientific} onChange={toggleScientific} />
                    <span className="slider round"></span>
                </label>
                <span className="mode-label">{isScientific ? 'Scientific' : 'Normal'}</span>
            </div>

            <Display value={currentInput} history={history} />

            <div className="keypad-grid">
                {/* Scientific Section */}
                <div className={`scientific-keys ${isScientific ? 'visible' : ''}`}>
                    <Button label="sin(" onClick={handleButtonClick} type="scientific" />
                    <Button label="cos(" onClick={handleButtonClick} type="scientific" />
                    <Button label="tan(" onClick={handleButtonClick} type="scientific" />
                    <Button label="log(" onClick={handleButtonClick} type="scientific" />
                    <Button label="√(" onClick={() => handleButtonClick('√(')} type="scientific" />
                    <Button label="π" onClick={handleButtonClick} type="scientific" />
                    <Button label="(" onClick={handleButtonClick} type="scientific" keyboardKey="(" />
                    <Button label=")" onClick={handleButtonClick} type="scientific" keyboardKey=")" />
                </div>

                {/* Standard Section */}
                <div className="standard-keys">
                    <Button label="C" onClick={handleButtonClick} type="action" className="span-2" keyboardKey="Escape" />
                    <Button label="DEL" onClick={handleButtonClick} type="action" keyboardKey="Backspace" />
                    <Button label="/" onClick={handleButtonClick} type="operator" keyboardKey="/" />

                    <Button label="7" onClick={handleButtonClick} keyboardKey="7" />
                    <Button label="8" onClick={handleButtonClick} keyboardKey="8" />
                    <Button label="9" onClick={handleButtonClick} keyboardKey="9" />
                    <Button label="*" onClick={handleButtonClick} type="operator" keyboardKey="*" />

                    <Button label="4" onClick={handleButtonClick} keyboardKey="4" />
                    <Button label="5" onClick={handleButtonClick} keyboardKey="5" />
                    <Button label="6" onClick={handleButtonClick} keyboardKey="6" />
                    <Button label="-" onClick={handleButtonClick} type="operator" keyboardKey="-" />

                    <Button label="1" onClick={handleButtonClick} keyboardKey="1" />
                    <Button label="2" onClick={handleButtonClick} keyboardKey="2" />
                    <Button label="3" onClick={handleButtonClick} keyboardKey="3" />
                    <Button label="+" onClick={handleButtonClick} type="operator" keyboardKey="+" />

                    <Button label="0" onClick={handleButtonClick} className="span-2" keyboardKey="0" />
                    <Button label="." onClick={handleButtonClick} keyboardKey="." />
                    <Button label="=" onClick={handleButtonClick} type="action" className="equal" keyboardKey="Enter" />
                </div>
            </div>
        </div>
    );
};

export default Calculator;
