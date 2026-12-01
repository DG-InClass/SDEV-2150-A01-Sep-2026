// src/context/ThemeProvider.jsx
import { useState } from 'react';
import { ThemeContext } from './ThemeContext';

export default function ThemeProvider(props) {
    const { children } = props;
    const [theme, setTheme] = useState('light');

    function toggleTheme() {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    }

    return <ThemeContext.Provider value={ { theme, toggleTheme } }>
        {children}
    </ThemeContext.Provider>;
}
