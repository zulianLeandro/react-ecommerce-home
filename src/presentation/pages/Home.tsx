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
        {}
        <Hero />
        
        {}
        <ProductGrid />
      </main>
      
      <Footer />
      
      {}
      <CartModal />
    </>
  );
}