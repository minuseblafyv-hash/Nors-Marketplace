import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useGetCart, getGetCartQueryKey } from "@workspace/api-client-react";

type CartContextType = {
  sessionId: string;
  cartCount: number;
  refetchCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [sessionId, setSessionId] = useState<string>("");

  useEffect(() => {
    let sid = localStorage.getItem("nors_session_id");
    if (!sid) {
      sid = crypto.randomUUID();
      localStorage.setItem("nors_session_id", sid);
    }
    setSessionId(sid);
  }, []);

  const { data: cartItems, refetch } = useGetCart(
    { sessionId },
    { query: { enabled: !!sessionId, queryKey: getGetCartQueryKey({ sessionId }) } }
  );

  const cartCount = cartItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  return (
    <CartContext.Provider value={{ sessionId, cartCount, refetchCart: refetch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
