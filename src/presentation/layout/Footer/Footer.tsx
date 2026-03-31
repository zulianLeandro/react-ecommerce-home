import { Mail } from 'lucide-react';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer>
      {/* Bloco de Newsletter */}
      <section className={styles.newsletterSection} aria-label="Inscrição em Newsletter">
        <div className={styles.newsletterContainer}>
          <div className={styles.newsletterText}>
            <Mail size={32} />
            <p>Fique por dentro das<br/>novidades e descontos!</p>
          </div>
          <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="news-name" className="sr-only" style={{ display: 'none' }}>Nome</label>
            <input type="text" id="news-name" placeholder="Nome" className={styles.input} required />
            
            <label htmlFor="news-email" className="sr-only" style={{ display: 'none' }}>E-mail</label>
            <input type="email" id="news-email" placeholder="E-mail" className={styles.input} required />
            
            <button type="submit" className={styles.submitBtn}>Enviar</button>
          </form>
        </div>
      </section>

      {/* Bloco Institucional */}
      <section className={styles.mainFooter}>
        <div className={styles.footerGrid}>
          
          <div className={styles.brandSection}>
            <h2 style={{ fontSize: '1.5rem', color: '#fff' }}>🐵 Catus</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean vitae orci velit. Vestibulum lacus lorem, rutrum non tempor sit amet, ullamcorper ac orci. Proin libero lacus, blandit id ante sit amet.</p>
          </div>

          <div>
            <h3 className={styles.footerTitle}>Institucional</h3>
            <ul className={styles.footerList}>
              <li><a href="#">Sobre nós</a></li>
              <li><a href="#">Dolor sit amet</a></li>
              <li><a href="#">Consectetur</a></li>
              <li><a href="#">Adipiscing elit</a></li>
            </ul>
          </div>

          <div>
            <h3 className={styles.footerTitle}>Dúvidas</h3>
            <ul className={styles.footerList}>
              <li><a href="#">Fale Conosco</a></li>
              <li><a href="#">Comunicados</a></li>
              <li><a href="#">Política de Troca e Devolução</a></li>
              <li><a href="#">Como Comprar</a></li>
            </ul>
          </div>

          <div>
            <h3 className={styles.footerTitle}>Central de Atendimento</h3>
            <ul className={styles.footerList}>
              <li><a href="#">Whatsapp: (11) 99999-9999</a></li>
              <li style={{ fontSize: '0.75rem', color: '#bbb', marginTop: '8px' }}>São Paulo: (11) 1234-5678<br/>Rio de Janeiro: (21) 1234-5678</li>
              <li style={{ fontSize: '0.75rem', color: '#bbb', marginTop: '16px' }}><strong>Horário:</strong> Segunda a sexta das 8h às 17h</li>
            </ul>
          </div>

        </div>
      </section>
    </footer>
  );
}
