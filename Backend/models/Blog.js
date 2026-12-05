import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
    owner : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    title : {
        type : String,
        required : true
    },
    author : {
        type : String,
        required : true
    },
    content : String,
    },{
        timestamps : true
    }
);

const Blog = mongoose.model("Blog" , blogSchema);

export default Blog;