
/**
 * =====================================================
 * APP - Componente raiz
 * =====================================================
 * Configura o roteamento e o provider do carrinho.
 * =====================================================
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";

import { CartProvider } from "./context/CartContext";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import Carrinho from "./pages/Carrinho";

import "./styles/global.css";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="app">

          {/* CABEÇALHO DO SITE */}
          <Header />

          {/* PÁGINAS DO SITE */}
          <Routes>
            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/catalogo"
              element={<Catalogo />}
            />

            <Route
              path="/carrinho"
              element={<Carrinho />}
            />
          </Routes>

          {/* RODAPÉ DO SITE */}
          <Footer />

          {/* NOTIFICAÇÃO DE PRODUTO ADICIONADO */}
          <Toast />

        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
