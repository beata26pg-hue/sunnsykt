
import './ProductCard.css';
import { Link } from 'react-router-dom'
import { ShoppingCart, Heart } from 'lucide-react';
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext'
import { GameModeContext } from '../../context/GameModeContext';

export default function ProductCard({
    product,
    viewMode,
    onMouseEnter,
    onMouseLeave
}) {
    const { addToCart, activeEvent } = useContext(CartContext);
    const isEventProduct = Boolean(
        activeEvent &&
        product.event &&
        product.event === activeEvent.id
    );
    const { gamificationEnabled } = useContext(GameModeContext);

    return (
        <div
            className={`product-card 
    ${viewMode === 'list' ? 'product-card-list' : ''} 
    ${isEventProduct && gamificationEnabled ? 'event-product' : ''}`}
        >            <Link
            to={`/produkt/${product.slug}`}

        >
                <div className="product-image">
                    <img
                        src={`${import.meta.env.BASE_URL}${product.image}`}
                        alt={product.name}
                    />
                </div>
            </Link>
            <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.weight}</p>

            </div>
            <div className="product-actions">

                <span className="product-points">
                    +{product.points} poeng
                </span>
                <span className="product-fav">
                    <button type="button" className="btn btn-fav">
                        <Heart />
                    </button>
                </span>
                <p className="product-price">{product.price} kr
                    <button type="button" className="btn btn-add" onClick={() => addToCart(product)} onMouseEnter={onMouseEnter}
                        onMouseLeave={onMouseLeave}>
                        <ShoppingCart />
                    </button>
                </p>


            </div>
        </div>
    );
}
