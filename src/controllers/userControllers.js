import User from "../models/User.js";

export const uplodeResume = async (req, res) => {
  try {
    const userId = req.user.id;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { resume: req.file.path },
      { new: true }
    );

    res.json({
      message: "Resume uploaded",
      user: updatedUser
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};