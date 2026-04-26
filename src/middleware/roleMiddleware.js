export const isRecruiter = (req,res,next)=>{
  if(req.user.role !== "recruiter"){
    return res.status(403).json({message:"Only recruiter allowed"});
  }
  next();
};