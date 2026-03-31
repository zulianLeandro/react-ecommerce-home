import { User, Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '../../../application/contexts/CartContext';
import styles from './Header.module.css';

export function Header() {
  // Consumindo o Hook do Carrinho completo: total de itens para a badge e a função para abrir o modal
  const { totalItems, openCart } = useCart();

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        
        {/* Logo Semântico: Link apontando para a raiz garante recarregamento se necessário */}
        <a href="/" className={styles.logo} aria-label="Ir para a página inicial da Catus">
          <span style={{ fontSize: '2rem' }}>🐵</span> Catus
        </a>

        {/* Form de Busca: PreventDefault impede o reload da página ao dar Enter */}
        <form className={styles.searchContainer} onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="search" className="sr-only" style={{ display: 'none' }}>Buscar produtos</label>
          <input 
            type="text" 
            id="search"
            placeholder="O que você está buscando?" 
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>Buscar</button>
        </form>

        {/* Ações do Usuário: Ícones importados do lucide-react */}
        <div className={styles.actions}>
          <button className={styles.iconButton} aria-label="Minha Conta">
            <User size={24} />
          </button>
          <button className={styles.iconButton} aria-label="Meus Favoritos">
            <Heart size={24} />
          </button>
          
          {/* Botão do Carrinho: Dispara o openCart e renderiza a badge condicionalmente */}
          <button 
            className={styles.iconButton} 
            aria-label={`Carrinho com ${totalItems} itens`} 
            onClick={openCart}
          >
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className={styles.cartBadge}>{totalItems}</span>
            )}
          </button>
        </div>
      </div>

      {/* Navegação Secundária: Tags semânticas <nav> e <ul> */}
      <nav className={styles.navBar} aria-label="Navegação de categorias">
        <ul className={styles.navList}>
          <li className={styles.navItem}>Vestibulum porta</li>
          <li className={styles.navItem}>Nulla tristique</li>
          <li className={styles.navItem}>Etiam tincidunt</li>
          <li className={styles.navItem}>Donec nunc</li>
          <li className={styles.navItem}>Etiam varius</li>
        </ul>
      </nav>
    </header>
  );
}
