/**
 * =====================================================
 * FOOTER - Rodapé do site
 * =====================================================
 * Informações da loja, contato e redes sociais.
 * Dados vêm de src/data/loja.js
 * =====================================================
 */

import { Link } from "react-router-dom";
import { loja } from "../data/loja";
import WhatsAppButton from "./WhatsAppButton";

export default function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Sobre */}
        <div className="footer-coluna">
          <h3 className="footer-titulo">{loja.nome}</h3>
          <p className="footer-texto">{loja.slogan}</p>
        </div>

        {/* Contato */}
        <div className="footer-coluna">
          <h3 className="footer-titulo">Contato</h3>
          <p className="footer-texto">
            {loja.endereco.rua}<br />
            {loja.endereco.bairro} — {loja.endereco.cidade}/{loja.endereco.estado}<br />
            CEP: {loja.endereco.cep}
          </p>
          <p className="footer-texto">
            <strong>Telefone:</strong> {loja.telefone}
          </p>
          <p className="footer-texto">
            <strong>Horário:</strong> {loja.horario}
          </p>
        </div>

        {/* Links rápidos */}
        <div className="footer-coluna">
          <h3 className="footer-titulo">Navegação</h3>
          <ul className="footer-links">
            <li><Link to="/">Início</Link></li>
            <li><Link to="/catalogo">Catálogo</Link></li>
            <li><Link to="/carrinho">Carrinho</Link></li>
          </ul>
          {loja.instagram && (
            <p className="footer-texto">
              Instagram:{" "}
              <a
                href={`https://instagram.com/${loja.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{loja.instagram}
              </a>
            </p>
          )}
        </div>

        {/* WhatsApp */}
        <div className="footer-coluna">
          <h3 className="footer-titulo">Fale conosco</h3>
          <p className="footer-texto">
            Tire suas dúvidas ou finalize seu pedido pelo WhatsApp.
          </p>
          <WhatsAppButton texto="Chamar no WhatsApp" variante="secundario" />
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {anoAtual} {loja.nomeComercial}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
