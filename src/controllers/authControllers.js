import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
// REGISTER
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
   
    if (!email || !password) {
  return res.status(400).json({ message: "All fields required" });
}

if (password.length < 6) {
  return res.status(400).json({ message: "Password must be 6+ chars" });
}

    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hash
    });

    res.status(201).json({
      message: "User registered successfully ",
      user
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
  { id: user._id, role: user.role }, 
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);

    res.json({
      message: "Login success ✅",
      token,
      user
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    console.log("USER:", process.env.EMAIL_USER);
    console.log("PASS:", process.env.EMAIL_PASS);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    let user = await User.findOne({ email });

    if (!user) {
      user = new User({
        email,
        role: "user"
      });
    }

    user.otp = otp;
    user.otpExpiry = Date.now() + 5 * 60 * 1000;

    await user.save();

    console.log("Trying to send email...");

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "OTP Code",
      text: `Your OTP is ${otp}`,
    });

    console.log("Email sent ");

    res.json({ message: "OTP sent " });

  } catch (err) {
    console.log("ERROR:", err.message);
    res.status(500).json({ error: err.message });
  }
};
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user || user.otp != otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (user.otpExpiry < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    user.otp = null;
user.otpExpiry = null;
await user.save();
const token = jwt.sign(
  { id: user._id, role: user.role }, 
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);

    res.json({
      message: "Login success ✅",
      token,
      user
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const verifyOTPRegister = async (req, res) => {
  try {
    const { name, email, password, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user || user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (user.otpExpiry < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    const hash = await bcrypt.hash(password, 10);

    user.name = name;
    user.password = hash;
    user.otp = null;
    user.otpExpiry = null;

    await user.save();

    const token = jwt.sign(
  { id: user._id, role: user.role }, 
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);

    res.json({
      message: "Register success ",
      token,
      user
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getMe = async (req, res) => {
  try {
    console.log("REQ.USER:", req.user);

    const user = await User.findById(req.user.id).select("-password");

    console.log("FOUND USER:", user);

    res.json(user);
  } catch (err) {
    console.log("GETME ERROR:", err.message);
    res.status(500).json({ message: err.message });
  }
};