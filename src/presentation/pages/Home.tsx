// Imports seguindo estritamente a arquitetura de pastas definida
import { Header } from '../layout/Header/Header';
import { Hero } from '../components/Hero/Hero';
import { ProductGrid } from '../components/ProductGrid/ProductGrid';
import { Footer } from '../layout/Footer/Footer';
import { CartModal } from '../components/CartModal/CartModal';

export function Home() {
  return (
    <>
      <Header />
      
      <main>
        {/* Componente visual do banner */}
        <Hero />
        
        {/* Componente inteligente que busca os dados e renderiza a vitrine */}
        <ProductGrid />
      </main>
      
      <Footer />
      
      {/* O Modal do carrinho fica no nível raiz da página para sobrepor os outros componentes */}
      <CartModal />
    </>
  );
}