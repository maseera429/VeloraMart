import { useContext, useState } from "react";
import { CartContext } from "./CartContext";
import { WishlistContext } from "./WishlistContext";
import products from "./data/products";
import { Link } from "react-router-dom";

function Products() {

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((item) => {

    const matchName = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" ||
      item.category === category;

    return matchName && matchCategory;

  });

  return (

    <div className="container">

      {/* Hero Section */}

      <div className="hero">

  <div className="hero-content">

    <h1>🛒 Welcome to VeloraMart</h1>

    <p>Discover the Latest Electronics at the Best Prices</p>

    <button className="shop-btn">
      Shop Now
    </button>

  </div>

</div>
<div className="offers">

  <div className="offer-card">

    📱

    <h2>Latest Smartphones</h2>

    <p>Up to 30% OFF</p>

  </div>

  <div className="offer-card">

    💻

    <h2>Gaming Laptops</h2>

    <p>Starting ₹49,999</p>

  </div>

  <div className="offer-card">

    🎧

    <h2>Headphones</h2>

    <p>Flat 25% OFF</p>

  </div>

</div>
<h2 className="section-title">
  🔥 Featured Products
</h2>

<div className="featured-products">

  <div className="featured-card">
    💻
    <h3>Gaming Laptop</h3>
    <p>Starting ₹59,999</p>
  </div>

  <div className="featured-card">
    📱
    <h3>Latest Smartphones</h3>
    <p>Starting ₹19,999</p>
  </div>

  <div className="featured-card">
    ⌚
    <h3>Smart Watches</h3>
    <p>Flat 20% OFF</p>
  </div>

  <div className="featured-card">
    🎧
    <h3>Wireless Headphones</h3>
    <p>Starting ₹1,999</p>
  </div>

</div>
<div className="announcement">

🚚 Free Shipping on Orders Above ₹999 | 🔥 Mega Sale Ends Tonight!

</div>
      {/* Search */}

      <div className="search-box">

        <input
          type="text"
          placeholder="🔍 Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* Categories */}

      <div className="categories">

        <button onClick={() => setCategory("All")}>
          All
        </button>

        <button onClick={() => setCategory("Laptop")}>
          Laptop
        </button>

        <button onClick={() => setCategory("Mobile")}>
          Mobile
        </button>

        <button onClick={() => setCategory("Headphones")}>
          Headphones
        </button>

        <button onClick={() => setCategory("Watch")}>
          Watch
        </button>

      </div>

      {/* Products */}

      <div className="product-grid">

        {filteredProducts.map((item) => (

          <div className="card" key={item.id}>

            <Link
              to={`/product/${item.id}`}
              style={{
                textDecoration: "none",
                color: "black"
              }}
            >

              <img
                src={item.image}
                alt={item.name}
              />

              <h2>{item.name}</h2>

            </Link>

            <div className="rating">
              ⭐⭐⭐⭐⭐
            </div>

            <div className="price-box">

              <span className="old-price">
                ₹{Math.round(item.price * 1.2)}
              </span>

              <span className="new-price">
                ₹{item.price}
              </span>

            </div>

            <p className="discount">
              20% OFF
            </p>

            <button
              className="wish-btn"
              onClick={() => addToWishlist(item)}
            >
              ❤️ Wishlist
            </button>

            <button
              className="btn"
              onClick={() => addToCart(item)}
            >
              Add To Cart
            </button>

          </div>

        ))}

            </div>

      {/* Newsletter */}

      <div className="newsletter">

        <h2>📩 Stay Updated</h2>

        <p>Subscribe to receive the latest deals and offers.</p>

        <input
          type="email"
          placeholder="Enter your email"
        />

        <button className="btn">
          Subscribe
        </button>

      </div>

    </div>

  );

}

export default Products;
