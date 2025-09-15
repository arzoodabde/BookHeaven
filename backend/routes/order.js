const router = require("express").Router();
const { authenticateToken } = require("./userAuth");
const Books = require("../models/book");
const Order = require("../models/order");
const User = require("../models/user");


//Place order API
router.post("/place-order", authenticateToken, async (req,res) => {
    try{
        const {id} = req.headers;
        const {order} = req.body;

        for(const orderData of order){
            const newOrder = new Order({user : id, book : orderData._id});
            const orderDatafromDb = await newOrder.save();

            await User.findByIdAndUpdate(id,{
                $push : {orders : orderDatafromDb._id},
            });
            await User.findByIdAndUpdate(id,{
                $pull : {cart : orderData._id},
            });
        }
        return res.status(200).json({
            status : "Success",
            message : "Order Placed Successfully",
        });
    }catch(error){
        return res.status(500).json({message:"Internal Server error."});
    }
});

//Tracking Order History API

router.get("/get-order-history", authenticateToken, async (req,res) => {
    try{
        const {id} = req.headers;
        const userData = await User.findById(id).populate({
            path : "orders",
            populate : {path : "book"},
        });

        const ordersData = userData.orders.reverse();
        return res.status(200).json({
            status : "Success",
            data : ordersData,
        });
    }catch(error){
        return res.status(500).json({message:"Internal Server error."});
    }
});

//get all orders

router.get("/get-all-orders",authenticateToken, async (req,res) => {
    try{
        const userData = await Order.find().populate({
            path : "book",
        }).populate({
            path : "user",
        }).sort({createdAt : -1});

        return res.status(200).json({
            status : "Success",
            data : userData,
        });
    }catch(error){
        return res.status(500).json({message : "Internal server error"});
    }
});

module.exports = router;