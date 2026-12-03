
/**
 * =====================================================
 * CONTEXTO DO CARRINHO
 * =====================================================
 * Gerencia o carrinho de compras e a notificação.
 * - Adicionar / remover / alterar quantidade
 * - Persistência com localStorage
 * - Notificação de produto adicionado
 * =====================================================
 */

import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const CartContext = createContext();

// Chave usada no localStorage
const STORAGE_KEY = "casa-nobre-carrinho";

export function CartProvider({ children }) {

  // NOTIFICAÇÃO DO PRODUTO ADICIONADO
  const [produtoNotificacao, setProdutoNotificacao] =
    useState("");

  // Inicializa o carrinho a partir do localStorage
  const [itens, setItens] = useState(() => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);

      return salvo ? JSON.parse(salvo) : [];
    } catch {
      return [];
    }
  });

  // Salva o carrinho sempre que ele mudar
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(itens)
    );
  }, [itens]);

  /**
   * ADICIONAR PRODUTO
   */
  function adicionarProduto(produto, quantidade = 1) {

    // Mostra o nome do produto na notificação
    setProdutoNotificacao(produto.nome);

    setItens((prev) => {
      const existente = prev.find(
        (item) => item.produto.id === produto.id
      );

      if (existente) {
        return prev.map((item) =>
          item.produto.id === produto.id
            ? {
                ...item,
                quantidade: item.quantidade + quantidade
              }
            : item
        );
      }

      return [...prev, { produto, quantidade }];
    });
  }

  /**
   * FECHAR NOTIFICAÇÃO
   */
  function fecharNotificacao() {
    setProdutoNotificacao("");
  }

  /**
   * REMOVER PRODUTO
   */
  function removerProduto(produtoId) {
    setItens((prev) =>
      prev.filter(
        (item) => item.produto.id !== produtoId
      )
    );
  }

  /**
   * ALTERAR QUANTIDADE
   */
  function atualizarQuantidade(produtoId, novaQuantidade) {

    if (novaQuantidade <= 0) {
      removerProduto(produtoId);
      return;
    }

    setItens((prev) =>
      prev.map((item) =>
        item.produto.id === produtoId
          ? {
              ...item,
              quantidade: novaQuantidade
            }
          : item
      )
    );
  }

  /**
   * LIMPAR CARRINHO
   */
  function limparCarrinho() {
    setItens([]);
  }

  /**
   * TOTAL DE ITENS
   */
  function totalItens() {
    return itens.reduce(
      (acc, item) => acc + item.quantidade,
      0
    );
  }

  /**
   * VALOR TOTAL DO PEDIDO
   */
  function totalValor() {
    return itens.reduce(
      (acc, item) =>
        acc + item.produto.preco * item.quantidade,
      0
    );
  }

  return (
    <CartContext.Provider
      value={{
        itens,

        // NOTIFICAÇÃO
        produtoNotificacao,
        fecharNotificacao,

        // FUNÇÕES DO CARRINHO
        adicionarProduto,
        removerProduto,
        atualizarQuantidade,
        limparCarrinho,
        totalItens,
        totalValor
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

/**
 * HOOK PERSONALIZADO
 */
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart deve ser usado dentro de um CartProvider"
    );
  }

  return context;
}
