import { useCart } from "../context/CartContext";

function CartSummary() {
  const { cart, total, clearCart } = useCart();

  return (
    <section className="cart-summary">
      <h2>Cart Summary</h2>
      <p>Items in cart: {cart.length}</p>
      <p>Total: ${total}</p>

      <button onClick={clearCart}>Clear Cart</button>
    </section>
  );
}

export default CartSummary;