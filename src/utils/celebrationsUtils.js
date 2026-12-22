import confetti from "canvas-confetti";
export function celebrate() {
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
export function celebrateSimple() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}