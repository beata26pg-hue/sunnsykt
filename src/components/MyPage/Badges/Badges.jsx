import { Link } from 'react-router-dom';
import { Badge, ArrowRight, Apple, Sprout, Trophy, Avocado, HeartHandshake, Gift, Fish, Check, Lock } from "lucide-react";
import '../MyPage.css';
import "./Badges.css";

export default function Badges() {

    return (
        <>
            <div className="heading">

                <div className="heading-title">
                    <h3> <Badge /> Mine badges</h3>
                </div>

                <Link className="header-link" to="#">4 av 7 låst opp<ArrowRight /></Link>
            </div>
            <div className="items-list items-inline">
                <div className="badge-card unlocked">
                    <div className="badge-icon">
                        <Sprout size={30} strokeWidth={1.7} />
                        <span className="badge-check"><Check size={12} /></span>
                    </div>
                    <div className="badge-info">
                        <h4>Grønn starter</h4>
                        <p>Du har valgt 10 sunne produkter.</p>
                        <span className="badge-status">Opplåst</span>
                    </div>
                </div>

                <div className="badge-card unlocked">
                    <div className="badge-icon">
                        <Apple size={30} strokeWidth={1.7} />
                        <span className="badge-check"><Check size={12} /></span>
                    </div>
                    <div className="badge-info">
                        <h4>Fruktelsker</h4>
                        <p>Du har kjøpt frukt 10 ganger.</p>
                        <span className="badge-status">Opplåst</span>
                    </div>
                </div>

                <div className="badge-card unlocked">
                    <div className="badge-icon">
                        <Avocado size={30} strokeWidth={1.7} />
                        <span className="badge-check"><Check size={12} /></span>
                    </div>
                    <div className="badge-info">
                        <h4>Grønn entusiast</h4>
                        <p>Du har kjøpt 20 ulike grønnsaksprodukter.</p>
                        <span className="badge-status">Opplåst</span>
                    </div>
                </div>

                <div className="badge-card unlocked">
                    <div className="badge-icon">
                        <HeartHandshake size={30} strokeWidth={1.7} />
                        <span className="badge-check"><Check size={12} /></span>
                    </div>
                    <div className="badge-info">
                        <h4>Sunnsykt lojal</h4>
                        <p>Takk for at du handler hos oss!</p>
                        <span className="badge-status">Opplåst</span>
                    </div>
                </div>

                <div className="badge-card locked">
                    <div className="badge-icon">
                        <Gift size={30} strokeWidth={1.7} />
                        <span className="badge-lock"><Lock size={12} /></span>
                    </div>
                    <div className="badge-info">
                        <h4>Overraskelsesjeger</h4>
                        <p>Åpne 5 daglige overraskelser.</p>
                        <span className="badge-status">0 av 5</span>
                    </div>
                </div>

                <div className="badge-card locked">
                    <div className="badge-icon">
                        <Fish size={30} strokeWidth={1.7} />
                        <span className="badge-lock"><Lock size={12} /></span>
                    </div>
                    <div className="badge-info">
                        <h4>Omega-3 fan</h4>
                        <p>Kjøp 5 produkter med omega-3.</p>
                        <span className="badge-status">2 av 5</span>
                    </div>
                </div>

                <div className="badge-card locked">
                    <div className="badge-icon">
                        <Trophy size={30} strokeWidth={1.7} />
                        <span className="badge-lock"><Lock size={12} /></span>
                    </div>
                    <div className="badge-info">
                        <h4>Helsehelt</h4>
                        <p>Fullfør 5 sunnhetsutfordringer.</p>
                        <span className="badge-status">2 av 5</span>
                    </div>
                </div>
            </div>
        </>

    );
}