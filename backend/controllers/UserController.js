const User = require("../models/UserModel");

//bcrypt
const bcrypt = require("bcrypt");

//jwt
const jwt = require("jsonwebtoken");

//dotenv
require("dotenv").config();




//create resgister user
const registerUser = async (req, res) => {
    const {first_name, last_name, email, password } = req.body;
    try {
        // valid first_name, last_name, email, password
        if (!first_name || !last_name || !email || !password) {
            return res.status(400).json({
                success: false,
                error: "Please fill all the fields",
            });
        }

        //email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                error: "Invalid email format",
            });
        }

        const user = await User.findUserByEmail(email);
        if (user) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const userId = await User.insertUser({ first_name, last_name, email, password: hashedPassword});
        res.status(201).json({ success: true, message: "User registered successfully", userId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// login user controller
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        // validate email, password
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }
        const user = await User.findUserByEmail(email);
        if (!user) {
            return res.status(400).json({ success: false, message: "User not found" });
        }
      
        // // check status
        // if (user.status !== "active") {
        //     return res.status(400).json({ success: false, message: "User is not active" });
        // }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ success: false, message: "Invalid password" });
        }
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
        res.status(200).json({ success: true, message: "User logged in successfully", token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

//Profile

const profile = async (req, res) => {
    try {
        const userId = req.user.userId;
        
        const user = await User.findUserById(userId);
        if (!user) {
            return res.status(400).json({ success: false, message: "User not found" });
        }
       
        // remove password from user object
        delete user.password;
        return res.status(200).json({ success: true, message: "User profile fetched successfully", user });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};

module.exports = { registerUser, loginUser, profile, };