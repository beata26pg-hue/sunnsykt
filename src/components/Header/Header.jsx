import './Header.css';
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { NavLink, Link } from 'react-router-dom';
import { Heart, Store, ShoppingCart, CalendarCheckIcon, Gift } from 'lucide-react';
import HeaderPoints from './HeaderPoints/HeaderPoints';

export default function Header() {
    const { totalItems } = useContext(CartContext);

    return (
        <header className="site-header">
            <div className="header-inner">

                <Link to="/" className="logo">
                    <img src="/sunnsykt/logo.svg" alt="" />
                </Link>

                <nav className="main-nav">
                    <NavLink to="/butikk"><Store />Butikk</NavLink>
                    <NavLink to="/arrangementer"><CalendarCheckIcon />Tilbud</NavLink>
                    <NavLink className="yellow" to="/om-oss"><Gift />Dagens overaskelse</NavLink>
                </nav>
                <div className="nav-action">
                    <HeaderPoints />
                    <Link to="/handlekurv" className="cart-link">
                        <ShoppingCart />
                        <span className="cart-count">{totalItems}</span>
                    </Link>
                    <button type="button" aria-label="Favoritter">
                        <Heart color='#BA1108' />
                    </button>
                </div>



            </div>
        </header>
    )
}