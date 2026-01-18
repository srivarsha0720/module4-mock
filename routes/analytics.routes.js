const { count } = require("console");
const express=require("express");
const fs=require("fs");
const router=express.Router();
router.get("/allorders",(req,res)=>{
    const data=JSON.parse(fs.readFileSync("db.json","utf-8"));
    res.status(200).json({
        count:data.orders.length,
        orders:data.orders
    });
});

router.get("/cancelled-orders",(req,res)=>{
    const data=JSON.parse(fs.readFileSync("db.json","utf-8"));
    const cancelledOrders=data.orders.filter(
        order=>order.status==="cancelled"
    );
    res.status(200).json({
      count:cancelledOrders.length,
        orders:cancelledOrders  
    });
});

router.get("/shippped",(req,res)=>{
    const data=JSON.parse(fs.readFileSync("db.json","utf-8"));
    const shippedOrders=data.orders.filter(
        order=>order.status==="shipped"
    );
    res.status(200).json({
      count:shippedOrders.length,
        orders:shippedOrders 
    });
});
router.get("/total-revenue/:productId",(req,res)=>{
    const productId=Number(req.params.productId);
       const data=JSON.parse(fs.readFileSync("db.json","utf-8"));
    const product=data.products.find(p=>p.id===productId);
    if(!product){
        return res.status(404).json({message:"product not found"});
    }
    const totalRevenue=data.orders.filter(
        order=>order.productId===productId&&order.status!=="cancelled"
    )
    .reduce(
        (sum,order)=>sum+order.quantity*product.price,0
    );
    res.status(200).json({productId,totalRevenue});
});

router.get("alltotalrevenue",(req,res)=>{
    const productId=Number(req.params.productId);
    const totalRevenue=data.orders.filter(
        order=>order.status!=="cancelled"
    )
    .reduce(
        (sum,order)=>{
            const product=data.products.find(
                p=>p.id===order.productId
            );
            return sum+order.quantity*product.price;
        },0);
    
    res.status(200).json({totalRevenue});
});
module.exports=router;
