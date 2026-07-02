function Orders() {

  const orders = [
    {
      id:1,
      product:"Laptop",
      status:"Delivered"
    },
    {
      id:2,
      product:"Mobile",
      status:"Pending"
    }
  ];

  return (
    <div>

      <h1>My Orders</h1>

      {orders.map((item)=>(
        <div key={item.id}>
          <h3>{item.product}</h3>
          <p>Status : {item.status}</p>
          <hr />
        </div>
      ))}

    </div>
  );
}

export default Orders;