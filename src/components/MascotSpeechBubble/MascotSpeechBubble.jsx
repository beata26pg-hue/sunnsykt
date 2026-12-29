import "./MascotSpeechBubble.css";

export default function MascotSpeechBubble({ src, alt, message }) {
    return (
        <div className="mascot-speech">


            <div className="mascot-image">
                <div className="speech-bubble">
                    <p>{message}</p>
                </div>
                <img src={src} alt={alt} key={src} />
            </div>
        </div>
    );
}