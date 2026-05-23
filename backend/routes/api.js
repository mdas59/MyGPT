import express from "express";
import {
  getAllThreads,
  getOneThread,
  deleteThread,
  getReply,
  registerUser,
  loginUser,
  verifyUser,
  logoutUser,
} from "../controller/api_controller.js";
import authMiddleware from "../utils/middlewear.js";
const router = express.Router();

// user api routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/verify", authMiddleware, verifyUser);

// chat api routes
router.get("/thread", authMiddleware, getAllThreads);
router.get("/thread/:threadId", authMiddleware, getOneThread);
router.delete("/thread/:threadId", authMiddleware, deleteThread);
router.post("/chat", authMiddleware, getReply);

export default router;
