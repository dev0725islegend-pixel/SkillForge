import { getSkillById, skillCatalog } from "../config/skills.js";
import aiService from "../services/aiService.js";
import { buildLevelProgress } from "./progression.js";

export const getMapValue = (mapLike, key, fallback = 0) => {
  if (!mapLike) {
    return fallback;
  }

  if (typeof mapLike.get === "function") {
    return mapLike.get(key) ?? fallback;
  }

  return mapLike[key] ?? fallback;
};

const buildSkillSummary = (user, skill) => {
  const completedTasks = Math.min(
    getMapValue(user.skillProgress, skill.id, skill.id === user.selectedSkill ? user.currentTaskIndex : 0),
    skill.tasks.length,
  );

  return {
    ...skill,
    totalTasks: skill.tasks.length,
    completedTasks,
    remainingTasks: Math.max(skill.tasks.length - completedTasks, 0),
    progressPercent: Math.round((completedTasks / skill.tasks.length) * 100),
    skillXp: getMapValue(user.skillXp, skill.id, 0),
  };
};

export const serializeUser = (user) => {
  const currentSkill = user.selectedSkill ? getSkillById(user.selectedSkill) : null;
  const currentSkillProgress = currentSkill
    ? Math.min(
        getMapValue(user.skillProgress, currentSkill.id, user.currentTaskIndex || 0),
        currentSkill.tasks.length,
      )
    : 0;
  const currentTask =
    currentSkill && currentSkillProgress < currentSkill.tasks.length
      ? currentSkill.tasks[currentSkillProgress]
      : null;

  return {
    id: user._id,
    username: user.username,
    email: user.email,
    avatarUrl: user.avatarUrl || "",
    xp: user.xp,
    level: user.level,
    credits: user.credits,
    acoins: user.acoins,
    streak: user.streak,
    lastActiveDate: user.lastActiveDate,
    selectedSkill: user.selectedSkill,
    currentTaskIndex: currentSkillProgress,
    progress: buildLevelProgress(user.xp),
    currentSkill: currentSkill
      ? {
          ...currentSkill,
          totalTasks: currentSkill.tasks.length,
          completedTasks: currentSkillProgress,
          remainingTasks: Math.max(currentSkill.tasks.length - currentSkillProgress, 0),
          progressPercent: Math.round((currentSkillProgress / currentSkill.tasks.length) * 100),
          skillXp: getMapValue(user.skillXp, currentSkill.id, 0),
        }
      : null,
    currentTask,
    taskGuidance: currentTask
      ? aiService.buildGuidance({
          skill: currentSkill,
          task: currentTask,
          progressIndex: currentSkillProgress,
        })
      : null,
    skills: skillCatalog.map((skill) => buildSkillSummary(user, skill)),
  };
};

export const serializeGlobalLeaderboardUser = (user, rank) => ({
  rank,
  id: user._id,
  username: user.username,
  xp: user.xp,
  level: user.level,
  streak: user.streak,
  selectedSkill: user.selectedSkill,
});
