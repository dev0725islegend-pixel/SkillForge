import User from "../models/User.js";
import { getSkillById } from "../config/skills.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  calculateLevel,
  CREDITS_PER_ACOIN,
  CREDITS_PER_TASK,
  XP_PER_TASK,
} from "../utils/progression.js";
import { calculateStreakUpdate } from "../utils/streak.js";
import { getMapValue, serializeUser } from "../utils/userFormatter.js";

const parsePositiveInteger = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);

  if (Number.isNaN(parsed) || parsed <= 0) {
    return fallback;
  }

  return parsed;
};

export const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  res.json({ user: serializeUser(user) });
});

export const selectSkill = asyncHandler(async (req, res) => {
  const { skillId } = req.body;
  const skill = getSkillById(skillId);

  if (!skill) {
    res.status(400);
    throw new Error("Selected skill does not exist");
  }

  const user = await User.findById(req.user._id);
  const currentProgress = Math.min(
    getMapValue(user.skillProgress, skill.id, 0),
    skill.tasks.length,
  );

  user.selectedSkill = skill.id;
  user.currentTaskIndex = currentProgress;
  user.skillProgress.set(skill.id, currentProgress);

  if (user.skillXp.get(skill.id) === undefined) {
    user.skillXp.set(skill.id, 0);
  }

  await user.save();

  res.json({
    message: `${skill.name} is now your active skill`,
    user: serializeUser(user),
  });
});

export const completeTask = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const skill = getSkillById(user.selectedSkill);

  if (!skill) {
    res.status(400);
    throw new Error("Choose a valid skill before completing tasks");
  }

  const currentTaskIndex = Math.min(
    getMapValue(user.skillProgress, skill.id, user.currentTaskIndex || 0),
    skill.tasks.length,
  );

  if (currentTaskIndex >= skill.tasks.length) {
    res.status(400);
    throw new Error("You have already completed every task in this skill");
  }

  const completedTask = skill.tasks[currentTaskIndex];
  const streakResult = calculateStreakUpdate(user.lastActiveDate, user.streak);
  const previousLevel = user.level;
  const nextTaskIndex = currentTaskIndex + 1;

  user.lastActiveDate = new Date();
  user.streak = streakResult.streak;
  user.xp += XP_PER_TASK;
  user.credits += CREDITS_PER_TASK;
  user.level = calculateLevel(user.xp);
  user.currentTaskIndex = nextTaskIndex;
  user.skillProgress.set(skill.id, nextTaskIndex);
  user.skillXp.set(skill.id, getMapValue(user.skillXp, skill.id, 0) + XP_PER_TASK);

  await user.save();

  res.json({
    message:
      nextTaskIndex >= skill.tasks.length
        ? `Nice work. You completed the ${skill.name} skill track.`
        : "Task completed successfully",
    rewards: {
      xp: XP_PER_TASK,
      credits: CREDITS_PER_TASK,
    },
    completedTask,
    leveledUp: user.level > previousLevel,
    streakReset: streakResult.reset,
    user: serializeUser(user),
  });
});

export const convertCredits = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const creditsToConvert = parsePositiveInteger(req.body.creditsToConvert, CREDITS_PER_ACOIN);

  if (creditsToConvert < CREDITS_PER_ACOIN || creditsToConvert % CREDITS_PER_ACOIN !== 0) {
    res.status(400);
    throw new Error(`Credits must be converted in blocks of ${CREDITS_PER_ACOIN}`);
  }

  if (user.credits < creditsToConvert) {
    res.status(400);
    throw new Error("You do not have enough credits to convert");
  }

  const acoinsEarned = creditsToConvert / CREDITS_PER_ACOIN;

  user.credits -= creditsToConvert;
  user.acoins += acoinsEarned;

  await user.save();

  res.json({
    message: `Converted ${creditsToConvert} credits into ${acoinsEarned} ACoins`,
    conversion: {
      creditsSpent: creditsToConvert,
      acoinsEarned,
    },
    user: serializeUser(user),
  });
});

export const buyACoins = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const amount = parsePositiveInteger(req.body.amount, 5);

  user.acoins += amount;
  await user.save();

  res.json({
    message: `Purchase simulated successfully. ${amount} ACoins added.`,
    purchase: {
      amount,
      simulated: true,
    },
    user: serializeUser(user),
  });
});
