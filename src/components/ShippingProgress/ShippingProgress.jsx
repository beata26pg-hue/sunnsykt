import { useEffect, useRef, useState } from "react";
import { Truck } from "lucide-react";
import "./ShippingProgress.css";
import confetti from "canvas-confetti";


function celebrate() {
    // Første konfetti-eksplosjon
    confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.6 },
        colors: ["#294735", "#A4AD96", "#C49A61", "#F5F0E8"]
    });

    // Eksplosjon fra venstre
    confetti({
        particleCount: 60,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.65 }
    });

    // Eksplosjon fra høyre
    confetti({
        particleCount: 60,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.65 }
    });
}
const confettiItems = [
    "🥦", "🥕", "🍓", "🍅", "🥑",
    "🥬", "🍋", "🥦", "🥕",
    "🍒", "🌽", "🍏", "🍊", "🥒",
    "🍇", "🫑", "🍉", "🥝",
    "🚚", "🚛", "🚚", "💨"
];

export default function ShippingProgress({ currentPoints, targetPoints }) {
    const progress = Math.min(
        (currentPoints / targetPoints) * 100,
        100
    );

    const remainingPoints = Math.max(targetPoints - currentPoints, 0);
    const isUnlocked = currentPoints >= targetPoints;

    const [showCelebration, setShowCelebration] = useState(false);

    // Husker poengsummen fra forrige render
    const previousPoints = useRef(currentPoints);

    // Oppdager når kunden passerer 100 poeng
    useEffect(() => {
        const wasUnlocked = previousPoints.current >= targetPoints;

        if (!wasUnlocked && isUnlocked) {
            setShowCelebration(true);
            celebrate();
        }
        if (!isUnlocked) {
            setShowCelebration(false);
        }

        previousPoints.current = currentPoints;
    }, [currentPoints, targetPoints, isUnlocked]);

    // Fjerner feiringen etter 3,5 sekunder
    useEffect(() => {
        if (!showCelebration) return;

        const timer = setTimeout(() => {
            setShowCelebration(false);
        }, 3500);

        return () => clearTimeout(timer);
    }, [showCelebration]);

    return (
        <div className="shipping-progress">

            <div className="shipping-header">

                <h3>Gratis frakt <Truck size={28} strokeWidth={1.8} /></h3>
                <p>
                    {isUnlocked
                        ? "SÅ GRØNNSYKT BRA! Du har låst opp gratis frakt! 🎉"
                        : `Du mangler ${remainingPoints} poeng!`}
                </p>
            </div>

            <div className="shipping-bar">
                <div
                    className="shipping-bar-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="shipping-points">
                <span>{currentPoints} poeng</span>
                <span>{targetPoints} poeng</span>
            </div>
            {showCelebration && (
                <div className="healthy-confetti" aria-hidden="true">
                    {confettiItems.map((item, index) => (
                        <span
                            key={index}
                            className="confetti-item"
                            style={{
                                left: `${(index * 37) % 100}%`,
                                animationDelay: `${(index % 6) * 0.08}s`,
                                fontSize: `${24 + (index % 4) * 10}px`,
                                "--drift": `${((index % 5) - 2) * 100}px`,
                                "--spin": `${index % 2 === 0 ? 720 : -720}deg`
                            }}
                        >
                            {item}
                        </span>
                    ))}
                </div>
            )}
        </div>

    );
}