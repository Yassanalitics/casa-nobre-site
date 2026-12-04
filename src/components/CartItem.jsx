/**
 * =====================================================
 * CART ITEM - Item individual do carrinho
 * =====================================================
 * Mostra produto, quantidade, subtotal e controles.
 * =====================================================
 */

import { useCart } from "../context/CartContext";
import { formatarPreco } from "../utils/whatsapp";

export default function CartItem({ item }) {
  const { atualizarQuantidade, removerProduto } = useCart();
  const { produto, quantidade } = item;
  const subtotal = produto.preco * quantidade;

  return (
    <div className="cart-item">
      <div className="cart-item-imagem">
        <img
          src={produto.imagem}
          alt={produto.nome}
          onError={(e) => {
            e.target.src = `${import.meta.env.BASE_URL}images/produtos/placeholder.svg`;
          }}

        />
      </div>

      <div className="cart-item-info">
        <h3 className="cart-item-nome">{produto.nome}</h3>
        <p className="cart-item-preco-unitario">
          {formatarPreco(produto.preco)} / unidade
        </p>
      </div>

      <div className="cart-item-quantidade">
        <button
          type="button"
          className="qty-btn"
          onClick={() => atualizarQuantidade(produto.id, quantidade - 1)}
          aria-label="Diminuir quantidade"
        >
          −
        </button>
        <span className="qty-valor">{quantidade}</span>
        <button
          type="button"
          className="qty-btn"
          onClick={() => atualizarQuantidade(produto.id, quantidade + 1)}
          aria-label="Aumentar quantidade"
        >
          +
        </button>
      </div>

      <div className="cart-item-subtotal">
        <span>{formatarPreco(subtotal)}</span>
      </div>

      <button
        type="button"
        className="cart-item-remover"
        onClick={() => removerProduto(produto.id)}
        aria-label="Remover produto"
      >
        ✕
      </button>
    </div>
  );
}
