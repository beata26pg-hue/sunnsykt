import { useEffect, useRef, useState, useContext } from "react";
import { Truck } from "lucide-react";
import "./ShippingProgress.css";
import { celebrate } from "../../utils/celebrationsUtils";
import { GameModeContext } from '../../context/GameModeContext';


export default function ShippingProgress({ currentPoints, targetPoints }) {
    const progress = Math.min(
        (currentPoints / targetPoints) * 100,
        100
    );
    const { gamificationEnabled } = useContext(GameModeContext);

    const remainingPoints = Math.max(targetPoints - currentPoints, 0);
    const isUnlocked = currentPoints >= targetPoints;

    const [showCelebration, setShowCelebration] = useState(false);

    // Husker poengsummen fra forrige render
    const previousPoints = useRef(currentPoints);

    // Oppdager når kunden passerer 100 poeng
    useEffect(() => {
        const wasUnlocked = previousPoints.current >= targetPoints;

        if (!wasUnlocked && isUnlocked && gamificationEnabled) {
            setShowCelebration(true);
            celebrate();
        }
        if (!isUnlocked || !gamificationEnabled) {
            setShowCelebration(false);
        }

        previousPoints.current = currentPoints;
    }, [currentPoints, targetPoints, isUnlocked, gamificationEnabled]);

    // Fjerner feiringen etter 3,5 sekunder
    useEffect(() => {
        if (!showCelebration || !gamificationEnabled) return;

        const timer = setTimeout(() => {
            setShowCelebration(false);
        }, 3500);

        return () => clearTimeout(timer);
    }, [showCelebration, gamificationEnabled]);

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

        </div>

    );
}