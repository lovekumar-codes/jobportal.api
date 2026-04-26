import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type: String
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String
    },
    role:{
        type:String,
        enum:["user","recruiter"],
        default:"user"
    },
    skills:[String],
    resume:String,
    otp:{
        type:String
    },
    otpExpiry:{
        type:Date
    }
},{timestamps:true});

export default mongoose.model("User",userSchema);