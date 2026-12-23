import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import GameModeWidget from "../components/GameModeWidget/GameModeWidget";

export default function Layout() {
    const [searchTerm, setSearchTerm] = useState('');

    console.log('APP RENDERES');
    return (
        <>
            <Header
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
            />
            <main>

                <Outlet context={{ searchTerm }} />

            </main>
            <Footer />
            <GameModeWidget />

        </>
    )

}