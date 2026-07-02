import { useParams } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./CartContext";
import products from "./data/products";

function ProductDetails() {

  const { id } = useParams();

  const { addToCart } = useContext(CartContext);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Product Not Found</h2>;
  }

  return (
    <div className="details-container">

      <div className="details-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="details-content">

        <h1>{product.name}</h1>

        <p className="rating">
          ⭐⭐⭐⭐⭐ (4.8)
        </p>

        <h2>₹{product.price}</h2>

        <p className="discount">
          20% OFF
        </p>

        <p>
          High-quality premium product with excellent performance
          and durability. Perfect for everyday use.
        </p>

        <button
          className="btn"
          onClick={() => addToCart(product)}
        >
          Add To Cart
        </button>

      </div>

    </div>
  );
}

export default ProductDetails;