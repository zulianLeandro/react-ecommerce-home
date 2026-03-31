import React from 'react';
import ReactDOM from 'react-dom/client';
// Imports com caminhos relativos rigorosos para a nossa Arquitetura Limpa
import { Home } from './presentation/pages/Home';
import { CartProvider } from './application/contexts/CartContext';
import './presentation/styles/global.css';

// Ponto de injeção na index.html gerada pelo Vite
const rootElement = document.getElementById('root');

// Fail-fast nativo para evitar inicialização silenciosa falha
if (!rootElement) {
  throw new Error("Falha crítica: Elemento com ID 'root' não encontrado no index.html.");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    {/* Injeção de Dependência: O Provider deve obrigatoriamente englobar as páginas que consumirão o estado */}
    <CartProvider>
      <Home />
    </CartProvider>
  </React.StrictMode>
);