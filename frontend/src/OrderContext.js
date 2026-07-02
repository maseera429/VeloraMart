import { createContext, useState } from "react";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {

  const [orders, setOrders] = useState([]);

  const placeOrder = (cartItems) => {

    const newOrder = {
      id: Date.now(),
      items: cartItems,
      status: "Pending"
    };

    setOrders([...orders, newOrder]);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        placeOrder
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};