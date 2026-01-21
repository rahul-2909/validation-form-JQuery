
const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const cors = require("cors");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./modeles/user");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create uploads folder
const fs = require("fs");
if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
}

// Multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

// File validation
const fileFilter = (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png"];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only JPG and PNG are allowed"), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 1024 * 1024 } // 1MB
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log("MongoDB connected");
}).catch(err => {
    console.log("MongoDB connection error:", err);
});

// API Route
app.post("/submit-form", upload.single("profilePic"), async (req, res) => {
    try {
        const { department, fname, mname, lname, email, password } = req.body;
        const profilePic = req.file.filename;

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save user
        const user = new User({
            department,
            fname,
            mname,
            lname,
            email,
            password: hashedPassword,
            profilePic
        });

        await user.save();

        res.json({ message: "Form submitted successfully" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.listen(process.env.PORT, () => {
    console.log("Server running on port", process.env.PORT);
});

