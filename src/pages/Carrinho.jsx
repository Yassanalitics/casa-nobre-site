/**
 * =====================================================
 * PÁGINA CARRINHO
 * =====================================================
 * Visualiza itens, altera quantidades e finaliza
 * o pedido pelo WhatsApp.
 * =====================================================
 */

import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import WhatsAppButton from "../components/WhatsAppButton";
import { useCart } from "../context/CartContext";
import { formatarPreco } from "../utils/whatsapp";
import "../styles/carrinho.css";

export default function Carrinho() {
  const { itens, totalValor, limparCarrinho } = useCart();

  const total = totalValor();

  if (itens.length === 0) {
    return (
      <main className="carrinho">
        <div className="container">
          <h1 className="pagina-titulo">Seu Carrinho</h1>
          <div className="carrinho-vazio">
            <p>Seu carrinho está vazio.</p>
            <p>Que tal explorar nosso catálogo?</p>
            <Link to="/catalogo" className="btn btn-primario">
              Ver produtos
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="carrinho">
      <div className="container">
        <h1 className="pagina-titulo">Seu Carrinho</h1>

        <div className="carrinho-layout">
          {/* Lista de itens */}
          <div className="carrinho-lista">
            {itens.map((item) => (
              <CartItem key={item.produto.id} item={item} />
            ))}
          </div>

          {/* Resumo */}
          <aside className="carrinho-resumo">
            <h2>Resumo do pedido</h2>

            <div className="resumo-linha">
              <span>Subtotal</span>
              <span>{formatarPreco(total)}</span>
            </div>

            <div className="resumo-linha total">
              <span>Total</span>
              <span>{formatarPreco(total)}</span>
            </div>

            <p className="resumo-obs">
              O pagamento e a entrega serão combinados diretamente com o
              vendedor pelo WhatsApp.
            </p>

            <WhatsAppButton
              texto="Finalizar pedido pelo WhatsApp"
              variante="primario"
            />

            <Link to="/catalogo" className="btn btn-secundario btn-bloco">
              Continuar comprando
            </Link>

            <button
              type="button"
              className="btn-limpar"
              onClick={limparCarrinho}
            >
              Limpar carrinho
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}
