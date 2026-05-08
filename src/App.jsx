/*

Local state:
The component owns its own information.

Lifted state:
The parent owns information that multiple child components need.

Context:
A provider owns shared information and lets many components access it without passing props through every level.

Reducer:
A function that organizes complicated state updates.

State library:
A tool for larger apps when built-in React state patterns become hard to manage.


A react component has a "life" on the screen
 It can:
 Mount - appear on the page 
 Update - re-rendering becasue the state or props changed 
 Unmount - disappear from the page 

 Older React Versions: "componentDidMount || componentDidUpdate || componentWillUnmount"

 Modern React -> "useEffect" >> replaces the above to render or clean something up
====
sibling situation
App >> app can send the data to these component no problem
>> ProductList
>> CartSummery

Prop Drilling
App
>> Header
>> >> Nav
>> >> >> CartIcon
 */

import { useState } from 'react'
import ProductList from "./components/ProductList";
import CartSummary from "./components/CartSummary";
import CartIcon from "./components/CartIcon";
import PromoBanner from "./components/PromoBanner"
import "./index.css";

const products = [
  { id: 1, name: "React Hoodie", price: 45 },
  { id: 2, name: "JavaScript Mug", price: 15 },
  { id: 3, name: "CSS Sticker Pack", price: 8 },
];

function App() {
  const [discountCode, setDiscountCode] = useState("");
  const [showPromo, setShowPromo] = useState(true);

  return (
    <main className="app">
      <header className="header">
        <h1>React Shop</h1>
        <CartIcon />
      </header>

      <section className="controls">
        <button onClick={() => setDiscountCode("SAVE10")}> Apply SAVE10</button>

        <button onClick={() => setDiscountCode("FREESHIP")}> Apply FREESHIP </button>

        <button onClick={() => setDiscountCode("")}> Clear Code </button>

        <button onClick={() => setShowPromo(!showPromo)}>
          {showPromo ? "Hide Promo Banner" : "Show Promo Banner"}
        </button>

      </section>

      {showPromo && <PromoBanner discountCode={discountCode} />}

      <ProductList products={products} />

// this is the old way -- notice the number of props being sent (too many!)
      {/* <ProductList products={products} addToCart={addToCart} />
      <CartSummary cart={cart} />
      <CartIcon cart={cart} /> */}

      <CartSummary />
    </main>
  );
}

export default App;