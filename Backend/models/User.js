import bcrypt from "bcrypt";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            match: /^[^\s@]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/,
            trim: true
        },
        password: {
            type: String,
            required: true,
            minlength: 8,
            maxlength: 20
        }
    },
    {
        timestamps: true
    }
);

userSchema.pre("save" , async function() {
    if(!this.isModified("password")) return;
    const hashedPassword = await bcrypt.hash(this.password,12);
    this.password = hashedPassword;
});

const User = mongoose.model("User" , userSchema);

export default User;