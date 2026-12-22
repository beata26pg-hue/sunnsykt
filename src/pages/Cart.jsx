import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Plus, Minus, Trash } from 'lucide-react'
import ShippingProgress from '../components/ShippingProgress/ShippingProgress'

export default function Cart() {
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        totalPoints
    } = useContext(CartContext);
    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div className="cart-page container">
            <h1>Handlekurv</h1>
            <p>Du har 30produkter i handlekurven</p>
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
                                    {item.price > 0 &&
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
                                    }
                                </div>

                                <p className="cart-item-price">
                                    {(item.price * item.quantity).toFixed(2)} kr

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        <Trash width={18} height={18} />
                                    </button>
                                </p>
                            </div>
                        ))
                    )}
                </div>
                <div className="cart-total">
                    <h2>Oppsummering</h2>
                    <h3>Totalt: {totalPrice.toFixed(2)} kr</h3>
                    <ShippingProgress
                        currentPoints={totalPoints}
                        targetPoints={200} />
                </div>
            </div>
        </div>
    );
}