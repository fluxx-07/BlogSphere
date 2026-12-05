import AppError from "./AppError.js";
import  jwt from "jsonwebtoken";

const authMiddleware = (req,res,next)=>{
    const authHeaders = req.headers.authorization;
    // Auth in the header part has standard format... Authorization: Bearer <your_jwt_token>
    if(!authHeaders) throw new AppError("Authentication Required" , 401);
    const parts = authHeaders.split(" ");
    if(parts[0]!== "Bearer" || parts.length !==2 || !parts[1]) throw new AppError("Authentication Failed",401);
    const token = parts[1];
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    req.user = {
        userId : decoded.userId
    };
    next();
};

export default authMiddleware;