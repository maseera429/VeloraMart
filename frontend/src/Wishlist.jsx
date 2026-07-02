import { useContext } from "react";
import { WishlistContext } from "./WishlistContext";
import { CartContext } from "./CartContext";

function Wishlist() {

  const { wishlist, removeFromWishlist } = useContext(WishlistContext);

  const { addToCart } = useContext(CartContext);

  return (

    <div className="container">

      <h1>❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (

        <h2>No Products Added</h2>

      ) : (

        <div className="product-grid">

          {wishlist.map((item) => (

            <div className="card" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
              />

              <h2>{item.name}</h2>

              <h3>₹{item.price}</h3>

              <button
                className="btn"
                onClick={() => addToCart(item)}
              >
                Add To Cart
              </button>

              <button
                className="remove-btn"
                onClick={() => removeFromWishlist(item.id)}
              >
                Remove
              </button>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default Wishlist;