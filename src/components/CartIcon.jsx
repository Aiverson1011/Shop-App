import { useCart } from "../context/CartContext";

function CartIcon() {
  const { cart } = useCart();

  return (
    <div className="cart-icon">
      Cart: {cart.length}
    </div>
  );
}

export default CartIcon;