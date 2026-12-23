import { events } from '../../data/events';
import { Link } from 'react-router-dom';
import './EventCampaign.css';

export default function EventCampaign() {
    const today = new Date().toLocaleDateString('sv-SE');

    const activeEvent = events.find(
        (event) => event.date === today
    );

    const gamificationEnabled = true;

    if (!activeEvent || !gamificationEnabled) {
        return null;
    }

    return (
        <div className="event-campaign">
            <div className="event-marquee">
                <Link to="/arrangementer">
                    <span>{activeEvent.title}</span>
                    <span>{activeEvent.description}</span>
                    <span>Se arrangementet →</span>
                </Link>
            </div>
        </div>
    );
}