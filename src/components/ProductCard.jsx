/**
 * =====================================================
 * PRODUCT CARD - Card de produto
 * =====================================================
 * Exibe imagem, nome, descrição, preço e botões de ação.
 * Reutilizável na Home e no Catálogo.
 * =====================================================
 */

import { useCart } from "../context/CartContext";
import { formatarPreco, abrirWhatsApp } from "../utils/whatsapp";

export default function ProductCard({ produto }) {
  const { adicionarProduto } = useCart();

  function handleAdicionar() {
    adicionarProduto(produto, 1);
  }

  function handleComprarWhatsApp() {
    // Compra direta de 1 unidade via WhatsApp
    abrirWhatsApp([{ produto, quantidade: 1 }]);
  }

  return (
    <article className="product-card">
      <div className="product-card-imagem">
        <img
          src={produto.imagem}
          alt={produto.nome}
          loading="lazy"
          onError={(e) => {
            e.target.src = "/casa-nobre-site/images/produtos/placeholder.svg";
          }}
        />
      </div>

      <div className="product-card-conteudo">
        <span className="product-card-categoria">{produto.categoria}</span>
        <h3 className="product-card-nome">{produto.nome}</h3>
        <p className="product-card-descricao">{produto.descricao}</p>
        <p className="product-card-preco">{formatarPreco(produto.preco)}</p>

        <div className="product-card-acoes">
          <button
            className="btn btn-primario"
            onClick={handleAdicionar}
            type="button"
          >
            Adicionar ao carrinho
          </button>
          <button
            className="btn btn-whatsapp"
            onClick={handleComprarWhatsApp}
            type="button"
          >
            Comprar pelo WhatsApp
          </button>
        </div>
      </div>
    </article>
  );
}
