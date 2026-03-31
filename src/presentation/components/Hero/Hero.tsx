import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} aria-label="Banner de Destaque">
      {/* Usando uma imagem realista do Unsplash simulando o sofá do Figma */}
      <img 
        src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
        alt="Sofá verde elegante em uma sala de estar moderna" 
        className={styles.heroImage}
        // fetchpriority="high" indica ao navegador que esta é a imagem mais importante da tela (LCP - Performance Sênior)
        fetchPriority="high"
      />
      
      {/* Controles visuais fakes para demonstrar fidelidade ao design */}
      <div className={styles.controls} aria-hidden="true">
        <span className={styles.dotActive}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
      </div>
    </section>
  );
}
