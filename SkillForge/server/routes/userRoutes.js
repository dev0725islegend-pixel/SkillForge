import express from "express";
import {
  buyACoins,
  completeTask,
  convertCredits,
  getUserProfile,
  selectSkill,
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/", getUserProfile);
router.post("/select-skill", selectSkill);
router.post("/complete-task", completeTask);
router.post("/convert-credits", convertCredits);
router.post("/buy-acoins", buyACoins);

export default router;
