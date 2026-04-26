import Application from "../models/Application.js";

//apply k liye job

export const applyJob = async (req, res)=>{
    try{
        const jobId= req.params.jobId;

   const exist = await Application.findOne({
    user:req.user.id,
    job:jobId
   });

   if (exist){
    return res.status(400).json({message:"Already applied"});
   }

           if (!req.file) {
          return res.status(400).json({ message: "Resume required" });
        }


  const application = await Application.create({
  user: req.user.id,
  job: jobId,
  name: req.body.name,
  email: req.body.email,
  phone: req.body.phone,
  message: req.body.message,
  resume: req.file ? req.file.path : null
});
    res.status(201).json({
        message: "Applied successfully",application
    });

    }catch(err){
        res.status(500).json({error:err.message});
    }
};
export const getMyApplications = async (req, res) => {
  try {
   const applications = await Application.find({
  user: req.user.id
}).populate("job");

const filtered = applications.filter(app => app.job !== null);

res.json(filtered);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const getApplicantsByJob = async (req,res)=>{
  try{

    const applications = await Application
    .find({job:req.params.jobId})
    .populate("user","name email")

    res.json(applications)

  }catch(err){

    res.status(500).json({error:err.message})

  }
}