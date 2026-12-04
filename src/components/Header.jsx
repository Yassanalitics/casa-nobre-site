/**
 * =====================================================
 * HEADER - Cabeçalho do site
 * =====================================================
 * Contém logo, menu de navegação e ícone do carrinho.
 * No mobile, o menu vira um hamburger.
 * =====================================================
 */

import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { loja } from "../data/loja";
import "../styles/header.css";

export default function Header() {
  const { totalItens } = useCart();
  const [menuAberto, setMenuAberto] = useState(false);

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="header-logo" onClick={fecharMenu}>
          <img
            src={`${import.meta.env.BASE_URL}/images/logo-casa-nobre.png`}
            alt={loja.nomeComercial}
            className="logo-img"
          />
        </Link>

        {/* Botão hamburger (mobile) */}
        <button
          className={`hamburger ${menuAberto ? "ativo" : ""}`}
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label="Abrir menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navegação */}
        <nav className={`nav ${menuAberto ? "aberto" : ""}`}>
          <NavLink to="/" end className="nav-link" onClick={fecharMenu}>
            Início
          </NavLink>
          <NavLink to="/catalogo" className="nav-link" onClick={fecharMenu}>
            Catálogo
          </NavLink>
          <NavLink to="/carrinho" className="nav-link nav-carrinho" onClick={fecharMenu}>
            Carrinho
            {totalItens() > 0 && (
              <span className="carrinho-badge">{totalItens()}</span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
