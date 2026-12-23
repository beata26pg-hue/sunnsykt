
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Plus, Minus, Trash } from 'lucide-react';
import ShippingProgress from '../components/ShippingProgress/ShippingProgress';

const MINIMUM_ORDER = 600;
const SHIPPING_COST = 180;

export default function Cart() {
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        totalPoints,
        totalItems,
        freeShippingUnlocked
    } = useContext(CartContext);

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const remainingAmount = Math.max(MINIMUM_ORDER - totalPrice, 0);

    const shipping = freeShippingUnlocked ? 0 : SHIPPING_COST;
    const totalAmount = totalPrice + shipping;

    const canCheckout = totalPrice >= MINIMUM_ORDER;

    return (
        <div className="cart-page container">
            <h1>Handlekurv</h1>
            <p>Du har {totalItems} produkter i handlekurven.</p>

            <div className="cart">
                <div className="cart-items">
                    {cartItems.length === 0 ? (
                        <p>Handlekurven er tom.</p>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.id} className="cart-item">
                                <img
                                    src={`${import.meta.env.BASE_URL}${item.image}`}
                                    alt={item.name}
                                    width="100"
                                />

                                <div className="cart-item-info">
                                    <h3>{item.name}</h3>
                                    <p>{item.price} kr</p>

                                    {item.price > 0 && (
                                        <div className="quantity">
                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.id, item.quantity - 1)
                                                }
                                            >
                                                <Minus width={18} height={18} />
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.id, item.quantity + 1)
                                                }
                                            >
                                                <Plus width={18} height={18} />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <p className="cart-item-price">
                                    {(item.price * item.quantity).toFixed(2)} kr

                                    <button onClick={() => removeFromCart(item.id)}>
                                        <Trash width={18} height={18} />
                                    </button>
                                </p>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-total">
                    <h2>Oppsummering</h2>

                    <ShippingProgress
                        currentPoints={totalPoints}
                        targetPoints={200}
                    />

                    <div className="cart-summary">
                        <p>
                            <span>Delsum</span>
                            <span>{totalPrice.toFixed(2)} kr</span>
                        </p>

                        <p>
                            <span>Frakt</span>
                            <span>
                                {shipping === 0 ? 'Gratis' : `${shipping} kr`}
                            </span>
                        </p>

                        <div className="cart-grand-total">
                            <strong>Totalt</strong>
                            <strong>{totalAmount.toFixed(2)} kr</strong>
                        </div>
                    </div>

                    {!canCheckout && (
                        <p className="minimum-order-message">
                            Du handler for {totalPrice.toFixed(2)} kr.
                            Handle for ytterligere {remainingAmount.toFixed(2)} kr
                            for å nå minimumsbeløpet.
                        </p>
                    )}

                    <button
                        type="button"
                        className="checkout-button"
                        disabled={!canCheckout}
                    >
                        Gå til kassen
                    </button>
                </div>
            </div>
        </div>
    );
}
