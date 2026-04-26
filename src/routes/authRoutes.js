import express from "express";
import { register,login ,sendOTP,verifyOTP,verifyOTPRegister} from "../controllers/authControllers.js";
import { getMe } from "../controllers/authControllers.js";
import { protect } from "../middleware/authmiddleware.js";

const router = express.Router();

router.post("/register",register);
router.post("/login",login);
router.post("/send-otp", sendOTP);
router.post("/verify-otp", verifyOTP); // login OTP
router.post("/verify-otp-register", verifyOTPRegister); // register OTP
router.get("/me",protect,getMe);



export default router;