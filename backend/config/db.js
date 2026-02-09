
// const mongoose = require("mongoose")
import mongoose from "mongoose";
const connectedDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connected");
    } catch (err) {
        console.error(err);
        process.exit(1)
    }
}

export default connectedDb;