import { useContext } from "react";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {

  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (

    <div className="container">

      <h1>🛒 Checkout</h1>

      <form className="checkout-form">

        <input
          type="text"
          placeholder="Full Name"
        />

        <input
          type="email"
          placeholder="Email"
        />

        <input
          type="text"
          placeholder="Phone Number"
        />

        <textarea
          placeholder="Shipping Address"
        ></textarea>

        <h2>Total Amount : ₹{total}</h2>
   <button
className="btn"
type="button"
onClick={() => navigate("/payment")}
>

Proceed To Payment

</button>
      </form>

    </div>

  );

}

export default Checkout;