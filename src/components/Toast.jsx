/**
 * =====================================================
 * TOAST - Notificação de produto adicionado
 * =====================================================
 * Mostra uma confirmação discreta ao adicionar ao carrinho.
 * Para personalizar, veja src/components/Toast.css.
 * =====================================================
 */

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Toast.css";

export default function Toast() {
  const { produtoNotificacao, fecharNotificacao } = useCart();
  const navegar = useNavigate();

  // Fecha automaticamente após 3,5 segundos.
  useEffect(() => {
    if (!produtoNotificacao) return;

    const timer = setTimeout(fecharNotificacao, 3500);
    return () => clearTimeout(timer);
  }, [produtoNotificacao, fecharNotificacao]);

  if (!produtoNotificacao) return null;

  return (
    <div className="toast-container" role="status" aria-live="polite">
      <div className="toast">
        <div className="toast-icon" aria-hidden="true">✓</div>

        <div className="toast-content">
          <strong>Produto adicionado!</strong>
          <span>{produtoNotificacao}</span>
          <button
            className="toast-link"
            type="button"
            onClick={() => {
              fecharNotificacao();
              navegar("/carrinho");
            }}
          >
            Ver carrinho <span aria-hidden="true">→</span>
          </button>
        </div>

        <button
          className="toast-close"
          type="button"
          onClick={fecharNotificacao}
          aria-label="Fechar notificação"
        >
          ×
        </button>
      </div>
    </div>
  );
}
