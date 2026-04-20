import express from "express";
import {
  getGlobalLeaderboard,
  getSkillLeaderboard,
} from "../controllers/leaderboardController.js";

const router = express.Router();

router.get("/global", getGlobalLeaderboard);
router.get("/:skill", getSkillLeaderboard);

export default router;
