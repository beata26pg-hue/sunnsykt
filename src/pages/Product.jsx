
import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import Hero from '../components/Hero/Hero';
import { Plus, Minus } from 'lucide-react'
import { useState } from 'react';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { getMascotImage, getMascotMessage } from '../utils/mascotUtils';

export default function Product() {
    const { addToCart } = useContext(CartContext)

    const { slug } = useParams();
    const [quantity, setQuantity] = useState(1);

    const product = products.find(
        (product) => product.slug === slug
    );

    if (!product) {
        return <h1>Produktet ble ikke funnet</h1>;
    }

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
                    <h1>{product.name}</h1>
                    <p>{product.description}</p>
                    <p className="proce">{product.price} kr</p>
                    <p>{product.weight}</p>
                    <p><Plus /> {product.points} poeng</p>
                    <div className="quantity-selector">
                        <button
                            className="btn btn-count"
                            type="button"
                            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                        >
                            <Minus />
                        </button>

                        <span className="quantity">{quantity}</span>

                        <button
                            className="btn btn-count"
                            type="button"
                            onClick={() => setQuantity((current) => current + 1)}
                        >
                            <Plus />
                        </button>
                    </div>

                    <button className="btn btn-add" type="button" onClick={() => addToCart(product)}>
                        Legg i handlekurv
                    </button>
                </div>

            </div>
        </section>
    );
}
