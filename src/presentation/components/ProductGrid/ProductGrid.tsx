import { useEffect, useState } from 'react';
import type { Product } from '../../../domain/models/Product';
import { ProductService } from '../../../application/services/ProductService';
import { ProductCard } from '../ProductCard/ProductCard';
import { useCart } from '../../../application/contexts/CartContext'; // <-- NOVA IMPORTAÇÃO
import styles from './ProductGrid.module.css';

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Injetando a função real do carrinho usando o Hook
  const { addToCart } = useCart(); // <-- NOVA DECLARAÇÃO

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const data = await ProductService.getProducts(800);
        setProducts(data);
      } catch (err) {
        setError('Não foi possível carregar os produtos no momento.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Agora usamos a função real do Contexto
  const handleAddToCart = (product: Product) => {
    addToCart(product); // <-- AÇÃO REAL DE ATUALIZAÇÃO DO ESTADO
  };

  if (error) return <section className={styles.section}><div className={styles.error}>{error}</div></section>;

  return (
    <section className={styles.section} aria-labelledby="vitrine-title">
      <h2 id="vitrine-title" className={styles.title}>Oportunidades para economizar</h2>
      <ul className={styles.grid}>
        {isLoading
          ? Array.from({ length: 4 }).map((_, index) => (
              <li key={`skeleton-${index}`} className={styles.skeletonCard} aria-hidden="true">
                <div className={styles.skeletonImage} />
                <div className={styles.skeletonText} />
                <div className={styles.skeletonText} />
                <div className={styles.skeletonButton} />
              </li>
            ))
          : products.map((product) => (
              <li key={product.id}>
                {/* Repassando a função para o componente burro */}
                <ProductCard product={product} onAddToCart={handleAddToCart} />
              </li>
            ))}
      </ul>
    </section>
  );
}
