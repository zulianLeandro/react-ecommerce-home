import { ProductCard } from '../ProductCard/ProductCard';
import { useCart } from '../../../application/contexts/CartContext';
import type { Product } from '../../../domain/models/Product';
import productsData from '../../../data/products.json';
import styles from './ProductGrid.module.css';

export function ProductGrid() {
  const { addToCart } = useCart();

  // Garantindo a tipagem forte dos dados brutos do JSON para a interface de Domínio
  const products = productsData as Product[];

  return (
    <section className={styles.section} aria-labelledby="vitrine-title">
      
      {/* O container isolado garante que as linhas fiquem restritas a esta área */}
      <header className={styles.titleContainer}>
        <h2 id="vitrine-title" className={styles.title}>
          Oportunidades para economizar
        </h2>
      </header>
      
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={addToCart} 
          />
        ))}
      </div>

    </section>
  );
}