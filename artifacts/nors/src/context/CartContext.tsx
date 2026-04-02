import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useGetCart } from "@workspace/api-client-react";

interface CartContextValue {
  sessionId: string;
  cartCount: number;
  refetchCart: () => void;
}

const CartContext = createContext<CartContextValue>({
  sessionId: "",
  cartCount: 0,
  refetchCart: () => {},
});

function getOrCreateSessionId(): string {
  let id = localStorage.getItem("nors_session_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("nors_session_id", id);
  }
  return id;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [sessionId] = useState<string>(getOrCreateSessionId);

  const { data: cartItems, refetch } = useGetCart(
    { params: { sessionId } },
    { query: { enabled: !!sessionId, refetchInterval: 10000 } }
  );

  const cartCount = cartItems?.reduce((sum, item) => sum + item.quantity, 0) ?? 0;

  const refetchCart = useCallback(() => {
    refetch();
  }, [refetch]);

  return (
    <CartContext.Provider value={{ sessionId, cartCount, refetchCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
