
import "./DailySurprise.css";
import { useState, useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { products } from "../../data/products";
import { celebrateSimple } from "../../utils/celebrationsUtils";
import { ShoppingCart } from "lucide-react";

export default function DailySurprise({ onClose }) {
    const [isOpening, setIsOpening] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    const { cartItems, addToCart } = useContext(CartContext);

    const rewards = products.filter(
        (product) => product.type === "bonus"
    );

    const today = new Date();
    const dayIndex = today.getDate() % rewards.length;
    const reward = rewards[dayIndex];

    const isAdded = reward && cartItems.some(
        (item) => item.id === reward.id
    );

    const handleOpen = () => {
        if (isAnimating || isOpening) return;

        setIsAnimating(true);

        setTimeout(() => {
            setIsOpening(true);
        }, 650);
    };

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
                            src={`${import.meta.env.BASE_URL}mascot/${isOpening ? "free-ship.webp" : "gift.png"}`}
                            alt="Maskoten"
                        />

                        <p>
                            {isOpening
                                ? "Hurra! Du har fått en belønning!"
                                : "Psst ... dagens overraskelse er klar!"}
                        </p>
                    </div>

                    {!isOpening && (
                        <>
                            <button
                                className={`surprise-gift ${isAnimating ? "opening" : ""}`}
                                type="button"
                                onClick={handleOpen}
                                aria-label="Åpne dagens overraskelse"
                            >
                                <svg
                                    className="gift-illustration"
                                    viewBox="0 0 220 190"
                                    xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true"
                                >
                                    {/* Skygge */}
                                    <ellipse
                                        cx="110"
                                        cy="174"
                                        rx="85"
                                        ry="10"
                                        fill="#292B26"
                                        opacity=".12"
                                    />

                                    {/* Gaveeske */}
                                    <rect
                                        x="30"
                                        y="75"
                                        width="160"
                                        height="95"
                                        rx="8"
                                        fill="#244532"
                                    />

                                    {/* Bånd */}
                                    <rect
                                        x="94"
                                        y="75"
                                        width="32"
                                        height="95"
                                        fill="#C58A45"
                                    />

                                    {/* Lokk og sløyfe */}
                                    <g className="gift-lid-group">
                                        <rect
                                            x="22"
                                            y="58"
                                            width="176"
                                            height="28"
                                            rx="6"
                                            fill="#315C40"
                                        />

                                        <rect
                                            x="94"
                                            y="58"
                                            width="32"
                                            height="28"
                                            fill="#C58A45"
                                        />

                                        {/* Sløyfe */}
                                        <path
                                            d="M110 59 C70 5 48 35 75 53 C87 60 100 60 110 59"
                                            fill="none"
                                            stroke="#C58A45"
                                            strokeWidth="11"
                                            strokeLinecap="round"
                                        />

                                        <path
                                            d="M110 59 C150 5 172 35 145 53 C133 60 120 60 110 59"
                                            fill="none"
                                            stroke="#C58A45"
                                            strokeWidth="11"
                                            strokeLinecap="round"
                                        />

                                        <circle
                                            cx="110"
                                            cy="58"
                                            r="9"
                                            fill="#D5A45D"
                                        />
                                    </g>
                                </svg>

                            </button>

                            <p className="surprise-hint">
                                Trykk på gaven for å åpne
                            </p>
                        </>
                    )}

                    {isOpening && reward && (
                        <div className="surprise-reward">
                            <h3>{reward.name}</h3>
                            <p>En liten bonus fra oss </p>
                            <hr></hr>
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
