import type { Product } from '../../../domain/models/Product';
import { formatCurrencyBRL } from '../../../application/utils/formatters';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const hasDiscount = product.discountPercentage > 0;
  const installmentValue = product.promotionalPrice / 5;

  return (
    <article className={styles.card}>
      <figure className={styles.imageContainer}>
        {hasDiscount && (
          <span className={styles.discountBadge} aria-label={`Desconto de ${product.discountPercentage} porcento`}>
            {product.discountPercentage}%
            <span>Off</span>
          </span>
        )}
        <img 
          src={product.imageUrl} 
          alt={`Imagem do produto: ${product.name}`} 
          className={styles.productImage}
          loading="lazy" 
        />
      </figure>

      <div className={styles.content}>
        <h3 className={styles.title}>{product.description}</h3>
        
        <div className={styles.priceContainer}>
          {hasDiscount ? (
            <span className={styles.originalPrice}>
              de {formatCurrencyBRL(product.originalPrice)}
            </span>
          ) : (
            <span className={styles.originalPrice} aria-hidden="true"></span>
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
          onClick={(e) => {
            e.stopPropagation(); 
            onAddToCart(product);
          }}
          aria-label={`Adicionar ${product.name} ao carrinho`}
        >
          Adicionar ao carrinho
        </button>
      </div>
    </article>
  );
}