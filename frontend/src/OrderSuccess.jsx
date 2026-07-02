import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="success-container">

      <h1>🎉 Order Placed Successfully!</h1>

      <p>Thank you for shopping with VeloraMart.</p>

      <p>Your order has been received and will be processed soon.</p>

      <h3>Order ID: #VM2026001</h3>

      <Link to="/">
        <button className="btn">
          Continue Shopping
        </button>
      </Link>

    </div>
  );
}

export default OrderSuccess;