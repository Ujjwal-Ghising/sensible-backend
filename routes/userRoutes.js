import express from 'express';
import { getProfile, updateProfile } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';


const router = express.Router();

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);


router.post("/logout", (req, res) => {
    const isProd = process.env.NODE_ENV === "production";

    res.clearCookie("adminToken", {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "None" : "Lax",
      path: "/",
    });
  
    res.status(200).json({ message: "Logged out successfully" });
  });

export default router;