import "./Hero.css";
import MascotSpeechBubble from "../MascotSpeechBubble/MascotSpeechBubble";
import ShippingProgress from "../ShippingProgress/ShippingProgress";
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import PointsTotal from "../MyPage/PointsTotal/PointsTotal";


export default function Hero({ title, description, src, alt, isProductPage = false, showShipping = true, showMyPoints = false, message = "Sunn mat. Usunn humor. Gode valg!" }) {
    const { totalPoints } = useContext(CartContext);
    const isUnlocked = totalPoints >= 200;
    return (
        <section className="hero">
            <div className="container">
                <div className="hero-content">
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>
                <MascotSpeechBubble
                    src={
                        isUnlocked && !isProductPage
                            ? `${import.meta.env.BASE_URL}mascot/dance.webp`
                            : src
                    }
                    alt="Sunnsykt-maskoten"
                    message={
                        isUnlocked && !isProductPage
                            ? "JIPPI! Du har låst opp gratis frakt! 🎉"
                            : message
                    }
                />

                {showShipping && <ShippingProgress
                    currentPoints={totalPoints}
                    targetPoints={200}
                />}
                {showMyPoints && <PointsTotal />}

            </div>
        </section>
    );
}