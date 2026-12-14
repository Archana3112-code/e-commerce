import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    grandTotal,
  } = useCart();

  // Show a friendly message if the cart is empty
  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your Cart</h1>
        <p className="message">Your cart is empty.</p>
        <Link to="/" className="btn">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <section>
      <h1>Your Cart</h1>

      {cartItems.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.title} />

          <div className="cart-info">
            <h3>{item.title}</h3>
            <p>Price: ${item.price.toFixed(2)}</p>
            <p className="item-total">
              Item total: ${(item.price * item.quantity).toFixed(2)}
            </p>
          </div>

          <div className="quantity-controls">
            <button onClick={() => decreaseQuantity(item.id)} aria-label="Decrease quantity">
              -
            </button>
            <span>{item.quantity}</span>
            <button onClick={() => increaseQuantity(item.id)} aria-label="Increase quantity">
              +
            </button>
          </div>

          <button className="btn btn-danger" onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <div className="cart-summary">
        <h2>Grand Total: ${grandTotal.toFixed(2)}</h2>
        <Link to="/" className="btn btn-outline">Continue Shopping</Link>
      </div>
    </section>
  );
}

export default Cart;
