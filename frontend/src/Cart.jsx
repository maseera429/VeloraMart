import { useContext } from "react";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {

  const { cart, increase, decrease } = useContext(CartContext);

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container">

      <h1>Your Cart</h1>

      {cart.length === 0 ? (

        <h2>Cart is Empty</h2>

      ) : (

        <>
          {cart.map((item) => (

            <div
              key={item.id}
              className="card"
              style={{ marginBottom: "20px" }}
            >

              <img
                src={item.image}
                alt={item.name}
                style={{ width: "200px" }}
              />

              <h2>{item.name}</h2>

              <h3>₹{item.price}</h3>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                }}
              >

                <button
                  className="btn"
                  onClick={() => decrease(item.id)}
                >
                  -
                </button>

                <h3>{item.quantity}</h3>

                <button
                  className="btn"
                  onClick={() => increase(item.id)}
                >
                  +
                </button>

              </div>

              <h2>Total : ₹{item.price * item.quantity}</h2>

            </div>

          ))}

          <h1>Grand Total : ₹{total}</h1>

          <button
            className="btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed To Checkout
          </button>

        </>

      )}

    </div>
  );
}

export default Cart;