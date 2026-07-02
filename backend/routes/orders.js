const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/",(req,res)=>{

 const {user_id,total}=req.body;

 db.query(
 "INSERT INTO orders(user_id,total) VALUES(?,?)",
 [user_id,total],
 (err,result)=>{
   res.json({
      message:"Order Placed"
   });
 });

});

router.get("/",(req,res)=>{

 db.query(
 "SELECT * FROM orders",
 (err,result)=>{
    res.json(result);
 });

});

module.exports = router;