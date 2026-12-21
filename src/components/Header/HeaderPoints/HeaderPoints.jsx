
import { useContext } from "react";
import { CartContext } from "../../../context/CartContext";
import "./HeaderPoints.css";

export default function HeaderPoints() {
    const { totalPoints } = useContext(CartContext);

    const targetPoints = 200;
    const progress = Math.min(
        (totalPoints / targetPoints) * 100,
        100
    );

    const isUnlocked = totalPoints >= targetPoints;

    return (
        <div className={`header-points ${isUnlocked ? "unlocked" : ""}`}>
            <div className="header-points-info">
                <span>
                    {isUnlocked ? "Gratis frakt!" : `${totalPoints} / ${targetPoints} poeng`}
                </span>

            </div>

            <div className="header-points-bar">
                <div
                    className="header-points-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <small>
                {isUnlocked ? "Låst opp!" : "Poeng til gratis frakt"}
            </small>
        </div>
    );
}
