import { useState } from "react";
import GlobalContext from "./globalContext";

// GlobalProvider provides real state and logic
function GlobalProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState({ id: 62, name: "leo" });

  // Add product to cart
  function addProductToCart(prod) {
    // safer functional update to avoid stale cart
    setCart((prev) => [...prev, prod]);
  }

  // Remove all products
  function clearCart() {
    setCart([]);
  }

  // Remove product by id (supports _id or id)
  function removeProductFromCart(id) {
    setCart((prev) =>
      prev.filter((p) => {
        const pid = p._id ?? p.id;
        return pid !== id;
      })
    );
  }

  // Helper: compute cart total
  function getCartTotal() {
    return cart.reduce((sum, p) => sum + (p.price || 0) * (p.quantity || 1), 0);
  }

  return (
    <GlobalContext.Provider
      value={{
        cart,
        user,
        addProductToCart,
        clearCart,
        removeProductFromCart,
        getCartTotal,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}

export default GlobalProvider;
