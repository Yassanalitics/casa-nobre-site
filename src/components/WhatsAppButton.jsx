/**
 * =====================================================
 * WHATSAPP BUTTON
 * =====================================================
 * Botão reutilizável que abre o WhatsApp.
 * Pode receber itens do carrinho ou abrir conversa vazia.
 * =====================================================
 */

import { abrirWhatsApp } from "../utils/whatsapp";
import { useCart } from "../context/CartContext";

export default function WhatsAppButton({
  texto = "Falar no WhatsApp",
  itens = null, // se null, usa o carrinho atual
  variante = "primario", // primario | secundario
}) {
  const { itens: itensCarrinho } = useCart();

  function handleClick() {
    const lista = itens !== null ? itens : itensCarrinho;
    abrirWhatsApp(lista);
  }

  return (
    <button
      type="button"
      className={`btn btn-whatsapp btn-${variante}`}
      onClick={handleClick}
    >
      <span className="whatsapp-icon">💬</span>
      {texto}
    </button>
  );
}
