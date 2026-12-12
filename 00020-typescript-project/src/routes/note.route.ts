import { Router } from "express";
import { createNoteController, getNoteController } from "../controller/notes.controller.js";
const router = Router() ; 

/**
 * POST -/api/notes
 * req.body :{title : string ,content :string}
 */
router.post("/",createNoteController)

/**
 * GET /api/notes/:id
 * Retrieves a note by ID
 */
router.get("/:id",getNoteController)

export default router