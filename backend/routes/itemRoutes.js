const express = require("express")
const Item = require("../models/Item")

const router = express.Router();

router.get("/", async (req, res)=> {
    const items = await Item.find();
    res.json(items)
})

router.post("/", async (req, res) => {
    const item = await Item.create(req.body)
    res.json(item)
})

export default router;