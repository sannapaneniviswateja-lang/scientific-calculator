import { useState, useEffect } from 'react';
import Calculator from './components/Calculator';
import './App.css'; // We'll keep this but rely mainly on index.css or just clear it

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-mode' : 'light-mode';
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`app-container ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="theme-toggle-container">
        <button className="theme-btn" onClick={toggleTheme}>
          {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>
      <Calculator />
    </div>
  );
}

export default App;
