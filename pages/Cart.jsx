import { useContext } from "react";
import GlobalContext from "../state/globalContext";
import "./Cart.css";

function Cart() {
  const { cart, clearCart, removeProductFromCart } = useContext(GlobalContext);

  const total = cart.reduce((sum, prod) => sum + (prod.price || 0), 0);

  const handleRemove = (prod) => {
    // use _id if it exists, otherwise id
    const id = prod._id || prod.id;
    removeProductFromCart(id);
  };

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <h1>Your cart is suspiciously empty</h1>
        <p>
          Nothing in here yet. Tragic, really. Maybe{" "}
          <a href="/catalog">browse the catalog</a> and fix that?
        </p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Ready to complete the purchase?</h1>
      <p className="cart-subtitle">
        You currently have <strong>{cart.length}</strong>{" "}
        {cart.length === 1 ? "item" : "items"} in your cart.
      </p>

      <div className="cart-list">
        {cart.map((prod, index) => (
          <div
            className="cart-item"
            key={prod._id || prod.id || index}
          >
            {prod.image && (
              <img
                src={prod.image}
                alt={prod.title}
                className="cart-item-image"
              />
            )}

            <div className="cart-item-info">
              <h3>{prod.title}</h3>
              {prod.category && (
                <p className="cart-item-category">{prod.category}</p>
              )}
              <p className="cart-item-price">
                ${Number(prod.price || 0).toFixed(2)}
              </p>
            </div>

            <button
              className="btn btn-sm btn-outline-danger cart-item-remove"
              onClick={() => handleRemove(prod)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-total">
          <span>Total:</span>
          <strong>${total.toFixed(2)}</strong>
        </div>

        <div className="cart-actions">
          <button className="btn btn-secondary" onClick={clearCart}>
            Clear Cart
          </button>
          <button className="btn btn-dark">
            Proceed to Checkout (emotionally)
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
