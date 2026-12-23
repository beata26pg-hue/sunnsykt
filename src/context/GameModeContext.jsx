import { createContext, useState, useEffect } from 'react';

export const GameModeContext = createContext();

export function GameModeProvider({ children }) {
    const [gamificationEnabled, setGamificationEnabled] = useState(() => {
        const savedMode = localStorage.getItem('gamificationEnabled');
        return savedMode !== 'false';
    });

    useEffect(() => {
        localStorage.setItem('gamificationEnabled', gamificationEnabled);
    }, [gamificationEnabled]);

    const toggleGamification = () => {
        setGamificationEnabled((current) => !current);
    };

    return (
        <GameModeContext.Provider
            value={{
                gamificationEnabled,
                toggleGamification
            }}
        >
            {children}
        </GameModeContext.Provider>
    );
}