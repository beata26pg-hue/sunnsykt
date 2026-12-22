
import "./DailySurprise.css";
import { useState, useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { products } from "../../data/products";
import { celebrateSimple } from "../../utils/celebrationsUtils";
import { ShoppingCart } from 'lucide-react';


export default function DailySurprise({ onClose }) {
    const [isOpening, setIsOpening] = useState(false);

    const { cartItems, addToCart } = useContext(CartContext);

    // Finn bonusproduktet

    const rewards = products.filter(
        (product) => product.type === "bonus"
    );

    const today = new Date();
    const dayIndex = today.getDate() % rewards.length;

    const reward = rewards[dayIndex];

    // Sjekk om bonusproduktet allerede ligger i handlekurven
    const isAdded = reward && cartItems.some(
        (item) => item.id === reward.id
    );

    return (
        <div className="surprise-overlay" onClick={onClose}>
            <div
                className="surprise-modal"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="surprise-close"
                    onClick={onClose}
                    aria-label="Lukk"
                >
                    ×
                </button>

                <div className="surprise-content">
                    <div className="surprise-mascot">
                        <img
                            src={`${import.meta.env.BASE_URL}mascot/${isOpening ? "free-ship" : "inspect"}.webp`}
                            alt="Maskoten"
                        />

                        <p>
                            {isOpening
                                ? "Hurra! Du har fått en belønning!"
                                : "Psst ... jeg har en overraskelse til deg!"}
                        </p>
                    </div>

                    {!isOpening && (
                        <>
                            <button
                                className="surprise-gift"
                                type="button"
                                onClick={() => setIsOpening(true)}
                            >
                                <span className="gift-lid">
                                    <span className="gift-lid-ribbon" />
                                    <span className="gift-bow">
                                        <span className="bow-loop bow-left" />
                                        <span className="bow-loop bow-right" />
                                        <span className="bow-knot" />
                                    </span>
                                </span>

                                <span className="gift-box">
                                    <span className="gift-ribbon" />
                                </span>
                            </button>

                            <p className="surprise-hint">
                                Tør du å åpne?
                            </p>
                        </>
                    )}

                    {isOpening && reward && (
                        <div className="surprise-reward">
                            <h3>{reward.name}</h3>
                            <p>En liten bonus fra oss 🌱</p>
                            {celebrateSimple()}
                            <button
                                type="button"
                                onClick={() => addToCart(reward)}
                                disabled={isAdded}
                                className="btn btn-add"
                            >

                                {isAdded
                                    ? "Lagt i handlekurven"
                                    : <ShoppingCart />}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
