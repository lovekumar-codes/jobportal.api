import mongoose from "mongoose";

const applicationSchema= new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    job:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "Job"
    },
    name:String,
    email:String,
    phone:String,
    message:String,
    resume:String

},{timestamps: true});
 
export default mongoose.model("Application",applicationSchema);