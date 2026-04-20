import User from "../models/User.js";
import { getSkillById } from "../config/skills.js";
import asyncHandler from "../utils/asyncHandler.js";
import { serializeGlobalLeaderboardUser } from "../utils/userFormatter.js";

export const getGlobalLeaderboard = asyncHandler(async (_req, res) => {
  const users = await User.find({}, "username xp level streak selectedSkill")
    .sort({ xp: -1, level: -1, streak: -1, createdAt: 1 })
    .limit(20);

  res.json({
    leaderboard: users.map((user, index) => serializeGlobalLeaderboardUser(user, index + 1)),
  });
});

export const getSkillLeaderboard = asyncHandler(async (req, res) => {
  const skill = getSkillById(req.params.skill);

  if (!skill) {
    res.status(404);
    throw new Error("Skill leaderboard not found");
  }

  const users = await User.aggregate([
    {
      $project: {
        username: 1,
        level: 1,
        streak: 1,
        xp: 1,
        skillXp: {
          $ifNull: [`$skillXp.${skill.id}`, 0],
        },
      },
    },
    {
      $match: {
        skillXp: { $gt: 0 },
      },
    },
    {
      $sort: {
        skillXp: -1,
        xp: -1,
        level: -1,
      },
    },
    {
      $limit: 20,
    },
  ]);

  res.json({
    skill: {
      id: skill.id,
      name: skill.name,
      category: skill.category,
    },
    leaderboard: users.map((user, index) => ({
      rank: index + 1,
      id: user._id,
      username: user.username,
      skillXp: user.skillXp,
      xp: user.xp,
      level: user.level,
      streak: user.streak,
    })),
  });
});
