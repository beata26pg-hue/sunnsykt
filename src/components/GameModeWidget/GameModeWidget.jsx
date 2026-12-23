import { useState, useContext } from 'react';
import { GameModeContext } from '../../context/GameModeContext';
import { Gamepad2, X } from 'lucide-react';
import './GameModeWidget.css';

export default function GameModeWidget() {
    const [isOpen, setIsOpen] = useState(false);

    const { gamificationEnabled, toggleGamification } =
        useContext(GameModeContext);

    return (
        <div className="game-mode-widget">
            {isOpen && (
                <div className="game-mode-panel">
                    <div className="game-mode-header">
                        <h3>Spillmodus</h3>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Lukk"
                        >
                            <X />
                        </button>
                    </div>

                    <p>
                        Aktiver eller deaktiver spillfunksjonene i butikken.
                    </p>

                    <label className="game-mode-toggle">
                        <span>Gamification</span>

                        <input
                            type="checkbox"
                            checked={gamificationEnabled}
                            onChange={toggleGamification}
                        />

                        <span className="toggle-slider"></span>
                    </label>
                </div>
            )}

            <button
                type="button"
                className="game-mode-button"
                onClick={() => setIsOpen((current) => !current)}
                aria-label="Åpne spillmodus"
                aria-expanded={isOpen}
            >
                {isOpen ? <X /> : <Gamepad2 />}
            </button>
        </div>
    );
}