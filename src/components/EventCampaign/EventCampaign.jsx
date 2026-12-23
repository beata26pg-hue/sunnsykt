import { events } from '../../data/events';
import { Link } from 'react-router-dom';
import './EventCampaign.css';
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { products } from '../../data/products';
import { ShoppingCart } from 'lucide-react';
import { GameModeContext } from '../../context/GameModeContext';

export default function EventCampaign() {

    const {
        eventProductCount,
        eventRewardUnlocked,
        eventProducts,
        addToCart,
        cartItems
    } = useContext(CartContext);
    const { gamificationEnabled } = useContext(GameModeContext);
    const today = new Date().toLocaleDateString('sv-SE');

    const activeEvent = events.find(
        (event) => event.date === today
    );

    const reward = activeEvent
        ? products.find((product) => product.id === activeEvent.product)
        : null;
    const rewardIsAdded = reward && cartItems.some(
        (item) => item.id === reward.id
    );


    if (!activeEvent || !gamificationEnabled) {
        return null;
    }
    return (
        <div className="event-campaign">

            <div className="event-reward">
                <div className="reward-image">
                    {reward && (
                        <img
                            src={`${import.meta.env.BASE_URL}${reward.image}`}
                            alt={reward.name}
                        />
                    )}
                </div>

                <div className="reward-info">
                    <Link to="/arrangementer" className="event-title-link">
                        <h2>{activeEvent.title} →</h2>
                    </Link>
                    <p>
                        Legg til 3 ulike produkter og få {reward?.name?.toLowerCase() ?? 'en premie'}!                    </p>
                </div>

                <div className="reward-progress">
                    <p>{eventProductCount} av 3 produkter</p>

                    <div className="progress-track">
                        <div
                            className="progress-fill"
                            style={{
                                width: `${Math.min((eventProductCount / 3) * 100, 100)}%`
                            }}
                        />
                    </div>

                    <span>
                        {eventRewardUnlocked ? 'Premie tilgjengelig!' : 'Fortsett å handle'}
                    </span>
                </div>

                <div className="reward-action">
                    <button
                        type="button"
                        disabled={!eventRewardUnlocked || rewardIsAdded || !reward}
                        onClick={() => addToCart(reward)}
                    >
                        <ShoppingCart size={18} />
                        {rewardIsAdded
                            ? 'Premie lagt til'
                            : 'Legg gratis premie i handlekurven'}
                    </button>
                </div>
            </div>
        </div>
    );
}