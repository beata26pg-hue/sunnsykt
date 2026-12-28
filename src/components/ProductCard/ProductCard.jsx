
import './ProductCard.css';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Plus, Minus, Trash } from 'lucide-react';
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { GameModeContext } from '../../context/GameModeContext';

export default function ProductCard({
    product,
    viewMode,
    onMouseEnter,
    onMouseLeave
}) {
    const {
        addToCart,
        cartItems,
        updateQuantity,
        activeEvent
    } = useContext(CartContext);
    const cartItem = cartItems.find(
        (item) => item.id === product.id
    );

    const quantity = cartItem?.quantity || 0;

    const isEventProduct = Boolean(
        activeEvent &&
        product.event &&
        product.event === activeEvent.id
    );

    const { gamificationEnabled } = useContext(GameModeContext);

    const handleDecrease = () => {
        updateQuantity(product.id, quantity - 1);
    };

    return (
        <div
            className={`product-card
                ${viewMode === 'list' ? 'product-card-list' : ''}
                ${isEventProduct && gamificationEnabled ? 'event-product' : ''}`}
        >
            <Link to={`/produkt/${product.slug}`}>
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

                <div className="product-price">
                    <span>{product.price} kr</span>

                    {quantity === 0 ? (
                        <button
                            type="button"
                            className="btn btn-add"
                            aria-label={`Legg ${product.name} i handlekurven`}
                            onClick={() => addToCart(product)}
                            onMouseEnter={onMouseEnter}
                            onMouseLeave={onMouseLeave}
                        >
                            <ShoppingCart />
                        </button>
                    ) : (
                        <div className="card-quantity">
                            <button
                                type="button"
                                className="btn btn-count"
                                onClick={handleDecrease}
                                aria-label="Reduser antall"
                            >
                                {quantity === 1 ? <Trash /> : <Minus />}
                            </button>

                            <span>{quantity}</span>

                            <button
                                type="button"
                                className="btn btn-count"
                                onClick={() => addToCart(product)}
                                aria-label="Øk antall"
                            >
                                <Plus />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
