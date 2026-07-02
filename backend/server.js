const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const userRoutes = require("./routes/users");
const productRoutes = require("./routes/products");
const orderRoutes = require("./routes/orders");

app.use("/users",userRoutes);
app.use("/products",productRoutes);
app.use("/orders",orderRoutes);

app.listen(5000,()=>{
 console.log("Server Running");
});