const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    department: { type: String, required: true },
    fname: { type: String, required: true },
    mname: { type: String },
    lname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profilePic: { type: String, required: true }
});

module.exports = mongoose.model("User", userSchema);

