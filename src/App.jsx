import './App.css'
import { CartProvider } from './context/CartContext';
import { GameModeProvider } from './context/GameModeContext';
import Events from "./pages/Events";
import { Routes, Route } from 'react-router-dom'
import Layout from './layouts/layout';
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import MyPage from './pages/MyPage';

function App() {

  return (
    <CartProvider>
      <GameModeProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Shop />} />
            <Route path="/butikk" element={<Shop />} />
            <Route path="/produkt/:slug" element={<Product />} />
            <Route path="/kundeprofil" element={<MyPage />} />
            <Route path="/handlekurv" element={<Cart />} />
            <Route path="/arrangementer" element={<Events />} />
          </Route>
        </Routes>
      </GameModeProvider>
    </CartProvider>
  )
}

export default App