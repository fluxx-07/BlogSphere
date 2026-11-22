import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import express from "express";
import mongoose from "mongoose";
import Blog from "./models/Blog.js";
import AppError from "./middleware/AppError.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.get("/", (req,res)=>{
    res.send("Hello from my backend!");
    console.log("Recieved Request from Frontend");
});

app.get("/blogs" , async(req,res)=>{
    const allBlogs = await Blog.find();
    res.json(allBlogs);
    console.log("Blogs Sent Successfully");
});

app.get("/blogs/:id", async(req,res)=>{
    const id = req.params.id;
    if(!mongoose.isValidObjectId(id)){
        throw new AppError("Invalid Blog ID" , 400);
    }
    const blog = await Blog.findById(id);
    if(!blog) throw new AppError("Blog not found" , 404);
    res.json(blog);
    console.log("Blog Sent Successfully");
});

app.post("/blogs", async(req,res)=>{
    const newBlog = await Blog.create({
        title : req.body.title,
        author : req.body.author,
        content : req.body.content
    });
    res.status(201).json(newBlog);
    console.log("Blog Posted Successfully");
});

app.put("/blogs/:id" , async(req,res)=>{
    const id = req.params.id;
    if(!mongoose.isValidObjectId(id)){
        throw new AppError("Invalid Blog ID" , 400);
    }
    const updatedBlog = {
        title : req.body.title,
        author : req.body.author,
        content : req.body.content
    }
    const newBlog = await Blog.findByIdAndUpdate(id,updatedBlog,{
        returnDocument : "after",
        runValidators : true
    });
    if(!newBlog){ // not able to find the prev blog , in that case newBlog conatins null
        throw new AppError("Blog not found" , 404);
    }
    res.json(newBlog);
    console.log("Blog Updated Successfully");
});

app.delete("/blogs/:id" , async(req,res)=>{
    const id = req.params.id;
    if(!mongoose.isValidObjectId(id)){
        throw new AppError("Invalid Blog ID" , 400);
    }
    const deletedBlog = await Blog.findByIdAndDelete(id);
    if(!deletedBlog){ // if the blog is not found and it returns null
        throw new AppError("Blog not found" , 404);
    }
    res.json(deletedBlog);
    console.log("Blog Deleted Successfully");
});

app.use((err, req, res, next) =>{
    console.error(err);
    const isDevelopment = process.env.NODE_ENV === "development";
    if(err instanceof AppError){
        return res.status(err.statusCode).json({
            message: err.message
        });
    }

    if(err.name === "ValidationError"){
        return res.status(400).json({
            message: "Validation Failed"
        });
    }

    if(isDevelopment){
        return res.status(500).json({
            message: err.message,
            stack: err.stack
        });
    }
    return res.status(500).json({
        message: "Internal Server Error"
    });

});

async function startServer(){
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");

    app.listen(PORT,()=>{
        console.log(`Server running on port ${PORT}`);
    });
}

startServer();