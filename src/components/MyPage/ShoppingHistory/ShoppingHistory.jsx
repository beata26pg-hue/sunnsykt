import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowRight, Check, ChevronRight } from "lucide-react";
import '../MyPage.css';
import "./ShoppingHistory.css";

export default function ShoppingHistory() {
    return (
        <>
            <div className="heading">
                <div className="heading-title">
                    <h3> <ShoppingCart /> Kjøpshistorikk </h3>
                </div>
                <Link className="header-link" to="#">Se alle bestillinger <ArrowRight /></Link>
            </div>
            <div className="items-list">
                <div className="items-list">
                    <div className="history-card">
                        <img src={`${import.meta.env.BASE_URL}images/products/product1.jpg`} alt="Produkt" />
                        <div className="history-info">
                            <h4>Ordre #1042</h4>
                        </div>
                        <p>12. des 2026 </p>
                        <span> 648 kr</span>
                        <span className="order-points">+600 poeng</span>
                        <span className="order-status"> <Check width={18} />Levert</span>
                        <span className="order-show"> <ChevronRight /></span>
                    </div>

                    <div className="history-card">
                        <img src={`${import.meta.env.BASE_URL}images/products/product2.jpg`} alt="Produkt" />
                        <div className="history-info">
                            <h4>Ordre #1038</h4></div>
                        <p>5. des 2026</p>
                        <span>819 kr</span>
                        <span className="order-points">+260 poeng</span>
                        <span className="order-status"> <Check width={18} />Levert</span>
                        <span className="order-show"> <ChevronRight /></span>
                    </div>

                    <div className="history-card">
                        <img src={`${import.meta.env.BASE_URL}images/products/product3.jpg`} alt="Produkt" />
                        <div className="history-info">
                            <h4>Ordre #1031</h4></div>
                        <p>28. nov 2026 </p>
                        <span>1462 kr</span>
                        <span className="order-points">+150 poeng</span>
                        <span className="order-status"> <Check width={18} />Levert</span>
                        <span className="order-show"> <ChevronRight /></span>
                    </div>
                </div>
            </div>
        </>

    );
}