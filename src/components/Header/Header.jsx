
import './Header.css';
import { useContext, useState, useEffect } from 'react';
import { CartContext } from '../../context/CartContext';
import { NavLink, Link } from 'react-router-dom';
import { Heart, Store, ShoppingCart, CalendarCheckIcon, Gift, User } from 'lucide-react';
import HeaderPoints from './HeaderPoints/HeaderPoints';
import DailySurprise from '../DailySurprise/DailySurprise';
import { GameModeContext } from '../../context/GameModeContext';

export default function Header() {
    const { totalItems } = useContext(CartContext);
    const [showSurprise, setShowSurprise] = useState(false);
    const { gamificationEnabled } = useContext(GameModeContext);
    useEffect(() => {
        if (!gamificationEnabled) {
            setShowSurprise(false);
        }
    }, [gamificationEnabled]);
    return (
        <header className="site-header">
            <div className="header-inner">

                <Link to="/" className="logo">
                    <img src="/sunnsykt/logo.svg" className="logo-dsktop" alt="logo" />
                    <img src="/sunnsykt/logo-mobile.png" className="logo-mobile" alt="logo" />

                </Link>

                <nav className="main-nav">
                    <NavLink to="/butikk"><Store /><span>Butikk</span></NavLink>
                    <NavLink to="/arrangementer"><CalendarCheckIcon /><span>Tilbud</span></NavLink>
                    {gamificationEnabled && <button
                        type="button"
                        className="daily"
                        onClick={() => setShowSurprise(true)}
                    >
                        <Gift />
                        <span>Dagens overraskelse</span>
                    </button>}

                </nav>

                <div className="nav-action">
                    <HeaderPoints />
                    <Link to="/handlekurv" className="cart-link">
                        <ShoppingCart />
                        <span className="cart-count">{totalItems}</span>
                    </Link>
                    <Link to="/kundeprofil" className="cart-link">
                        <User className="user-icon" />
                    </Link>
                    <button type="button" aria-label="Favoritter">
                        <Heart color="#BA1108" />
                    </button>
                </div>

                {showSurprise && (
                    <DailySurprise onClose={() => setShowSurprise(false)} />
                )}

            </div>
        </header>
    );
}
