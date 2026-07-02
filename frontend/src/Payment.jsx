import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Payment() {

  const navigate = useNavigate();

  const [method, setMethod] = useState("UPI");

  const payNow = () => {

    alert("Payment Successful ✅");

    navigate("/success");

  };

  return (

    <div className="container">

      <div className="payment-card">

        <h1>💳 Secure Payment</h1>

        <h2>VeloraMart</h2>

        <hr />

        <h3>Select Payment Method</h3>

        <label>
          <input
            type="radio"
            checked={method === "UPI"}
            onChange={() => setMethod("UPI")}
          />
          UPI
        </label>

        <label>
          <input
            type="radio"
            checked={method === "Card"}
            onChange={() => setMethod("Card")}
          />
          Credit / Debit Card
        </label>

        <label>
          <input
            type="radio"
            checked={method === "NetBanking"}
            onChange={() => setMethod("NetBanking")}
          />
          Net Banking
        </label>

        <label>
          <input
            type="radio"
            checked={method === "COD"}
            onChange={() => setMethod("COD")}
          />
          Cash On Delivery
        </label>

        <hr />

        {method === "UPI" && (

          <div>

            <input
              className="payment-input"
              placeholder="Enter UPI ID"
            />

            <h3>OR</h3>

            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=VeloraMartPayment"
              alt="QR"
            />

          </div>

        )}

        {method === "Card" && (

          <div>

            <input
              className="payment-input"
              placeholder="Card Number"
            />

            <input
              className="payment-input"
              placeholder="Card Holder Name"
            />

            <input
              className="payment-input"
              placeholder="MM/YY"
            />

            <input
              className="payment-input"
              placeholder="CVV"
            />

          </div>

        )}

        {method === "NetBanking" && (

          <select className="payment-input">

            <option>Select Bank</option>

            <option>SBI</option>

            <option>HDFC</option>

            <option>ICICI</option>

            <option>Axis Bank</option>

          </select>

        )}

        {method === "COD" && (

          <p>
            Pay with Cash when your order is delivered.
          </p>

        )}

        <button
          className="btn"
          onClick={payNow}
        >
          Pay Now
        </button>

      </div>

    </div>

  );

}

export default Payment;