import { useState, useEffect, useRef } from 'react';
import { products, categories } from '../data/products';
import ProductList from '../components/ProductList/ProductList';
import Hero from '../components/Hero/Hero';
import MascotSpeechBubble from '../components/MascotSpeechBubble/MascotSpeechBubble';
import { List, LayoutGrid, ChevronDown } from 'lucide-react';
import { getMascotImage } from '../utils/mascotUtils';
import EventCampaign from '../components/EventCampaign/EventCampaign';

export default function Shop() {
    const [viewMode, setViewMode] = useState('grid');
    const [sortOrder, setSortOrder] = useState('default');
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    //product filter
    const [isSticky, setIsSticky] = useState(false);
    const stickyTriggerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsSticky(
                    !entry.isIntersecting &&
                    entry.boundingClientRect.top < 80
                );
            },
            {
                rootMargin: '-80px 0px 0px 0px',
                threshold: 0
            }
        );

        const trigger = stickyTriggerRef.current;

        if (trigger) {
            observer.observe(trigger);
        }

        return () => observer.disconnect();
    }, []);

    const [hoveredProduct, setHoveredProduct] = useState(null);
    const visibleProducts = products.filter(
        (product) => product.price > 0
    );
    const filteredProducts = visibleProducts.filter((product) => {
        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(product.categorySlug);

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch && visibleProducts;
    });
    const handleCategoryChange = (categorySlug) => {
        setSelectedCategories((currentCategories) =>
            currentCategories.includes(categorySlug)
                ? currentCategories.filter((slug) => slug !== categorySlug)
                : [...currentCategories, categorySlug]
        );
    };
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortOrder) {
            case 'price-asc':
                return a.price - b.price;
            case 'price-desc':
                return b.price - a.price;
            case 'points-asc':
                return a.points - b.points;
            case 'points-desc':
                return b.points - a.points;
            case 'name-asc':
                return a.name.localeCompare(b.name, 'nb');

            case 'name-desc':
                return b.name.localeCompare(a.name, 'nb');

            default:
                return 0;
        }
    });

    return (
        <section className="shop-page">
            <Hero
                title="Sunnsykt gode valg starter her!"
                description="Oppdag smakfulle favoritter, finn inspirasjon og samle poeng mens du handler."
                src={`${import.meta.env.BASE_URL}mascot/confident.webp`}
                alt="Maskoten ønsker velkommen"
            />
            <EventCampaign />
            <div
                ref={stickyTriggerRef}
                className="sticky-trigger"
            />
            <div className="container shop">
                <div className="filter">
                    <h3 className="filter-title">Filter</h3>
                    <button
                        type="button"
                        className="filter-toggle"
                        onClick={() => setIsFilterOpen((current) => !current)}
                        aria-expanded={isFilterOpen}
                    >
                        <span>Filter</span>
                        <ChevronDown
                            size={20}
                            className={isFilterOpen ? 'rotated' : ''}
                        />
                    </button>

                    <aside className={`shop-sidebar ${isFilterOpen ? 'is-open' : ''}`}>
                        <div className="search">
                            <input
                                type="search"
                                placeholder="Søk etter produkter ..."
                                value={searchTerm}
                                onChange={(event) => setSearchTerm(event.target.value)}
                            />
                        </div>
                        <div className="filter-group">
                            <h3>Kategorier</h3>

                            {categories.map((category) => (
                                <label className="filter-option" key={category.slug}>
                                    <input
                                        type="checkbox"
                                        checked={selectedCategories.includes(category.slug)}
                                        onChange={() => handleCategoryChange(category.slug)}
                                    />

                                    <span>{category.name}</span>
                                    <span className="filter-count">
                                        ({category.productCount})
                                    </span>
                                </label>
                            ))}
                        </div>
                        {isSticky && (
                            <MascotSpeechBubble
                                variant="sidebar"
                                src={`${import.meta.env.BASE_URL}${hoveredProduct
                                    ? getMascotImage(hoveredProduct.points)
                                    : "mascot/confident.webp"
                                    }`}
                                alt="Maskoten reagerer på produktet"
                                interactive={!hoveredProduct}
                            />
                        )}
                    </aside>

                    {selectedCategories.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setSelectedCategories([])}
                        >
                            Nullstill filter
                        </button>
                    )}
                </div>
                <div className="products">

                    <div className="view-toggle">
                        <p className="product-count">
                            {sortedProducts.length} produkter
                        </p>
                        <div className='product-sort'>
                            <select
                                value={sortOrder}
                                onChange={(event) => setSortOrder(event.target.value)}
                                aria-label="Sorter produkter"
                            >
                                <option value="default">Standard sortering</option>
                                <option value="points-asc">Poeng: lavest først</option>
                                <option value="points-desc">Poeng: høyest først</option>
                                <option value="price-asc">Pris: lavest først</option>
                                <option value="price-desc">Pris: høyest først</option>
                                <option value="name-asc">Navn: A–Å</option>
                                <option value="name-desc">Navn: Å–A</option>
                            </select>
                            <button
                                type="button"
                                className={viewMode === 'grid' ? 'active' : ''}
                                onClick={() => setViewMode('grid')}
                                aria-label="Gridvisning"
                                aria-pressed={viewMode === 'grid'}
                            >
                                <LayoutGrid />
                            </button>

                            <button
                                type="button"
                                className={viewMode === 'list' ? 'active' : ''}
                                onClick={() => setViewMode('list')}
                                aria-label="Listevisning"
                                aria-pressed={viewMode === 'list'}
                            >
                                <List />
                            </button>
                        </div>
                    </div>


                    {sortedProducts.length > 0 ? (
                        <ProductList
                            products={sortedProducts}
                            viewMode={viewMode}
                            onProductHover={setHoveredProduct}
                        />
                    ) : (
                        <div className="no-products">
                            <h3>Vi fant ingen produkter!</h3>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}