import { createContext } from "react";

// GlobalContext defines the structure of our global store
const GlobalContext = createContext({
  cart: [],  // Default cart: empty array, will hold products later.
  user: {},  // Default user: empty object, can store user info like name, email, etc.

  addProductToCart: () => {},      // Placeholder function to add a product to the cart.
  clearCart: () => {},             // Placeholder function to remove all items from the cart.
  removeProductFromCart: () => {}, // Placeholder function to remove a specific item.
});

// Export so it can be used in any component
export default GlobalContext;
