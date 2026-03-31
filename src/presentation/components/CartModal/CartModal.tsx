import { useEffect } from 'react';
// Importação da nossa Application Layer (Contexto do Carrinho)
import { useCart } from '../../../application/contexts/CartContext';
// Importação do utilitário de formatação de moeda
import { formatCurrencyBRL } from '../../../application/utils/formatters';
import styles from './CartModal.module.css';

export function CartModal() {
  // Desestruturando as ações e estados globais do carrinho
  const { isCartOpen, closeCart, items, totalItems, totalPrice, removeFromCart } = useCart();

  // Trava o scroll da página (body) quando o modal estiver aberto (Acessibilidade/UX)
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function para garantir que o scroll volte caso o componente desmonte
    return () => { document.body.style.overflow = 'auto'; };
  }, [isCartOpen]);

  // Renderização Condicional: Se o modal estiver fechado, não renderiza nada no DOM.
  if (!isCartOpen) return null;

  return (
    <div className={styles.overlay} onClick={closeCart} aria-modal="true" role="dialog">
      {/* Intercepta o clique para não fechar o modal ao clicar dentro do conteúdo dele */}
      <aside className={styles.modal} onClick={(e) => e.stopPropagation()}>
        
        <header className={styles.header}>
          <h2 className={styles.title}>
            Minha cesta <span>({totalItems} {totalItems === 1 ? 'item' : 'itens'})</span>
          </h2>
          <button className={styles.closeButton} onClick={closeCart} aria-label="Fechar carrinho">
            &times;
          </button>
        </header>

        <section className={styles.content}>
          {items.length === 0 ? (
            <p className={styles.emptyCart}>Sua cesta está vazia.</p>
          ) : (
            items.map((item) => (
              <article key={item.product.id} className={styles.cartItem}>
                <img src={item.product.imageUrl} alt={item.product.name} className={styles.itemImage} />
                <div className={styles.itemDetails}>
                  <h3 className={styles.itemName}>{item.product.name}</h3>
                  <span className={styles.itemPrice}>{formatCurrencyBRL(item.product.promotionalPrice)}</span>
                  <button 
                    className={styles.removeButton} 
                    onClick={() => removeFromCart(item.product.id)}
                  >
                    Remover
                  </button>
                </div>
                <div style={{ fontWeight: 600, color: 'var(--color-text-light)' }}>
                  x{item.quantity}
                </div>
              </article>
            ))
          )}
        </section>

        {/* Só exibe o footer do carrinho se houver itens */}
        {items.length > 0 && (
          <footer className={styles.footer}>
            <div className={styles.subtotalLine}>
              <span>Subtotal</span>
              <span className={styles.subtotalValue}>{formatCurrencyBRL(totalPrice)}</span>
            </div>
            <button className={styles.checkoutButton} onClick={() => alert('Checkout simulado!')}>
              Finalizar compra
            </button>
            <button className={styles.continueButton} onClick={closeCart}>
              Continuar comprando
            </button>
          </footer>
        )}

      </aside>
    </div>
  );
}
