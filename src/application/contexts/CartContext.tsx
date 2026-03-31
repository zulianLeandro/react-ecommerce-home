import { createContext, useContext, useState, useMemo } from 'react';
// Correção 1: Importando ReactNode estritamente como tipo
import type { ReactNode } from 'react';
import type { Product } from '../../domain/models/Product';

export interface CartItem {
  product: Product;
  quantity: number;
}

// Contrato da Interface de Estado
interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { product, quantity: 1 }];
    });
    // Regra de UX: Abre o carrinho automaticamente ao adicionar
    setIsCartOpen(true); 
  };

  const removeFromCart = (productId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => setItems([]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  // Memoização para performance (Evita recálculos desnecessários na re-renderização do React)
  const totalItems = useMemo(() => items.reduce((total, item) => total + item.quantity, 0), [items]);
  const totalPrice = useMemo(() => items.reduce((total, item) => total + (item.product.promotionalPrice * item.quantity), 0), [items]);

  return (
    <CartContext.Provider value={{ 
      items, totalItems, totalPrice, isCartOpen, 
      addToCart, removeFromCart, clearCart, openCart, closeCart 
    }}>
      {children}
    </CartContext.Provider>
  );
}

// Correção 2: Desativando a regra do Fast Refresh especificamente para a exportação do Hook.
// Mantemos a coesão do arquivo sem quebrar o Linter da pipeline de CI/CD.
// eslint-disable-next-line react-refresh/only-export-components
export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart deve ser usado dentro de um CartProvider');
  return context;
}
