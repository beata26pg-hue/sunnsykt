
import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import Hero from '../components/Hero/Hero';
import { Plus, Minus, Trash, ShoppingCart } from 'lucide-react';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { getMascotImage, getMascotMessage } from '../utils/mascotUtils';

export default function Product() {
    const { addToCart, cartItems, updateQuantity } = useContext(CartContext);

    const { slug } = useParams();

    const product = products.find(
        (product) => product.slug === slug
    );

    if (!product) {
        return <h1>Produktet ble ikke funnet</h1>;
    }

    const cartItem = cartItems.find(
        (item) => item.id === product.id
    );

    const quantity = cartItem?.quantity || 0;

    const handleDecrease = () => {
        updateQuantity(product.id, quantity - 1);
    };

    return (
        <section className="product-details">
            <Hero
                isProductPage={true}
                title="Sunnsykt gode valg starter her!"
                description="Oppdag smakfulle favoritter, finn inspirasjon og samle poeng mens du handler."
                src={`${import.meta.env.BASE_URL}${getMascotImage(product.points)}`}
                alt="Maskoten ønsker velkommen"
                message={getMascotMessage(product.points)}
            />

            <div className="product container">
                <div className="product-image">
                    <img
                        src={`${import.meta.env.BASE_URL}${product.image}`}
                        alt={product.name}
                    />
                </div>

                <div className="product-data">
                    <p className="product-points"><Plus width={16} /> {product.points} poeng</p>
                    <h1>{product.name}</h1>
                    <p>{product.description}</p>
                    <p className="price">{product.price} kr</p>
                    <p>{product.weight}</p>

                    {quantity === 0 ? (
                        <button
                            className="btn btn-add"
                            type="button"
                            onClick={() => addToCart(product)}
                        >
                            <ShoppingCart />
                            Legg i handlekurv
                        </button>
                    ) : (
                        <div className="card-quantity">
                            <button
                                type="button"
                                className="btn btn-count"
                                onClick={handleDecrease}
                                aria-label="Reduser antall"
                            >
                                {quantity === 1 ? <Trash /> : <Minus />}
                            </button>

                            <span>{quantity}</span>

                            <button
                                type="button"
                                className="btn btn-count"
                                onClick={() => addToCart(product)}
                                aria-label="Øk antall"
                            >
                                <Plus />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
