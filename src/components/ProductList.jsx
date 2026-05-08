import { useCart } from "../context/CartContext";

function ProductList({ products }) {
  const { addToCart } = useCart();

  return (
    <section>
      <h2>Products</h2>

      <div className="product-grid">
        {products.map((product) => (
          <article className="card" key={product.id}>
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProductList;