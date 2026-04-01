import React, { useEffect } from 'react';
import { useCart } from '../../../application/contexts/CartContext';
import { formatCurrencyBRL } from '../../../application/utils/formatters';
import styles from './CartModal.module.css';

export function CartModal() {
  const { isCartOpen, closeCart, items, totalItems, totalPrice, removeFromCart } = useCart();

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div className={styles.overlay} onClick={closeCart} aria-modal="true" role="dialog">
      <aside className={styles.modal} onClick={(e) => e.stopPropagation()}>
        
        <header className={styles.header}>
          <div className={styles.titleContainer}>
            <h2 className={styles.title}>
              Minha cesta <span>({totalItems} {totalItems === 1 ? 'item' : 'itens'})</span>
            </h2>
          </div>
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
                  {/* Simulando o subtítulo do Figma. Em um caso real, viria do backend */}
                  <span className={styles.itemSubtitle}>Preto e Branco P</span>
                  {item.quantity > 1 && (
                    <span className={styles.itemSubtitle} style={{ marginTop: '4px' }}>Qtd: {item.quantity}</span>
                  )}
                </div>

                <div className={styles.itemPriceContainer}>
                  {item.product.discountPercentage > 0 && (
                     <span className={styles.originalPrice}>{formatCurrencyBRL(item.product.originalPrice)}</span>
                  )}
                  <span className={styles.promotionalPrice}>{formatCurrencyBRL(item.product.promotionalPrice)}</span>
                  <button 
                    className={styles.removeButton} 
                    onClick={() => removeFromCart(item.product.id)}
                    aria-label="Remover item"
                  >
                    Remover
                  </button>
                </div>
              </article>
            ))
          )}
        </section>

        {items.length > 0 && (
          <footer className={styles.footer}>
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Subtotal</span>
              <span className={styles.subtotalValue}>{formatCurrencyBRL(totalPrice)}</span>
            </div>
            <div className={styles.summaryRow} style={{ marginBottom: '24px' }}>
              <span className={styles.summaryLabel}>Frete</span>
              <span className={styles.freteValue}>Calculado na próxima etapa</span>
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