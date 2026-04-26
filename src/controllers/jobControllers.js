import Job from "../models/job.js"
import mongoose from "mongoose";

// job creat 

export const createJob = async (req,res)=>{
    try{
        const job = await Job.create({
            ...req.body,
            createdBy:req.user.id
        });
        res.status(201).json({
            message:"job created",job
        });
    }catch(err){
        res.status(500).json({error:err.message});
    }
};

export const getJobs = async (req,res)=>{
    try{
        const jobs= await
        Job.find().populate("createdBy", "name email");
        res.json(jobs);
    }catch(err){
        res.status(500).json({error:err.message});
    }
};

//update

export const updateJob = async (req,res)=>{
  try{
    const job = await Job.findById(req.params.id);

    
    if(!job){
      return res.status(404).json({message:"Job not found"});
    }

    if(job.createdBy.toString() !== req.user.id){
      return res.status(403).json({message:"Not allowed"});
    }

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new:true}
    );

    res.json({
      message:"Job updated",
      job: updatedJob
    });

  }catch(err){
    res.status(500).json({error:err.message});
  }
};
//job delete
export const deleteJob = async (req,res)=>{
  try{

    const job = await Job.findById(req.params.id);

    if(!job){
      return res.status(404).json({message:"Job not found"});
    }

    if(job.createdBy.toString() !== req.user.id){
      return res.status(403).json({message:"Not allowed"});
    }

    await Job.findByIdAndDelete(req.params.id);

    res.json({message:"Job deleted"});

  }catch(err){
    res.status(500).json({error:err.message});
  }
};
export const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      createdBy: req.user.id
    });

    res.json(jobs);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// GET SINGLE JOB BY ID
// GET SINGLE JOB BY ID
export const getJobById = async (req, res) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid Job ID" });
    }

    const job = await Job.findById(req.params.id).populate("createdBy", "name email");

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json(job);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};