const mongoose = require("mongoose")
const userSchema = new mongoose.Schema
({
    username: {type: String, requrid: true, unique: true},
    password: {type:String, default: null}
});

module.exports= mongoose.model("User", userSchema)