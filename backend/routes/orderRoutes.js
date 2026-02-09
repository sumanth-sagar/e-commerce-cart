const express = require("express")
const Order = require("../models/Order")
const auth = require("../middleware/auth");
const router = express. Router();

router.post("/",auth,async (req, res)=> {
    const order = await Order.create({
        user:req.user.id,
        items: req.body.items,
        total: req.body.total
    })
    res.json(order)
})

export default router