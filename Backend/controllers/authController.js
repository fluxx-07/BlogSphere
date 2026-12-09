import AppError from "../middleware/AppError.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req,res)=>{
    const user = {
        username : req.body.username,
        email : req.body.email,
        password : req.body.password
    }
    const createdUser = await User.create(user);
    res.status(201).json({
        id : createdUser._id,
        username : createdUser.username,
        email : createdUser.email
    });
    console.log("User Registered Successfully");
};

export const loginUser = async (req,res)=>{
    const user = await User.findOne({email : req.body.email});
    if(!user) throw new AppError("Invalid Email or Password",401);
    const isPasswordCorrect = await bcrypt.compare(req.body.password, user.password);
    if(!isPasswordCorrect) throw new AppError("Invalid Email or Password",401);
    const payload = {
        userId : user._id
    };
    const token = jwt.sign(payload,process.env.JWT_SECRET,{
        expiresIn : "100h"
    });
    res.status(200).json({
        "message" : "User Logged in Successfully",
        "token" : token
    });
    console.log("User Logged in Successfully");
};