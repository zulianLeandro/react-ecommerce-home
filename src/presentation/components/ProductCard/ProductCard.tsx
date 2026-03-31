import type { Product } from '../../../domain/models/Product';
import { formatCurrencyBRL } from '../../../application/utils/formatters';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  /** Callback injetado pelo componente pai, garantindo que o card não tenha acoplamento com a lógica de estado do carrinho */
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  // Regra de apresentação: se o desconto for 0, não exibe o badge.
  const hasDiscount = product.discountPercentage > 0;
  
  // Cálculo simplificado de parcela (regra visual da UI)
  const installmentValue = product.promotionalPrice / 5;

  return (
    /* Semântica correta: Um produto em uma lista é um artigo independente */
    <article className={styles.card}>
      
      <figure className={styles.imageContainer}>
        {hasDiscount && (
          <span className={styles.discountBadge} aria-label={`Desconto de ${product.discountPercentage} porcento`}>
            {product.discountPercentage}%
            <span style={{ fontSize: '0.6rem', fontWeight: 400 }}>Off</span>
          </span>
        )}
        {/* Atributo loading="lazy" para performance e alt descritivo para a11y */}
        <img 
          src={product.imageUrl} 
          alt={`Imagem do produto: ${product.name}`} 
          className={styles.productImage}
          loading="lazy" 
        />
      </figure>

      <div className={styles.content}>
        {/* Título de nível 3, assumindo que a vitrine terá um H2 */}
        <h3 className={styles.title}>{product.description}</h3>
        
        <div className={styles.priceContainer}>
          {hasDiscount && (
            <span className={styles.originalPrice}>
              de {formatCurrencyBRL(product.originalPrice)}
            </span>
          )}
          <span className={styles.promotionalPrice}>
            {formatCurrencyBRL(product.promotionalPrice)}
          </span>
          <span className={styles.installments}>
            5x de <span className={styles.bold}>{formatCurrencyBRL(installmentValue)}</span> sem juros
          </span>
        </div>

        <button 
          className={styles.addButton}
          onClick={() => onAddToCart(product)}
          aria-label={`Adicionar ${product.name} ao carrinho`}
        >
          Adicionar ao carrinho
        </button>
      </div>
      
    </article>
  );
}
