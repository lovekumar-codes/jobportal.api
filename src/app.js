import dotenv from "dotenv";
dotenv.config();
import express from "express"
import mongoose from "mongoose"

import cors from "cors"
import authRoutes from "./routes/authRoutes.js"
import jobRoutes from "./routes/jobRoutes.js"
import applicationRoutes from "./routes/applicationRoutes.js";
import userRoutes from "./routes/userRoutes.js"
 

const app =express();

app.use(cors());
app.use(express.json());
app.use("/uploads",
    express.static("uploads"))
app.use("/api/auth",authRoutes);
app.use("/api/jobs",jobRoutes);
app.use("/api/apply",applicationRoutes);
app.use("/api/user",userRoutes)
//db connect
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("db connect"))
.catch(err=>console.log(err))

//testing
app.get("/",(req,res)=>{
    res.send("API running");
});

app.listen(5001,()=>{
    console.log("server runing on port 5001")
});
