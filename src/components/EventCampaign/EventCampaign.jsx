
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
                    {eventRewardUnlocked && reward ? (
                        <img
                            src={`${import.meta.env.BASE_URL}${reward.image}`}
                            alt={reward.name}
                        />
                    ) : (
                        <img
                            src={`${import.meta.env.BASE_URL}mascot/gift.png`}
                            alt="Maskoten holder premien hemmelig"
                        />
                    )}
                </div>

                <div className="reward-info">
                    <Link to="/arrangementer" className="event-title-link">
                        <h2>{activeEvent.title} →</h2>
                    </Link>

                    <p>
                        {eventRewardUnlocked
                            ? `Du klarte det! Du har låst opp ${reward?.name?.toLowerCase() ?? 'premien'}!`
                            : 'Legg til 3 ulike produkter og få en overraskelse!'}
                    </p>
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
                        {eventRewardUnlocked
                            ? 'Premie låst opp!'
                            : 'Fortsett å handle'}
                    </span>
                </div>

                {eventRewardUnlocked && (
                    <div className="reward-action">
                        <button
                            type="button"
                            disabled={rewardIsAdded || !reward}
                            onClick={() => addToCart(reward)}
                        >
                            <ShoppingCart size={18} />
                            {rewardIsAdded
                                ? 'Premie lagt til'
                                : 'Legg gratis premie i handlekurven'}
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}
