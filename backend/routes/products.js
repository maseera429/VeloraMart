const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/",(req,res)=>{

 db.query(
  "SELECT * FROM products",
  (err,result)=>{
    res.json(result);
  }
 );

});

router.post("/",(req,res)=>{

 const {name,price,description,image}=req.body;

 db.query(
  "INSERT INTO products(name,price,description,image) VALUES(?,?,?,?)",
  [name,price,description,image],
  (err,result)=>{
      res.json({
         message:"Product Added"
      });
  }
 );

});

module.exports = router;