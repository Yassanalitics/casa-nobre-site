/**
 * =====================================================
 * UTILITÁRIO DE WHATSAPP
 * =====================================================
 * Gera o link do WhatsApp com mensagem formatada
 * contendo os itens do carrinho.
 * =====================================================
 */

import { loja } from "../data/loja";

/**
 * Formata um valor numérico para Real brasileiro
 * Ex: 1299.9 -> "R$ 1.299,90"
 */
export function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

/**
 * Gera a mensagem do pedido para o WhatsApp
 * @param {Array} itens - Array de itens do carrinho
 *   cada item: { produto: {...}, quantidade: number }
 * @returns {string} Mensagem formatada
 */
export function gerarMensagemPedido(itens) {
  if (!itens || itens.length === 0) {
    return "Olá! Gostaria de saber mais sobre os produtos da Casa Nobre.";
  }

  let mensagem = "Olá! Gostaria de finalizar meu pedido na Casa Nobre.\n\n";
  mensagem += "*Produtos:*\n";

  let total = 0;

  itens.forEach((item) => {
    const subtotal = item.produto.preco * item.quantidade;
    total += subtotal;

    mensagem += `• ${item.produto.nome} — ${item.quantidade} unidade(s) — ${formatarPreco(item.produto.preco)} (subtotal: ${formatarPreco(subtotal)})\n`;
  });

  mensagem += `\n*Total do pedido: ${formatarPreco(total)}*\n\n`;
  mensagem += "Gostaria de conversar com um vendedor para finalizar a compra.";

  return mensagem;
}

/**
 * Gera o link completo do WhatsApp
 * @param {Array} itens - Itens do carrinho
 * @returns {string} URL do WhatsApp
 */
export function gerarLinkWhatsApp(itens) {
  const numero = loja.whatsapp; // somente números, com DDI e DDD
  const mensagem = gerarMensagemPedido(itens);
  const mensagemCodificada = encodeURIComponent(mensagem);

  return `https://wa.me/${numero}?text=${mensagemCodificada}`;
}

/**
 * Abre o WhatsApp em uma nova aba com a mensagem do pedido
 * @param {Array} itens - Itens do carrinho
 */
export function abrirWhatsApp(itens) {
  const link = gerarLinkWhatsApp(itens);
  window.open(link, "_blank", "noopener,noreferrer");
}
