# E-Commerce - Teste Front-end

Desenvolvimento da vitrine do e-commerce Catus, com foco rigoroso em boas práticas de engenharia de front-end, pixel-perfect e zero-dependency styling.

## 🚀 Tecnologias e Stack

- **React 18 + TypeScript:** Tipagem estrita (verbatimModuleSyntax) para previsibilidade e eliminação de código morto no build.
- **Vite:** Build tool focada em performance e Hot Module Replacement.
- **CSS Modules (Puro):** Escolhido intencionalmente no lugar de frameworks utilitários (como Tailwind) para demonstrar domínio real das especificações CSS, Grid, Flexbox e pseudo-elementos, garantindo encapsulamento sem colisão de classes.

## 🏗️ Arquitetura e Decisões Técnicas

O projeto foi estruturado com inspirações em **Clean Architecture** e **Domain-Driven Design (DDD)** adaptados para o ecossistema front-end. O objetivo é garantir baixo acoplamento e alta coesão, prevendo uma futura integração com uma API real (Nível 3 do Modelo de Maturidade de Richardson).

- **`src/domain/`**: Contém as entidades de negócio (`Product.ts`). A UI não dita o formato do dado; o domínio dita.
- **`src/application/`**: Regras de orquestração. 
  - O `ProductService.ts` simula o consumo de uma API real com latência programada para testar os estados de *Loading* (Skeletons) e *Error* da UI.
  - O `CartContext.tsx` gerencia o estado global do carrinho usando a Context API nativa, evitando o *over-engineering* de bibliotecas como Redux para um escopo que não exige tamanha complexidade.
- **`src/presentation/`**: A camada visual, estritamente dividida entre:
  - **Componentes Dumb:** (Ex: `ProductCard`) Apenas recebem props e emitem eventos. Não conhecem a origem dos dados.
  - **Componentes Smart:** (Ex: `ProductGrid`) Conectam-se à camada de aplicação, gerenciam ciclo de vida (`useEffect`, `useState`) e repassam os dados.

## ✨ Destaques da Engenharia de UI

1. **Zero-Dependency Icons:** Nenhuma biblioteca de ícones de terceiros foi instalada. Utilização exclusiva de SVGs inline e assets nativos para otimizar o *bundle size* e garantir 100% de fidelidade ao Figma.
2. **Engenharia de CSS:** Uso avançado de pseudo-elementos (`::before`, `::after`) para construção de elementos geométricos (como a linha bicolor dos títulos da vitrine), mantendo o DOM limpo de `<div>`s vazias.
3. **Microinterações Aceleradas por Hardware:** Efeitos de hover nos cards (`box-shadow`, `transform: translateY`) otimizados para uso da GPU, garantindo animações a 60fps sem causar *Reflow* na página.
4. **Resiliência de Layout:** Prevenção de quebra de grid usando `min-height` matematicamente calculado para os títulos de produtos, mantendo os botões de compra sempre alinhados na base independentemente do tamanho da string de descrição.
5. **Acessibilidade Dinâmica (a11y):** Implementação de `aria-labels` condicionados a estados dinâmicos, WAI-ARIA no modal da cesta e bloqueio de scroll do `body` para foco restrito em diálogos abertos.

## ⚙️ Como Executar o Projeto

1. Clone este repositório:
```bash
  git clone https://github.com/zulianLeandro/react-ecommerce-home.git
``` 

2. Instale as dependências:
```bash
  npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
  npm run dev
```
  
4. Acesse http://localhost:5173 no seu navegador.

  Desenvolvido como teste técnico.
