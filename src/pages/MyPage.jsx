
import Hero from '../components/Hero/Hero';
import Bonuses from '../components/MyPage/Bonuses/Bonuses';
import ShoppingHistory from '../components/MyPage/ShoppingHistory/ShoppingHistory';
import Badges from '../components/MyPage/Badges/Badges';

export default function MyPage() {

    return (
        <section className="my-page">
            <Hero
                showShipping={false}
                showMyPoints={true}
                title="Min Side"
                description="Dine valg, poeng og alle fordelene du har samlet."
                src={`${import.meta.env.BASE_URL}mascot/love.webp`}
                alt="Maskoten ønsker velkommen"
                message="Hei Beata, Så hyggelig å se deg her!"
            />

            <div className="container">
                <Bonuses />
                <ShoppingHistory />
                <Badges />
            </div>
        </section>
    );
}
