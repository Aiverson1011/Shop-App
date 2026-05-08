import { createContext, useContext, useReducer } from "react";

const CartContext = createContext(); // create the context object

// REDUX
function cartReducer(state, action){
    if(action.type === "ADD_ITEM"){
        return [...state, action.payload]
    }

    if(action.type === "CLEAR_CART"){
        return [];
    }

    // add any other actions for expansion as needed

    return state
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [])

  function addToCart(product) {
    dispatch({ type: "ADD_ITEM", payload: product});
  }

  function clearCart() {
    dispatch({ type: "CLEAR_CART"});
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const value = {
    cart,
    addToCart,
    clearCart,
    total,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside a CartProvider");
  }

  return context;
}