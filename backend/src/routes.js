import express from "express";
import authRoutes from "./modules/auth/auth.routes.js";
import notesRoutes from "./modules/notes/notes.routes.js";


const router = express.Router();

router.use("/auth", authRoutes);
router.use("/notes", notesRoutes);

export default router;
