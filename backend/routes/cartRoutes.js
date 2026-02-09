import express from "express"

const Cart = require("../models/Cart")
const auth = require("../middleware/auth");

const router = express.Router()

router.get("/", auth, async (req,res) => {
    const cart = await Cart.findOne({user:req.user.id}).populate("items.item");
    res.json(cart)
})


export default router;