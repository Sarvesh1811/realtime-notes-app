import express from "express";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { getNotes, create, remove, getNote, update } from "./notes.controller.js";

const router = express.Router();

router.get("/", authMiddleware, getNotes);
router.post("/", authMiddleware, create);
router.delete("/:id", authMiddleware, remove);
router.get("/:id", authMiddleware, getNote);
router.put("/:id", authMiddleware, update);

export default router;
