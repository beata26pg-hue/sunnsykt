import { createContext, useState, useEffect } from 'react';
import { events } from '../data/events';
import { products } from '../data/products';
export const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem('cart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error('Could not load cart:', error);
            return [];
        }
    });
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);
    // Finn aktivt arrangement
    const today = new Date().toLocaleDateString('sv-SE');

    const activeEvent = events.find(
        (event) => event.date === today
    );

    // Finn produkter som tilhører arrangementet
    const eventProducts = activeEvent
        ? products.filter((product) => product.event === activeEvent.id)
        : [];

    const eventProductCount = new Set(
        cartItems
            .filter((item) => item.event === activeEvent?.id)
            .map((item) => item.id)
    ).size;

    const eventRewardUnlocked = eventProductCount >= 3;
    //Frjern reward automatisk
    const rewardProductId = activeEvent?.product;

    useEffect(() => {
        if (!rewardProductId || eventRewardUnlocked) {
            return;
        }

        setCartItems((currentItems) =>
            currentItems.filter(
                (item) => item.id !== rewardProductId
            )
        );
    }, [eventRewardUnlocked, rewardProductId]);

    //currentItems - produkter i gandlekurv
    const addToCart = (product, quantity = 1) => {
        setCartItems((currentItems) => {
            const existingProduct = currentItems.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {
                return currentItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }

            return [...currentItems, { ...product, quantity }];
        });
    };
    const removeFromCart = (productId) => {
        setCartItems((currentItems) =>
            currentItems.filter((item) => item.id !== productId)
        );
    };

    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }

        setCartItems((currentItems) =>
            currentItems.map((item) =>
                item.id === productId
                    ? { ...item, quantity }
                    : item
            )
        );
    };
    //reduce() går gjennom alle produktene og summerer antallet.
    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    //poeng for fri frakt
    const totalPoints = cartItems.reduce(
        (total, item) => total + item.points * item.quantity,
        0
    );
    const freeShippingUnlocked = totalPoints >= 100;

    const pointsRemaining = Math.max(100 - totalPoints, 0);
    return (
        //deler state med alle komponentene som ligger innenfor Provide
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                totalItems,
                totalPoints,
                freeShippingUnlocked,
                pointsRemaining,
                activeEvent,
                eventProducts,
                eventProductCount,
                eventRewardUnlocked
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

