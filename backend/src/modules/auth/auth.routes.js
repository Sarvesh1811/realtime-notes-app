import express from "express";
import { login, register, logout } from "./auth.controller.js";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { getMe } from "./auth.me.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.post("/logout", authMiddleware, logout);
router.get("/me", authMiddleware, getMe);

export default router;
