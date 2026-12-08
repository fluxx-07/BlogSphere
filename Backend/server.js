import dotenv from "dotenv/config";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import Blog from "./models/Blog.js";
import AppError from "./middleware/AppError.js";
import authRoutes from "./routes/authRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";
import aiRoutes from './routes/aiRoutes.js';

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "https://blog-sphere-azure.vercel.app"
];
app.use(cors({
    origin: allowedOrigins
}));

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/auth" , authRoutes); // auth Router
app.use('/ai', aiRoutes);
app.get("/", (req,res)=>{
    res.send("Hello from my backend!");
    console.log("Recieved Request from Frontend");
});

app.get("/blogs" , async(req,res)=>{
    const page = req.query.page === undefined ? 1 : Number(req.query.page);
    const limitPerPage = req.query.limit === undefined ? 1 :  Number(req.query.limit);
    const author = req.query.author;

    // Validation
    if (!Number.isInteger(page) || page < 1) {
        throw new AppError("Page must be a positive integer", 400);
    }
    if (!Number.isInteger(limitPerPage) || limitPerPage < 1 || limitPerPage > 100) {
        throw new AppError("Limit must be between 1 and 100", 400);
    }

    // Filter Logic
    function escapeRegex(text) {
        return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    const filter = {};
    if (author && author.trim()) {
        filter.author = {
            $regex: escapeRegex(author.trim()), // allows partial matching
            $options: "i" // makes matching case-insensitive
        };
    }

    // Pagination Logic
    const skipCount = (page-1)*limitPerPage;

    const [totalBlogs, allBlogs] = await Promise.all([
        Blog.countDocuments(filter),
        Blog.find(filter).skip(skipCount).limit(limitPerPage)
    ]);

    const totalPages = Math.ceil(totalBlogs/limitPerPage);

    res.json({
        "blogs": allBlogs,
        "pagination": {
          "currentPage": page,
          "limit": limitPerPage,
          "totalBlogs": totalBlogs,
          "totalPages": totalPages,
          "hasNextPage": page < totalPages,
          "hasPrevPage": page > 1
        }
    });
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

app.post("/blogs", authMiddleware, async(req,res)=>{
    const newBlog = await Blog.create({
        title : req.body.title,
        author : req.body.author,
        content : req.body.content,
        owner : req.user.userId
    });
    res.status(201).json(newBlog);
    console.log("Blog Posted Successfully");
});

app.put("/blogs/:id" , authMiddleware, async(req,res)=>{
    const id = req.params.id;
    if(!mongoose.isValidObjectId(id)){
        throw new AppError("Invalid Blog ID" , 400);
    }
    const updatedBlog = {
        title : req.body.title,
        author : req.body.author,
        content : req.body.content
    }
    const newBlog = await Blog.findOneAndUpdate(
        {
            _id : id,
            owner : req.user.userId
        },
        updatedBlog,
        {
            runValidators : true,
            returnDocument : "after"
        });

    if(!newBlog){ // not able to find the prev blog , in that case newBlog conatins null
        throw new AppError("Blog not found" , 404);
    }
    res.json(newBlog);
    console.log("Blog Updated Successfully");
});

app.delete("/blogs/:id" , authMiddleware, async(req,res)=>{
    const id = req.params.id;
    if(!mongoose.isValidObjectId(id)){
        throw new AppError("Invalid Blog ID" , 400);
    }
    const deletedBlog = await Blog.findOneAndDelete(
        {
            _id : id,
            owner : req.user.userId
        });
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

    if(err.name === "JsonWebTokenError" || err.name === "TokenExpiredError"){
        return res.status(401).json({
            message : "Invalid or Expired token"
        });
    }

    if (err.code === 11000) {
        return res.status(409).json({
        message: "Email is already registered"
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