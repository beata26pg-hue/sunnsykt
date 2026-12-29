import { Link } from 'react-router-dom';
import { Gift, ArrowRight, TicketPercent, Leaf, TruckElectric } from "lucide-react";
import '../MyPage.css';
import "./Bonuses.css";

export default function Bonuses() {

    return (
        <>
            <div className="heading">

                <div className="heading-title">
                    <h3> <Gift /> Lojalitetsgaver</h3>
                </div>

                <Link className="header-link" to="/">Se alle gaver <ArrowRight /></Link>
            </div>
            <div className="items-list items-inline">
                <div className="bonus-card">
                    <TruckElectric color="#3c430b" width={32} height={32} />
                    <div className="bonus-info">
                        <h4>Gratis frakt x 3</h4>
                        <span>1500 poeng</span>
                    </div>
                </div>

                <div className="bonus-card">
                    <TicketPercent width={32} height={32} />
                    <div className="bonus-info">
                        <h4>10% rabatt</h4>
                        <span>2000 poeng</span>
                    </div>
                </div>

                <div className="bonus-card">
                    <Gift width={32} height={32} />
                    <div className="bonus-info">
                        <h4>Overraskelsesgave</h4>
                        <span>3000 poeng</span>
                    </div>
                </div>
                <div className="bonus-card">
                    <Leaf width={32} height={32} />
                    <div className="bonus-info">
                        <h4>Gratis bonusprodukt</h4>
                        <span>4000 poeng</span>
                    </div>
                </div>
            </div>
        </>

    );
}