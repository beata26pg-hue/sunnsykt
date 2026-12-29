import { Star } from "lucide-react";
import "./PointsTotal.css";

export default function PointsTotal() {
    const points = 4045;
    const yearlyGoal = 6000;
    const progress = Math.min((points / yearlyGoal) * 100, 100);

    return (
        <div className="points-progress">
            <div className="points-header">
                <Star size={28} strokeWidth={1.8} />
                <div>
                    <h3>Dine poeng i år</h3>
                    <p className="points">{points}</p>
                </div>
            </div>

            <div className="points-footer">
                <div className="points-label">
                    <span>Årets mål</span>
                    <span>{points} / {yearlyGoal}</span>
                </div>

                <div className="progress-track">
                    <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <p>{yearlyGoal - points} poeng igjen til årets mål!</p>
            </div>
        </div>
    );
}